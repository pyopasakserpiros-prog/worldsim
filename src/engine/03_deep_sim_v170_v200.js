  // =========================================================================
  // PATCH 1.7.0 — MEGA EXPANSION & DEEP SIMULATION ENGINE
  // 36 States • 335+ Cities (26 in Thailand incl. Nong Khai) • 1,900+ NPCs
  // 14 City Archetypes • 12 Resources • 9 Industrial Sectors • 50 Companies
  // 52 Equipment Models • 8 Base Types • War Escalation & Logistics Interdiction
  // Factions & Regime Dynamics • 11D Diplomacy & 9 Blocs • Space/Cyber/Media
  // Chronicle Compression • Self-Healing Validation • 100-Year Performance
  // =========================================================================

  const EXPANDED_NAME_POOLS_V170 = {"Thailand": {"male": ["ธนกร", "ณัฐพล", "กิตติพงศ์", "ภาคภูมิ", "อภิชาติ", "ปิยะ", "วรเมธ", "ศุภชัย", "เกรียงไกร", "ชัชวาล", "ธีรภัทร", "พงศกร", "นรินทร์", "สุรศักดิ์", "ภูวดล", "อัครเดช", "เจษฎา", "วรพจน์", "กัมปนาท", "ชานนท์", "พิชญะ", "ธนวรรธน์", "สิรภพ", "ปรมะ", "กฤตภาส", "จิรายุ", "ภานุวัฒน์", "อนุสรณ์", "ทรงพล", "วีรยุทธ", "จักรกฤษณ์", "ธนโชติ", "พีรพัฒน์", "ศิวัช", "นิธิศ", "อานนท์", "ปรัชญา", "ก้องภพ", "รัชชานนท์", "เตชินท์", "เมธัส", "ภาสกร", "วรุตม์", "ชนกันต์", "ณัฐวุฒิ", "ศักดิ์สิทธิ์", "อดิศร", "ปภังกร"], "female": ["พิมพ์ชนก", "กมลชนก", "ศิริพร", "ชลธิชา", "นภัสสร", "อัญชลี", "ปวีณา", "สุภัสสรา", "กัญญาณัฐ", "วรัญญา", "ชนิดา", "ภัทรานิษฐ์", "อรปรียา", "ดาริกา", "มณีรัตน์", "ณิชาภัทร", "กชกร", "แพรวพรรณ", "ลลิตา", "รมิดา", "นันทิดา", "พิชญา", "กานต์สินี", "จิตรลดา", "ขวัญชนก", "เบญจมาศ", "ศศิธร", "ปาริฉัตร", "กมลวรรณ", "ณัฐณิชา", "ธัญชนก", "อภิญญา", "สุชาวดี", "พัชราภา", "วริศรา", "นลินี", "เพชรลดา", "กัญญารัตน์", "รินรดา", "อริสรา", "ชญานิษฐ์", "ปุณยวีร์", "ภัณฑิรา", "สุพรรษา", "ฐิติมา", "กุลธิดา", "มนัสนันท์", "วิภาวี"], "last": ["วงศ์สุวรรณ", "เจริญผล", "รัตนโชติ", "เกียรติไพศาล", "สุวรรณรัตน์", "พิทักษ์ชาติ", "ธนากุล", "อัครไพศาล", "เลิศวรากุล", "พงศ์พิพัฒน์", "ศิริวัฒนากุล", "บุญญฤทธิ์", "โชติช่วง", "อินทรวิเชียร", "วิริยะกุล", "ไกรสร", "เทพรัตน์", "จันทรางกูร", "อภิรักษ์โยธิน", "วรโชติเมธี", "เกียรติสุรนนท์", "พิบูลย์สงคราม", "รัตนากร", "สุวรรณคีรี", "ไชยยันต์", "ธรรมรักษ์", "กิตติขจร", "ชุณหะวัณ", "จารุเสถียร", "สิงหเสนี", "บุนนาค", "ณรงค์เดช", "ภิรมย์ภักดี", "จิราธิวัฒน์", "เจียรวนนท์", "ตั้งคารวคุณ", "อัศวโภคิน", "โชควัฒนา", "ล่ำซำ", "โสภณพนิช", "นิมมานเหมินท์", "ไกรฤกษ์", "สนิทวงศ์", "ยุคล", "เทวกุล", "สวัสดิวัตน์", "กัลยาณมิตร", "โชติกเสถียร", "วิเศษกุล", "รัตนพันธ์", "ธำรงนาวาสวัสดิ์", "พหลโยธิน"]}, "EastAsia": {"male": ["Wei", "Jian", "Hao", "Zhen", "Ming", "Liang", "Cheng", "Bo", "Feng", "Kai", "Xiang", "Rui", "Peng", "Jun", "Tao", "Yichen", "Zihao", "Haoran", "Yuxuan", "Bowen", "Jianguo", "Zhiqiang", "Hongwei", "Xiaodong", "Guoliang", "Wenhua", "Zhenguo", "Yiming", "Tianyu", "Zexian", "Shaofeng", "Yulong", "Qingshan", "Donghai", "Changhe", "Weimin", "Jingze", "Xuefeng", "Guangyao", "Zhiyuan"], "female": ["Mei", "Lin", "Xinyi", "Yuhan", "Jing", "Qian", "Yan", "Xue", "Lan", "Hui", "Ting", "Yue", "Shan", "Na", "Ziyi", "Wen", "Xiaoli", "Yuting", "Mengyao", "Shihan", "Jiaqi", "RuoXi", "Wanqing", "Peishan", "Yalin", "Qingxia", "Suyin", "Mingzhu", "Xiaowen", "Lihua", "Yunxi", "Zihan", "Meiling", "Chunhua", "Fangfei", "Jiali", "Shuwan", "Yuxin", "Huimin", "Qianru"], "last": ["Chen", "Zhang", "Liang", "Wang", "Zhao", "Shen", "Gao", "Huang", "Zhou", "Xu", "Sun", "Tang", "Deng", "Fong", "Lin", "Ye", "Li", "Liu", "Yang", "Wu", "Zheng", "Feng", "Chu", "Wei", "Jiang", "Han", "Zhu", "Qin", "You", "He", "Lu", "Shi", "Kong", "Cao", "Yan", "Hua", "Jin", "Tao", "Qi", "Xie", "Zou", "Yu", "Bai", "Shui", "Dou", "Zhai", "Pan", "Ge"]}, "Japan": {"male": ["Haruto", "Kenji", "Ren", "Akira", "Takashi", "Shinji", "Kazuki", "Daiki", "Ryota", "Kaito", "Naoki", "Satoshi", "Hiroshi", "Yuto", "Koji", "Masato", "Taro", "Shigeru", "Fumio", "Shinzo", "Kazuo", "Tetsuya", "Makoto", "Hideki", "Noboru", "Takeshi", "Yosuke", "Hayato", "Sora", "Riku", "Haruki", "Keisuke", "Tomoya", "Shota", "Daisuke", "Kenta", "Masahiko", "Yukio", "Seiji", "Eiji"], "female": ["Yuki", "Haruka", "Aoi", "Sakura", "Sora", "Mina", "Ayaka", "Yui", "Rina", "Hina", "Misaki", "Nanami", "Kaori", "Keiko", "Mei", "Akane", "Yuriko", "Sanae", "Tomoko", "Noriko", "Emi", "Chihiro", "Asuka", "Kanna", "Miyu", "Rio", "Koharu", "Honoka", "Momoka", "Saki", "Nozomi", "Hikari", "Mai", "Natsuki", "Wakana", "Reina", "Shiori", "Kana", "Azusa", "Miori"], "last": ["Takahashi", "Watanabe", "Yamamoto", "Tanaka", "Sato", "Kobayashi", "Nakamura", "Kato", "Yoshida", "Yamada", "Sasaki", "Yamaguchi", "Matsumoto", "Inoue", "Kimura", "Hayashi", "Shimizu", "Yamazaki", "Mori", "Abe", "Ikeda", "Hashimoto", "Ishikawa", "Ogawa", "Goto", "Okada", "Hasegawa", "Murakami", "Kondo", "Saito", "Sakamoto", "Endo", "Aoki", "Fujii", "Nishimura", "Fukuda", "Ota", "Miura", "Fujiwara", "Okamoto", "Matsuda", "Nakagawa", "Nakano", "Harada", "Ono", "Tamura", "Takeuchi", "Kaneko"]}, "Korea": {"male": ["Minjun", "Seojun", "Doyun", "Eunwoo", "Siwoo", "Jiho", "Jimin", "Junseo", "Yujun", "Geonwoo", "Hyunwoo", "Dohyun", "Donghyun", "Joonho", "Taewoo", "Sungmin", "Kyungsoo", "Jaewoo", "Sanghoon", "Youngho", "Byungchul", "Jinwoo", "Seungri", "Minho", "Kangmin", "Taeyang", "Junhyuk", "Seunghyun", "Woojin", "Hojun", "Changmin", "Jaehyun", "Kibum", "Sungjin", "Daejung", "Youngjin", "Insu", "Jongin", "Kwangsoo", "Myungsoo"], "female": ["Seoyeon", "Seoyun", "Jiwoo", "Seohyun", "Minseo", "HaEun", "Hayun", "Yuna", "Jimin", "ChaeWon", "Sua", "Jian", "Soyeon", "Eunji", "Hyejin", "Jiyeon", "Subin", "Yujin", "Nayeon", "Dahyun", "Jisoo", "Jennie", "Chaeyoung", "Sana", "Mina", "Tzuyu", "Yeji", "Ryujin", "Karina", "Winter", "Bora", "Sooyoung", "Yoona", "Taeyeon", "Seulgi", "Irene", "Wendy", "Yeri", "Hwasa", "Solar"], "last": ["Kim", "Lee", "Park", "Choi", "Jung", "Kang", "Cho", "Yoon", "Jang", "Lim", "Han", "Oh", "Seo", "Shin", "Kwon", "Hwang", "Ahn", "Song", "Ryu", "Jeon", "Hong", "Ko", "Moon", "Yang", "Son", "Bae", "Jo", "Baek", "Heo", "Yoo", "Nam", "Sim", "Noh", "Ha", "Kwak", "Sung", "Cha", "Joo", "Woo", "Koo", "Min", "Jin", "Ji", "Eom", "Chae", "Won", "Cheon", "Bang"]}, "SoutheastAsia": {"male": ["Minh", "Huy", "Khang", "Phuc", "Anh", "Tuan", "Duc", "Quang", "Long", "Nam", "Rizky", "Budi", "Agus", "Joko", "Prabowo", "Andi", "Dimas", "Arif", "Wahyu", "Hendra", "Ahmad", "Zulkifli", "Iskandar", "Razak", "Anwar", "Khairul", "Hafiz", "Syafiq", "Azlan", "Farid", "Mateo", "Miguel", "Rafael", "Gabriel", "Alonzo", "Ramon", "Rodrigo", "Emilio", "Carlo", "Paolo", "Aung", "Kyaw", "Zaw", "Min", "Thura", "Hlaing", "Thein", "Win"], "female": ["Linh", "Trang", "Huong", "Thao", "Mai", "Lan", "Phuong", "Ngoc", "Quynh", "Vy", "Siti", "Putri", "Dewi", "Ayu", "Rina", "Nadia", "Kartika", "Lestari", "Wulan", "Indah", "Nurul", "Aisyah", "Farah", "Zara", "Syahirah", "Amira", "Soraya", "Yasmin", "Hana", "Alia", "Maria", "Angela", "Bianca", "Clarissa", "Camille", "Katrina", "Patricia", "Beatriz", "Sofia", "Isabel", "Su", "Aye", "Khin", "Mya", "Nandar", "Thiri", "May", "Phyu"], "last": ["Nguyen", "Tran", "Le", "Pham", "Hoang", "Huynh", "Phan", "Vu", "Vo", "Dang", "Bui", "Do", "Ho", "Ngo", "Duong", "Ly", "Truong", "Dinh", "Santoso", "Wijaya", "Kusuma", "Saputra", "Hidayat", "Pratama", "Nugroho", "Setiawan", "Suryadi", "Siregar", "Nasution", "Salim", "Halim", "Rahman", "Abdullah", "Ibrahim", "Ismail", "Othman", "Razali", "Hashim", "Santos", "Reyes", "Cruz", "Bautista", "Ocampo", "Garcia", "Mendoza", "Aquino", "Marcos", "Ramos", "Villanueva", "Castillo", "Lim", "Tan", "Ong", "Goh", "Chua", "Teo"]}, "IndoPacific": {"male": ["Arjun", "Vikram", "Rohan", "Dev", "Karan", "Aditya", "Siddharth", "Rajesh", "Pranav", "Nikhil", "Surya", "Kabir", "Anand", "Vivek", "Gaurav", "Ishaan", "Aarav", "Vihaan", "Reyansh", "dhruv", "Harsh", "Manish", "Sanjay", "Ajay", "Deepak", "Narendra", "Amit", "Suresh", "Ramesh", "Ashok", "Tariq", "Bilal", "Zain", "Hamza", "Usman", "Ali", "Hassan", "Hussain", "Shehbaz", "Imran", "Fawad", "Asim", "Qamar", "Raheel", "Shahid", "Salman", "Kamran", "Adnan"], "female": ["Ananya", "Priya", "Meera", "Kavya", "Nisha", "Divya", "Aditi", "Riya", "Pooja", "Neha", "Shreya", "Tanvi", "Kriti", "Diya", "Tara", "Sanya", "Aishwarya", "Deepika", "Nandini", "Roshni", "Swati", "Sunita", "Anita", "Rekha", "Lakshmi", "Saraswati", "Padma", "Indira", "Sonia", "Smriti", "Ayesha", "Fatima", "Zainab", "Maryam", "Sana", "Hira", "Mahira", "Sajal", "Hania", "Iqra", "Mehwish", "Saba", "Noor", "Amna", "Benazir", "Asma", "Malala", "Nadia"], "last": ["Sharma", "Rathore", "Verma", "Kulkarni", "Chauhan", "Mehta", "Nair", "Sen", "Patel", "Reddy", "Kapoor", "Joshi", "Bose", "Malhotra", "Deshmukh", "Iyer", "Subramanian", "Chatterjee", "Mukherjee", "Banerjee", "Ganguly", "Rao", "Naidu", "Gowda", "Shetty", "Menon", "Pillai", "Kurup", "Singh", "Kaur", "Gill", "Sandhu", "Bajwa", "Cheema", "Khan", "Ahmed", "Qureshi", "Malik", "Chaudhry", "Sheikh", "Butt", "Raza", "Syed", "Mirza", "Bhatti", "Abbasi", "Javed", "Iqbal"]}, "MiddleEast": {"male": ["Tariq", "Zayd", "Omar", "Khalid", "Karim", "Rashid", "Faris", "Nasser", "Samir", "Ibrahim", "Yusuf", "Amir", "Salim", "Malik", "Hassan", "Faisal", "Mohammed", "Abdullah", "Salman", "Zayed", "Tamim", "Nawaf", "Haitham", "Mustafa", "Mehmet", "Ahmet", "Kemal", "Hakan", "Burak", "Emre", "Selim", "Darius", "Kourosh", "Reza", "Hossein", "Ali", "Javad", "Saeed", "Ebrahim", "Masoud", "Avi", "Eitan", "Noam", "Yonatan", "Ido", "Yoav", "Benny", "Gadi", "Nadav", "Oren"], "female": ["Layla", "Yasmin", "Noor", "Amira", "Salma", "Zahara", "Dalia", "Mariam", "Rania", "Farah", "Soraya", "Lina", "Huda", "Nadia", "Samar", "Jana", "Reem", "Latifa", "Moza", "lubna", "Elif", "Zeynep", "Defne", "Azra", "Asli", "Merve", "Ebru", "Pinar", "Shirin", "Parisa", "Nazanin", "Taraneh", "Golshifteh", "Mahnaz", "Noa", "Tamar", "Maya", "Yael", "Shira", "Talia", "Michal", "Ayelet", "Gal", "Roni", "Adi", "Lior", "Eden", "dana"], "last": ["Al-Mansoor", "Al-Harbi", "Haddad", "Khoury", "Al-Sayed", "Nasser", "Qureshi", "Zaki", "Al-Farsi", "Bakr", "Darwish", "Suleiman", "Hashimi", "Ghanem", "Najjar", "Abbas", "Al-Saud", "Al-Nahyan", "Al-Maktoum", "Al-Thani", "Al-Sabah", "Al-Otaibi", "Al-Ghamdi", "Al-Zahrani", "Al-Qahtani", "Yilmaz", "Kaya", "Demir", "Celik", "Sahin", "Yildiz", "Ozturk", "Aydin", "Ozdemir", "Arslan", "Hosseini", "Mohammadi", "Karimi", "Rezaei", "Moradi", "Tehrani", "Shirazi", "Cohen", "Levi", "Mizrahi", "Peretz", "Biton", "Dahan", "Avraham", "Friedman"]}, "Europe": {"male": ["Arthur", "Henrik", "Laurent", "Matteo", "Lukas", "Sebastian", "Olivier", "Felix", "Maximilian", "Hugo", "Stefan", "Alistair", "Leon", "Victor", "Emil", "Antoine", "Julien", "Thibault", "Guillaume", "Benoit", "Friedrich", "Wolfgang", "Johannes", "Matthias", "Moritz", "Lorenzo", "Alessandro", "Marco", "Giuseppe", "Andrea", "Jakub", "Mateusz", "Kacper", "Piotr", "Pawel", "Alejandro", "Javier", "Carlos", "Fernando", "Alvaro", "Edward", "George", "Rupert", "Nigel", "kieran", "Pieter", "Willem", "Anders", "Magnus", "Mikkel"], "female": ["Charlotte", "Elise", "Freja", "Camille", "Sofia", "Klara", "Amelie", "Astrid", "Helena", "Beatrice", "Margaux", "Ingrid", "Giulia", "Leonie", "Nora", "Eva", "Chloé", "Manon", "Juliette", "Céline", "Hannah", "Johanna", "Katharina", "Annalena", "Ursula", "Chiara", "Francesca", "Giorgia", "Elena", "Alessia", "Zuzanna", "Maja", "Katarzyna", "Agnieszka", "Magdalena", "Lucia", "Paula", "Carmen", "Elena", "Alba", "Eleanor", "Imogen", "Fiona", "Siobhan", "Annika", "Linnea", "Saskia", "Fleur", "Maja", "Katri"], "last": ["Lindqvist", "Beaumont", "Von Berg", "Moreau", "Keller", "Vandenberg", "Falk", "Rousseau", "Fontaine", "Richter", "Castellano", "Asquith", "Bauer", "Delacroix", "Sorensen", "Vermeer", "Dubois", "Lefevre", "Laurent", "Mercier", "Schmidt", "Schneider", "Fischer", "Weber", "Meyer", "Wagner", "Becker", "Schulz", "Rossi", "Russo", "Ferrari", "Esposito", "Bianchi", "Romano", "Colombo", "Nowak", "Kowalski", "Wisniewski", "Wojcik", "Kaminski", "Lewandowski", "Zielinski", "Garcia", "Fernandez", "Gonzalez", "Rodriguez", "Lopez", "Martinez", "Sanchez", "Cavendish"]}, "Eurasia": {"male": ["Dmitri", "Alexei", "Mikhail", "Nikolai", "Sergei", "Viktor", "Pavel", "Andrei", "Konstantin", "Ilya", "Yuri", "Maxim", "Anton", "Grigori", "Oleg", "Roman", "Vladimir", "Boris", "Evgeni", "Anatoli", "Valeri", "Gennadi", "Arkadi", "Stanislav", "Vyacheslav", "Ruslan", "Timur", "Denis", "Kirill", "Artyom", "Daniil", "Egor", "Matvei", "Gleb", "Yaroslav", "Svyatoslav", "Vadim", "Leonid", "Pyotr", "Fyodor"], "female": ["Anastasia", "Ekaterina", "Natalia", "Elena", "Olga", "Tatiana", "Irina", "Svetlana", "Daria", "Marina", "Polina", "Ksenia", "Yulia", "Vera", "Alina", "Nadia", "Maria", "Anna", "Sofia", "Viktoria", "Elizaveta", "Valeria", "Milana", "Veronika", "Alisa", "Margarita", "Diana", "Oksana", "Galina", "Lyudmila", "Tamara", "Larisa", "Zoya", "Valentina", "Nina", "Inna", "Alla", "Yana", "Karina", "Evgenia"], "last": ["Volkov", "Sokolov", "Morozov", "Lebedev", "Kozlov", "Novikov", "Orlov", "Kuznetsov", "Voronov", "Rostov", "Makarov", "Zaitsev", "Pavlov", "Golubev", "Tarasov", "Belov", "Ivanov", "Smirnov", "Popov", "Vasiliev", "Petrov", "Mikhailov", "Fedorov", "vinogradov", "Bogdanov", "Vorobyov", "Filippov", "Markov", "Gusev", "Titov", "Kuzmin", "Baranov", "Kulikov", "Alekseev", "Stepanov", "Yakovlev", "Sorokin", "Sergeev", "Romanov", "Zakharov", "Borisov", "Korolev", "Ponomarev", "Grigoriev", "Lazarev", "Medvedev", "Ershov", "Nikitin"]}, "NorthAmerica": {"male": ["Marcus", "Alexander", "Julian", "Nathaniel", "Benjamin", "Samuel", "Daniel", "Christopher", "William", "Ethan", "Lucas", "Henry", "Owen", "Caleb", "Ryan", "Adrian", "Jonathan", "Matthew", "David", "Joseph", "Andrew", "Jackson", "Logan", "Carter", "Wyatt", "Grayson", "Harrison", "Connor", "landon", "Colton", "Hunter", "Preston", "Spencer", "Garrett", "Grant", "Brendan", "Devin", "Trevor", "Bryce", "Nolan"], "female": ["Evelyn", "Claire", "Victoria", "Hannah", "Natalie", "Samantha", "Audrey", "Caroline", "Elena", "Maya", "Lydia", "Grace", "Chloe", "Abigail", "Zoe", "Rachel", "Olivia", "Emma", "Charlotte", "Amelia", "Sophia", "Isabella", "Mila", "Aria", "Scarlett", "Penelope", "Layla", "Nora", "Madison", "Eleanor", "Savannah", "Brooklyn", "kennedy", "Peyton", "Paige", "Morgan", "Lauren", "Allison", "Haley", "Mackenzie"], "last": ["Vance", "Sterling", "Mercer", "Callahan", "Thorne", "Kensington", "Sinclair", "Harlow", "Caldwell", "Donovan", "Prescott", "Langley", "Harrington", "Albright", "Dalton", "Fletcher", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin", "Thompson", "White", "Harris", "Clark", "Lewis", "Robinson", "Walker", "Hall", "Young", "Allen", "King", "Wright", "Scott", "Green", "Baker", "Adams", "Nelson", "Carter", "Mitchell", "Roberts", "Turner", "Phillips", "Campbell", "Parker", "Evans", "Edwards"]}, "LatinAmerica": {"male": ["Mateo", "Santiago", "Matías", "Sebastián", "Benjamín", "Martín", "Nicolás", "Alejandro", "Diego", "Samuel", "Joaquín", "Tomás", "Lucas", "Gabriel", "Emiliano", "Rodrigo", "Leonardo", "Thiago", "Rafael", "Gustavo", "Henrique", "Pedro", "Guilherme", "Enzo", "Murilo", "Felipe", "Vinicius", "Caio", "Bruno", "Eduardo", "Esteban", "Facundo", "Ignacio", "Agustín", "Lautaro", "Gonzalo", "Ramiro", "Patricio", "Mauricio", "Arturo"], "female": ["Sofía", "Valentina", "Isabella", "Camila", "Mariana", "Lucía", "Victoria", "Martina", "Catalina", "Julieta", "Renata", "Ximena", "Valeria", "Regina", "Daniela", "Fernanda", "Paulina", "Natalia", "Alejandra", "Gabriela", "Alice", "Helena", "Laura", "Manuela", "Beatriz", "Larissa", "Letícia", "Amanda", "Bruna", "Carolina", "Florencia", "Agustina", "Micaela", "Milagros", "Rocío", "Pilar", "Candelaria", "Josefina", "macarena", "Paloma"], "last": ["Hernández", "García", "Martínez", "López", "González", "Pérez", "Rodríguez", "Sánchez", "Ramírez", "Cruz", "Flores", "Gómez", "Morales", "Vázquez", "Jiménez", "Reyes", "Díaz", "Torres", "Gutiérrez", "Ruiz", "Silva", "Santos", "Oliveira", "Souza", "Rodrigues", "Ferreira", "Alves", "Pereira", "Lima", "Gomes", "Costa", "Ribeiro", "Martins", "Carvalho", "Almeida", "Melo", "Barbosa", "Cardoso", "Rocha", "Dias", "Monteiro", "Mendes", "Romero", "Sosa", "Álvarez", "Benítez", "Acosta", "Medina"]}, "Africa": {"male": ["Chinedu", "Oluwaseun", "Adebayo", "Emeka", "Babatunde", "Tunde", "Kelechi", "Ibrahim", "Musa", "Abubakar", "Thabo", "Sipho", "Mandla", "Bongani", "Sibusiso", "Lunga", "Pieter", "Johan", "Kobus", "Charl", "Abebe", "Dawit", "Tewodros", "Yohannes", "Solomon", "Haile", "Girma", "Bekele", "Tamirat", "Kenenisa", "Kwame", "Kofi", "Kojo", "Tariq", "Mahmoud", "Mostafa", "Tarek", "Hossam", "Sherif", "Khaled"], "female": ["Ngozi", "Chiamaka", "Amina", "Zainab", "Funmilayo", "Yemi", "Tiwa", "Adaeze", "Chioma", "Halima", "Naledi", "Zanele", "Thandiwe", "Nomvula", "Busisiwe", "Lerato", "Annelize", "Marlene", "Liezl", "Chantal", "Tigist", "Selamawit", "Hiwot", "Meron", "Liya", "Bethlehem", "Aster", "Tiruwork", "Almaz", "Meseret", "Ama", "Akosua", "Abena", "Fatma", "Aya", "Salma", "Nour", "Habiba", "Yasmine", "Farida"], "last": ["Okafor", "Adeyemi", "Ogunleye", "Balogun", "Eze", "Nwosu", "Okeke", "Afolabi", "Bello", "Danjuma", "Ndlovu", "Nkosi", "Dlamini", "Khumalo", "Mokoena", "Mahlangu", "Sithole", "Van Der Merwe", "Botha", "Pretorius", "De Villiers", "Tadesse", "kebede", "Tesfaye", "Getachew", "Alemu", "Girma", "hailu", "Worku", "Mekonnen", "Mensah", "Owusu", "Boateng", "El-Masry", "Hassan", "Ibrahim", "Soliman", "Mansour", "Radwan", "Shafik", "Abdel-Nasser", "Sadat", "Mubarak", "Zewail", "Ghogomu", "Mbeki", "Ramaphosa", "Obasanjo"]}, "Oceania": {"male": ["Marcus", "Alexander", "Julian", "Nathaniel", "Benjamin", "Samuel", "Daniel", "Christopher", "William", "Ethan", "Lucas", "Henry", "Owen", "Caleb", "Ryan", "Adrian", "Jonathan", "Matthew", "David", "Joseph", "Andrew", "Jackson", "Logan", "Carter", "Wyatt", "Grayson", "Harrison", "Connor", "landon", "Colton", "Hunter", "Preston", "Spencer", "Garrett", "Grant", "Brendan", "Devin", "Trevor", "Bryce", "Nolan"], "female": ["Evelyn", "Claire", "Victoria", "Hannah", "Natalie", "Samantha", "Audrey", "Caroline", "Elena", "Maya", "Lydia", "Grace", "Chloe", "Abigail", "Zoe", "Rachel", "Olivia", "Emma", "Charlotte", "Amelia", "Sophia", "Isabella", "Mila", "Aria", "Scarlett", "Penelope", "Layla", "Nora", "Madison", "Eleanor", "Savannah", "Brooklyn", "kennedy", "Peyton", "Paige", "Morgan", "Lauren", "Allison", "Haley", "Mackenzie"], "last": ["Vance", "Sterling", "Mercer", "Callahan", "Thorne", "Kensington", "Sinclair", "Harlow", "Caldwell", "Donovan", "Prescott", "Langley", "Harrington", "Albright", "Dalton", "Fletcher", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin", "Thompson", "White", "Harris", "Clark", "Lewis", "Robinson", "Walker", "Hall", "Young", "Allen", "King", "Wright", "Scott", "Green", "Baker", "Adams", "Nelson", "Carter", "Mitchell", "Roberts", "Turner", "Phillips", "Campbell", "Parker", "Evans", "Edwards"]}};
  Object.keys(EXPANDED_NAME_POOLS_V170).forEach((regKey) => {
    NAME_POOLS[regKey] = EXPANDED_NAME_POOLS_V170[regKey];
  });

  Object.assign(ACADEMIES_BY_REGION, {
    Korea: ['Korea Military Academy (KMA)', 'Republic of Korea Naval Academy', 'Seoul National University (SNU)', 'KAIST Defense & AI Institute'],
    SoutheastAsia: ['Vietnam National Defense Academy', 'Indonesian Military Academy (Akmil Magelang)', 'Philippine Military Academy (Baguio)', 'National Defence University of Malaysia', 'SAFTI Military Institute Singapore', 'National University of Singapore (NUS)'],
    LatinAmerica: ['Heroico Colegio Militar Mexico', 'Academia Militar das Agulhas Negras (Brazil)', 'Colegio Militar de la Nación (Argentina)', 'UNAM & Tecnológico de Monterrey', 'Universidade de São Paulo (USP)'],
    Africa: ['South African Military Academy (Saldanha)', 'Nigerian Defence Academy (Kaduna)', 'Ethiopian Military Academy (Holeta)', 'Cairo Military Academy & Nasser Higher Military Academy', 'University of Cape Town'],
    Oceania: ['Australian Defence Force Academy (ADFA Canberra)', 'Royal Military College Duntroon', 'Australian National University (ANU)']
  });

  // Expanded Equipment Variants (Air, Naval, Ground/Armor, Logistics)
  const EXTRA_EQUIPMENT_V170 = {
    tanks: {
      K2_BlackPanther: { id: 'K2_BlackPanther', name: 'K2 Black Panther MBT', category: 'tanks', variantType: 'MBT', origin: 'KR', speed: 70, armor: 94, firepower: 95, accuracy: 96, reliability: 93, rangeKm: 450, agility: 92, costM: 8.8, productionTimeDays: 45, fuelUse: 2.3, ammoUse: 2.2, maintNeed: 2.1, logisticsBurden: 2.2, techLevel: 92 },
      VT4_MBT: { id: 'VT4_MBT', name: 'VT-4 / Oplot-T Main Battle Tank', category: 'tanks', variantType: 'MBT', origin: 'CN', speed: 70, armor: 89, firepower: 91, accuracy: 90, reliability: 89, rangeKm: 500, agility: 87, costM: 5.8, productionTimeDays: 38, fuelUse: 2.2, ammoUse: 2.0, maintNeed: 1.9, logisticsBurden: 2.0, techLevel: 86 },
      Merkava_Mk4: { id: 'Merkava_Mk4', name: 'Merkava Mk 4M Barak (Trophy APS)', category: 'tanks', variantType: 'MBT', origin: 'IL', speed: 64, armor: 98, firepower: 94, accuracy: 95, reliability: 92, rangeKm: 500, agility: 85, costM: 9.2, productionTimeDays: 48, fuelUse: 2.7, ammoUse: 2.2, maintNeed: 2.4, logisticsBurden: 2.5, techLevel: 94 },
      Challenger3: { id: 'Challenger3', name: 'Challenger 3 / Leclerc XLR MBT', category: 'tanks', variantType: 'MBT', origin: 'GB', speed: 62, armor: 97, firepower: 95, accuracy: 94, reliability: 90, rangeKm: 450, agility: 83, costM: 10.2, productionTimeDays: 50, fuelUse: 2.8, ammoUse: 2.3, maintNeed: 2.5, logisticsBurden: 2.6, techLevel: 91 }
    },
    apcs: {
      CV90_IFV: { id: 'CV90_IFV', name: 'BAE CV9040 / Borsuk IFV', category: 'apcs', variantType: 'IFV', origin: 'EU', speed: 70, armor: 79, firepower: 83, accuracy: 91, reliability: 93, rangeKm: 600, costM: 5.2, productionTimeDays: 30, fuelUse: 1.4, ammoUse: 1.5, maintNeed: 1.4, logisticsBurden: 1.5, techLevel: 89 },
      BMP3M: { id: 'BMP3M', name: 'BMP-3M / Kurganets-25 IFV', category: 'apcs', variantType: 'IFV', origin: 'RU', speed: 72, armor: 68, firepower: 84, accuracy: 84, reliability: 86, rangeKm: 600, costM: 2.8, productionTimeDays: 24, fuelUse: 1.3, ammoUse: 1.6, maintNeed: 1.3, logisticsBurden: 1.4, techLevel: 81 },
      Stryker_ICV: { id: 'Stryker_ICV', name: 'M1126 Stryker / LAV-6.0 8x8 APC', category: 'apcs', variantType: 'APC', origin: 'US', speed: 95, armor: 66, firepower: 72, accuracy: 88, reliability: 94, rangeKm: 530, costM: 3.4, productionTimeDays: 22, fuelUse: 1.1, ammoUse: 1.1, maintNeed: 1.1, logisticsBurden: 1.2, techLevel: 86 },
      BTR3E1_FirstWin: { id: 'BTR3E1_FirstWin', name: 'Chaiseri First Win 4x4 / BTR-3E1 APC', category: 'apcs', variantType: 'APC', origin: 'TH', speed: 100, armor: 64, firepower: 70, accuracy: 86, reliability: 92, rangeKm: 650, costM: 1.8, productionTimeDays: 18, fuelUse: 0.9, ammoUse: 1.0, maintNeed: 0.9, logisticsBurden: 1.0, techLevel: 82 },
      Ajax_Recon: { id: 'Ajax_Recon', name: 'EBRC Jaguar / Ajax Armored Recon', category: 'apcs', variantType: 'Recon Vehicle', origin: 'FR', speed: 90, armor: 70, firepower: 80, accuracy: 94, reliability: 89, rangeKm: 800, costM: 4.6, productionTimeDays: 28, fuelUse: 1.1, ammoUse: 1.2, maintNeed: 1.3, logisticsBurden: 1.2, techLevel: 90 },
      M1150_AssaultBreacher: { id: 'M1150_AssaultBreacher', name: 'M1150 Assault Breacher / IMR-3 Engineer Vehicle', category: 'apcs', variantType: 'Engineering Vehicle', origin: 'US', speed: 60, armor: 88, firepower: 65, accuracy: 85, reliability: 90, rangeKm: 400, costM: 6.2, productionTimeDays: 35, fuelUse: 2.4, ammoUse: 1.4, maintNeed: 2.0, logisticsBurden: 2.1, techLevel: 87 }
    },
    artillery: {
      K9_Thunder: { id: 'K9_Thunder', name: 'K9A1/A2 Thunder 155mm SPG', category: 'artillery', variantType: 'SP Artillery', origin: 'KR', speed: 67, armor: 58, firepower: 91, accuracy: 93, reliability: 95, rangeKm: 54, costM: 4.2, productionTimeDays: 26, fuelUse: 1.3, ammoUse: 2.4, maintNeed: 1.2, logisticsBurden: 1.6, techLevel: 90 },
      PzH2000: { id: 'PzH2000', name: 'Panzerhaubitze 2000 / RCH 155 SPG', category: 'artillery', variantType: 'SP Artillery', origin: 'DE', speed: 62, armor: 60, firepower: 93, accuracy: 96, reliability: 90, rangeKm: 67, costM: 5.6, productionTimeDays: 32, fuelUse: 1.5, ammoUse: 2.5, maintNeed: 1.6, logisticsBurden: 1.8, techLevel: 93 },
      PHL191_MLRS: { id: 'PHL191_MLRS', name: 'PHL-191 / DTI-1G Modular Long-Range MLRS', category: 'artillery', variantType: 'MLRS', origin: 'CN', speed: 80, armor: 46, firepower: 96, accuracy: 93, reliability: 91, rangeKm: 350, costM: 6.2, productionTimeDays: 34, fuelUse: 1.4, ammoUse: 3.0, maintNeed: 1.5, logisticsBurden: 2.0, techLevel: 91 },
      Chunmoo_K239: { id: 'Chunmoo_K239', name: 'K239 Chunmoo / Homar-K Precision MLRS', category: 'artillery', variantType: 'MLRS', origin: 'KR', speed: 80, armor: 48, firepower: 95, accuracy: 94, reliability: 94, rangeKm: 290, costM: 5.9, productionTimeDays: 30, fuelUse: 1.3, ammoUse: 2.8, maintNeed: 1.4, logisticsBurden: 1.9, techLevel: 91 }
    },
    airDefense: {
      IronDome_DavidSling: { id: 'IronDome_DavidSling', name: 'David’s Sling / Iron Dome Multi-Layer SAM', category: 'airDefense', variantType: 'Air Defense', origin: 'IL', intercept: 97, accuracy: 98, reliability: 96, rangeKm: 180, costM: 13.5, productionTimeDays: 42, fuelUse: 0.9, ammoUse: 2.5, maintNeed: 1.9, logisticsBurden: 1.8, techLevel: 96 },
      KM_SAM: { id: 'KM_SAM', name: 'Cheongung-II KM-SAM / SAMP/T NG', category: 'airDefense', variantType: 'Air Defense', origin: 'KR', intercept: 93, accuracy: 94, reliability: 94, rangeKm: 120, costM: 10.2, productionTimeDays: 36, fuelUse: 0.9, ammoUse: 2.1, maintNeed: 1.5, logisticsBurden: 1.6, techLevel: 92 }
    },
    aircraft: {
      JAS39_GripenE: { id: 'JAS39_GripenE', name: 'JAS 39E/F Gripen (RTAF/Swedish Multirole)', category: 'aircraft', role: 'multirole', variantType: 'Multirole Fighter', carrierCapable: false, speed: 2460, rangeKm: 3200, attack: 89, defense: 90, accuracy: 93, reliability: 96, airfieldReq: 1, costM: 68, productionTimeDays: 55, fuelUse: 2.9, ammoUse: 2.4, maintNeed: 2.1, logisticsBurden: 2.0, techLevel: 91 },
      F16V_Viper: { id: 'F16V_Viper', name: 'F-16V Block 70/72 Viper', category: 'aircraft', role: 'multirole', variantType: 'Multirole Fighter', carrierCapable: false, speed: 2120, rangeKm: 2900, attack: 86, defense: 85, accuracy: 91, reliability: 94, airfieldReq: 1, costM: 63, productionTimeDays: 50, fuelUse: 3.1, ammoUse: 2.3, maintNeed: 2.3, logisticsBurden: 2.2, techLevel: 88 },
      J10C_VigorousDragon: { id: 'J10C_VigorousDragon', name: 'Chengdu J-10C / JF-17 Block III Multirole', category: 'aircraft', role: 'multirole', variantType: 'Multirole Fighter', carrierCapable: false, speed: 2200, rangeKm: 2600, attack: 85, defense: 85, accuracy: 89, reliability: 91, airfieldReq: 1, costM: 52, productionTimeDays: 45, fuelUse: 3.0, ammoUse: 2.2, maintNeed: 2.2, logisticsBurden: 2.1, techLevel: 87 },
      Eurofighter_Typhoon: { id: 'Eurofighter_Typhoon', name: 'Eurofighter Typhoon Tranche 4', category: 'aircraft', role: 'air_superiority', variantType: 'Fighter', carrierCapable: false, speed: 2495, rangeKm: 2900, attack: 90, defense: 92, accuracy: 93, reliability: 91, airfieldReq: 2, costM: 86, productionTimeDays: 60, fuelUse: 3.9, ammoUse: 2.6, maintNeed: 3.1, logisticsBurden: 2.8, techLevel: 92 },
      KF21_Boramae: { id: 'KF21_Boramae', name: 'KAI KF-21 Boramae 4.5+ Gen Fighter', category: 'aircraft', role: 'multirole', variantType: 'Fighter', carrierCapable: false, speed: 2220, rangeKm: 2800, attack: 91, defense: 91, accuracy: 93, reliability: 93, airfieldReq: 2, costM: 74, productionTimeDays: 54, fuelUse: 3.5, ammoUse: 2.5, maintNeed: 2.6, logisticsBurden: 2.4, techLevel: 92 },
      MiG31BM_Foxhound: { id: 'MiG31BM_Foxhound', name: 'MiG-31BM Foxhound High-Altitude Interceptor', category: 'aircraft', role: 'interceptor', variantType: 'Interceptor', carrierCapable: false, speed: 3000, rangeKm: 3000, attack: 88, defense: 87, accuracy: 89, reliability: 86, airfieldReq: 2, costM: 64, productionTimeDays: 52, fuelUse: 5.2, ammoUse: 2.8, maintNeed: 3.6, logisticsBurden: 3.2, techLevel: 86 },
      F15EX_EagleII: { id: 'F15EX_EagleII', name: 'F-15EX Eagle II / Su-34M Strike Fighter', category: 'aircraft', role: 'strike_fighter', variantType: 'Strike Fighter', carrierCapable: false, speed: 2650, rangeKm: 3900, attack: 95, defense: 88, accuracy: 94, reliability: 92, airfieldReq: 2, costM: 89, productionTimeDays: 58, fuelUse: 4.8, ammoUse: 3.4, maintNeed: 3.3, logisticsBurden: 3.0, techLevel: 92 },
      H20_StealthBomber: { id: 'H20_StealthBomber', name: 'Xian H-20 / Tu-160M Strategic Bomber', category: 'aircraft', role: 'strategic_bomber', variantType: 'Bomber', carrierCapable: false, speed: 1150, rangeKm: 8500, attack: 97, defense: 86, accuracy: 94, reliability: 89, airfieldReq: 3, costM: 260, productionTimeDays: 95, fuelUse: 7.8, ammoUse: 5.0, maintNeed: 5.4, logisticsBurden: 5.0, techLevel: 94 },
      Y20_Kunpeng: { id: 'Y20_Kunpeng', name: 'Xian Y-20B / Airbus A400M Strategic Airlifter', category: 'aircraft', role: 'transport', variantType: 'Transport', carrierCapable: false, speed: 800, rangeKm: 7800, attack: 10, defense: 68, accuracy: 88, reliability: 93, airfieldReq: 2, costM: 165, productionTimeDays: 65, fuelUse: 4.6, ammoUse: 0.2, maintNeed: 2.8, logisticsBurden: 2.5, techLevel: 89 },
      KJ500_AEW: { id: 'KJ500_AEW', name: 'KJ-500 / Saab GlobalEye AEW&C', category: 'aircraft', role: 'carrier_awacs', variantType: 'AEW&C', carrierCapable: false, speed: 680, rangeKm: 5500, attack: 20, defense: 78, recon: 98, accuracy: 96, reliability: 94, airfieldReq: 2, costM: 135, productionTimeDays: 65, fuelUse: 3.2, ammoUse: 0.3, maintNeed: 3.0, logisticsBurden: 2.6, techLevel: 93 },
      TB2_Bayraktar: { id: 'TB2_Bayraktar', name: 'Bayraktar Akıncı / TB2 / Wing Loong III UCAV', category: 'aircraft', role: 'recon', variantType: 'Reconnaissance', carrierCapable: false, speed: 360, rangeKm: 6000, attack: 74, defense: 62, recon: 95, accuracy: 92, reliability: 93, airfieldReq: 1, costM: 28, productionTimeDays: 22, fuelUse: 0.9, ammoUse: 1.4, maintNeed: 1.1, logisticsBurden: 1.0, techLevel: 88 },
      UH60M_BlackHawk: { id: 'UH60M_BlackHawk', name: 'UH-60M Black Hawk / Z-20 Utility Helicopter', category: 'aircraft', role: 'helicopter', variantType: 'Utility Helicopter', carrierCapable: true, speed: 295, rangeKm: 590, attack: 52, defense: 70, accuracy: 86, reliability: 94, airfieldReq: 1, costM: 32, productionTimeDays: 28, fuelUse: 1.4, ammoUse: 0.8, maintNeed: 1.5, logisticsBurden: 1.4, techLevel: 86 }
    },
    ships: {
      CVL_Izumo: { id: 'CVL_Izumo', name: 'JS Izumo / JS Kaga / TCG Anadolu Light Carrier (CVL)', category: 'ships', role: 'carrier', variantType: 'Light Carrier', deckCapacity: 32, defense: 83, attack: 84, accuracy: 91, reliability: 93, costM: 4200, productionTimeDays: 140, fuelUse: 11, ammoUse: 8, maintNeed: 14, logisticsBurden: 13, techLevel: 90 },
      CG_Kirov: { id: 'CG_Kirov', name: 'Admiral Nakhimov / Ticonderoga Guided Missile Cruiser (CG)', category: 'ships', role: 'escort_cg', variantType: 'Cruiser', antiAir: 94, antiShip: 97, asw: 86, accuracy: 93, reliability: 89, costM: 2400, productionTimeDays: 110, fuelUse: 7.5, ammoUse: 7.0, maintNeed: 9.5, logisticsBurden: 9.0, techLevel: 90 },
      DDG_Sejong: { id: 'DDG_Sejong', name: 'Sejong the Great / Type 052D Aegis Destroyer (DDG)', category: 'ships', role: 'escort_ddg', variantType: 'Destroyer', antiAir: 95, antiShip: 92, asw: 90, accuracy: 95, reliability: 94, costM: 1850, productionTimeDays: 95, fuelUse: 5.8, ammoUse: 6.0, maintNeed: 7.5, logisticsBurden: 7.2, techLevel: 93 },
      FFG_FREMM: { id: 'FFG_FREMM', name: 'FREMM / Admiral Gorshkov / Mogami Stealth Frigate (FFG)', category: 'ships', role: 'frigate', variantType: 'Frigate', antiAir: 88, antiShip: 90, asw: 92, accuracy: 93, reliability: 94, costM: 1100, productionTimeDays: 75, fuelUse: 4.2, ammoUse: 4.5, maintNeed: 5.5, logisticsBurden: 5.2, techLevel: 91 },
      FSG_Visby: { id: 'FSG_Visby', name: 'Visby / Gowind / Ada-Class Stealth Corvette (FSG)', category: 'ships', role: 'corvette', variantType: 'Corvette', antiAir: 78, antiShip: 84, asw: 85, accuracy: 90, reliability: 93, costM: 580, productionTimeDays: 50, fuelUse: 2.6, ammoUse: 3.0, maintNeed: 3.5, logisticsBurden: 3.2, techLevel: 88 },
      LPD_Chang: { id: 'LPD_Chang', name: 'San Antonio / Type 071E (HTMS Chang) Landing Ship (LPD)', category: 'ships', role: 'amphibious', variantType: 'Landing Ship', deckCapacity: 8, defense: 76, attack: 72, accuracy: 86, reliability: 92, costM: 1450, productionTimeDays: 80, fuelUse: 5.0, ammoUse: 3.5, maintNeed: 6.0, logisticsBurden: 6.0, techLevel: 86 },
      SSK_Soryu: { id: 'SSK_Soryu', name: 'Taigei / Type 039C / Type 214 AIP Attack Submarine (SSK)', category: 'ships', role: 'submarine', variantType: 'Submarine', antiAir: 10, antiShip: 93, asw: 94, accuracy: 94, reliability: 94, costM: 1650, productionTimeDays: 85, fuelUse: 2.0, ammoUse: 4.5, maintNeed: 6.5, logisticsBurden: 5.0, techLevel: 92 },
      OPV_Krabi: { id: 'OPV_Krabi', name: 'HTMS Krabi / River-Class Offshore Patrol Vessel (OPV)', category: 'ships', role: 'patrol', variantType: 'Patrol Ship', antiAir: 62, antiShip: 68, asw: 65, accuracy: 84, reliability: 95, costM: 240, productionTimeDays: 35, fuelUse: 1.5, ammoUse: 1.5, maintNeed: 2.0, logisticsBurden: 1.8, techLevel: 82 }
    }
  };

  Object.keys(EXTRA_EQUIPMENT_V170).forEach((cat) => {
    if (!EQUIPMENT_CATALOG[cat]) EQUIPMENT_CATALOG[cat] = {};
    Object.assign(EQUIPMENT_CATALOG[cat], EXTRA_EQUIPMENT_V170[cat]);
  });

  // Enrich all existing equipment models with standardized v1.7.0 stats (reliability, accuracy, productionTimeDays, ammoUse, logisticsBurden, techLevel, variantType)
  Object.keys(EQUIPMENT_CATALOG).forEach((cat) => {
    Object.values(EQUIPMENT_CATALOG[cat]).forEach((m) => {
      if (m.reliability === undefined) m.reliability = 90;
      if (m.accuracy === undefined) m.accuracy = m.firepower || m.attack || m.intercept || 88;
      if (m.productionTimeDays === undefined) m.productionTimeDays = cat === 'ships' ? 110 : cat === 'aircraft' ? 55 : 28;
      if (m.fuelUse === undefined) m.fuelUse = 1.5;
      if (m.ammoUse === undefined) m.ammoUse = cat === 'logistics' ? 0.1 : 2.0;
      if (m.maintNeed === undefined) m.maintNeed = 1.8;
      if (m.logisticsBurden === undefined) m.logisticsBurden = +((m.fuelUse + m.maintNeed) * 0.5).toFixed(1);
      if (m.techLevel === undefined) m.techLevel = 88;
      if (!m.variantType) {
        if (cat === 'tanks') m.variantType = 'MBT';
        else if (cat === 'apcs') m.variantType = m.id.includes('BTR') ? 'APC' : 'IFV';
        else if (cat === 'artillery') m.variantType = m.id.includes('HIMARS') || m.id.includes('Iskander') ? 'MLRS' : 'SP Artillery';
        else if (cat === 'airDefense') m.variantType = 'Air Defense';
        else if (cat === 'aircraft') {
          if (m.role === 'strategic_bomber') m.variantType = 'Bomber';
          else if (m.role === 'carrier_awacs') m.variantType = 'AEW&C';
          else if (m.role === 'tanker') m.variantType = 'Tanker';
          else if (m.role === 'recon') m.variantType = 'Reconnaissance';
          else if (m.role === 'helicopter') m.variantType = m.id.includes('AH64') ? 'Attack Helicopter' : 'Utility Helicopter';
          else if (m.role === 'carrier_strike') m.variantType = 'Strike Fighter';
          else if (m.role === 'air_superiority') m.variantType = 'Fighter';
          else m.variantType = 'Multirole Fighter';
        } else if (cat === 'ships') {
          if (m.role === 'carrier') m.variantType = 'Aircraft Carrier';
          else if (m.role === 'amphibious') m.variantType = 'Amphibious Ship';
          else if (m.role === 'escort_cg') m.variantType = 'Cruiser';
          else if (m.role === 'escort_ddg') m.variantType = 'Destroyer';
          else if (m.role === 'frigate') m.variantType = 'Frigate';
          else if (m.role === 'submarine') m.variantType = 'Attack Submarine';
          else if (m.role === 'naval_supply') m.variantType = 'Logistics Ship';
          else m.variantType = 'Destroyer';
        } else m.variantType = 'Logistics';
      }
    });
  });

  // Expand POSITION_MATRIX with comprehensive Political, Military, Business & Academic/Civilian career tracks (Section 13)
  const EXTRA_POSITIONS_V170 = {
    PRIME_MINISTER: { id: 'PRIME_MINISTER', title: 'นายกรัฐมนตรี / หัวหน้ารัฐบาล (Prime Minister)', track: 'political', stage: 7, tier: 4, authority: 96, salaryK: 390, decisionScope: 'ฝ่ายบริหารและคณะรัฐมนตรี (Cabinet Executive)', cognitiveModules: ['core', 'political', 'admin'], permissions: { canChangePolicy: true, canAllocateNationalBudget: true, canAppointMinisters: true }, permissionLabels: ['บริหารราชการแผ่นดิน', 'เสนองบประมาณ', 'ปรับคณะรัฐมนตรี'] },
    FOREIGN_MINISTER: { id: 'FOREIGN_MINISTER', title: 'รัฐมนตรีว่าการกระทรวงการต่างประเทศ (Foreign Minister)', track: 'political', stage: 7, tier: 3, authority: 84, salaryK: 310, decisionScope: 'การทูตและพันธมิตรระหว่างประเทศ (Foreign Affairs)', cognitiveModules: ['core', 'political'], permissions: { canNegotiateTreaty: true, canProposeAlliance: true }, permissionLabels: ['เจรจาสนธิสัญญา', 'ยกระดับความสัมพันธ์ทางการทูต', 'ไกล่เกลี่ยข้อพิพาท'] },
    INTERIOR_MINISTER: { id: 'INTERIOR_MINISTER', title: 'รัฐมนตรีว่าการกระทรวงมหาดไทยและความมั่นคงภายใน (Interior Minister)', track: 'political', stage: 6, tier: 3, authority: 82, salaryK: 300, decisionScope: 'ความมั่นคงภายในและการปกครองส่วนภูมิภาค (Internal Security)', cognitiveModules: ['core', 'political', 'admin'], permissions: { canManageInternalSecurity: true }, permissionLabels: ['รักษาความสงบเรียบร้อยภายใน', 'กำกับดูแลผู้ว่าราชการเมือง'] },
    INDUSTRY_MINISTER: { id: 'INDUSTRY_MINISTER', title: 'รัฐมนตรีว่าการกระทรวงอุตสาหกรรมและพลังงาน (Industry & Energy Minister)', track: 'civilian', stage: 6, tier: 3, authority: 80, salaryK: 295, decisionScope: 'ฐานการผลิตและห่วงโซ่อุปทานทรัพยากร (Industrial & Resource Chain)', cognitiveModules: ['core', 'admin', 'business'], permissions: { canAllocateInfrastructureBudget: true, canFundStateEnterprises: true }, permissionLabels: ['พัฒนาเขตอุตสาหกรรมยุทธศาสตร์', 'บริหารความมั่นคงพลังงานและแร่ธาตุ'] },
    DEPUTY_MINISTER: { id: 'DEPUTY_MINISTER', title: 'รัฐมนตรีช่วยว่าการกระทรวง (Deputy Minister)', track: 'political', stage: 6, tier: 2, authority: 70, salaryK: 230, decisionScope: 'บริหารงานกระทรวงเฉพาะด้าน (Deputy Ministerial)', cognitiveModules: ['core', 'political', 'admin'], permissions: { canExecuteDepartmentTasks: true }, permissionLabels: ['ช่วยบริหารราชการกระทรวง'] },
    PARTY_LEADER: { id: 'PARTY_LEADER', title: 'หัวหน้าพรรคการเมืองร่วมรัฐบาล (Ruling Party Leader)', track: 'political', stage: 6, tier: 3, authority: 78, salaryK: 250, decisionScope: 'พรรคการเมืองและเสียงข้างมากในสภา (Parliamentary Coalition)', cognitiveModules: ['core', 'political'], permissions: { canMobilizePartySupport: true }, permissionLabels: ['รวบรวมเสียงสนับสนุนในรัฐสภา', 'กำหนดยุทธศาสตร์พรรค'] },
    OPPOSITION_LEADER: { id: 'OPPOSITION_LEADER', title: 'ผู้นำฝ่ายค้านในสภา (Opposition Leader)', track: 'political', stage: 6, tier: 3, authority: 74, salaryK: 240, decisionScope: 'ตรวจสอบรัฐบาลและเสนอทางเลือกนโยบาย (Parliamentary Opposition)', cognitiveModules: ['core', 'political'], permissions: { canChallengeGovernment: true }, permissionLabels: ['เปิดอภิปรายไม่ไว้วางใจ', 'ตรวจสอบการใช้งบประมาณรัฐ'] },
    MP_LEGISLATOR: { id: 'MP_LEGISLATOR', title: 'สมาชิกสภาผู้แทนราษฎร / วุฒิสมาชิก (MP / Senator)', track: 'political', stage: 5, tier: 2, authority: 56, salaryK: 165, decisionScope: 'ฝ่ายนิติบัญญัติและผู้แทนพื้นที่ (National Legislature)', cognitiveModules: ['core', 'political'], permissions: { canVoteLegislation: true }, permissionLabels: ['ลงมติร่างกฎหมายและงบประมาณ'] },
    POLITICAL_STRATEGIST: { id: 'POLITICAL_STRATEGIST', title: 'นักยุทธศาสตร์การเมืองและสื่อสารมวลชน (Political Strategist)', track: 'political', stage: 5, tier: 2, authority: 58, salaryK: 170, decisionScope: 'แคมเปญข่าวสารและคะแนนนิยม (Information & Media Strategy)', cognitiveModules: ['core', 'political'], permissions: { canRunInfoCampaign: true }, permissionLabels: ['บริหารแคมเปญสื่อสารมวลชนและโฆษณาชวนเชื่อ'] },
    DIPLOMAT: { id: 'DIPLOMAT', title: 'เอกอัครราชทูต / นักการทูตยุทธศาสตร์ (Senior Ambassador & Diplomat)', track: 'political', stage: 5, tier: 2, authority: 62, salaryK: 185, decisionScope: 'คณะทูตและการเจรจาระหว่างประเทศ (Diplomatic Mission)', cognitiveModules: ['core', 'political'], permissions: { canNegotiateTreaty: true }, permissionLabels: ['เจรจาการค้าและสนธิสัญญา', 'รวบรวมข่าวกรองทางการทูต'] },

    ARMY_CHIEF: { id: 'ARMY_CHIEF', title: 'ผู้บัญชาการทหารบก (Commander-in-Chief of the Army)', track: 'military', stage: 6, tier: 3, authority: 85, salaryK: 290, decisionScope: 'กองทัพบกและกำลังรบภาคพื้นดิน (Ground Forces)', cognitiveModules: ['core', 'military', 'logistics'], permissions: { canOrderMilitaryDeployment: true, canTransferEquipmentToCamps: true }, permissionLabels: ['บัญชาการกองทัพบก', 'จัดวางกำลังพลยานเกราะและปืนใหญ่'] },
    NAVY_CHIEF: { id: 'NAVY_CHIEF', title: 'ผู้บัญชาการทหารเรือ (Commander-in-Chief of the Navy)', track: 'military', stage: 6, tier: 3, authority: 84, salaryK: 285, decisionScope: 'กองทัพเรือและยุทธการทางทะเล (Naval Forces)', cognitiveModules: ['core', 'military', 'logistics'], permissions: { canMoveCarrierGroup: true, canAuthorizeCarrierSortie: true }, permissionLabels: ['บัญชาการกองทัพเรือ', 'คุ้มครองเส้นทางเดินเรือและฐานทัพเรือ'] },
    AIR_FORCE_CHIEF: { id: 'AIR_FORCE_CHIEF', title: 'ผู้บัญชาการทหารอากาศ (Commander-in-Chief of the Air Force)', track: 'military', stage: 6, tier: 3, authority: 84, salaryK: 285, decisionScope: 'กองทัพอากาศและระบบป้องกันภัยทางอากาศ (Air & Space Defense)', cognitiveModules: ['core', 'military', 'logistics'], permissions: { canTransferAircraftToBases: true, canOrderMilitaryDeployment: true }, permissionLabels: ['บัญชาการกองทัพอากาศ', 'ควบคุมฝูงบินรบและเครือข่ายเรดาร์ SAM'] },
    INTELLIGENCE_CHIEF: { id: 'INTELLIGENCE_CHIEF', title: 'ผู้อำนวยการสำนักข่าวกรองแห่งชาติและไซเบอร์ (Intelligence & Cyber Director)', track: 'military', stage: 6, tier: 3, authority: 82, salaryK: 280, decisionScope: 'ข่าวกรองยุทธศาสตร์ ปฏิบัติการไซเบอร์ และอวกาศ (Intel & Cyber)', cognitiveModules: ['core', 'military', 'political'], permissions: { canRunCyberOps: true, canRunCounterIntel: true }, permissionLabels: ['ปฏิบัติการข่าวกรองและสงครามไซเบอร์', 'สกัดกั้นเครือข่ายบ่อนทำลาย'] },
    THEATER_COMMANDER: { id: 'THEATER_COMMANDER', title: 'แม่ทัพภาค / ผู้บัญชาการยุทธบริเวณ (Theater Commander)', track: 'military', stage: 6, tier: 3, authority: 78, salaryK: 250, decisionScope: 'กองบัญชาการยุทธบริเวณ (Theater Command)', cognitiveModules: ['core', 'military', 'logistics'], permissions: { canOrderMilitaryDeployment: true, canLeadFrontlineDefense: true }, permissionLabels: ['บัญชาการรบระดับยุทธบริเวณ'] },
    ARMY_COMMANDER: { id: 'ARMY_COMMANDER', title: 'ผู้บัญชาการกองทัพสนาม (Field Army Commander)', track: 'military', stage: 6, tier: 3, authority: 76, salaryK: 240, decisionScope: 'กองทัพสนาม (Field Army)', cognitiveModules: ['core', 'military', 'logistics'], permissions: { canLeadFrontlineDefense: true }, permissionLabels: ['บัญชาการกองทัพสนามในแนวรบ'] },
    CORPS_COMMANDER: { id: 'CORPS_COMMANDER', title: 'ผู้บัญชาการกองทัพน้อย (Corps Commander)', track: 'military', stage: 5, tier: 2, authority: 70, salaryK: 210, decisionScope: 'กองทัพน้อย (Army Corps)', cognitiveModules: ['core', 'military'], permissions: { canLeadFrontlineDefense: true }, permissionLabels: ['บัญชาการกองทัพน้อย'] },
    DIVISION_COMMANDER: { id: 'DIVISION_COMMANDER', title: 'ผู้บัญชาการกองพล (Division Commander)', track: 'military', stage: 5, tier: 2, authority: 66, salaryK: 190, decisionScope: 'กองพลกำลังรบหลัก (Combat Division)', cognitiveModules: ['core', 'military'], permissions: { canLeadFrontlineDefense: true }, permissionLabels: ['บัญชาการกองพลยานเกราะ/ทหารราบ'] },
    BRIGADE_COMMANDER: { id: 'BRIGADE_COMMANDER', title: 'ผู้บัญชาการกองพลน้อย / ผู้บังคับการกรม (Brigade Commander)', track: 'military', stage: 5, tier: 2, authority: 60, salaryK: 170, decisionScope: 'กองพลน้อย/กรมผสม (Brigade / Regiment)', cognitiveModules: ['core', 'military'], permissions: { canExecuteDepartmentTasks: true }, permissionLabels: ['บังคับบัญชากรมผสมและกองพลน้อย'] },
    BATTALION_COMMANDER: { id: 'BATTALION_COMMANDER', title: 'ผู้บังคับกองพัน (Battalion Commander)', track: 'military', stage: 4, tier: 1, authority: 48, salaryK: 130, decisionScope: 'กองพันปฏิบัติการ (Tactical Battalion)', cognitiveModules: ['core'], permissions: { canAssistOperations: true }, permissionLabels: ['บังคับกองพันรบแนวหน้า'] },
    FLEET_COMMANDER: { id: 'FLEET_COMMANDER', title: 'ผู้บัญชาการกองเรือยุทธการ (Fleet Commander)', track: 'military', stage: 6, tier: 3, authority: 76, salaryK: 235, decisionScope: 'กองเรือยุทธการ (Naval Fleet)', cognitiveModules: ['core', 'military', 'logistics'], permissions: { canMoveCarrierGroup: true }, permissionLabels: ['บังคับบัญชากองเรือผิวน้ำและเรือดำน้ำ'] },
    SQUADRON_COMMANDER: { id: 'SQUADRON_COMMANDER', title: 'ผู้บังคับฝูงบินรบ (Fighter Squadron Commander)', track: 'military', stage: 4, tier: 1, authority: 50, salaryK: 140, decisionScope: 'ฝูงบินรบยุทธวิธี (Air Squadron)', cognitiveModules: ['core'], permissions: { canAssistOperations: true }, permissionLabels: ['นำฝูงบินออกปฏิบัติการทางอากาศ'] },
    OPERATIONS_OFFICER: { id: 'OPERATIONS_OFFICER', title: 'เสนาธิการฝ่ายยุทธการ (G-3 Operations Officer)', track: 'military', stage: 4, tier: 1, authority: 46, salaryK: 125, decisionScope: 'แผนยุทธการ (Operations Staff)', cognitiveModules: ['core'], permissions: { canAssistOperations: true }, permissionLabels: ['วางแผนยุทธการและการเคลื่อนกำลัง'] },
    TRAINING_OFFICER: { id: 'TRAINING_OFFICER', title: 'ผู้บัญชาการศูนย์ฝึกศึกษาทหาร (Training & Doctrine Officer)', track: 'military', stage: 4, tier: 1, authority: 44, salaryK: 120, decisionScope: 'การฝึกศึกษาและความพร้อมรบ (Military Training)', cognitiveModules: ['core'], permissions: { canAssistOperations: true }, permissionLabels: ['ยกระดับการฝึกและความพร้อมรบของกำลังพล'] },
    MEDICAL_OFFICER: { id: 'MEDICAL_OFFICER', title: 'เจ้ากรมแพทย์ทหาร (Chief Military Medical Officer)', track: 'military', stage: 4, tier: 1, authority: 44, salaryK: 125, decisionScope: 'การแพทย์สนามและโรงพยาบาลทหาร (Field Medicine)', cognitiveModules: ['core'], permissions: { canAssistOperations: true }, permissionLabels: ['ดูแลการแพทย์สนามและลดการสูญเสียกำลังพล'] },
    ENGINEER_OFFICER: { id: 'ENGINEER_OFFICER', title: 'เจ้ากรมการทหารช่าง (Combat Engineer Officer)', track: 'military', stage: 4, tier: 1, authority: 45, salaryK: 125, decisionScope: 'ทหารช่างและป้อมสนาม (Combat Engineering)', cognitiveModules: ['core'], permissions: { canAssistOperations: true }, permissionLabels: ['สร้างป้อมสนาม สะพาน และซ่อมแซมโครงสร้างพื้นฐาน'] },

    COMPANY_CHAIRMAN: { id: 'COMPANY_CHAIRMAN', title: 'ประธานกรรมการบริหารกลุ่มบริษัท (Corporate Chairman)', track: 'business', stage: 7, tier: 3, authority: 75, salaryK: 410, decisionScope: 'กลุ่มทุนและเครือข่ายอุตสาหกรรม (Corporate Conglomerate)', cognitiveModules: ['core', 'business'], permissions: { canExpandProduction: true, canFulfillMilitaryContracts: true }, permissionLabels: ['กำหนดทิศทางลงทุนและควบรวมกิจการ', 'เจรจาสัญญายุทโธปกรณ์ระดับรัฐ'] },
    CFO_EXECUTIVE: { id: 'CFO_EXECUTIVE', title: 'ประธานเจ้าหน้าที่บริหารฝ่ายการเงินและธนาคาร (CFO / Senior Banker)', track: 'business', stage: 5, tier: 2, authority: 58, salaryK: 280, decisionScope: 'การเงินองค์กรและตลาดทุน (Corporate Finance & Banking)', cognitiveModules: ['core', 'business'], permissions: { canExpandProduction: true }, permissionLabels: ['บริหารสภาพคล่องและระดมทุนอุตสาหกรรม'] },
    CTO_EXECUTIVE: { id: 'CTO_EXECUTIVE', title: 'ประธานเจ้าหน้าที่บริหารฝ่ายเทคโนโลยีและวิศวกรรม (CTO / Defense R&D)', track: 'business', stage: 5, tier: 2, authority: 60, salaryK: 290, decisionScope: 'วิจัยและพัฒนาเทคโนโลยีผลิตภัณฑ์ (Corporate R&D)', cognitiveModules: ['core', 'business'], permissions: { canExpandProduction: true }, permissionLabels: ['วิจัยเทคโนโลยีเซมิคอนดักเตอร์และอาวุธสมัยใหม่'] },

    CHIEF_SCIENTIST: { id: 'CHIEF_SCIENTIST', title: 'หัวหน้านักวิทยาศาสตร์และผู้อำนวยการสถาบันวิจัยแห่งชาติ (Chief Scientist)', track: 'civilian', stage: 6, tier: 2, authority: 64, salaryK: 240, decisionScope: 'สถาบันวิจัยวิทยาศาสตร์และเทคโนโลยีกลาโหม (National R&D Lab)', cognitiveModules: ['core', 'admin'], permissions: { canExecuteDepartmentTasks: true }, permissionLabels: ['นำโครงการวิจัยเทคโนโลยีขั้นสูง อวกาศ และพลังงาน'] },
    PROFESSOR_ACADEMIC: { id: 'PROFESSOR_ACADEMIC', title: 'ศาสตราจารย์ / นักเศรษฐศาสตร์และนักวิชาการอาวุโส (Senior Professor & Economist)', track: 'civilian', stage: 5, tier: 1, authority: 45, salaryK: 160, decisionScope: 'มหาวิทยาลัยและคลังสมองระดับชาติ (University & Think Tank)', cognitiveModules: ['core'], permissions: { canAssistOperations: true }, permissionLabels: ['ผลิตบุคลากรทักษะสูงและวิเคราะห์นโยบายเศรษฐกิจ'] },
    JOURNALIST_MEDIA: { id: 'JOURNALIST_MEDIA', title: 'บรรณาธิการบริหารสื่อและนักวิเคราะห์ข่าวกรองสาธารณะ (Media Director & Journalist)', track: 'civilian', stage: 4, tier: 1, authority: 42, salaryK: 135, decisionScope: 'สื่อมวลชนและกระแสสังคม (Public Information)', cognitiveModules: ['core'], permissions: { canAssistOperations: true }, permissionLabels: ['รายงานสถานการณ์โลกและส่งผลต่อมติมหาชน'] }
  };
  Object.assign(POSITION_MATRIX, EXTRA_POSITIONS_V170);

  const NEW_STATES_V170 = [{"id": "PH", "name": "สาธารณรัฐฟิลิปปินส์ (Philippines Archipelago)", "shortName": "PHL", "flag": "🇵🇭", "region": "SoutheastAsia", "color": "#38bdf8", "policy": "Naval Expansion", "governmentType": "สาธารณรัฐระบบประธานาธิบดี (Presidential Republic)", "regimeCategory": "Democracy", "politicalCulture": "Pluralist Maritime Democracy", "economicStructure": "Service, Electronics & Maritime Remittance Economy", "militaryDoctrine": "Archipelagic Territorial & Maritime Denial", "industrialSpecialization": "Shipbuilding, Electronics Assembly & Nickel Processing", "diplomaticPersonality": "Security_Focused", "strategicPriorities": ["ปกป้องน่านน้ำทะเลจีนใต้", "พัฒนาฐานทัพเรือซubicและฐานบินคลาร์ก", "เชื่อมโยงโครงข่ายเกาะ"], "foreignPolicyTendencies": "Pro-Alliance Maritime Balancing", "rivalries": ["CN"], "tradePartners": ["US", "JP", "TH", "SG", "KR"], "vulnerabilities": ["พายุไต้ฝุ่นและภัยพิบัติ", "การส่งกำลังบำรุงข้ามเกาะ", "การพึ่งพาการนำเข้าพลังงาน"], "gdpB": 1380, "treasuryB": 210, "taxRate": 0.2, "stability": 78, "approval": 74, "educationIndex": 81, "lon": 120.9842, "lat": 14.5995, "primaryTank": "Leopard2A7", "primaryAPC": "M2A4_Bradley", "primaryArtillery": "CAESAR_155", "primarySAM": "IRIS_T_SLM", "primaryFighter": "F35A", "primaryCarrierFighter": "FA18E_SuperHornet", "secondaryCarrierFighter": "Rafale_M", "lore": "รัฐหมู่เกาะด่านหน้าแห่งแปซิฟิกตะวันตก ควบคุมเส้นทางเดินเรือช่องแคบลูซอนและทะเลฟิลิปปินส์ มีจุดยุทธศาสตร์อ่าวซูบิคและฐานทัพอากาศคลาร์ก", "mapCenter": {"x": 800, "y": 324}}, {"id": "MY", "name": "สหพันธรัฐมาเลเซีย (Malaysia Federation)", "shortName": "MYS", "flag": "🇲🇾", "region": "SoutheastAsia", "color": "#fbbf24", "policy": "Economic Growth", "governmentType": "สหพันธรัฐราชาธิปไตยภายใต้รัฐธรรมนูญ (Federal Constitutional Monarchy)", "regimeCategory": "Constitutional_Monarchy", "politicalCulture": "Federal Coalition Parliamentary", "economicStructure": "Semiconductor Packaging, Petrochemicals & Palm Oil Export", "militaryDoctrine": "Two-Theater Maritime & Littoral Defense", "industrialSpecialization": "Semiconductor Back-End, LNG Energy & Port Logistics", "diplomaticPersonality": "Regional_Balancer", "strategicPriorities": ["รักษาดุลยภาพช่องแคบมะละกาและทะเลจีนใต้", "ขยายอุตสาหกรรมเซมิคอนดักเตอร์ปีนัง-กัวลาลัมเปอร์", "เชื่อมคาบสมุทรมลายูกับบอร์เนียว"], "foreignPolicyTendencies": "Non-Aligned ASEAN Pragmatism", "rivalries": [], "tradePartners": ["SG", "TH", "CN", "US", "JP", "ID"], "vulnerabilities": ["ดินแดนแยกเป็นสองฝั่งทะเล", "การแข่งขันด้านเทคโนโลยีชิป"], "gdpB": 1420, "treasuryB": 265, "taxRate": 0.19, "stability": 84, "approval": 78, "educationIndex": 84, "lon": 101.6869, "lat": 3.139, "primaryTank": "T90M_Proryv", "primaryAPC": "Puma_IFV", "primaryArtillery": "CAESAR_155", "primarySAM": "HQ9B", "primaryFighter": "Su57_Felon", "primaryCarrierFighter": "FA18E_SuperHornet", "secondaryCarrierFighter": "Rafale_M", "lore": "รัฐยุทธศาสตร์ที่ขนาบช่องแคบมะละกาและทะเลจีนใต้ตอนใต้ ศูนย์กลางการประกอบชิปเซมิคอนดักเตอร์แห่งเอเชียตะวันออกเฉียงใต้และผู้ส่งออกพลังงาน LNG", "mapCenter": {"x": 746, "y": 381}}, {"id": "PK", "name": "สาธารณรัฐอิสลามปากีสถาน (Pakistan)", "shortName": "PAK", "flag": "🇵🇰", "region": "IndoPacific", "color": "#15803d", "policy": "Militarist", "governmentType": "สาธารณรัฐสหพันธรัฐระบบรัฐสภา (Federal Parliamentary Republic)", "regimeCategory": "Democracy", "politicalCulture": "Security-Dominated Federalism", "economicStructure": "Textiles, Agriculture & Strategic Corridor Transit", "militaryDoctrine": "Asymmetric Nuclear Deterrence & Armored Counter-Strike", "industrialSpecialization": "Tactical Aviation (JF-17), Missiles & Ordnance Production", "diplomaticPersonality": "Security_Focused", "strategicPriorities": ["รักษาสมดุลนิวเคลียร์ในเอเชียใต้", "พัฒนาเส้นทางระเบียงเศรษฐกิจกwadar-คาราจี", "รักษาเสถียรภาพการคลัง"], "foreignPolicyTendencies": "Strategic Hedging & Defense Alignment", "rivalries": ["IN"], "tradePartners": ["CN", "SA", "AE", "TR"], "vulnerabilities": ["หนี้สาธารณะและแรงกดดันเงินเฟ้อ", "ความตึงเครียดชายแดนหลายด้าน", "ภัยน้ำท่วมลุ่มแม่น้ำสินธุ"], "gdpB": 1520, "treasuryB": 195, "taxRate": 0.2, "stability": 68, "approval": 64, "educationIndex": 71, "lon": 73.0479, "lat": 33.6844, "primaryTank": "Type99A", "primaryAPC": "ZBD04A", "primaryArtillery": "PLZ05_155", "primarySAM": "HQ9B", "primaryFighter": "J20_MightyDragon", "primaryCarrierFighter": "J35_Gyrfalcon", "secondaryCarrierFighter": "J15T_Flanker", "lore": "มหาอำนาจนิวเคลียร์แห่งเอเชียใต้ เชื่อมต่อเอเชียกลาง จีน และทะเลอาหรับผ่านท่าเรือน้ำลึกกวาดาร์และมหานครการาจี", "mapCenter": {"x": 661, "y": 256}}, {"id": "SA", "name": "ราชอาณาจักรซาอุดีอาระเบีย (Saudi Arabia)", "shortName": "SAU", "flag": "🇸🇦", "region": "MiddleEast", "color": "#059669", "policy": "Economic Growth", "governmentType": "สมบูรณาญาสิทธิราชย์ (Absolute Monarchy)", "regimeCategory": "Authoritarian", "politicalCulture": "Royal Visionary Technocracy", "economicStructure": "Hydrocarbon Superpower & Sovereign Wealth Industrialization", "militaryDoctrine": "Air Superiority & Critical Infrastructure Shield", "industrialSpecialization": "Crude Oil, Petrochemicals, Desalination & Mega-Projects", "diplomaticPersonality": "Economic_Expansionist", "strategicPriorities": ["รักษาความเป็นผู้นำตลาดพลังงานโลก", "เปลี่ยนผ่านเศรษฐกิจสู่อุตสาหกรรมและเทคโนโลยี", "คุ้มครองทะเลแดงและอ่าวเปอร์เซีย"], "foreignPolicyTendencies": "Sovereign Energy Diplomacy", "rivalries": ["IR"], "tradePartners": ["CN", "US", "JP", "IN", "KR", "EG"], "vulnerabilities": ["ความผันผวนของราคาน้ำมันโลก", "ความมั่นคงเส้นทางท่อส่งและโรงกลั่น", "ทรัพยากรน้ำจืด"], "gdpB": 2350, "treasuryB": 620, "taxRate": 0.15, "stability": 84, "approval": 80, "educationIndex": 81, "lon": 46.6753, "lat": 24.7136, "primaryTank": "M1A2_SEPv3", "primaryAPC": "M2A4_Bradley", "primaryArtillery": "M142_HIMARS", "primarySAM": "Patriot_PAC3", "primaryFighter": "F35A", "primaryCarrierFighter": "Rafale_M", "secondaryCarrierFighter": "FA18E_SuperHornet", "lore": "หัวใจพลังงานของโลกและผู้นำคาบสมุทรอาหรับ ครอบครองแหล่งน้ำมันสำรองขนาดมหึมาและกองทุนความมั่งคั่งแห่งชาติที่ทรงอิทธิพล", "mapCenter": {"x": 575, "y": 290}}, {"id": "IR", "name": "สาธารณรัฐอิสลามอิหร่าน (Iran)", "shortName": "IRN", "flag": "🇮🇷", "region": "MiddleEast", "color": "#dc2626", "policy": "Defensive", "governmentType": "สาธารณรัฐอิสลาม (Islamic Theocratic Republic)", "regimeCategory": "Authoritarian", "politicalCulture": "Revolutionary Security State", "economicStructure": "Sanction-Resilient Energy, Mining & Domestic Manufacturing", "militaryDoctrine": "Missile-Centric, Drone Swarm & Strait Denial Doctrine", "industrialSpecialization": "Ballistic Missiles, Loitering Munitions, Petrochemicals & Steel", "diplomaticPersonality": "Territorial_Revisionist", "strategicPriorities": ["ควบคุมยุทธศาสตร์ช่องแคบฮอร์มุซ", "พัฒนาเครือข่ายขีปนาวุธและโดรนพิสัยไกล", "ต้านทานมาตรการคว่ำบาตร"], "foreignPolicyTendencies": "Regional Proxy & Deterrence Axis", "rivalries": ["IL", "SA", "US"], "tradePartners": ["CN", "RU", "IN", "TR"], "vulnerabilities": ["แรงกดดันจากการคว่ำบาตรทางเศรษฐกิจ", "ความไม่พอใจจากค่าครองชีพภายใน", "ฝูงบินขับไล่รุ่นเก่า"], "gdpB": 1680, "treasuryB": 230, "taxRate": 0.21, "stability": 71, "approval": 62, "educationIndex": 80, "lon": 51.389, "lat": 35.6892, "primaryTank": "T90M_Proryv", "primaryAPC": "BTR82A", "primaryArtillery": "Iskander_M", "primarySAM": "S400_Triumf", "primaryFighter": "Su57_Felon", "primaryCarrierFighter": "J15T_Flanker", "secondaryCarrierFighter": "Su57_Felon", "lore": "ป้อมปราการภูเขาแห่งที่ราบสูงอิหร่าน กุมชายฝั่งเหนือของช่องแคบฮอร์มุซ มีความเชี่ยวชาญสูงด้านขีปนาวุธวิถีโค้ง โดรนจู่โจม และสงครามอสมมาตร", "mapCenter": {"x": 599, "y": 241}}, {"id": "IL", "name": "รัฐอิสราเอล (State of Israel)", "shortName": "ISR", "flag": "🇮🇱", "region": "MiddleEast", "color": "#38bdf8", "policy": "Air Power", "governmentType": "ประชาธิปไตยระบบรัฐสภา (Parliamentary Democracy)", "regimeCategory": "Democracy", "politicalCulture": "High-Readiness Coalition Democracy", "economicStructure": "Deep-Tech, Cyber, Defense R&D & Diamond/Pharma Exports", "militaryDoctrine": "Multi-Layer Air Defense, Precision Air Strike & Intelligence Dominance", "industrialSpecialization": "Missile Defense (Iron Dome/Arrow), Cyber Warfare, UAVs & AI Sensors", "diplomaticPersonality": "Security_Focused", "strategicPriorities": ["คงความได้เปรียบเชิงคุณภาพทางทหาร (QME)", "ป้องกันภัยขีปนาวุธหลายระดับ", "เป็นผู้นำเทคโนโลยีไซเบอร์และ AI"], "foreignPolicyTendencies": "Preemptive Deterrence & Tech Diplomacy", "rivalries": ["IR"], "tradePartners": ["US", "DE", "GB", "IN", "AE"], "vulnerabilities": ["พื้นที่ทางยุทธศาสตร์แคบ (ขาด Strategic Depth)", "ภาระการระดมพลสำรองในสงครามยืดเยื้อ"], "gdpB": 640, "treasuryB": 165, "taxRate": 0.25, "stability": 76, "approval": 69, "educationIndex": 92, "lon": 35.2137, "lat": 31.7683, "primaryTank": "M1A2_SEPv3", "primaryAPC": "M2A4_Bradley", "primaryArtillery": "M142_HIMARS", "primarySAM": "Patriot_PAC3", "primaryFighter": "F35A", "primaryCarrierFighter": "F35C", "secondaryCarrierFighter": "FA18E_SuperHornet", "lore": "รัฐเทคโนโลยีทางการทหารและการข่าวกรองชั้นนำแห่งเมดิเตอร์เรเนียนตะวันออก โดดเด่นด้วยระบบป้องกันภัยทางอากาศหลายชั้นและฝูงบินรบสเตลท์", "mapCenter": {"x": 550, "y": 260}}, {"id": "AE", "name": "สหรัฐอาหรับเอมิเรตส์ (United Arab Emirates)", "shortName": "UAE", "flag": "🇦🇪", "region": "MiddleEast", "color": "#0d9488", "policy": "Diplomatic", "governmentType": "สหพันธรัฐเจ้าผู้ครองนคร (Federal Elective Monarchy)", "regimeCategory": "Authoritarian", "politicalCulture": "Mercantile Global Hub Federation", "economicStructure": "Global Aviation, Maritime Port Logistics, Finance, AI & Energy", "militaryDoctrine": "Expeditionary Air-Naval & High-Tech Missile Shield", "industrialSpecialization": "Port Terminal Operations, Sovereign AI Data Centers & Autonomous Systems", "diplomaticPersonality": "Economic_Expansionist", "strategicPriorities": ["เป็นศูนย์กลางการเงินและการบินเชื่อมตะวันออก-ตะวันตก", "ลงทุนท่าเรือและโลจิสติกส์ทั่วโลก", "พัฒนาเทคโนโลยีอวกาศและ AI"], "foreignPolicyTendencies": "Multi-Aligned Commercial & Maritime Diplomacy", "rivalries": [], "tradePartners": ["IN", "CN", "SA", "US", "GB", "TH", "SG"], "vulnerabilities": ["อยู่ใกล้จุดปะทะช่องแคบฮอร์มุซ", "พึ่งพาการนำเข้าอาหารและแรงงานทักษะ"], "gdpB": 980, "treasuryB": 410, "taxRate": 0.12, "stability": 90, "approval": 85, "educationIndex": 88, "lon": 54.3773, "lat": 24.4539, "primaryTank": "Leopard2A7", "primaryAPC": "Puma_IFV", "primaryArtillery": "M142_HIMARS", "primarySAM": "Patriot_PAC3", "primaryFighter": "Rafale_M", "primaryCarrierFighter": "Rafale_M", "secondaryCarrierFighter": "F35C", "lore": "ศูนย์กลางการค้า โลจิสติกส์ การบิน และกองทุนความมั่งคั่งแห่งอ่าวเปอร์เซีย เชื่อมโยงเอเชีย ยุโรป และแอฟริกาด้วยท่าเรือน้ำลึกเจเบลอาลีและอาบูดาบี", "mapCenter": {"x": 604, "y": 296}}, {"id": "FR", "name": "สาธารณรัฐฝรั่งเศส (French Republic)", "shortName": "FRA", "flag": "🇫🇷", "region": "Europe", "color": "#2563eb", "policy": "Naval Expansion", "governmentType": "สาธารณรัฐกึ่งประธานาธิบดี (Semi-Presidential Republic)", "regimeCategory": "Democracy", "politicalCulture": "Gaullist Strategic Autonomy", "economicStructure": "Aerospace, Nuclear Energy, Luxury Goods, Defense & Agriculture", "militaryDoctrine": "Independent Nuclear Deterrence & Carrier Expeditionary Strike", "industrialSpecialization": "Combat Aircraft (Dassault), Nuclear Submarines/Carriers (Naval Group) & Nuclear Power", "diplomaticPersonality": "Status_Quo_Guardian", "strategicPriorities": ["รักษาความเป็นอิสระทางยุทธศาสตร์ของยุโรป", "ปฏิบัติการกองเรือบรรทุกเครื่องบินเมดิเตอร์เรเนียน-อินโดแปซิฟิก", "ส่งออกยุทโธปกรณ์"], "foreignPolicyTendencies": "Strategic Autonomy & Multipolar Leadership", "rivalries": ["RU"], "tradePartners": ["DE", "EU", "US", "GB", "IT", "ES", "IN", "AE"], "vulnerabilities": ["การประท้วงแรงงานและความตึงเครียดด้านงบประมาณสวัสดิการ", "ภาระหนี้สาธารณะ"], "gdpB": 4150, "treasuryB": 510, "taxRate": 0.28, "stability": 79, "approval": 68, "educationIndex": 91, "lon": 2.3522, "lat": 48.8566, "primaryTank": "Leopard2A7", "primaryAPC": "Puma_IFV", "primaryArtillery": "CAESAR_155", "primarySAM": "IRIS_T_SLM", "primaryFighter": "Rafale_M", "primaryCarrierFighter": "Rafale_M", "secondaryCarrierFighter": "F35C", "lore": "มหาอำนาจนิวเคลียร์และอุตสาหกรรมการบิน-อวกาศครบวงจรแห่งยุโรปตะวันตก ครอบครองกองเรือบรรทุกเครื่องบินพลังงานนิวเคลียร์และฐานอุตสาหกรรมป้องกันประเทศที่เป็นอิสระ", "mapCenter": {"x": 473, "y": 175}}, {"id": "DE", "name": "สหพันธ์สาธารณรัฐเยอรมนี (Germany)", "shortName": "DEU", "flag": "🇩🇪", "region": "Europe", "color": "#eab308", "policy": "Industrialization", "governmentType": "สหพันธรัฐประชาธิปไตยระบบรัฐสภา (Federal Parliamentary Republic)", "regimeCategory": "Democracy", "politicalCulture": "Federal Consensus & Industrial Corporatism", "economicStructure": "Precision Engineering, Heavy Armor, Automotive, Chemicals & Green Tech", "militaryDoctrine": "Heavy Mechanized & Central European Air Defense Shield", "industrialSpecialization": "Main Battle Tanks (Leopard), Conventional Submarines, Chemicals & Industrial Robotics", "diplomaticPersonality": "Economic_Expansionist", "strategicPriorities": ["รักษาฐานอุตสาหกรรมวิศวกรรมและส่งออกของยุโรป", "เสริมสร้างเกราะป้องกันทางบกและทางอากาศยุโรปกลาง", "ความมั่นคงด้านพลังงาน"], "foreignPolicyTendencies": "European Institutional & Trade Multilateralism", "rivalries": ["RU"], "tradePartners": ["EU", "FR", "PL", "US", "CN", "GB", "IT"], "vulnerabilities": ["ต้นทุนพลังงานอุตสาหกรรม", "โครงสร้างประชากรสูงวัย"], "gdpB": 5650, "treasuryB": 680, "taxRate": 0.27, "stability": 85, "approval": 72, "educationIndex": 93, "lon": 13.405, "lat": 52.52, "primaryTank": "Leopard2A7", "primaryAPC": "Puma_IFV", "primaryArtillery": "CAESAR_155", "primarySAM": "IRIS_T_SLM", "primaryFighter": "F35A", "primaryCarrierFighter": "F35C", "secondaryCarrierFighter": "Rafale_M", "lore": "เครื่องจักรเศรษฐกิจและวิศวกรรมหนักอันดับหนึ่งของยุโรป ผู้ผลิตรถถังตระกูล Leopard ยานเกราะ Puma และระบบป้องกันภัยทางอากาศ IRIS-T", "mapCenter": {"x": 512, "y": 159}}, {"id": "IT", "name": "สาธารณรัฐอิตาลี (Italian Republic)", "shortName": "ITA", "flag": "🇮🇹", "region": "Europe", "color": "#22c55e", "policy": "Naval Expansion", "governmentType": "สาธารณรัฐระบบรัฐสภา (Parliamentary Republic)", "regimeCategory": "Democracy", "politicalCulture": "Multiparty Coalition Parliamentary", "economicStructure": "Aerospace/Defense (Leonardo), Naval Shipbuilding (Fincantieri), Machinery & Design", "militaryDoctrine": "Central Mediterranean Sea Control & Amphibious Projection", "industrialSpecialization": "Frigates/Light Carriers, Helicopters, Naval Guns & Radar Electronics", "diplomaticPersonality": "Regional_Balancer", "strategicPriorities": ["ควบคุมเส้นทางเดินเรือทะเลเมดิเตอร์เรเนียนตอนกลาง", "เชื่อมโยงพลังงานแอฟริกาเหนือ-ยุโรป", "ส่งออกเรือรบและอากาศยาน"], "foreignPolicyTendencies": "Mediterranean Bridge & Euro-Atlantic Alignment", "rivalries": [], "tradePartners": ["DE", "FR", "EU", "US", "ES", "EG", "TR"], "vulnerabilities": ["หนี้สาธารณะสะสม", "ความเหลื่อมล้ำระหว่างภาคเหนือและภาคใต้"], "gdpB": 3250, "treasuryB": 380, "taxRate": 0.26, "stability": 80, "approval": 71, "educationIndex": 89, "lon": 12.4964, "lat": 41.9028, "primaryTank": "Leopard2A7", "primaryAPC": "Puma_IFV", "primaryArtillery": "CAESAR_155", "primarySAM": "IRIS_T_SLM", "primaryFighter": "F35A", "primaryCarrierFighter": "F35C", "secondaryCarrierFighter": "Rafale_M", "lore": "คาบสมุทรยุทธศาสตร์ใจกลางทะเลเมดิเตอร์เรเนียน มีกองเรือและอุตสาหกรรมการต่อเรือรบ-เฮลิคอปเตอร์ระดับแนวหน้าของโลก", "mapCenter": {"x": 508, "y": 205}}, {"id": "PL", "name": "สาธารณรัฐโปแลนด์ (Poland Eastern Bastion)", "shortName": "POL", "flag": "🇵🇱", "region": "Europe", "color": "#f43f5e", "policy": "Army Expansion", "governmentType": "สาธารณรัฐระบบรัฐสภา (Parliamentary Republic)", "regimeCategory": "Democracy", "politicalCulture": "Patriotic Frontier Readiness", "economicStructure": "Manufacturing, Defense Assembly, Logistics & IT Services", "militaryDoctrine": "Heavy Armored Deterrence & Deep Rocket Artillery Shield", "industrialSpecialization": "Armored Vehicles, Land Logistics, Artillery & Munitions", "diplomaticPersonality": "Security_Focused", "strategicPriorities": ["เป็นปราการรถถังและปืนใหญ่ที่แข็งแกร่งที่สุดในแนวรบตะวันออกของยุโรป", "พัฒนาโครงข่ายรถไฟและโลจิสติกส์ทางทหาร", "ขยายกำลังพลสำรอง"], "foreignPolicyTendencies": "Hardline Eastern Flank Deterrence", "rivalries": ["RU"], "tradePartners": ["DE", "EU", "US", "KR", "GB", "FR"], "vulnerabilities": ["พื้นที่ราบยุโรปเหนือที่เปิดโล่งต่อการรุกด้วยยานเกราะ", "ภาระงบประมาณกลาโหมต่อ GDP สูง"], "gdpB": 1820, "treasuryB": 270, "taxRate": 0.23, "stability": 83, "approval": 76, "educationIndex": 88, "lon": 21.0122, "lat": 52.2297, "primaryTank": "M1A2_SEPv3", "primaryAPC": "M2A4_Bradley", "primaryArtillery": "M142_HIMARS", "primarySAM": "Patriot_PAC3", "primaryFighter": "F35A", "primaryCarrierFighter": "F35C", "secondaryCarrierFighter": "FA18E_SuperHornet", "lore": "ป้อมปราการด่านหน้าแห่งยุโรปกลาง-ตะวันออก ทุ่มงบประมาณเสริมสร้างกองทัพรถถังและปืนใหญ่จรวดขนาดใหญ่ที่สุดในภาคพื้นทวีปยุโรป", "mapCenter": {"x": 535, "y": 162}}, {"id": "ES", "name": "ราชอาณาจักรสเปน (Kingdom of Spain)", "shortName": "ESP", "flag": "🇪🇸", "region": "Europe", "color": "#f97316", "policy": "Balanced Development", "governmentType": "ประชาธิปไตยระบบรัฐสภาอันมีพระมหากษัตริย์ทรงเป็นประมุข (Parliamentary Monarchy)", "regimeCategory": "Constitutional_Monarchy", "politicalCulture": "Autonomic Regional Parliamentary", "economicStructure": "Renewable Energy, Naval Shipbuilding (Navantia), Aerospace, Automotive & Tourism", "militaryDoctrine": "Atlantic-Mediterranean Gateway & Amphibious Expeditionary", "industrialSpecialization": "Aegis Frigates, Amphibious Ships, Military Transport Aircraft & Solar/Wind Energy", "diplomaticPersonality": "Status_Quo_Guardian", "strategicPriorities": ["รักษาจุดยุทธศาสตร์ช่องแคบยิบรอลตาร์และแอตแลนติก", "เป็นสะพานเศรษฐกิจเชื่อมยุโรปกับลาตินอเมริกา", "ส่งออกพลังงานสะอาดและเรือรบ"], "foreignPolicyTendencies": "Euro-Latin American Bridge & Maritime Cooperation", "rivalries": [], "tradePartners": ["FR", "DE", "IT", "EU", "MX", "BR", "AR", "US"], "vulnerabilities": ["แรงกดดันจากภูมิภาคปกครองตนเอง", "ภัยแล้งและคลื่นความร้อนเมดิเตอร์เรเนียน"], "gdpB": 2580, "treasuryB": 330, "taxRate": 0.25, "stability": 81, "approval": 73, "educationIndex": 88, "lon": -3.7038, "lat": 40.4168, "primaryTank": "Leopard2A7", "primaryAPC": "Puma_IFV", "primaryArtillery": "CAESAR_155", "primarySAM": "IRIS_T_SLM", "primaryFighter": "F35A", "primaryCarrierFighter": "F35C", "secondaryCarrierFighter": "Rafale_M", "lore": "ปราการคาบสมุทรไอบีเรียผู้คุมประตูเชื่อมมหาสมุทรแอตแลนติกและทะเลเมดิเตอร์เรเนียน โดดเด่นด้านอู่ต่อเรือรบ Navantia และอุตสาหกรรมการบิน", "mapCenter": {"x": 452, "y": 209}}, {"id": "CA", "name": "แคนาดา (Canada Northern Dominion)", "shortName": "CAN", "flag": "🇨🇦", "region": "NorthAmerica", "color": "#ef4444", "policy": "Peace-oriented", "governmentType": "สหพันธรัฐประชาธิปไตยระบบรัฐสภา (Federal Parliamentary Monarchy)", "regimeCategory": "Constitutional_Monarchy", "politicalCulture": "Bilingual Federal Multilateralism", "economicStructure": "Critical Minerals, Energy/Oil Sands, Aerospace, Agriculture & AI Research", "militaryDoctrine": "Arctic Sovereignty, NORAD Air Defense & North Atlantic ASW", "industrialSpecialization": "Uranium/Rare Earth Mining, Wheeled Armored Vehicles (LAV), Regional Aerospace & AI", "diplomaticPersonality": "Status_Quo_Guardian", "strategicPriorities": ["พิทักษ์อธิปไตยเส้นทางเดินเรืออาร์กติก", "ส่งออกแร่สำคัญ พลังงาน และธัญพืช", "ร่วมมือป้องกันทวีปอเมริกาเหนือ"], "foreignPolicyTendencies": "Rules-Based Alliance Multilateralism", "rivalries": ["RU"], "tradePartners": ["US", "GB", "EU", "JP", "MX"], "vulnerabilities": ["พื้นที่กว้างใหญ่แต่ประชากรเบาบาง", "ภาระโลจิสติกส์ในเขตอาร์กติก"], "gdpB": 2650, "treasuryB": 390, "taxRate": 0.26, "stability": 89, "approval": 76, "educationIndex": 92, "lon": -75.6972, "lat": 45.4215, "primaryTank": "Leopard2A7", "primaryAPC": "M2A4_Bradley", "primaryArtillery": "M142_HIMARS", "primarySAM": "Patriot_PAC3", "primaryFighter": "F35A", "primaryCarrierFighter": "F35C", "secondaryCarrierFighter": "FA18E_SuperHornet", "lore": "มหาอำนาจทรัพยากรธรรมชาติ พลังงาน ยูเรเนียม และธัญพืชแห่งอเมริกาเหนือ กุมพรมแดนอาร์กติกและมหาสมุทรสามด้าน", "mapCenter": {"x": 243, "y": 178}}, {"id": "MX", "name": "สหรัฐเม็กซิโก (Mexico)", "shortName": "MEX", "flag": "🇲🇽", "region": "LatinAmerica", "color": "#16a34a", "policy": "Industrialization", "governmentType": "สหพันธรัฐสาธารณรัฐประธานาธิบดี (Federal Presidential Republic)", "regimeCategory": "Democracy", "politicalCulture": "Popular Nationalist Federalism", "economicStructure": "Nearshoring Automotive/Aerospace Manufacturing, Oil & Agriculture", "militaryDoctrine": "Internal Security, Territorial Defense & Bi-Oceanic Coastal Patrol", "industrialSpecialization": "Automotive/Electronics Manufacturing, Silver/Copper Mining & Petrochemicals", "diplomaticPersonality": "Economic_Expansionist", "strategicPriorities": ["เป็นฐานการผลิตอุตสาหกรรมเชื่อมทวีปอเมริกาเหนือ", "พัฒนาคอคอดเตวานเตเปกเชื่อมแปซิฟิก-อ่าวเม็กซิโก", "รักษาความมั่นคงภายใน"], "foreignPolicyTendencies": "Non-Interventionist Commercial Integration", "rivalries": [], "tradePartners": ["US", "CA", "BR", "ES", "CN"], "vulnerabilities": ["ปัญหาอาชญากรรมจัดตั้งและความมั่นคงท้องถิ่น", "การพึ่งพาตลาดส่งออกอเมริกาเหนือ"], "gdpB": 3150, "treasuryB": 340, "taxRate": 0.2, "stability": 75, "approval": 76, "educationIndex": 80, "lon": -99.1332, "lat": 19.4326, "primaryTank": "M1A2_SEPv3", "primaryAPC": "BTR82A", "primaryArtillery": "CAESAR_155", "primarySAM": "IRIS_T_SLM", "primaryFighter": "F35A", "primaryCarrierFighter": "FA18E_SuperHornet", "secondaryCarrierFighter": "Rafale_M", "lore": "ศูนย์กลางอุตสาหกรรมการผลิตและการค้าแห่งลาตินอเมริกาเหนือ เชื่อมมหาสมุทรแปซิฟิกและอ่าวเม็กซิโก", "mapCenter": {"x": 181, "y": 295}}, {"id": "AR", "name": "สาธารณรัฐอาร์เจนตินา (Argentina)", "shortName": "ARG", "flag": "🇦🇷", "region": "LatinAmerica", "color": "#38bdf8", "policy": "Economic Growth", "governmentType": "สหพันธรัฐสาธารณรัฐประธานาธิบดี (Federal Presidential Republic)", "regimeCategory": "Democracy", "politicalCulture": "Reformist Presidential Democracy", "economicStructure": "Lithium Triangle Mining, Shale Energy (Vaca Muerta) & Agro-Industrial Exports", "militaryDoctrine": "Southern Cone Territorial & South Atlantic Maritime Defense", "industrialSpecialization": "Lithium/Copper, Shale Gas, Grain/Food Exports & Nuclear/Space Research", "diplomaticPersonality": "Economic_Expansionist", "strategicPriorities": ["ส่งออกลิเธียม ก๊าซธรรมชาติ และอาหารสู่ตลาดโลก", "รักษาเสถียรภาพค่าเงินและการคลัง", "เฝ้าระวังเส้นทางเดินเรือแอตแลนติกใต้-แอนตาร์กติกา"], "foreignPolicyTendencies": "Market-Oriented Southern Cone Diplomacy", "rivalries": ["GB"], "tradePartners": ["BR", "US", "CN", "ES", "IT"], "vulnerabilities": ["ความเปราะบางทางการเงินและเงินเฟ้อในอดีต", "ระยะทางโลจิสติกส์ที่ยาวไกลในปาตาโกเนีย"], "gdpB": 1480, "treasuryB": 205, "taxRate": 0.21, "stability": 76, "approval": 72, "educationIndex": 85, "lon": -58.3816, "lat": -34.6037, "primaryTank": "Leopard2A7", "primaryAPC": "M2A4_Bradley", "primaryArtillery": "CAESAR_155", "primarySAM": "IRIS_T_SLM", "primaryFighter": "F35A", "primaryCarrierFighter": "FA18E_SuperHornet", "secondaryCarrierFighter": "Rafale_M", "lore": "มหาอำนาจเกษตรกรรม แร่ลิเธียม และพลังงานแห่งอเมริกาใต้ตอนล่าง คุมประตูสู่ช่องแคบมาเจลลันและแอนตาร์กติกา", "mapCenter": {"x": 281, "y": 501}}, {"id": "ZA", "name": "สาธารณรัฐแอฟริกาใต้ (South Africa)", "shortName": "ZAF", "flag": "🇿🇦", "region": "Africa", "color": "#eab308", "policy": "Balanced Development", "governmentType": "สาธารณรัฐระบบรัฐสภา (Parliamentary Republic)", "regimeCategory": "Democracy", "politicalCulture": "Constitutional Coalition Democracy", "economicStructure": "Platinum/Gold/Chromium Mining, Finance, Defense Industry & Maritime Transit", "militaryDoctrine": "Cape Sea Route Patrol & Mechanized Regional Peacekeeping", "industrialSpecialization": "Long-Range Artillery (Denel), Mine-Protected Vehicles, Precious Metals & Synthetic Fuels", "diplomaticPersonality": "Regional_Balancer", "strategicPriorities": ["ควบคุมเส้นทางเดินเรือแหลมกู๊ดโฮปเชื่อมมหาสมุทรอินเดีย-แอตแลนติก", "ยกระดับโครงสร้างพื้นฐานพลังงานและรางรถไฟ", "เป็นผู้นำทางการทูตของทวีปแอฟริกา"], "foreignPolicyTendencies": "BRICS+ Non-Aligned Global South Leadership", "rivalries": [], "tradePartners": ["CN", "EU", "US", "IN", "BR", "AE"], "vulnerabilities": ["เสถียรภาพโครงข่ายไฟฟ้าและรถไฟขนส่งแร่", "อัตราการว่างงานและความเหลื่อมล้ำ"], "gdpB": 1120, "treasuryB": 185, "taxRate": 0.23, "stability": 77, "approval": 71, "educationIndex": 78, "lon": 28.2293, "lat": -25.7479, "primaryTank": "Leopard2A7", "primaryAPC": "Puma_IFV", "primaryArtillery": "CAESAR_155", "primarySAM": "IRIS_T_SLM", "primaryFighter": "F35A", "primaryCarrierFighter": "Rafale_M", "secondaryCarrierFighter": "FA18E_SuperHornet", "lore": "มหาอำนาจอุตสาหกรรมและแร่ธาตุยุทธศาสตร์ปลายทวีปแอฟริกา กุมเส้นทางเดินเรือแหลมกู๊ดโฮปและฐานอุตสาหกรรมป้องกันประเทศ Denel", "mapCenter": {"x": 527, "y": 474}}, {"id": "NG", "name": "สหพันธ์สาธารณรัฐไนจีเรีย (Nigeria)", "shortName": "NGA", "flag": "🇳🇬", "region": "Africa", "color": "#10b981", "policy": "Economic Growth", "governmentType": "สหพันธรัฐสาธารณรัฐประธานาธิบดี (Federal Presidential Republic)", "regimeCategory": "Democracy", "politicalCulture": "Dynamic Multi-Regional Federalism", "economicStructure": "Crude Oil & LNG, Mega-Refining (Dangote), Fintech, Telecoms & Agriculture", "militaryDoctrine": "Gulf of Guinea Maritime Security & Joint Counter-Insurgency", "industrialSpecialization": "Oil Refining, Petrochemicals, Fertilizer, Cement & Digital Finance", "diplomaticPersonality": "Economic_Expansionist", "strategicPriorities": ["เป็นศูนย์กลางพลังงานและการกลั่นน้ำมันแห่งแอฟริกาตะวันตก", "รักษาความมั่นคงอ่าวกินี", "พัฒนาโครงสร้างพื้นฐานรองรับประชากรขนาดใหญ่"], "foreignPolicyTendencies": "West African Regional Hegemony & Global Trade", "rivalries": [], "tradePartners": ["US", "EU", "CN", "IN", "ES", "FR", "BR"], "vulnerabilities": ["ความมั่นคงในพื้นที่ผลิตน้ำมันและภูมิภาคเหนือ", "แรงกดดันจากประชากรขยายตัวเร็ว"], "gdpB": 1460, "treasuryB": 215, "taxRate": 0.19, "stability": 72, "approval": 69, "educationIndex": 73, "lon": 7.3986, "lat": 9.0765, "primaryTank": "Type99A", "primaryAPC": "BTR82A", "primaryArtillery": "PLZ05_155", "primarySAM": "HQ9B", "primaryFighter": "J20_MightyDragon", "primaryCarrierFighter": "Rafale_M", "secondaryCarrierFighter": "J15T_Flanker", "lore": "ยักษ์ใหญ่แห่งแอฟริกาตะวันตกที่มีประชากรและขนาดเศรษฐกิจใหญ่ที่สุดในภูมิภาค ผู้ส่งออกน้ำมันดิบและก๊าซธรรมชาติรายสำคัญของโลก", "mapCenter": {"x": 476, "y": 340}}, {"id": "ET", "name": "สหพันธ์สาธารณรัฐประชาธิปไตยเอธิโอเปีย (Ethiopia)", "shortName": "ETH", "flag": "🇪🇹", "region": "Africa", "color": "#84cc16", "policy": "Industrialization", "governmentType": "สหพันธรัฐสาธารณรัฐระบบรัฐสภา (Federal Parliamentary Republic)", "regimeCategory": "Authoritarian", "politicalCulture": "Highland Developmental State", "economicStructure": "Hydroelectric Power (GERD), Aviation Hub, Agriculture & Light Manufacturing", "militaryDoctrine": "Highland Mass Infantry & Drone-Artillery Combined Arms", "industrialSpecialization": "Hydroelectric Energy Export, Continental Aviation Logistics & Agro-Processing", "diplomaticPersonality": "Territorial_Revisionist", "strategicPriorities": ["ใช้เขื่อนยักษ์ GERD เป็นฐานส่งออกไฟฟ้าแห่งแอฟริกาตะวันออก", "แสวงหาทางออกสู่ทะเลแดง", "รักษาเอกภาพของสหพันธรัฐ"], "foreignPolicyTendencies": "Horn of Africa Geopolitical Assertiveness", "rivalries": ["EG"], "tradePartners": ["CN", "AE", "SA", "IN", "TR"], "vulnerabilities": ["ไม่มีทางออกสู่ทะเลโดยตรง (Landlocked)", "ความตึงเครียดด้านสิทธิการใช้น้ำแม่น้ำไนล์กับอียิปต์"], "gdpB": 620, "treasuryB": 115, "taxRate": 0.18, "stability": 69, "approval": 66, "educationIndex": 70, "lon": 38.7578, "lat": 8.9806, "primaryTank": "T90M_Proryv", "primaryAPC": "BTR82A", "primaryArtillery": "PLZ05_155", "primarySAM": "S400_Triumf", "primaryFighter": "Su57_Felon", "primaryCarrierFighter": "Rafale_M", "secondaryCarrierFighter": "J15T_Flanker", "lore": "ศูนย์กลางที่ราบสูงแอฟริกาตะวันออกและที่ตั้งสำนักงานใหญ่สหภาพแอฟริกา กุมต้นน้ำไนล์สีน้ำเงินและเขื่อนผลิตไฟฟ้ายักษ์ใหญ่", "mapCenter": {"x": 561, "y": 341}}];
  const CITY_REASSIGNMENTS_V170 = {"CITY_EU_BR": {"stateId": "EU", "name": "Brussels (บรัสเซลส์)", "lon": 4.3517, "lat": 50.8503, "isCapital": true, "geo": [3687, 1179], "x": 481, "y": 168}, "CITY_EU_FR": {"stateId": "DE", "name": "Frankfurt / Munich Hub (แฟรงก์เฟิร์ต)", "lon": 8.6821, "lat": 50.1109, "isCapital": false, "geo": [3774, 1198], "x": 500, "y": 168}, "CITY_EU_BER": {"stateId": "DE", "name": "Berlin (เบอร์ลิน)", "lon": 13.405, "lat": 52.52, "isCapital": true, "geo": [3868, 1134], "x": 512, "y": 159}, "CITY_EU_WA": {"stateId": "PL", "name": "Warsaw (วอร์ซอ)", "lon": 21.0122, "lat": 52.2297, "isCapital": true, "geo": [4020, 1142], "x": 535, "y": 162}, "CITY_EU_ROM": {"stateId": "IT", "name": "Rome (โรม)", "lon": 12.4964, "lat": 41.9028, "isCapital": true, "geo": [3850, 1403], "x": 508, "y": 205}, "CITY_EU_MAD": {"stateId": "ES", "name": "Madrid (มาดริด)", "lon": -3.7038, "lat": 40.4168, "isCapital": true, "geo": [3526, 1439], "x": 452, "y": 209}, "CITY_ME_RY": {"stateId": "SA", "name": "Riyadh (ริยาด)", "lon": 46.6753, "lat": 24.7136, "isCapital": true, "geo": [4534, 1789], "x": 575, "y": 290}, "CITY_ME_JED": {"stateId": "SA", "name": "Jeddah Red Sea Port (เจดดาห์)", "lon": 39.1925, "lat": 21.4858, "isCapital": false, "geo": [4384, 1857], "x": 552, "y": 294}, "CITY_ME_DB": {"stateId": "AE", "name": "Abu Dhabi (อาบูดาบี)", "lon": 54.3773, "lat": 24.4539, "isCapital": true, "geo": [4688, 1795], "x": 604, "y": 296}, "CITY_ME_DOH": {"stateId": "ME", "name": "Doha / Al Udeid Hub (โดฮา)", "lon": 51.531, "lat": 25.2854, "isCapital": true, "geo": [4631, 1777], "x": 593, "y": 289}, "CITY_SG_KUL": {"stateId": "MY", "name": "Kuala Lumpur / Port Klang (กัวลาลัมเปอร์)", "lon": 101.6869, "lat": 3.139, "isCapital": true, "geo": [5634, 2231], "x": 746, "y": 381}, "CITY_SG_PEN": {"stateId": "MY", "name": "Penang Semiconductor Hub (ปีนัง)", "lon": 100.3327, "lat": 5.4141, "isCapital": false, "geo": [5607, 2185], "x": 742, "y": 375}, "CITY_TH_SGK": {"stateId": "TH", "name": "สงขลา (Songkhla Deep Sea & Naval Port)", "lon": 100.5951, "lat": 7.1898, "isCapital": false, "geo": [5612, 2150], "x": 743, "y": 371}};
  const NEW_CITIES_V170 = [{"id": "CITY_TH_NKI", "name": "หนองคาย (Nong Khai Mekong-Laos Rail Gateway)", "stateId": "TH", "regionName": "พรมแดนลุ่มน้ำโขง-รถไฟจีน-ลาว-ไทย", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Border City", "specialty": "ด่านยุทธศาสตร์พรมแดนลาว แม่น้ำโขง ชุมทางรถไฟความเร็วสูงและการค้าข้ามแดน", "lon": 102.7413, "lat": 17.8785, "geo": [5655, 1932], "x": 748, "y": 323, "terrain": "plains", "popM": 1.1, "infrastructure": 88, "economy": 89, "safety": 89, "strategicImportance": 94}, {"id": "CITY_TH_NBI", "name": "นนทบุรี / ปากเกร็ด (Nonthaburi Admin & Comms Hub)", "stateId": "TH", "regionName": "ปริมณฑลฝั่งเหนือ-เจ้าพระยา", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Technology City", "specialty": "ศูนย์ราชการแจ้งวัฒนะ-เมืองทองธานี โทรคมนาคมและดาวเทียม", "lon": 100.5148, "lat": 13.8621, "geo": [5610, 2015], "x": 743, "y": 347, "terrain": "urban", "popM": 1.6, "infrastructure": 89, "economy": 88, "safety": 89, "strategicImportance": 86}, {"id": "CITY_TH_PTE", "name": "ปทุมธานี / รังสิต (Pathum Thani Science & Uni Park)", "stateId": "TH", "regionName": "ปริมณฑลตอนบน", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "University City", "specialty": "อุทยานวิทยาศาสตร์ประเทศไทย มหาวิทยาลัยวิจัย และนิคมอิเล็กทรอนิกส์", "lon": 100.6155, "lat": 14.0208, "geo": [5612, 2012], "x": 743, "y": 347, "terrain": "plains", "popM": 1.5, "infrastructure": 88, "economy": 87, "safety": 88, "strategicImportance": 85}, {"id": "CITY_TH_SPK", "name": "สมุทรปราการ / สุวรรณภูมิ (Samut Prakan Aviation & Port)", "stateId": "TH", "regionName": "ปากแม่น้ำเจ้าพระยา", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Logistics Hub", "specialty": "ท่าอากาศยานสุวรรณภูมิ อุตสาหกรรมยานยนต์ และคลังโลจิสติกส์ปากอ่าวไทย", "lon": 100.5998, "lat": 13.5991, "geo": [5612, 2020], "x": 743, "y": 349, "terrain": "urban", "popM": 2.1, "infrastructure": 91, "economy": 91, "safety": 87, "strategicImportance": 92}, {"id": "CITY_TH_AYA", "name": "พระนครศรีอยุธยา (Ayutthaya Hi-Tech Industrial)", "stateId": "TH", "regionName": "ลุ่มน้ำเจ้าพระยาตอนกลาง", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "นิคมอุตสาหกรรมโรจนะ-ไฮเทค ชิ้นส่วนอิเล็กทรอนิกส์ ยานยนต์ และอาหาร", "lon": 100.5877, "lat": 14.3692, "geo": [5612, 2004], "x": 742, "y": 345, "terrain": "plains", "popM": 1.2, "infrastructure": 87, "economy": 89, "safety": 89, "strategicImportance": 86}, {"id": "CITY_TH_CTI", "name": "จันทบุรี (Chanthaburi Eastern Border & Agri Hub)", "stateId": "TH", "regionName": "ชายฝั่งตะวันออกตอนล่าง", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Agricultural City", "specialty": "ศูนย์กลางเกษตรส่งออก อัญมณี และความมั่นคงชายแดนตะวันออก", "lon": 102.1039, "lat": 12.6114, "geo": [5642, 2040], "x": 750, "y": 353, "terrain": "plains", "popM": 0.8, "infrastructure": 82, "economy": 84, "safety": 87, "strategicImportance": 80}, {"id": "CITY_TH_TRT", "name": "ตราด / เกาะช้าง (Trat Maritime Frontier)", "stateId": "TH", "regionName": "สุดเขตทะเลตะวันออก", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Naval Base City", "specialty": "จุดยุทธศาสตร์ทางทะเลตะวันออก การค้าชายแดน และฐานตรวจการณ์เกาะช้าง", "lon": 102.5175, "lat": 12.2428, "geo": [5650, 2048], "x": 751, "y": 354, "terrain": "plains", "popM": 0.5, "infrastructure": 80, "economy": 81, "safety": 86, "strategicImportance": 84}, {"id": "CITY_TH_HDY", "name": "หาดใหญ่ (Hat Yai Southern Commercial Metropolis)", "stateId": "TH", "regionName": "ศูนย์กลางเศรษฐกิจภาคใต้ตอนล่าง", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Financial City", "specialty": "มหานครการค้า การเงิน ชุมทางรถไฟ และโลจิสติกส์เชื่อมมาเลเซีย-สิงคโปร์", "lon": 100.4747, "lat": 7.0086, "geo": [5610, 2153], "x": 743, "y": 371, "terrain": "urban", "popM": 1.6, "infrastructure": 87, "economy": 89, "safety": 84, "strategicImportance": 89}, {"id": "CITY_TH_SRI", "name": "สระบุรี (Saraburi Armored & Heavy Industry Junction)", "stateId": "TH", "regionName": "ประตูสู่อีสาน-ภาคกลาง", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Military City", "specialty": "ศูนย์การทหารม้า ยานเกราะ อุตสาหกรรมปูนซีเมนต์ และชุมทางรถไฟสายอีสาน", "lon": 100.9101, "lat": 14.5289, "geo": [5618, 2001], "x": 744, "y": 344, "terrain": "plains", "popM": 0.9, "infrastructure": 85, "economy": 85, "safety": 89, "strategicImportance": 88}, {"id": "CITY_TH_NPT", "name": "นครปฐม (Nakhon Pathom Western Metro Hub)", "stateId": "TH", "regionName": "ลุ่มน้ำท่าจีน-ปริมณฑลตะวันตก", "isCapital": false, "tier": 4, "urbanLevel": 3, "archetype": "Agricultural City", "specialty": "ศูนย์แปรรูปอาหาร มหาวิทยาลัย และโครงข่ายโลจิสติกส์ตะวันตก", "lon": 100.0373, "lat": 13.814, "geo": [5601, 2016], "x": 740, "y": 348, "terrain": "plains", "popM": 1.1, "infrastructure": 84, "economy": 84, "safety": 89, "strategicImportance": 78}, {"id": "CITY_TH_PKN", "name": "ประจวบคีรีขันธ์ / หัวหิน (Prachuap Kra Isthmus Gate)", "stateId": "TH", "regionName": "คอคอดกระ-อ่าวไทยตอนบน", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Aerospace City", "specialty": "กองบิน 5 อ่าวมะนาว และจุดแคบที่สุดของคาบสมุทรอินโดจีนเชื่อมภาคใต้", "lon": 99.7957, "lat": 11.8124, "geo": [5596, 2056], "x": 741, "y": 356, "terrain": "plains", "popM": 0.7, "infrastructure": 83, "economy": 82, "safety": 89, "strategicImportance": 86}, {"id": "CITY_US_SFO", "name": "San Francisco / Silicon Valley", "stateId": "US", "regionName": "Northern California Tech Core", "isCapital": false, "tier": 1, "urbanLevel": 5, "archetype": "Technology City", "specialty": "ศูนย์กลาง AI เซมิคอนดักเตอร์ และนวัตกรรมกลาโหมระดับโลก", "lon": -122.4194, "lat": 37.7749, "geo": [1152, 1500], "x": 120, "y": 209, "terrain": "urban", "popM": 7.8, "infrastructure": 95, "economy": 98, "safety": 84, "strategicImportance": 95}, {"id": "CITY_US_BOS", "name": "Boston / MIT Defense Biotech", "stateId": "US", "regionName": "New England Research Belt", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "University City", "specialty": "มหาวิทยาลัยวิจัยชั้นนำ ไบโอเทค โรโบติกส์ และเรดาร์ Raytheon", "lon": -71.0589, "lat": 42.3601, "geo": [2179, 1392], "x": 258, "y": 192, "terrain": "urban", "popM": 4.9, "infrastructure": 93, "economy": 94, "safety": 88, "strategicImportance": 89}, {"id": "CITY_US_DFW", "name": "Dallas–Fort Worth Aerospace", "stateId": "US", "regionName": "North Texas Industrial Core", "isCapital": false, "tier": 2, "urbanLevel": 5, "archetype": "Aerospace City", "specialty": "สายการผลิตเครื่องบินขับไล่ F-35 (Lockheed Martin) และศูนย์โทรคมนาคม", "lon": -96.797, "lat": 32.7767, "geo": [1664, 1614], "x": 187, "y": 241, "terrain": "plains", "popM": 7.9, "infrastructure": 91, "economy": 93, "safety": 86, "strategicImportance": 91}, {"id": "CITY_US_DET", "name": "Detroit / Lima Arsenal", "stateId": "US", "regionName": "Great Lakes Heavy Manufacturing", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "อุตสาหกรรมยานยนต์และโรงงานผลิตรถถังหลัก M1A2 Abrams", "lon": -83.0458, "lat": 42.3314, "geo": [1939, 1393], "x": 218, "y": 195, "terrain": "plains", "popM": 4.3, "infrastructure": 86, "economy": 87, "safety": 81, "strategicImportance": 88}, {"id": "CITY_US_PHL", "name": "Philadelphia Shipyard & Pharma", "stateId": "US", "regionName": "Delaware Valley Corridor", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "อู่ต่อเรือยุทธศาสตร์ เวชภัณฑ์ และอุตสาหกรรมเคมี", "lon": -75.1652, "lat": 39.9526, "geo": [2097, 1450], "x": 243, "y": 206, "terrain": "urban", "popM": 6.2, "infrastructure": 89, "economy": 90, "safety": 83, "strategicImportance": 85}, {"id": "CITY_US_PHX", "name": "Phoenix Semiconductor Desert Hub", "stateId": "US", "regionName": "Southwest Silicon Desert", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Technology City", "specialty": "โรงงานผลิตชิปเซมิคอนดักเตอร์ขั้นสูงและฐานทดสอบอากาศยาน", "lon": -112.074, "lat": 33.4484, "geo": [1358, 1599], "x": 156, "y": 233, "terrain": "desert", "popM": 5.0, "infrastructure": 90, "economy": 91, "safety": 86, "strategicImportance": 88}, {"id": "CITY_US_ORF", "name": "Norfolk Atlantic Fleet Base", "stateId": "US", "regionName": "Chesapeake Bay Naval Bastion", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Naval Base City", "specialty": "ฐานทัพเรือบรรทุกเครื่องบินที่ใหญ่ที่สุดในโลกฝั่งแอตแลนติก", "lon": -76.2859, "lat": 36.8508, "geo": [2074, 1522], "x": 239, "y": 224, "terrain": "plains", "popM": 1.8, "infrastructure": 92, "economy": 88, "safety": 89, "strategicImportance": 96}, {"id": "CITY_CN_TJ", "name": "Tianjin Northern Port (เทียนจิน)", "stateId": "CN", "regionName": "Bohai Rim Maritime Gate", "isCapital": false, "tier": 1, "urbanLevel": 5, "archetype": "Port City", "specialty": "ท่าเรือน้ำลึกภาคเหนือ อุตสาหกรรมการบินและซูเปอร์คอมพิวเตอร์", "lon": 117.201, "lat": 39.0842, "geo": [5944, 1470], "x": 770, "y": 208, "terrain": "urban", "popM": 13.8, "infrastructure": 93, "economy": 92, "safety": 91, "strategicImportance": 90}, {"id": "CITY_CN_NJ", "name": "Nanjing Eastern Command (หนานจิง)", "stateId": "CN", "regionName": "Lower Yangtze Core", "isCapital": false, "tier": 2, "urbanLevel": 5, "archetype": "Military City", "specialty": "กองบัญชาการยุทธบริเวณตะวันออก เรดาร์อิเล็กทรอนิกส์ และปิโตรเคมี", "lon": 118.7969, "lat": 32.0603, "geo": [5976, 1630], "x": 784, "y": 238, "terrain": "plains", "popM": 9.5, "infrastructure": 92, "economy": 93, "safety": 91, "strategicImportance": 92}, {"id": "CITY_CN_HZ", "name": "Hangzhou Digital & AI Hub (หางโจว)", "stateId": "CN", "regionName": "Zhejiang Tech Corridor", "isCapital": false, "tier": 2, "urbanLevel": 5, "archetype": "Technology City", "specialty": "ศูนย์กลาง AI คลาวด์คอมพิวติ้ง อีคอมเมิร์ซ และหุ่นยนต์อัจฉริยะ", "lon": 120.1551, "lat": 30.2741, "geo": [6003, 1669], "x": 790, "y": 246, "terrain": "urban", "popM": 12.2, "infrastructure": 95, "economy": 95, "safety": 92, "strategicImportance": 89}, {"id": "CITY_CN_HRB", "name": "Harbin Turbine & Helicopter Hub (ฮาร์บิน)", "stateId": "CN", "regionName": "Heilongjiang Northern Frontier", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Aerospace City", "specialty": "ฐานผลิตเฮลิคอปเตอร์ทหาร กังหันก๊าซเรือรบ และเกษตรกรรมภาคเหนือ", "lon": 126.5349, "lat": 45.8038, "geo": [6131, 1308], "x": 798, "y": 170, "terrain": "plains", "popM": 9.8, "infrastructure": 86, "economy": 85, "safety": 89, "strategicImportance": 86}, {"id": "CITY_CN_DL", "name": "Dalian Carrier Shipyard (ต้าเหลียน)", "stateId": "CN", "regionName": "Liaodong Peninsula Naval Gate", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Naval Base City", "specialty": "อู่ต่อเรือบรรทุกเครื่องบินและเรือพิฆาตชั้น Type 055", "lon": 121.6147, "lat": 38.914, "geo": [6032, 1474], "x": 790, "y": 207, "terrain": "plains", "popM": 7.4, "infrastructure": 91, "economy": 90, "safety": 91, "strategicImportance": 94}, {"id": "CITY_CN_ZZ", "name": "Zhengzhou Central Rail Hub (เจิ้งโจว)", "stateId": "CN", "regionName": "Central Plains Rail Crossroads", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Logistics Hub", "specialty": "ชุมทางรถไฟความเร็วสูงและฐานผลิตอิเล็กทรอนิกส์กลางประเทศ", "lon": 113.6253, "lat": 34.7466, "geo": [5872, 1570], "x": 762, "y": 227, "terrain": "plains", "popM": 12.7, "infrastructure": 91, "economy": 89, "safety": 90, "strategicImportance": 88}, {"id": "CITY_CN_CS", "name": "Changsha Heavy Machinery (ฉางซา)", "stateId": "CN", "regionName": "Hunan Industrial Basin", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "เครื่องจักรกลหนัก ซูเปอร์คอมพิวเตอร์ และแบตเตอรี่พลังงาน", "lon": 112.9388, "lat": 28.2282, "geo": [5859, 1714], "x": 766, "y": 254, "terrain": "plains", "popM": 10.4, "infrastructure": 89, "economy": 89, "safety": 90, "strategicImportance": 85}, {"id": "CITY_CN_SYX", "name": "Sanya / Yulin Submarine Bastion (ซานย่า)", "stateId": "CN", "regionName": "Hainan Southern Naval Fortress", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Naval Base City", "specialty": "ฐานทัพเรือดำน้ำนิวเคลียร์และเรือบรรทุกเครื่องบินทะเลจีนใต้", "lon": 109.5119, "lat": 18.2528, "geo": [5790, 1925], "x": 771, "y": 320, "terrain": "plains", "popM": 1.1, "infrastructure": 90, "economy": 87, "safety": 92, "strategicImportance": 95}, {"id": "CITY_IN_PNQ", "name": "Pune Defense & Automotive Hub (ปูเน่)", "stateId": "IN", "regionName": "Western Ghats Industrial Belt", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "ศูนย์วิจัยสรรพาวุธ ยานยนต์ทหาร และวิศวกรรมซอฟต์แวร์", "lon": 73.8567, "lat": 18.5204, "geo": [5077, 1919], "x": 662, "y": 327, "terrain": "plains", "popM": 7.2, "infrastructure": 86, "economy": 88, "safety": 86, "strategicImportance": 86}, {"id": "CITY_IN_VTZ", "name": "Visakhapatnam Eastern Fleet (วิศาขาปัตนัม)", "stateId": "IN", "regionName": "Andhra Coast Naval Bastion", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Naval Base City", "specialty": "กองบัญชาการกองเรือตะวันออกและฐานเรือดำน้ำนิวเคลียร์", "lon": 83.2185, "lat": 17.6868, "geo": [5264, 1936], "x": 692, "y": 329, "terrain": "plains", "popM": 2.4, "infrastructure": 85, "economy": 85, "safety": 87, "strategicImportance": 92}, {"id": "CITY_IN_JAI", "name": "Jaipur Western Command (ชัยปุระ)", "stateId": "IN", "regionName": "Rajasthan Western Frontier", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Military City", "specialty": "กองบัญชาการทหารภาคตะวันตกและปราการทะเลทรายธาร์", "lon": 75.7873, "lat": 26.9124, "geo": [5116, 1742], "x": 669, "y": 290, "terrain": "desert", "popM": 4.1, "infrastructure": 81, "economy": 82, "safety": 84, "strategicImportance": 85}, {"id": "CITY_IN_LKO", "name": "Lucknow / Kanpur Defense Corridor", "stateId": "IN", "regionName": "Uttar Pradesh Heartland", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Aerospace City", "specialty": "ระเบียงอุตสาหกรรมป้องกันประเทศและผลิตขีปนาวุธ BrahMos", "lon": 80.9462, "lat": 26.8467, "geo": [5219, 1744], "x": 683, "y": 289, "terrain": "plains", "popM": 4.0, "infrastructure": 80, "economy": 81, "safety": 82, "strategicImportance": 84}, {"id": "CITY_IN_STV", "name": "Surat Diamond & Petrochemical Port", "stateId": "IN", "regionName": "Gujarat Gulf of Khambhat", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "อุตสาหกรรมปิโตรเคมี พลังงาน และการแปรรูปส่งออก", "lon": 72.8311, "lat": 21.1702, "geo": [5057, 1864], "x": 657, "y": 315, "terrain": "plains", "popM": 7.5, "infrastructure": 86, "economy": 89, "safety": 86, "strategicImportance": 83}, {"id": "CITY_IN_NAG", "name": "Nagpur Central Air & Rail Hub (นาคปุระ)", "stateId": "IN", "regionName": "Central India Crossroads", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Logistics Hub", "specialty": "ศูนย์ซ่อมบำรุงกองทัพอากาศและจุดตัดรถไฟกึ่งกลางอนุทวีป", "lon": 79.0882, "lat": 21.1458, "geo": [5182, 1864], "x": 678, "y": 314, "terrain": "plains", "popM": 3.1, "infrastructure": 83, "economy": 83, "safety": 85, "strategicImportance": 85}, {"id": "CITY_RU_NIZ", "name": "Nizhny Novgorod Defense Combine", "stateId": "RU", "regionName": "Volga-Oka Industrial Confluence", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "โรงงานผลิตเครื่องบินรบ MiG เรดาร์ป้องกันภัยทางอากาศ และยานเกราะ", "lon": 44.0059, "lat": 56.3269, "geo": [4480, 1029], "x": 600, "y": 144, "terrain": "plains", "popM": 1.3, "infrastructure": 83, "economy": 83, "safety": 86, "strategicImportance": 87}, {"id": "CITY_RU_SAM", "name": "Samara Space & Rocket Engine Hub", "stateId": "RU", "regionName": "Middle Volga Aerospace Belt", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Aerospace City", "specialty": "ฐานผลิตจรวดขนส่งอวกาศ Soyuz และเครื่องยนต์อากาศยาน", "lon": 50.1002, "lat": 53.1959, "geo": [4602, 1116], "x": 612, "y": 158, "terrain": "plains", "popM": 1.2, "infrastructure": 83, "economy": 82, "safety": 86, "strategicImportance": 86}, {"id": "CITY_RU_KGD", "name": "Kaliningrad Baltic Fortress", "stateId": "RU", "regionName": "Baltic Sea Exclave", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Military City", "specialty": "ฐานทัพเรือบอลติกและฐานขีปนาวุธ Iskander/S-400 ส่วนหน้า", "lon": 20.4522, "lat": 54.7104, "geo": [4009, 1074], "x": 531, "y": 150, "terrain": "plains", "popM": 0.5, "infrastructure": 84, "economy": 80, "safety": 85, "strategicImportance": 93}, {"id": "CITY_RU_KHV", "name": "Khabarovsk Far East Command", "stateId": "RU", "regionName": "Amur River Border Corridor", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Military City", "specialty": "กองบัญชาการมณฑลทหารตะวันออกไกลและชุมทางรถไฟสายอามูร์", "lon": 135.0719, "lat": 48.4802, "geo": [6301, 1240], "x": 830, "y": 162, "terrain": "forest", "popM": 0.6, "infrastructure": 79, "economy": 78, "safety": 84, "strategicImportance": 85}, {"id": "CITY_RU_KJA", "name": "Krasnoyarsk Yenisei Resource Hub", "stateId": "RU", "regionName": "East Siberian Mineral Core", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Mining City", "specialty": "แหล่งผลิตอะลูมิเนียม นิกเกิล ยูเรเนียม และขีปนาวุธข้ามทวีป", "lon": 92.8932, "lat": 56.0153, "geo": [5458, 1038], "x": 719, "y": 142, "terrain": "mountain", "popM": 1.1, "infrastructure": 80, "economy": 82, "safety": 85, "strategicImportance": 86}, {"id": "CITY_JP_OSA", "name": "Osaka Kansai Metropolis (โอซากา)", "stateId": "JP", "regionName": "Kansai Economic Core", "isCapital": false, "tier": 1, "urbanLevel": 5, "archetype": "Financial City", "specialty": "ศูนย์กลางการค้า อิเล็กทรอนิกส์ ยา และอุตสาหกรรมหนักคันไซ", "lon": 135.5023, "lat": 34.6937, "geo": [6310, 1571], "x": 843, "y": 227, "terrain": "urban", "popM": 19.0, "infrastructure": 95, "economy": 94, "safety": 94, "strategicImportance": 92}, {"id": "CITY_JP_KYO", "name": "Kyoto Precision Tech & Culture", "stateId": "JP", "regionName": "Keihanna Science City", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "University City", "specialty": "เซรามิกอิเล็กทรอนิกส์ขั้นสูง เซนเซอร์ และมหาวิทยาลัยเกียวโต", "lon": 135.7681, "lat": 35.0116, "geo": [6315, 1564], "x": 844, "y": 225, "terrain": "urban", "popM": 2.6, "infrastructure": 93, "economy": 91, "safety": 95, "strategicImportance": 84}, {"id": "CITY_JP_UKB", "name": "Kobe Submarine & Steel Shipyard (โกเบ)", "stateId": "JP", "regionName": "Osaka Bay Naval Industry", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Naval Base City", "specialty": "อู่ต่อเรือดำน้ำ Mitsubishi/Kawasaki และท่าเรือคอนเทนเนอร์", "lon": 135.1955, "lat": 34.6901, "geo": [6304, 1571], "x": 843, "y": 227, "terrain": "plains", "popM": 1.5, "infrastructure": 93, "economy": 91, "safety": 94, "strategicImportance": 90}, {"id": "CITY_JP_SDJ", "name": "Sendai Tohoku Tech & Energy Hub (เซนได)", "stateId": "JP", "regionName": "Tohoku Pacific Coast", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Technology City", "specialty": "วิจัยวัสดุศาสตร์ เซมิคอนดักเตอร์ และศูนย์บัญชาการภาคตะวันออกเฉียงเหนือ", "lon": 140.8694, "lat": 38.2682, "geo": [6417, 1489], "x": 861, "y": 207, "terrain": "plains", "popM": 2.3, "infrastructure": 91, "economy": 89, "safety": 94, "strategicImportance": 85}, {"id": "CITY_JP_KKJ", "name": "Kitakyushu Steel & Robotics Hub", "stateId": "JP", "regionName": "Kanmon Straits Industrial Belt", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "อุตสาหกรรมเหล็กกล้า หุ่นยนต์อุตสาหกรรม และสะพานเชื่อมฮอนชู-คิวชู", "lon": 130.8752, "lat": 33.8835, "geo": [6218, 1589], "x": 833, "y": 231, "terrain": "plains", "popM": 0.9, "infrastructure": 90, "economy": 88, "safety": 93, "strategicImportance": 84}, {"id": "CITY_JP_OKA", "name": "Naha / Okinawa First Island Bastion", "stateId": "JP", "regionName": "Ryukyu Islands Chain", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Military City", "specialty": "ป้อมปราการทางอากาศและขีปนาวุธต่อต้านเรือรบคุมแนวเกาะที่ 1", "lon": 127.6809, "lat": 26.2124, "geo": [6154, 1757], "x": 821, "y": 267, "terrain": "plains", "popM": 1.5, "infrastructure": 89, "economy": 85, "safety": 90, "strategicImportance": 95}, {"id": "CITY_DE_MUC", "name": "Munich Aerospace & Defense Hub (มิวนิก)", "stateId": "DE", "regionName": "Bavarian High-Tech Core", "isCapital": false, "tier": 1, "urbanLevel": 5, "archetype": "Aerospace City", "specialty": "ศูนย์กลางอุตสาหกรรมการบิน (Airbus/MTU) รถถัง Krauss-Maffei และ AI", "lon": 11.582, "lat": 48.1351, "geo": [3832, 1249], "x": 510, "y": 177, "terrain": "urban", "popM": 2.9, "infrastructure": 95, "economy": 96, "safety": 91, "strategicImportance": 93}, {"id": "CITY_DE_HAM", "name": "Hamburg North Sea Mega Port (ฮัมบูร์ก)", "stateId": "DE", "regionName": "Elbe Maritime Gateway", "isCapital": false, "tier": 2, "urbanLevel": 5, "archetype": "Port City", "specialty": "ท่าเรือใหญ่ที่สุดของเยอรมนี อู่ต่อเรือรบ Blohm+Voss และโรงงาน Airbus", "lon": 9.9937, "lat": 53.5511, "geo": [3800, 1106], "x": 500, "y": 154, "terrain": "urban", "popM": 3.1, "infrastructure": 94, "economy": 94, "safety": 89, "strategicImportance": 91}, {"id": "CITY_DE_CGN", "name": "Cologne / Düsseldorf Rhine-Ruhr", "stateId": "DE", "regionName": "Rhine-Ruhr Industrial Metropolis", "isCapital": false, "tier": 2, "urbanLevel": 5, "archetype": "Industrial City", "specialty": "หัวใจอุตสาหกรรมเหล็กกล้า เคมีภัณฑ์ และสรรพาวุธ Rheinmetall", "lon": 6.9603, "lat": 50.9375, "geo": [3739, 1176], "x": 493, "y": 166, "terrain": "urban", "popM": 5.2, "infrastructure": 92, "economy": 93, "safety": 88, "strategicImportance": 90}, {"id": "CITY_DE_STR", "name": "Stuttgart Precision Auto & Robotics", "stateId": "DE", "regionName": "Baden-Württemberg Engineering", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "วิศวกรรมเครื่องยนต์ ยานยนต์ความแม่นยำสูง และหุ่นยนต์อุตสาหกรรม", "lon": 9.1829, "lat": 48.7758, "geo": [3784, 1233], "x": 503, "y": 174, "terrain": "plains", "popM": 2.8, "infrastructure": 93, "economy": 94, "safety": 91, "strategicImportance": 87}, {"id": "CITY_DE_LEJ", "name": "Leipzig / Dresden Silicon Saxony", "stateId": "DE", "regionName": "Saxony Semiconductor Cluster", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Technology City", "specialty": "คลัสเตอร์ผลิตชิปเซมิคอนดักเตอร์ยุโรปและศูนย์ขนส่งสินค้าทางอากาศ", "lon": 12.3731, "lat": 51.3397, "geo": [3848, 1166], "x": 511, "y": 163, "terrain": "plains", "popM": 1.4, "infrastructure": 91, "economy": 90, "safety": 89, "strategicImportance": 88}, {"id": "CITY_DE_KEL", "name": "Kiel Baltic Submarine Shipyard (คีล)", "stateId": "DE", "regionName": "Baltic-North Sea Canal Gate", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Naval Base City", "specialty": "ฐานทัพเรือบอลติกและอู่ต่อเรือดำน้ำ TKMS (Type 212/214)", "lon": 10.1228, "lat": 54.3233, "geo": [3802, 1085], "x": 500, "y": 151, "terrain": "plains", "popM": 0.5, "infrastructure": 90, "economy": 87, "safety": 91, "strategicImportance": 90}, {"id": "CITY_DE_HAJ", "name": "Hanover Central Rail & Defense Hub", "stateId": "DE", "regionName": "North German Plain Crossroads", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Logistics Hub", "specialty": "ชุมทางรถไฟความเร็วสูงและคลังส่งกำลังบำรุงยุโรปเหนือ", "lon": 9.732, "lat": 52.3759, "geo": [3795, 1138], "x": 501, "y": 159, "terrain": "plains", "popM": 1.2, "infrastructure": 90, "economy": 89, "safety": 89, "strategicImportance": 84}, {"id": "CITY_FR_PAR", "name": "Paris Île-de-France (ปารีส)", "stateId": "FR", "regionName": "Seine Basin Capital Core", "isCapital": true, "tier": 1, "urbanLevel": 5, "archetype": "Capital", "specialty": "ศูนย์บัญชาการรัฐบาล การเงิน กลาโหม (Dassault/Thales) และวิจัยนิวเคลียร์", "lon": 2.3522, "lat": 48.8566, "geo": [3647, 1231], "x": 473, "y": 175, "terrain": "urban", "popM": 11.2, "infrastructure": 94, "economy": 95, "safety": 86, "strategicImportance": 96}, {"id": "CITY_FR_MRS", "name": "Marseille Mediterranean Port (มาร์กเซย)", "stateId": "FR", "regionName": "Provence Mediterranean Coast", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Port City", "specialty": "ท่าเรือการค้าและพลังงานใหญ่ที่สุดในเมดิเตอร์เรเนียนของฝรั่งเศส", "lon": 5.3698, "lat": 43.2965, "geo": [3707, 1370], "x": 487, "y": 198, "terrain": "plains", "popM": 1.9, "infrastructure": 90, "economy": 89, "safety": 83, "strategicImportance": 89}, {"id": "CITY_FR_LYS", "name": "Lyon Rhône Industrial & Biotech (ลียง)", "stateId": "FR", "regionName": "Auvergne-Rhône-Alpes Core", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "อุตสาหกรรมเคมี เวชภัณฑ์ พลังงานนิวเคลียร์ และชุมทางรถไฟ TGV", "lon": 4.8357, "lat": 45.764, "geo": [3697, 1309], "x": 486, "y": 188, "terrain": "plains", "popM": 2.3, "infrastructure": 92, "economy": 92, "safety": 88, "strategicImportance": 87}, {"id": "CITY_FR_TLS", "name": "Toulouse Aerospace Capital (ตูลูส)", "stateId": "FR", "regionName": "Occitanie Aerospace Valley", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Aerospace City", "specialty": "ศูนย์กลางอุตสาหกรรมการบินและอวกาศยุโรป (Airbus / CNES Space Center)", "lon": 1.4442, "lat": 43.6047, "geo": [3629, 1362], "x": 471, "y": 196, "terrain": "plains", "popM": 1.5, "infrastructure": 93, "economy": 93, "safety": 89, "strategicImportance": 92}, {"id": "CITY_FR_TLN", "name": "Toulon Fleet & Carrier Base (ตูลง)", "stateId": "FR", "regionName": "French Riviera Naval Bastion", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Naval Base City", "specialty": "ฐานทัพเรือหลักเมดิเตอร์เรเนียนและท่าจอดเรือบรรทุกเครื่องบิน Charles de Gaulle", "lon": 5.928, "lat": 43.1242, "geo": [3719, 1374], "x": 489, "y": 199, "terrain": "plains", "popM": 0.6, "infrastructure": 91, "economy": 86, "safety": 90, "strategicImportance": 94}, {"id": "CITY_FR_BES", "name": "Brest Atlantic NuclearSub Base (แบรสต์)", "stateId": "FR", "regionName": "Brittany Atlantic Tip", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Naval Base City", "specialty": "ฐานเรือดำน้ำขีปนาวุธนิวเคลียร์ (SSBN Île Longue) และกองเรือแอตแลนติก", "lon": -4.4861, "lat": 48.3904, "geo": [3510, 1242], "x": 440, "y": 176, "terrain": "plains", "popM": 0.4, "infrastructure": 89, "economy": 84, "safety": 91, "strategicImportance": 93}, {"id": "CITY_FR_BOD", "name": "Bordeaux Fighter & Laser Tech (บอร์โด)", "stateId": "FR", "regionName": "Aquitaine Atlantic Corridor", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Aerospace City", "specialty": "โรงงานประกอบเครื่องบินรบ Rafale (Mérignac) และวิจัยเลเซอร์นิวเคลียร์", "lon": -0.5792, "lat": 44.8378, "geo": [3588, 1332], "x": 462, "y": 191, "terrain": "plains", "popM": 1.3, "infrastructure": 90, "economy": 89, "safety": 89, "strategicImportance": 88}, {"id": "CITY_FR_NTE", "name": "Nantes / Saint-Nazaire Shipyard (น็องต์)", "stateId": "FR", "regionName": "Loire Estuary Maritime", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "อู่ต่อเรือขนาดยักษ์ Chantiers de l'Atlantique (ต่อเรือบรรทุกเครื่องบิน PANG)", "lon": -1.5536, "lat": 47.2184, "geo": [3569, 1272], "x": 454, "y": 181, "terrain": "plains", "popM": 1.0, "infrastructure": 90, "economy": 89, "safety": 89, "strategicImportance": 89}, {"id": "CITY_FR_SXB", "name": "Strasbourg Rhine Parliamentary Gate", "stateId": "FR", "regionName": "Upper Rhine Frontier", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Financial City", "specialty": "ศูนย์สถาบันยุโรปและการค้าข้ามพรมแดนลุ่มแม่น้ำไรน์", "lon": 7.7521, "lat": 48.5734, "geo": [3755, 1238], "x": 498, "y": 175, "terrain": "plains", "popM": 0.8, "infrastructure": 91, "economy": 89, "safety": 89, "strategicImportance": 84}, {"id": "CITY_GB_MAN", "name": "Manchester / BAE Warton Aero (แมนเชสเตอร์)", "stateId": "GB", "regionName": "North West Industrial Core", "isCapital": false, "tier": 2, "urbanLevel": 5, "archetype": "Aerospace City", "specialty": "ศูนย์เทคโนโลยีการบินรบ BAE Systems (Tempest/Typhoon) และอุตสาหกรรมดิจิทัล", "lon": -2.2426, "lat": 53.4808, "geo": [3555, 1108], "x": 444, "y": 155, "terrain": "urban", "popM": 2.9, "infrastructure": 90, "economy": 91, "safety": 86, "strategicImportance": 89}, {"id": "CITY_GB_BHX", "name": "Birmingham Midlands Engineering", "stateId": "GB", "regionName": "West Midlands Manufacturing", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "วิศวกรรมยานยนต์ เครื่องยนต์อากาศยาน Rolls-Royce (Derby) และโลจิสติกส์", "lon": -1.8904, "lat": 52.4862, "geo": [3562, 1135], "x": 445, "y": 159, "terrain": "urban", "popM": 2.6, "infrastructure": 89, "economy": 89, "safety": 85, "strategicImportance": 86}, {"id": "CITY_GB_EDI", "name": "Edinburgh / Rosyth Carrier Dock", "stateId": "GB", "regionName": "Firth of Forth Scotland", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Naval Base City", "specialty": "ศูนย์การเงินสกอตแลนด์ เรดาร์ Leonardo และอู่ต่อเรือบรรทุกเครื่องบิน Rosyth", "lon": -3.1883, "lat": 55.9533, "geo": [3536, 1040], "x": 445, "y": 144, "terrain": "plains", "popM": 1.4, "infrastructure": 91, "economy": 91, "safety": 90, "strategicImportance": 89}, {"id": "CITY_GB_LIV", "name": "Liverpool Irish Sea Port", "stateId": "GB", "regionName": "Merseyside Maritime Hub", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Port City", "specialty": "ท่าเรือคอนเทนเนอร์แอตแลนติกและอุตสาหกรรมเคมี-เวชภัณฑ์", "lon": -2.9916, "lat": 53.4084, "geo": [3540, 1110], "x": 442, "y": 155, "terrain": "plains", "popM": 1.5, "infrastructure": 88, "economy": 87, "safety": 85, "strategicImportance": 83}, {"id": "CITY_GB_BRS", "name": "Bristol Defense & Aero Corridor (บริสตอล)", "stateId": "GB", "regionName": "Severn Estuary High-Tech", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Aerospace City", "specialty": "ที่ตั้งสำนักงานจัดหายุทโธปกรณ์กลาโหม (DE&S) Airbus Filton และขีปนาวุธ MBDA", "lon": -2.5879, "lat": 51.4545, "geo": [3548, 1163], "x": 442, "y": 163, "terrain": "plains", "popM": 1.2, "infrastructure": 91, "economy": 91, "safety": 89, "strategicImportance": 88}, {"id": "CITY_GB_BFS", "name": "Belfast Harland Shipyard & Missiles", "stateId": "GB", "regionName": "Northern Ireland Maritime", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Industrial City", "specialty": "โรงงานผลิตขีปนาวุธป้องกันภัยทางอากาศ Thales และอู่ต่อเรือขนาดใหญ่", "lon": -5.9301, "lat": 54.5973, "geo": [3481, 1077], "x": 436, "y": 149, "terrain": "plains", "popM": 0.7, "infrastructure": 87, "economy": 85, "safety": 86, "strategicImportance": 84}, {"id": "CITY_EU_CPH", "name": "Copenhagen Baltic Straits Gate (โคเปนเฮเกน)", "stateId": "EU", "regionName": "Øresund Danish Straits", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Port City", "specialty": "ควบคุมช่องแคบเดนมาร์กทางออกทะเลบอลติก ยา และเดินเรือโลก Maersk", "lon": 12.5683, "lat": 55.6761, "geo": [3851, 1047], "x": 506, "y": 144, "terrain": "urban", "popM": 2.1, "infrastructure": 95, "economy": 95, "safety": 93, "strategicImportance": 91}, {"id": "CITY_EU_DUB", "name": "Dublin Silicon & Finance Dock (ดับลิน)", "stateId": "EU", "regionName": "Irish Sea Tech Hub", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Technology City", "specialty": "ศูนย์ดาต้าเซ็นเตอร์ ซอฟต์แวร์ เซมิคอนดักเตอร์ และเวชภัณฑ์ยุโรป", "lon": -6.2603, "lat": 53.3498, "geo": [3475, 1112], "x": 434, "y": 155, "terrain": "urban", "popM": 2.0, "infrastructure": 92, "economy": 95, "safety": 90, "strategicImportance": 85}, {"id": "CITY_EU_PRG", "name": "Prague Central Bohemian Industry (ปราก)", "stateId": "EU", "regionName": "Bohemia Defense & Engineering", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "อุตสาหกรรมยานเกราะ กระสุนปืนใหญ่ และเรดาร์ยุโรปกลาง", "lon": 14.4378, "lat": 50.0755, "geo": [3889, 1199], "x": 517, "y": 169, "terrain": "plains", "popM": 2.2, "infrastructure": 90, "economy": 90, "safety": 91, "strategicImportance": 86}, {"id": "CITY_EU_BUH", "name": "Bucharest / Constanța Black Sea (บูคาเรสต์)", "stateId": "EU", "regionName": "Danube-Black Sea Flank", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Military City", "specialty": "ป้อมปราการเนโต้ฝั่งทะเลดำและท่าเรือขนส่งธัญพืชคอนสตันซา", "lon": 26.1025, "lat": 44.4268, "geo": [4122, 1342], "x": 541, "y": 191, "terrain": "plains", "popM": 2.4, "infrastructure": 84, "economy": 85, "safety": 86, "strategicImportance": 88}, {"id": "CITY_EU_HEL", "name": "Helsinki Northern Artillery Shield (เฮลซิงกิ)", "stateId": "EU", "regionName": "Gulf of Finland Bastion", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Military City", "specialty": "ปราการปืนใหญ่และการป้องกันชายฝั่งอ่าวฟินแลนด์ โทรคมนาคม Nokia", "lon": 24.9384, "lat": 60.1699, "geo": [4099, 917], "x": 540, "y": 122, "terrain": "forest", "popM": 1.6, "infrastructure": 94, "economy": 92, "safety": 94, "strategicImportance": 90}, {"id": "CITY_EU_LIS", "name": "Lisbon Atlantic Deep Port (ลิสบอน)", "stateId": "EU", "regionName": "Atlantic Iberian Coast", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Port City", "specialty": "ท่าเรือน้ำลึกแอตแลนติกและศูนย์เฝ้าระวังทางทะเลตะวันตก", "lon": -9.1393, "lat": 38.7223, "geo": [3417, 1478], "x": 435, "y": 216, "terrain": "plains", "popM": 2.9, "infrastructure": 88, "economy": 87, "safety": 91, "strategicImportance": 85}, {"id": "CITY_IT_MIL", "name": "Milan Financial & Industrial Core (มิลาน)", "stateId": "IT", "regionName": "Lombardy Po Valley", "isCapital": false, "tier": 1, "urbanLevel": 5, "archetype": "Financial City", "specialty": "ศูนย์กลางการเงิน อุตสาหกรรมเครื่องจักรกล และอากาศยานอิตาลีเหนือ", "lon": 9.19, "lat": 45.4642, "geo": [3784, 1316], "x": 502, "y": 189, "terrain": "urban", "popM": 5.4, "infrastructure": 92, "economy": 94, "safety": 87, "strategicImportance": 91}, {"id": "CITY_IT_NAP", "name": "Naples Joint Force Command (เนเปิลส์)", "stateId": "IT", "regionName": "Tyrrhenian Sea Coast", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Naval Base City", "specialty": "กองบัญชาการกองกำลังร่วมเมดิเตอร์เรเนียนและอุตสาหกรรมการบิน", "lon": 14.2681, "lat": 40.8518, "geo": [3885, 1428], "x": 512, "y": 209, "terrain": "plains", "popM": 3.1, "infrastructure": 84, "economy": 83, "safety": 81, "strategicImportance": 89}, {"id": "CITY_IT_TRN", "name": "Turin Aerospace & Armor Hub (ตูริน)", "stateId": "IT", "regionName": "Piedmont Industrial Core", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Aerospace City", "specialty": "ฐานผลิตเครื่องบินรบ ยานเกราะ Iveco-Oto Melara และดาวเทียม Thales Alenia", "lon": 7.6869, "lat": 45.0703, "geo": [3754, 1326], "x": 497, "y": 191, "terrain": "plains", "popM": 1.7, "infrastructure": 90, "economy": 90, "safety": 88, "strategicImportance": 88}, {"id": "CITY_IT_TAR", "name": "Taranto Fleet Base (ตารันโต)", "stateId": "IT", "regionName": "Ionian Sea Naval Bastion", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Naval Base City", "specialty": "ฐานทัพเรือหลักของกองเรือบรรทุกเครื่องบิน Cavour/Trieste และโรงงานเหล็ก", "lon": 17.247, "lat": 40.4644, "geo": [3945, 1438], "x": 520, "y": 209, "terrain": "plains", "popM": 0.5, "infrastructure": 84, "economy": 81, "safety": 85, "strategicImportance": 92}, {"id": "CITY_IT_GOA", "name": "Genoa Fincantieri Shipyard (เจนัว)", "stateId": "IT", "regionName": "Ligurian Sea Port", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Port City", "specialty": "ท่าเรือหลักและอู่ต่อเรือฟริเกต FREMM / อิเล็กทรอนิกส์ Leonardo", "lon": 8.9463, "lat": 44.4056, "geo": [3779, 1342], "x": 500, "y": 194, "terrain": "plains", "popM": 0.8, "infrastructure": 89, "economy": 88, "safety": 88, "strategicImportance": 88}, {"id": "CITY_IT_VCE", "name": "Venice / Trieste Adriatic Gate (เวนิส)", "stateId": "IT", "regionName": "Northern Adriatic Corridor", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Port City", "specialty": "ท่าเรือทะเลเอเดรียติกและอู่ต่อเรือขนาดใหญ่ Monfalcone", "lon": 12.3155, "lat": 45.4408, "geo": [3846, 1317], "x": 511, "y": 189, "terrain": "plains", "popM": 0.9, "infrastructure": 88, "economy": 88, "safety": 90, "strategicImportance": 84}, {"id": "CITY_IT_PMO", "name": "Palermo / Sigonella Sicily Hub (ปาแลร์โม)", "stateId": "IT", "regionName": "Sicily Central Mediterranean", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Military City", "specialty": "เกาะยุทธศาสตร์ใจกลางเมดิเตอร์เรเนียนและฐานโดรนลาดตระเวน Sigonella", "lon": 13.3615, "lat": 38.1157, "geo": [3867, 1493], "x": 507, "y": 220, "terrain": "mountain", "popM": 1.1, "infrastructure": 81, "economy": 80, "safety": 82, "strategicImportance": 90}, {"id": "CITY_ES_BCN", "name": "Barcelona Catalonia Tech & Port (บาร์เซโลนา)", "stateId": "ES", "regionName": "Catalan Mediterranean Coast", "isCapital": false, "tier": 1, "urbanLevel": 5, "archetype": "Port City", "specialty": "ท่าเรือเมดิเตอร์เรเนียน ซูเปอร์คอมพิวเตอร์ ยานยนต์ และเคมีภัณฑ์", "lon": 2.1734, "lat": 41.3851, "geo": [3644, 1416], "x": 474, "y": 206, "terrain": "urban", "popM": 5.6, "infrastructure": 92, "economy": 93, "safety": 87, "strategicImportance": 90}, {"id": "CITY_ES_VLC", "name": "Valencia Container Mega Port (บาเลนเซีย)", "stateId": "ES", "regionName": "Levante Coast", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Port City", "specialty": "ท่าเรือตู้คอนเทนเนอร์ใหญ่ที่สุดในเมดิเตอร์เรเนียนตะวันตกและฐานผลิตแบตเตอรี่", "lon": -0.3763, "lat": 39.4699, "geo": [3592, 1461], "x": 464, "y": 213, "terrain": "plains", "popM": 1.8, "infrastructure": 90, "economy": 89, "safety": 89, "strategicImportance": 86}, {"id": "CITY_ES_SVQ", "name": "Seville Military Airlift Hub (เซบียา)", "stateId": "ES", "regionName": "Andalusia Guadalquivir Basin", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Aerospace City", "specialty": "โรงงานประกอบเครื่องบินลำเลียงทางทหาร Airbus A400M และ C295", "lon": -5.9845, "lat": 37.3891, "geo": [3480, 1509], "x": 445, "y": 222, "terrain": "plains", "popM": 1.5, "infrastructure": 88, "economy": 87, "safety": 88, "strategicImportance": 88}, {"id": "CITY_ES_BIO", "name": "Bilbao Basque Heavy Industry (บิลเบา)", "stateId": "ES", "regionName": "Bay of Biscay North", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "อุตสาหกรรมเหล็กกล้า เครื่องจักรกล พลังงานลม และชิ้นส่วนการบิน ITP Aero", "lon": -2.935, "lat": 43.263, "geo": [3541, 1370], "x": 453, "y": 197, "terrain": "mountain", "popM": 1.1, "infrastructure": 91, "economy": 91, "safety": 90, "strategicImportance": 85}, {"id": "CITY_ES_ZAZ", "name": "Zaragoza Strategic Logistics & Airbase", "stateId": "ES", "regionName": "Ebro Valley Crossroads", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Logistics Hub", "specialty": "ฐานทัพอากาศหลักและชุมทางโลจิสติกส์กึ่งกลางมาดริด-บาร์เซโลนา-บิลเบา", "lon": -0.8891, "lat": 41.6488, "geo": [3582, 1409], "x": 462, "y": 204, "terrain": "plains", "popM": 0.8, "infrastructure": 89, "economy": 88, "safety": 90, "strategicImportance": 86}, {"id": "CITY_ES_AGP", "name": "Málaga Tech Park & Strait Watch", "stateId": "ES", "regionName": "Costa del Sol Southern Coast", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Technology City", "specialty": "อุทยานเทคโนโลยีไมโครอิเล็กทรอนิกส์และเฝ้าระวังทะเลอัลโบรัน", "lon": -4.4214, "lat": 36.7213, "geo": [3512, 1525], "x": 450, "y": 225, "terrain": "plains", "popM": 1.0, "infrastructure": 88, "economy": 87, "safety": 89, "strategicImportance": 83}, {"id": "CITY_ES_ROT", "name": "Rota / Cádiz Atlantic Naval Base (โรตา)", "stateId": "ES", "regionName": "Strait of Gibraltar Approach", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Naval Base City", "specialty": "ฐานทัพเรือหลักและอู่ต่อเรือ Navantia คุมปากช่องแคบยิบรอลตาร์", "lon": -6.3586, "lat": 36.6237, "geo": [3473, 1527], "x": 443, "y": 226, "terrain": "plains", "popM": 0.7, "infrastructure": 89, "economy": 84, "safety": 91, "strategicImportance": 94}, {"id": "CITY_PL_KRK", "name": "Kraków Southern Tech & Academic Hub (คราคูฟ)", "stateId": "PL", "regionName": "Lesser Poland South", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "University City", "specialty": "ศูนย์วิจัยซอฟต์แวร์ AI และวิศวกรรมภาคใต้ของโปแลนด์", "lon": 19.945, "lat": 50.0647, "geo": [3999, 1199], "x": 532, "y": 171, "terrain": "plains", "popM": 1.5, "infrastructure": 87, "economy": 88, "safety": 90, "strategicImportance": 84}, {"id": "CITY_PL_GDN", "name": "Gdańsk / Gdynia Baltic Naval Port (กดัญสก์)", "stateId": "PL", "regionName": "Pomeranian Baltic Coast", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Naval Base City", "specialty": "ท่าเรือน้ำลึกทะเลบอลติก อู่ต่อเรือรบ PGZ และคลังนำเข้าก๊าซ LNG/น้ำมัน", "lon": 18.6466, "lat": 54.352, "geo": [3973, 1084], "x": 526, "y": 151, "terrain": "plains", "popM": 1.3, "infrastructure": 89, "economy": 89, "safety": 90, "strategicImportance": 92}, {"id": "CITY_PL_WRO", "name": "Wrocław Electronics & Logistics (วรอตสวัฟ)", "stateId": "PL", "regionName": "Lower Silesia Industrial Belt", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "ฐานผลิตแบตเตอรี่ อิเล็กทรอนิกส์ และชุมทางโลจิสติกส์เชื่อมเยอรมนี", "lon": 17.0385, "lat": 51.1079, "geo": [3941, 1172], "x": 524, "y": 166, "terrain": "plains", "popM": 1.2, "infrastructure": 88, "economy": 89, "safety": 90, "strategicImportance": 85}, {"id": "CITY_PL_POZ", "name": "Poznań Armored Corps HQ (พอซนัน)", "stateId": "PL", "regionName": "Greater Poland Plain", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Military City", "specialty": "กองบัญชาการกองทัพน้อยยานเกราะและศูนย์ซ่อมบำรุงรถถัง Abrams/K2", "lon": 16.9252, "lat": 52.4064, "geo": [3938, 1137], "x": 523, "y": 160, "terrain": "plains", "popM": 1.0, "infrastructure": 88, "economy": 88, "safety": 90, "strategicImportance": 89}, {"id": "CITY_PL_LOD", "name": "Łódź Central Rail & Drone Hub (วูช)", "stateId": "PL", "regionName": "Central Poland Crossroads", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Logistics Hub", "specialty": "จุดตัดทางหลวงและทางรถไฟกลางประเทศ", "lon": 19.456, "lat": 51.7592, "geo": [3989, 1154], "x": 530, "y": 164, "terrain": "plains", "popM": 0.9, "infrastructure": 85, "economy": 84, "safety": 88, "strategicImportance": 83}, {"id": "CITY_PL_SZZ", "name": "Szczecin NATO Multinational Corps", "stateId": "PL", "regionName": "Oder Estuary Northwest", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Military City", "specialty": "กองบัญชาการกองทัพน้อยพหุชาติภาคตะวันออกเฉียงเหนือและท่าเรือโอเดอร์", "lon": 14.5528, "lat": 53.4285, "geo": [3891, 1110], "x": 515, "y": 155, "terrain": "plains", "popM": 0.7, "infrastructure": 86, "economy": 85, "safety": 89, "strategicImportance": 87}, {"id": "CITY_KR_ICN", "name": "Incheon Aviation & West Sea Naval", "stateId": "KR", "regionName": "Yellow Sea Capital Gateway", "isCapital": false, "tier": 2, "urbanLevel": 5, "archetype": "Port City", "specialty": "ท่าอากาศยานนานาชาติ ท่าเรือทะเลเหลือง และอุตสาหกรรมไบโอเทค", "lon": 126.7052, "lat": 37.4563, "geo": [6134, 1508], "x": 816, "y": 214, "terrain": "urban", "popM": 3.0, "infrastructure": 95, "economy": 93, "safety": 90, "strategicImportance": 91}, {"id": "CITY_KR_TAE", "name": "Daegu / Gumi Electronics & Textile", "stateId": "KR", "regionName": "Yeongnam Inland Basin", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "ฐานผลิตชิ้นส่วนอิเล็กทรอนิกส์ ออปติกส์ และฐานทัพอากาศหลัก", "lon": 128.6014, "lat": 35.8714, "geo": [6172, 1544], "x": 824, "y": 221, "terrain": "plains", "popM": 2.4, "infrastructure": 92, "economy": 90, "safety": 92, "strategicImportance": 86}, {"id": "CITY_KR_DJN", "name": "Daejeon ADD Defense R&D Science City", "stateId": "KR", "regionName": "Daedeok Innopolis Core", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Technology City", "specialty": "สำนักงานพัฒนาเทคโนโลยีกลาโหม (ADD) ขีปนาวุธ วิจัยนิวเคลียร์ และอวกาศ", "lon": 127.3845, "lat": 36.3504, "geo": [6148, 1533], "x": 819, "y": 220, "terrain": "plains", "popM": 1.5, "infrastructure": 95, "economy": 92, "safety": 93, "strategicImportance": 92}, {"id": "CITY_KR_KWJ", "name": "Gwangju AI & Photonics Hub (กวางจู)", "stateId": "KR", "regionName": "Honam Southwestern Plain", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Technology City", "specialty": "ศูนย์ดาต้าเซ็นเตอร์ AI แห่งชาติ ยานยนต์ และเกษตรกรรมภาคตะวันตกเฉียงใต้", "lon": 126.8526, "lat": 35.1595, "geo": [6137, 1560], "x": 818, "y": 226, "terrain": "plains", "popM": 1.4, "infrastructure": 91, "economy": 89, "safety": 92, "strategicImportance": 83}, {"id": "CITY_KR_USN", "name": "Ulsan Mega Shipyard & Petrochemical", "stateId": "KR", "regionName": "East Sea Heavy Industry", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "อู่ต่อเรือรบที่ใหญ่ที่สุดในโลก (HD Hyundai) ยานยนต์ และโรงกลั่นน้ำมัน", "lon": 129.3114, "lat": 35.5384, "geo": [6186, 1552], "x": 826, "y": 223, "terrain": "plains", "popM": 1.1, "infrastructure": 94, "economy": 95, "safety": 92, "strategicImportance": 93}, {"id": "CITY_VN_VCA", "name": "Can Tho Mekong Granary (เกิ่นเทอ)", "stateId": "VN", "regionName": "Mekong Delta Center", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Agricultural City", "specialty": "ศูนย์กลางการผลิตข้าว ประมง และโลจิสติกส์สามเหลี่ยมปากแม่น้ำโขง", "lon": 105.7469, "lat": 10.0452, "geo": [5715, 2092], "x": 761, "y": 360, "terrain": "plains", "popM": 1.6, "infrastructure": 80, "economy": 82, "safety": 88, "strategicImportance": 82}, {"id": "CITY_VN_CXR", "name": "Cam Ranh / Nha Trang Deep Naval Base", "stateId": "VN", "regionName": "South Central Coast", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Naval Base City", "specialty": "ฐานทัพเรือน้ำลึกยุทธศาสตร์และกองเรือดำน้ำชั้น Kilo คุมทะเลจีนใต้", "lon": 109.1967, "lat": 11.9981, "geo": [5784, 2053], "x": 771, "y": 351, "terrain": "plains", "popM": 0.9, "infrastructure": 85, "economy": 81, "safety": 90, "strategicImportance": 93}, {"id": "CITY_VN_HUI", "name": "Hue Central Heritage & Corridor (เว้)", "stateId": "VN", "regionName": "Central Vietnam Narrow Waist", "isCapital": false, "tier": 4, "urbanLevel": 3, "archetype": "University City", "specialty": "ศูนย์การศึกษาภาคกลางและจุดเชื่อมเส้นทางเหนือ-ใต้", "lon": 107.5909, "lat": 16.4637, "geo": [5752, 1962], "x": 766, "y": 333, "terrain": "plains", "popM": 1.1, "infrastructure": 81, "economy": 80, "safety": 89, "strategicImportance": 79}, {"id": "CITY_VN_BHA", "name": "Bien Hoa / Dong Nai Industrial & Airbase", "stateId": "VN", "regionName": "Southern Industrial Belt", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "นิคมอุตสาหกรรมหนักภาคใต้และฐานทัพอากาศขับไล่ Su-30MK2", "lon": 106.8427, "lat": 10.9574, "geo": [5737, 2074], "x": 764, "y": 356, "terrain": "plains", "popM": 2.8, "infrastructure": 85, "economy": 88, "safety": 87, "strategicImportance": 88}, {"id": "CITY_ID_BDO", "name": "Bandung PT Pindad & Aerospace (บันดุง)", "stateId": "ID", "regionName": "West Java Highlands", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Aerospace City", "specialty": "ศูนย์อุตสาหกรรมป้องกันประเทศ (PT Pindad / PT DI Aerospace) และมหาวิทยาลัย ITB", "lon": 107.6191, "lat": -6.9175, "geo": [5752, 2432], "x": 760, "y": 418, "terrain": "mountain", "popM": 3.8, "infrastructure": 85, "economy": 86, "safety": 87, "strategicImportance": 89}, {"id": "CITY_ID_UPG", "name": "Makassar Sulawesi Strait Hub (มากัสซาร์)", "stateId": "ID", "regionName": "South Sulawesi Maritime Gate", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Port City", "specialty": "ศูนย์กลางการเดินเรืออินโดนีเซียตะวันออกและแปรรูปแร่นิกเกิล", "lon": 119.4327, "lat": -5.1477, "geo": [5989, 2397], "x": 791, "y": 411, "terrain": "plains", "popM": 2.1, "infrastructure": 82, "economy": 84, "safety": 85, "strategicImportance": 87}, {"id": "CITY_ID_SRG", "name": "Semarang Central Java Manufacturing", "stateId": "ID", "regionName": "Central Java North Coast", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "ฐานอุตสาหกรรมการผลิตและท่าเรือเกาะชวาตอนกลาง", "lon": 110.4203, "lat": -6.9667, "geo": [5808, 2433], "x": 768, "y": 419, "terrain": "plains", "popM": 2.0, "infrastructure": 83, "economy": 84, "safety": 86, "strategicImportance": 81}, {"id": "CITY_ID_PLM", "name": "Palembang South Sumatra Energy", "stateId": "ID", "regionName": "Musi River Basin Sumatra", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Energy City", "specialty": "แหล่งผลิตน้ำมัน ก๊าซธรรมชาติ ถ่านหิน และยางพารา", "lon": 104.7754, "lat": -2.9761, "geo": [5696, 2353], "x": 753, "y": 403, "terrain": "plains", "popM": 1.9, "infrastructure": 81, "economy": 83, "safety": 85, "strategicImportance": 84}, {"id": "CITY_ID_BTH", "name": "Batam / Natuna Forward Watch (บาตัม)", "stateId": "ID", "regionName": "Riau Archipelago Strait", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "เขตอุตสาหกรรมอิเล็กทรอนิกส์-ต่อเรือประชิดช่องแคบสิงคโปร์และทะเลนาตูนา", "lon": 104.0305, "lat": 1.0456, "geo": [5681, 2273], "x": 753, "y": 388, "terrain": "plains", "popM": 1.5, "infrastructure": 87, "economy": 88, "safety": 87, "strategicImportance": 90}, {"id": "CITY_ID_BPN", "name": "Balikpapan Borneo Oil Refinery", "stateId": "ID", "regionName": "Makassar Strait Energy Coast", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Energy City", "specialty": "โรงกลั่นน้ำมันหลักและท่าเรือส่งกำลังบำรุงเมืองหลวงนูซันตารา", "lon": 116.8312, "lat": -1.2379, "geo": [5937, 2318], "x": 785, "y": 398, "terrain": "forest", "popM": 0.9, "infrastructure": 84, "economy": 86, "safety": 88, "strategicImportance": 86}, {"id": "CITY_PH_MNL", "name": "Manila National Capital (มะนิลา)", "stateId": "PH", "regionName": "Luzon Manila Bay Core", "isCapital": true, "tier": 1, "urbanLevel": 5, "archetype": "Capital", "specialty": "ศูนย์บัญชาการรัฐบาล การเงิน ท่าเรือมะนิลา และกองบัญชาการกองทัพ", "lon": 120.9842, "lat": 14.5995, "geo": [6020, 2000], "x": 800, "y": 324, "terrain": "urban", "popM": 14.4, "infrastructure": 83, "economy": 87, "safety": 81, "strategicImportance": 93}, {"id": "CITY_PH_QZN", "name": "Quezon City Camp Aguinaldo & Tech", "stateId": "PH", "regionName": "Metro Manila North", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "University City", "specialty": "ที่ตั้งกองบัญชาการทหารสูงสุด มหาวิทยาลัยแห่งชาติ และบริการไอที", "lon": 121.0437, "lat": 14.676, "geo": [6021, 1998], "x": 800, "y": 323, "terrain": "urban", "popM": 3.1, "infrastructure": 84, "economy": 86, "safety": 82, "strategicImportance": 86}, {"id": "CITY_PH_CEB", "name": "Cebu Visayas Maritime Hub (เซบู)", "stateId": "PH", "regionName": "Central Visayas Archipelago", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Port City", "specialty": "ศูนย์กลางการเดินเรือ การต่อเรือพาณิชย์ และเศรษฐกิจภาคกลางหมู่เกาะ", "lon": 123.8854, "lat": 10.3157, "geo": [6078, 2087], "x": 806, "y": 345, "terrain": "plains", "popM": 3.2, "infrastructure": 84, "economy": 86, "safety": 85, "strategicImportance": 87}, {"id": "CITY_PH_DVO", "name": "Davao Mindanao Southern Gate (ดาเวา)", "stateId": "PH", "regionName": "Southern Mindanao Gulf", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Agricultural City", "specialty": "ศูนย์กลางเกษตรส่งออกและท่าเรือภาคใต้เชื่อมอินโดนีเซีย-บอร์เนียว", "lon": 125.6128, "lat": 7.0731, "geo": [6112, 2152], "x": 809, "y": 359, "terrain": "plains", "popM": 1.9, "infrastructure": 82, "economy": 83, "safety": 83, "strategicImportance": 84}, {"id": "CITY_PH_SFS", "name": "Subic Bay Naval & Shipyard Base (ซูบิค)", "stateId": "PH", "regionName": "Zambales West Philippine Sea", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Naval Base City", "specialty": "ฐานทัพเรือน้ำลึกและอู่ซ่อมบำรุงเรือรบหันหน้าออกสู่ทะเลจีนใต้", "lon": 120.2828, "lat": 14.8235, "geo": [6006, 1995], "x": 798, "y": 323, "terrain": "plains", "popM": 0.7, "infrastructure": 86, "economy": 84, "safety": 88, "strategicImportance": 94}, {"id": "CITY_PH_CRK", "name": "Clark / Angeles Air & Logistics Hub", "stateId": "PH", "regionName": "Central Luzon Corridor", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Aerospace City", "specialty": "ฐานทัพอากาศหลัก คลังส่งกำลังบำรุง และนิคมเซมิคอนดักเตอร์", "lon": 120.56, "lat": 15.186, "geo": [6011, 1988], "x": 799, "y": 321, "terrain": "plains", "popM": 0.9, "infrastructure": 87, "economy": 86, "safety": 88, "strategicImportance": 91}, {"id": "CITY_PH_ZAM", "name": "Zamboanga Sulu Strait Fortress", "stateId": "PH", "regionName": "Western Mindanao Peninsula", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Military City", "specialty": "กองบัญชาการทหารภาคตะวันตกเฉียงใต้คุมช่องแคบซูลู-เซเลบีส", "lon": 122.079, "lat": 6.9214, "geo": [6042, 2155], "x": 801, "y": 361, "terrain": "plains", "popM": 1.0, "infrastructure": 77, "economy": 78, "safety": 75, "strategicImportance": 85}, {"id": "CITY_PH_ILO", "name": "Iloilo Panay Agro-Commercial Center", "stateId": "PH", "regionName": "Western Visayas", "isCapital": false, "tier": 4, "urbanLevel": 3, "archetype": "Agricultural City", "specialty": "ศูนย์การค้าเกษตรกรรมและการศึกษาแห่งหมู่เกาะวิสายาส์ตะวันตก", "lon": 122.5621, "lat": 10.7202, "geo": [6051, 2078], "x": 803, "y": 343, "terrain": "plains", "popM": 0.9, "infrastructure": 81, "economy": 81, "safety": 86, "strategicImportance": 78}, {"id": "CITY_MY_JHB", "name": "Johor Bahru Southern Strait Industrial", "stateId": "MY", "regionName": "Iskandar Southern Corridor", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "เขตเศรษฐกิจพิเศษเชื่อมต่อสิงคโปร์ ดาต้าเซ็นเตอร์ และปิโตรเคมี Pengerang", "lon": 103.7414, "lat": 1.4927, "geo": [5675, 2264], "x": 752, "y": 386, "terrain": "urban", "popM": 2.2, "infrastructure": 89, "economy": 90, "safety": 88, "strategicImportance": 90}, {"id": "CITY_MY_BKI", "name": "Kota Kinabalu / Sepanggar Sub Base", "stateId": "MY", "regionName": "Sabah North Borneo", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Naval Base City", "specialty": "ฐานทัพเรือดำน้ำ Scorpène คุมทะเลจีนใต้ฝั่งตะวันออกและบอร์เนียวเหนือ", "lon": 116.0753, "lat": 5.9804, "geo": [5922, 2174], "x": 786, "y": 370, "terrain": "mountain", "popM": 0.9, "infrastructure": 83, "economy": 83, "safety": 87, "strategicImportance": 91}, {"id": "CITY_MY_KCH", "name": "Kuching / Bintulu Sarawak Energy", "stateId": "MY", "regionName": "Sarawak Borneo Coast", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Energy City", "specialty": "ศูนย์ผลิตก๊าซธรรมชาติเหลว (LNG) พลังงานน้ำ และอะลูมิเนียม", "lon": 110.3592, "lat": 1.5533, "geo": [5807, 2263], "x": 770, "y": 389, "terrain": "forest", "popM": 1.2, "infrastructure": 84, "economy": 86, "safety": 89, "strategicImportance": 86}, {"id": "CITY_MY_KUA", "name": "Kuantan East Coast Rail & Naval Port", "stateId": "MY", "regionName": "Pahang South China Sea Coast", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Port City", "specialty": "ท่าเรือฝั่งตะวันออกของคาบสมุทรมลายูและฐานทัพเรือภาคที่ 1", "lon": 103.326, "lat": 3.8077, "geo": [5666, 2218], "x": 751, "y": 379, "terrain": "plains", "popM": 0.7, "infrastructure": 84, "economy": 83, "safety": 88, "strategicImportance": 85}, {"id": "CITY_MY_MLK", "name": "Melaka Strait Refinery & Maritime Gate", "stateId": "MY", "regionName": "Central Malacca Strait", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Port City", "specialty": "จุดยุทธศาสตร์คอคอดช่องแคบมะละกาและโรงกลั่นน้ำมัน", "lon": 102.2501, "lat": 2.1896, "geo": [5645, 2250], "x": 748, "y": 384, "terrain": "plains", "popM": 0.9, "infrastructure": 86, "economy": 85, "safety": 89, "strategicImportance": 88}, {"id": "CITY_MY_LUM", "name": "Lumut Fleet HQ & Boustead Shipyard", "stateId": "MY", "regionName": "Perak Malacca Strait", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Naval Base City", "specialty": "ฐานทัพเรือใหญ่ที่สุดของราชนาวีมาเลเซียและอู่ต่อเรือรบ", "lon": 100.6295, "lat": 4.2333, "geo": [5613, 2209], "x": 743, "y": 378, "terrain": "plains", "popM": 0.5, "infrastructure": 85, "economy": 82, "safety": 90, "strategicImportance": 90}, {"id": "CITY_SG_JUR", "name": "Jurong Island & Tuas Mega Port (จูรง-ทัวส์)", "stateId": "SG", "regionName": "Western Maritime & Petrochemical", "isCapital": false, "tier": 2, "urbanLevel": 5, "archetype": "Port City", "specialty": "ท่าเรืออัตโนมัติที่ใหญ่ที่สุดในโลกและคลังกลั่นน้ำมัน-เคมีภัณฑ์ยุทธศาสตร์", "lon": 103.68, "lat": 1.3, "geo": [5674, 2268], "x": 752, "y": 387, "terrain": "urban", "popM": 1.5, "infrastructure": 98, "economy": 97, "safety": 96, "strategicImportance": 95}, {"id": "CITY_SG_CHG", "name": "Changi Naval & Airbase Bastion (ชางงี)", "stateId": "SG", "regionName": "Eastern Strait Command", "isCapital": false, "tier": 3, "urbanLevel": 5, "archetype": "Naval Base City", "specialty": "ฐานทัพเรือน้ำลึกรองรับเรือบรรทุกเครื่องบินและฐานทัพอากาศชางงี", "lon": 103.9915, "lat": 1.355, "geo": [5680, 2267], "x": 753, "y": 387, "terrain": "urban", "popM": 1.1, "infrastructure": 98, "economy": 96, "safety": 97, "strategicImportance": 96}, {"id": "CITY_SG_WDL", "name": "Woodlands / Seletar Aerospace & Wafer Fab", "stateId": "SG", "regionName": "Northern Tech & Aerospace Corridor", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Aerospace City", "specialty": "นิคมอุตสาหกรรมการบิน ST Engineering และโรงงานผลิตแผ่นเวเฟอร์ชิป", "lon": 103.82, "lat": 1.425, "geo": [5676, 2265], "x": 752, "y": 387, "terrain": "urban", "popM": 1.2, "infrastructure": 96, "economy": 96, "safety": 96, "strategicImportance": 91}, {"id": "CITY_MM_MLM", "name": "Mawlamyine Andaman Coast Gate (เหม่าละแหม่ง)", "stateId": "MM", "regionName": "Mon State Gulf of Martaban", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Port City", "specialty": "เมืองท่าชายฝั่งอันดามันและเส้นทางเชื่อมด่านแม่สอด-เมียวดีของไทย", "lon": 97.6283, "lat": 16.4905, "geo": [5553, 1961], "x": 729, "y": 337, "terrain": "plains", "popM": 0.6, "infrastructure": 68, "economy": 70, "safety": 62, "strategicImportance": 81}, {"id": "CITY_MM_KYP", "name": "Kyaukphyu Deep Sea Port & Pipeline", "stateId": "MM", "regionName": "Rakhine Bay of Bengal", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Energy City", "specialty": "ท่าเรือน้ำลึกอ่าวเบงกอลและจุดเริ่มต้นท่อส่งน้ำมัน-ก๊าซธรรมชาติสู่คุนหมิง", "lon": 93.5489, "lat": 19.4264, "geo": [5471, 1900], "x": 717, "y": 323, "terrain": "plains", "popM": 0.4, "infrastructure": 72, "economy": 74, "safety": 58, "strategicImportance": 89}, {"id": "CITY_MM_MYT", "name": "Myitkyina Northern Jade & Rare Earths", "stateId": "MM", "regionName": "Kachin Highland Frontier", "isCapital": false, "tier": 3, "urbanLevel": 2, "archetype": "Mining City", "specialty": "แหล่งแร่หายาก (Heavy Rare Earths) และหยกสำคัญบริเวณพรมแดนตอนเหนือ", "lon": 97.3964, "lat": 25.3833, "geo": [5548, 1775], "x": 720, "y": 284, "terrain": "mountain", "popM": 0.5, "infrastructure": 62, "economy": 68, "safety": 52, "strategicImportance": 85}, {"id": "CITY_MM_BSX", "name": "Pathein / Hainggyi Naval Watch (พะสิม)", "stateId": "MM", "regionName": "Western Irrawaddy Delta", "isCapital": false, "tier": 4, "urbanLevel": 3, "archetype": "Agricultural City", "specialty": "อู่ข้าวอู่น้ำปากแม่น้ำอิรวดีและฐานทัพเรือปากอ่าวเบงกอล", "lon": 94.7321, "lat": 16.7792, "geo": [5495, 1955], "x": 720, "y": 336, "terrain": "plains", "popM": 0.7, "infrastructure": 67, "economy": 69, "safety": 64, "strategicImportance": 78}, {"id": "CITY_PK_ISB", "name": "Islamabad Federal Capital (อิสลามาบัด)", "stateId": "PK", "regionName": "Potohar Plateau Capital", "isCapital": true, "tier": 1, "urbanLevel": 4, "archetype": "Capital", "specialty": "ศูนย์บัญชาการรัฐบาล คณะกรรมการยุทธศาสตร์นิวเคลียร์ และการทูต", "lon": 73.0479, "lat": 33.6844, "geo": [5061, 1594], "x": 661, "y": 256, "terrain": "mountain", "popM": 2.4, "infrastructure": 83, "economy": 82, "safety": 80, "strategicImportance": 93}, {"id": "CITY_PK_KHI", "name": "Karachi Arabian Sea Mega Port (การาจี)", "stateId": "PK", "regionName": "Sindh Coast Metropolis", "isCapital": false, "tier": 1, "urbanLevel": 5, "archetype": "Port City", "specialty": "ศูนย์กลางการเงิน ท่าเรือหลัก ฐานทัพเรือปากีสถาน และโรงไฟฟ้านิวเคลียร์", "lon": 67.0011, "lat": 24.8607, "geo": [4940, 1786], "x": 641, "y": 300, "terrain": "urban", "popM": 17.2, "infrastructure": 79, "economy": 86, "safety": 72, "strategicImportance": 94}, {"id": "CITY_PK_LHE", "name": "Lahore Punjab Cultural & Industrial Heart", "stateId": "PK", "regionName": "Punjab Ravi Plains", "isCapital": false, "tier": 1, "urbanLevel": 5, "archetype": "Industrial City", "specialty": "มหานครอุตสาหกรรมสิ่งทอ วิศวกรรม ไอที และปราการพรมแดนตะวันออก", "lon": 74.3587, "lat": 31.5204, "geo": [5087, 1642], "x": 665, "y": 268, "terrain": "plains", "popM": 13.9, "infrastructure": 81, "economy": 84, "safety": 77, "strategicImportance": 90}, {"id": "CITY_PK_RWP", "name": "Rawalpindi GHQ & Kamra Aviation", "stateId": "PK", "regionName": "Northern Punjab Garrison", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Military City", "specialty": "กองบัญชาการกองทัพบก (GHQ) โรงงานสร้างเครื่องบินรบ JF-17 (PAC Kamra) และรถถัง Taxila", "lon": 73.0169, "lat": 33.5651, "geo": [5060, 1596], "x": 661, "y": 257, "terrain": "plains", "popM": 2.5, "infrastructure": 82, "economy": 80, "safety": 81, "strategicImportance": 95}, {"id": "CITY_PK_GWD", "name": "Gwadar Deep Sea Strategic Port (กวาดาร์)", "stateId": "PK", "regionName": "Balochistan Makran Coast", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Naval Base City", "specialty": "ท่าเรือน้ำลึกยุทธศาสตร์ปากอ่าวโอมานเชื่อมระเบียงเศรษฐกิจ CPEC", "lon": 62.3225, "lat": 25.1216, "geo": [4846, 1781], "x": 629, "y": 299, "terrain": "desert", "popM": 0.3, "infrastructure": 78, "economy": 77, "safety": 66, "strategicImportance": 92}, {"id": "CITY_PK_LYP", "name": "Faisalabad Textile & Agro-Industry", "stateId": "PK", "regionName": "Central Punjab Plains", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "ศูนย์กลางอุตสาหกรรมสิ่งทอ เคมีเกษตร และโรงงานผลิตอาหาร", "lon": 73.135, "lat": 31.4504, "geo": [5063, 1643], "x": 662, "y": 268, "terrain": "plains", "popM": 3.8, "infrastructure": 77, "economy": 81, "safety": 76, "strategicImportance": 80}, {"id": "CITY_PK_PEW", "name": "Peshawar Khyber Frontier Gate (เปศวาร์)", "stateId": "PK", "regionName": "Khyber Pass Northwestern Gate", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Border City", "specialty": "กองบัญชาการแนวหน้าภาคตะวันตกเฉียงเหนือคุมช่องเขาไคเบอร์", "lon": 71.5249, "lat": 34.0151, "geo": [5030, 1586], "x": 657, "y": 254, "terrain": "mountain", "popM": 2.4, "infrastructure": 73, "economy": 74, "safety": 65, "strategicImportance": 85}, {"id": "CITY_PK_MUX", "name": "Multan Southern Punjab Corps & Agri", "stateId": "PK", "regionName": "Chenab River Basin", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Agricultural City", "specialty": "ศูนย์กลางการเกษตรฝ้าย-ข้าวสาลี และกองทัพน้อยยานเกราะจู่โจมภาคใต้", "lon": 71.5249, "lat": 30.1575, "geo": [5030, 1672], "x": 657, "y": 274, "terrain": "plains", "popM": 2.2, "infrastructure": 76, "economy": 78, "safety": 76, "strategicImportance": 82}, {"id": "CITY_TR_AYT", "name": "Antalya / Aksaz Med Naval Base", "stateId": "TR", "regionName": "Mediterranean Southern Coast", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Naval Base City", "specialty": "การท่องเที่ยว พลังงาน และฐานทัพเรือหลักเมดิเตอร์เรเนียน (Aksaz)", "lon": 30.7133, "lat": 36.8969, "geo": [4214, 1521], "x": 546, "y": 232, "terrain": "plains", "popM": 2.6, "infrastructure": 87, "economy": 87, "safety": 86, "strategicImportance": 87}, {"id": "CITY_TR_ADA", "name": "Adana / Incirlik Strategic Air Hub", "stateId": "TR", "regionName": "Cilician Plains Southeast", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Military City", "specialty": "ฐานทัพอากาศยุทธศาสตร์อินจีร์ลิกและอุตสาหกรรมเกษตร-เคมี", "lon": 35.3213, "lat": 37.0, "geo": [4306, 1518], "x": 557, "y": 232, "terrain": "plains", "popM": 2.3, "infrastructure": 85, "economy": 84, "safety": 81, "strategicImportance": 91}, {"id": "CITY_TR_BTZ", "name": "Bursa / Kocaeli Automotive & Shipyard", "stateId": "TR", "regionName": "Sea of Marmara Industrial Belt", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "ฐานผลิตรถยนต์ ยานเกราะ และอู่ต่อเรือรบ Gölcük", "lon": 29.061, "lat": 40.1885, "geo": [4181, 1444], "x": 545, "y": 212, "terrain": "plains", "popM": 3.2, "infrastructure": 88, "economy": 89, "safety": 86, "strategicImportance": 88}, {"id": "CITY_TR_GZT", "name": "Gaziantep Southeastern Industrial Gate", "stateId": "TR", "regionName": "Southeastern Anatolia", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Border City", "specialty": "ศูนย์อุตสาหกรรมการผลิตและฐานส่งกำลังบำรุงพรมแดนใต้", "lon": 37.3833, "lat": 37.0662, "geo": [4348, 1517], "x": 561, "y": 232, "terrain": "plains", "popM": 2.1, "infrastructure": 82, "economy": 83, "safety": 78, "strategicImportance": 84}, {"id": "CITY_TR_SZF", "name": "Samsun / Trabzon Black Sea Port", "stateId": "TR", "regionName": "Black Sea Northern Coast", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Port City", "specialty": "ท่าเรือหลักและฐานตรวจการณ์ทางทะเลฝั่งทะเลดำของตุรกี", "lon": 36.33, "lat": 41.2867, "geo": [4327, 1418], "x": 562, "y": 209, "terrain": "mountain", "popM": 1.4, "infrastructure": 83, "economy": 82, "safety": 85, "strategicImportance": 85}, {"id": "CITY_SA_DMM", "name": "Dammam / Dhahran Aramco Energy Core", "stateId": "SA", "regionName": "Eastern Province Persian Gulf", "isCapital": false, "tier": 1, "urbanLevel": 5, "archetype": "Energy City", "specialty": "ศูนย์บัญชาการน้ำมัน Saudi Aramco ท่าเรือส่งออก Ras Tanura และฐานบินกษัตริย์อับดุลอาซิซ", "lon": 50.0888, "lat": 26.4207, "geo": [4602, 1753], "x": 587, "y": 284, "terrain": "desert", "popM": 3.1, "infrastructure": 92, "economy": 96, "safety": 86, "strategicImportance": 97}, {"id": "CITY_SA_JUB", "name": "Jubail Industrial & Naval Base (จูเบล)", "stateId": "SA", "regionName": "Persian Gulf Industrial Coast", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "เมืองอุตสาหกรรมปิโตรเคมีที่ใหญ่ที่สุดในตะวันออกกลางและฐานทัพเรือกองเรือตะวันออก", "lon": 49.6583, "lat": 27.0046, "geo": [4593, 1740], "x": 586, "y": 281, "terrain": "desert", "popM": 0.9, "infrastructure": 91, "economy": 93, "safety": 88, "strategicImportance": 92}, {"id": "CITY_SA_MKX", "name": "Mecca Spiritual Metropolis (มักกะห์)", "stateId": "SA", "regionName": "Hejaz Western Region", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Financial City", "specialty": "ศูนย์กลางศาสนาอิสลามโลก โครงข่ายรถไฟความเร็วสูง Haramain และภาคบริการ", "lon": 39.8262, "lat": 21.3891, "geo": [4396, 1859], "x": 554, "y": 294, "terrain": "desert", "popM": 2.4, "infrastructure": 90, "economy": 88, "safety": 90, "strategicImportance": 90}, {"id": "CITY_SA_MED", "name": "Medina Hejaz Logistics & Rail Hub", "stateId": "SA", "regionName": "Hejaz Northern Inland", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Logistics Hub", "specialty": "ศูนย์คมนาคมและวัฒนธรรมภาคตะวันตก", "lon": 39.6142, "lat": 24.5247, "geo": [4392, 1793], "x": 554, "y": 285, "terrain": "desert", "popM": 1.6, "infrastructure": 89, "economy": 86, "safety": 90, "strategicImportance": 85}, {"id": "CITY_SA_TUU", "name": "Tabuk Northwestern Armored Command", "stateId": "SA", "regionName": "Northwestern Red Sea Approach", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Military City", "specialty": "ฐานทัพบกและฐานทัพอากาศขนาดใหญ่ภาคตะวันตกเฉียงเหนือใกล้โครงการ NEOM", "lon": 36.5662, "lat": 28.3835, "geo": [4331, 1710], "x": 550, "y": 273, "terrain": "desert", "popM": 0.7, "infrastructure": 86, "economy": 84, "safety": 88, "strategicImportance": 88}, {"id": "CITY_SA_YNB", "name": "Yanbu Red Sea Pipeline & Refinery Port", "stateId": "SA", "regionName": "Red Sea Energy Terminal", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Energy City", "specialty": "ปลายท่อส่งน้ำมัน East-West Pipeline ออกสู่ทะเลแดงเพื่อเลี่ยงช่องแคบฮอร์มุซ", "lon": 38.0618, "lat": 24.0895, "geo": [4361, 1802], "x": 550, "y": 286, "terrain": "desert", "popM": 0.6, "infrastructure": 90, "economy": 91, "safety": 89, "strategicImportance": 93}, {"id": "CITY_IR_THR", "name": "Tehran Alborz Capital (เตหะราน)", "stateId": "IR", "regionName": "Alborz Southern Foothills", "isCapital": true, "tier": 1, "urbanLevel": 5, "archetype": "Capital", "specialty": "ศูนย์บัญชาการสูงสุด อุตสาหกรรมอากาศยาน-ขีปนาวุธ และมหาวิทยาลัยวิจัย", "lon": 51.389, "lat": 35.6892, "geo": [4628, 1548], "x": 599, "y": 241, "terrain": "mountain", "popM": 14.2, "infrastructure": 83, "economy": 82, "safety": 79, "strategicImportance": 95}, {"id": "CITY_IR_IFN", "name": "Isfahan Nuclear & Defense Core (อิสฟาฮาน)", "stateId": "IR", "regionName": "Central Iranian Plateau", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Technology City", "specialty": "ศูนย์วิจัยเทคโนโลยีนิวเคลียร์ โรงงานเหล็กกล้า และการผลิตโดรน/ขีปนาวุธ", "lon": 51.666, "lat": 32.6539, "geo": [4633, 1617], "x": 597, "y": 256, "terrain": "mountain", "popM": 2.3, "infrastructure": 83, "economy": 82, "safety": 82, "strategicImportance": 94}, {"id": "CITY_IR_BND", "name": "Bandar Abbas Hormuz Fortress (บันดาร์อับบาส)", "stateId": "IR", "regionName": "Strait of Hormuz North Coast", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Naval Base City", "specialty": "ฐานทัพเรือหลักและท่าเรือ Shahid Rajaee ควบคุมปากช่องแคบฮอร์มุซโดยตรง", "lon": 56.2666, "lat": 27.1832, "geo": [4725, 1736], "x": 611, "y": 286, "terrain": "desert", "popM": 0.8, "infrastructure": 82, "economy": 83, "safety": 80, "strategicImportance": 97}, {"id": "CITY_IR_MHD", "name": "Mashhad Khorasan Northeastern Hub", "stateId": "IR", "regionName": "Khorasan Eastern Gateway", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Logistics Hub", "specialty": "มหานครใหญ่อันดับสองและชุมทางรถไฟเชื่อมเอเชียกลาง", "lon": 59.6068, "lat": 36.2605, "geo": [4792, 1535], "x": 626, "y": 239, "terrain": "mountain", "popM": 3.4, "infrastructure": 80, "economy": 80, "safety": 81, "strategicImportance": 84}, {"id": "CITY_IR_TBZ", "name": "Tabriz Northwestern Industrial Gate", "stateId": "IR", "regionName": "East Azerbaijan Highlands", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "อุตสาหกรรมเครื่องจักรกล ปิโตรเคมี และปราการพรมแดนคอเคซัส-ตุรกี", "lon": 46.2919, "lat": 38.08, "geo": [4526, 1493], "x": 585, "y": 228, "terrain": "mountain", "popM": 1.8, "infrastructure": 81, "economy": 81, "safety": 80, "strategicImportance": 86}, {"id": "CITY_IR_SYZ", "name": "Shiraz Electronics & Radar Hub (ชีราซ)", "stateId": "IR", "regionName": "Fars Southern Zagros", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Technology City", "specialty": "ศูนย์อุตสาหกรรมอิเล็กทรอนิกส์ เรดาร์ทหาร และเกษตรกรรมภาคใต้", "lon": 52.5837, "lat": 29.5918, "geo": [4652, 1684], "x": 598, "y": 271, "terrain": "mountain", "popM": 1.9, "infrastructure": 82, "economy": 81, "safety": 82, "strategicImportance": 86}, {"id": "CITY_IR_AWZ", "name": "Ahvaz Khuzestan Oil Fields (อาห์วาซ)", "stateId": "IR", "regionName": "Khuzestan Lowlands", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Energy City", "specialty": "แหล่งผลิตน้ำมันดิบและก๊าซธรรมชาติหลักของอิหร่านใกล้พรมแดนอ่าวเปอร์เซีย", "lon": 48.6706, "lat": 31.3183, "geo": [4573, 1646], "x": 586, "y": 262, "terrain": "desert", "popM": 1.4, "infrastructure": 79, "economy": 86, "safety": 75, "strategicImportance": 92}, {"id": "CITY_IR_BUZ", "name": "Bushehr Nuclear Power & Gulf Port", "stateId": "IR", "regionName": "Persian Gulf Central Coast", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Energy City", "specialty": "โรงไฟฟ้านิวเคลียร์บูเชห์รและท่าเรือส่งออกน้ำมันเกาะคาร์ก (Kharg Island)", "lon": 50.8385, "lat": 28.9234, "geo": [4617, 1699], "x": 592, "y": 274, "terrain": "desert", "popM": 0.5, "infrastructure": 81, "economy": 84, "safety": 80, "strategicImportance": 91}, {"id": "CITY_IL_JRS", "name": "Jerusalem Capital Core (เยรูซาเลม)", "stateId": "IL", "regionName": "Judean Hills Capital", "isCapital": true, "tier": 1, "urbanLevel": 4, "archetype": "Capital", "specialty": "ศูนย์บริหารรัฐ รัฐสภา Knesset และสถาบันวิจัย", "lon": 35.2137, "lat": 31.7683, "geo": [4304, 1636], "x": 550, "y": 260, "terrain": "mountain", "popM": 1.0, "infrastructure": 90, "economy": 88, "safety": 80, "strategicImportance": 94}, {"id": "CITY_IL_TLV", "name": "Tel Aviv Silicon Wadi & Kirya HQ (เทลอาวีฟ)", "stateId": "IL", "regionName": "Mediterranean Coastal Plain", "isCapital": false, "tier": 1, "urbanLevel": 5, "archetype": "Technology City", "specialty": "ศูนย์กลางการเงิน ไซเบอร์ AI กลาโหม (IAI) และกองบัญชาการทหารสูงสุด HaKirya", "lon": 34.7818, "lat": 32.0853, "geo": [4296, 1629], "x": 549, "y": 258, "terrain": "urban", "popM": 4.3, "infrastructure": 95, "economy": 96, "safety": 85, "strategicImportance": 97}, {"id": "CITY_IL_HFA", "name": "Haifa Naval Base & Rafael Defense (ไฮฟา)", "stateId": "IL", "regionName": "Mount Carmel Bay", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Naval Base City", "specialty": "ฐานทัพเรือดำน้ำชั้น Dolphin ท่าเรือหลัก และศูนย์วิจัยขีปนาวุธ Rafael/Elbit", "lon": 34.9896, "lat": 32.794, "geo": [4300, 1614], "x": 550, "y": 255, "terrain": "plains", "popM": 1.1, "infrastructure": 93, "economy": 93, "safety": 84, "strategicImportance": 94}, {"id": "CITY_IL_BEV", "name": "Beersheba Negev Cyber & Air Shield", "stateId": "IL", "regionName": "Northern Negev Desert", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Military City", "specialty": "ศูนย์บัญชาการไซเบอร์แห่งชาติและฐานทัพอากาศ F-35I Adir (Nevatim)", "lon": 34.7913, "lat": 31.2518, "geo": [4296, 1648], "x": 548, "y": 262, "terrain": "desert", "popM": 0.4, "infrastructure": 91, "economy": 89, "safety": 84, "strategicImportance": 93}, {"id": "CITY_IL_ASD", "name": "Ashdod Mediterranean Container Port", "stateId": "IL", "regionName": "Southern Coastal Plain", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Port City", "specialty": "ท่าเรือขนส่งสินค้าและคลังพลังงานหลักริมทะเลเมดิเตอร์เรเนียน", "lon": 34.6553, "lat": 31.8044, "geo": [4293, 1636], "x": 548, "y": 260, "terrain": "plains", "popM": 0.3, "infrastructure": 90, "economy": 89, "safety": 83, "strategicImportance": 86}, {"id": "CITY_IL_ETH", "name": "Eilat Red Sea Southern Gate (เอลัต)", "stateId": "IL", "regionName": "Gulf of Aqaba Red Sea", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Port City", "specialty": "ประตูการค้าและฐานตรวจการณ์ทางทะเลฝั่งทะเลแดง", "lon": 34.9519, "lat": 29.5577, "geo": [4299, 1685], "x": 547, "y": 269, "terrain": "desert", "popM": 0.1, "infrastructure": 88, "economy": 86, "safety": 85, "strategicImportance": 87}, {"id": "CITY_AE_DXB", "name": "Dubai Global Finance & Jebel Ali Port (ดูไบ)", "stateId": "AE", "regionName": "Persian Gulf Trade Hub", "isCapital": false, "tier": 1, "urbanLevel": 5, "archetype": "Financial City", "specialty": "ศูนย์กลางการเงิน การบินระดับโลก และท่าเรือน้ำลึกเจเบลอาลี", "lon": 55.2708, "lat": 25.2048, "geo": [4705, 1779], "x": 608, "y": 294, "terrain": "urban", "popM": 3.6, "infrastructure": 97, "economy": 98, "safety": 94, "strategicImportance": 96}, {"id": "CITY_AE_SHJ", "name": "Sharjah Manufacturing & Cultural Hub", "stateId": "AE", "regionName": "Northern Emirates Coast", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "นิคมอุตสาหกรรมเบา โลจิสติกส์ และมหาวิทยาลัย", "lon": 55.4033, "lat": 25.3463, "geo": [4708, 1776], "x": 608, "y": 293, "terrain": "desert", "popM": 1.8, "infrastructure": 91, "economy": 91, "safety": 93, "strategicImportance": 84}, {"id": "CITY_AE_FJR", "name": "Fujairah Gulf of Oman Oil Terminal", "stateId": "AE", "regionName": "Gulf of Oman Outside Hormuz", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Energy City", "specialty": "คลังสำรองและท่าเรือส่งออกน้ำมันดิบนอกช่องแคบฮอร์มุซ", "lon": 56.3265, "lat": 25.1288, "geo": [4726, 1780], "x": 611, "y": 295, "terrain": "mountain", "popM": 0.3, "infrastructure": 92, "economy": 93, "safety": 93, "strategicImportance": 94}, {"id": "CITY_AE_AAN", "name": "Al Ain Aerospace & Defense Cluster", "stateId": "AE", "regionName": "Eastern Oasis Inland", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Aerospace City", "specialty": "ฐานผลิตชิ้นส่วนอากาศยาน Strata และวิทยาลัยการบินทหาร", "lon": 55.7447, "lat": 24.2075, "geo": [4715, 1800], "x": 609, "y": 299, "terrain": "desert", "popM": 0.8, "infrastructure": 90, "economy": 88, "safety": 94, "strategicImportance": 85}, {"id": "CITY_AE_RKT", "name": "Ras Al Khaimah Strait Entrance Watch", "stateId": "AE", "regionName": "Musandam Approach", "isCapital": false, "tier": 4, "urbanLevel": 3, "archetype": "Industrial City", "specialty": "อุตสาหกรรมวัสดุก่อสร้าง ยา และจุดเฝ้าระวังปากอ่าวเปอร์เซีย", "lon": 55.9432, "lat": 25.7895, "geo": [4719, 1766], "x": 610, "y": 292, "terrain": "mountain", "popM": 0.4, "infrastructure": 88, "economy": 87, "safety": 92, "strategicImportance": 84}, {"id": "CITY_ME_BAH", "name": "Manama 5th Fleet Naval Hub (มานามา)", "stateId": "ME", "regionName": "Bahrain Island Central Gulf", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Naval Base City", "specialty": "ศูนย์การเงินนอกชายฝั่งและฐานทัพเรือหลักกลางอ่าวเปอร์เซีย", "lon": 50.586, "lat": 26.2285, "geo": [4612, 1757], "x": 589, "y": 285, "terrain": "urban", "popM": 1.5, "infrastructure": 92, "economy": 92, "safety": 87, "strategicImportance": 92}, {"id": "CITY_ME_SLL", "name": "Salalah Indian Ocean Transshipment Port", "stateId": "ME", "regionName": "Dhofar Arabian Sea Coast", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Port City", "specialty": "ท่าเรือน้ำลึกรับเรือคอนเทนเนอร์ข้ามมหาสมุทรอินเดียและปากทะเลแดง", "lon": 54.0924, "lat": 17.0151, "geo": [4682, 1950], "x": 604, "y": 321, "terrain": "desert", "popM": 0.4, "infrastructure": 87, "economy": 86, "safety": 91, "strategicImportance": 88}, {"id": "CITY_ME_DQM", "name": "Duqm Strategic Drydock & Refinery", "stateId": "ME", "regionName": "Central Oman Arabian Sea", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Naval Base City", "specialty": "อู่แห้งซ่อมบำรุงเรือบรรทุกเครื่องบินและคลังพลังงานยุทธศาสตร์ริมทะเลอาหรับ", "lon": 57.7042, "lat": 19.6643, "geo": [4754, 1895], "x": 615, "y": 317, "terrain": "desert", "popM": 0.2, "infrastructure": 88, "economy": 86, "safety": 92, "strategicImportance": 90}, {"id": "CITY_EG_GIZ", "name": "Giza / 6th of October Industrial City", "stateId": "EG", "regionName": "Greater Cairo West", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "นิคมอุตสาหกรรมยานยนต์ เวชภัณฑ์ และคลังส่งกำลังบำรุง", "lon": 31.2118, "lat": 30.0131, "geo": [4224, 1675], "x": 535, "y": 268, "terrain": "urban", "popM": 9.2, "infrastructure": 80, "economy": 82, "safety": 81, "strategicImportance": 84}, {"id": "CITY_EG_ASW", "name": "Aswan High Dam & Southern Command", "stateId": "EG", "regionName": "Upper Nile Hydroelectric Core", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Energy City", "specialty": "เขื่อนยักษ์อัสวานผลิตไฟฟ้าหล่อเลี้ยงอียิปต์และปราการความมั่นคงลุ่มน้ำไนล์ตอนใต้", "lon": 32.8998, "lat": 24.0889, "geo": [4258, 1803], "x": 537, "y": 288, "terrain": "desert", "popM": 1.6, "infrastructure": 79, "economy": 78, "safety": 83, "strategicImportance": 91}, {"id": "CITY_EG_LXR", "name": "Luxor Upper Egypt Rail & Air Hub", "stateId": "EG", "regionName": "Upper Egypt Nile Valley", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Logistics Hub", "specialty": "ศูนย์การท่องเที่ยวและฐานบินยุทธวิธีอียิปต์ตอนบน", "lon": 32.6396, "lat": 25.6872, "geo": [4253, 1769], "x": 537, "y": 283, "terrain": "desert", "popM": 1.3, "infrastructure": 79, "economy": 80, "safety": 84, "strategicImportance": 80}, {"id": "CITY_EG_MAN", "name": "Mansoura / Damietta Nile Delta LNG", "stateId": "EG", "regionName": "Eastern Nile Delta", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Agricultural City", "specialty": "อู่ข้าวอู่น้ำสามเหลี่ยมปากแม่น้ำไนล์และท่าเรือส่งออกก๊าซ LNG", "lon": 31.3785, "lat": 31.0409, "geo": [4228, 1652], "x": 536, "y": 264, "terrain": "plains", "popM": 6.1, "infrastructure": 79, "economy": 81, "safety": 82, "strategicImportance": 83}, {"id": "CITY_EG_MUH", "name": "Mersa Matruh / Gargoub Western Naval Base", "stateId": "EG", "regionName": "Western Mediterranean Coast", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Naval Base City", "specialty": "ฐานทัพเรือยุทธศาสตร์ Gargoub และกองบัญชาการป้องกันชายแดนตะวันตก", "lon": 27.2373, "lat": 31.3543, "geo": [4145, 1646], "x": 526, "y": 259, "terrain": "desert", "popM": 0.5, "infrastructure": 81, "economy": 77, "safety": 84, "strategicImportance": 87}, {"id": "CITY_CA_YOW", "name": "Ottawa Federal Capital (ออตตาวา)", "stateId": "CA", "regionName": "National Capital Region", "isCapital": true, "tier": 1, "urbanLevel": 4, "archetype": "Capital", "specialty": "ศูนย์บัญชาการรัฐบาล กลาโหม และการวิจัยโทรคมนาคม-ไซเบอร์", "lon": -75.6972, "lat": 45.4215, "geo": [2086, 1317], "x": 243, "y": 178, "terrain": "urban", "popM": 1.5, "infrastructure": 93, "economy": 92, "safety": 93, "strategicImportance": 92}, {"id": "CITY_CA_YYZ", "name": "Toronto Financial & AI Metropolis (โตรอนโต)", "stateId": "CA", "regionName": "Golden Horseshoe Great Lakes", "isCapital": false, "tier": 1, "urbanLevel": 5, "archetype": "Financial City", "specialty": "ศูนย์กลางการเงิน ธนาคาร วิจัย AI และอุตสาหกรรมการผลิตแคนาดา", "lon": -79.3832, "lat": 43.6532, "geo": [2012, 1361], "x": 230, "y": 188, "terrain": "urban", "popM": 6.8, "infrastructure": 94, "economy": 96, "safety": 90, "strategicImportance": 93}, {"id": "CITY_CA_YUL", "name": "Montreal Aerospace & AI Hub (มอนทรีออล)", "stateId": "CA", "regionName": "St. Lawrence River Corridor", "isCapital": false, "tier": 1, "urbanLevel": 5, "archetype": "Aerospace City", "specialty": "คลัสเตอร์อุตสาหกรรมการบินระดับโลก (Bombardier/Pratt & Whitney/CAE) และ AI (Mila)", "lon": -73.5673, "lat": 45.5017, "geo": [2129, 1315], "x": 250, "y": 177, "terrain": "urban", "popM": 4.3, "infrastructure": 92, "economy": 93, "safety": 91, "strategicImportance": 90}, {"id": "CITY_CA_YVR", "name": "Vancouver Pacific Gateway Port (แวนคูเวอร์)", "stateId": "CA", "regionName": "British Columbia Pacific Coast", "isCapital": false, "tier": 2, "urbanLevel": 5, "archetype": "Port City", "specialty": "ท่าเรือใหญ่ที่สุดของแคนาดาเชื่อมเอเชีย-แปซิฟิก และอู่ต่อเรือ Seaspan", "lon": -123.1207, "lat": 49.2827, "geo": [1138, 1220], "x": 125, "y": 165, "terrain": "mountain", "popM": 2.9, "infrastructure": 93, "economy": 94, "safety": 89, "strategicImportance": 91}, {"id": "CITY_CA_YYC", "name": "Calgary Energy & Oil Sands Capital", "stateId": "CA", "regionName": "Alberta Foothills Energy Belt", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Energy City", "specialty": "ศูนย์บริหารอุตสาหกรรมน้ำมันดิบ ก๊าซธรรมชาติ และพลังงานแห่งอเมริกาเหนือ", "lon": -114.0719, "lat": 51.0447, "geo": [1319, 1174], "x": 149, "y": 157, "terrain": "plains", "popM": 1.6, "infrastructure": 92, "economy": 95, "safety": 91, "strategicImportance": 90}, {"id": "CITY_CA_YHZ", "name": "Halifax Atlantic Fleet Base (แฮลิแฟกซ์)", "stateId": "CA", "regionName": "Nova Scotia Atlantic Coast", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Naval Base City", "specialty": "ฐานทัพเรือแอตแลนติกเหนือและอู่ต่อเรือฟริเกต Irving Shipbuilding", "lon": -63.5752, "lat": 44.6488, "geo": [2328, 1336], "x": 283, "y": 186, "terrain": "plains", "popM": 0.5, "infrastructure": 90, "economy": 88, "safety": 93, "strategicImportance": 92}, {"id": "CITY_CA_YEG", "name": "Edmonton Northern Logistics & Refining", "stateId": "CA", "regionName": "Central Alberta", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "โรงกลั่นน้ำมัน ปิโตรเคมี และฐานส่งกำลังบำรุงสู่เขตอาร์กติก", "lon": -113.4938, "lat": 53.5461, "geo": [1330, 1106], "x": 150, "y": 145, "terrain": "plains", "popM": 1.5, "infrastructure": 90, "economy": 91, "safety": 90, "strategicImportance": 85}, {"id": "CITY_CA_YWG", "name": "Winnipeg Heartland Rail & Air Command", "stateId": "CA", "regionName": "Canadian Prairies Crossroads", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Agricultural City", "specialty": "ศูนย์กลางการค้าธัญพืชโลก ชุมทางรถไฟข้ามทวีป และกองบัญชาการ NORAD แคนาดา", "lon": -97.1384, "lat": 49.8951, "geo": [1657, 1204], "x": 187, "y": 160, "terrain": "plains", "popM": 0.9, "infrastructure": 89, "economy": 88, "safety": 88, "strategicImportance": 86}, {"id": "CITY_MX_MEX", "name": "Mexico City Federal Metropolis (เม็กซิโกซิตี)", "stateId": "MX", "regionName": "Valley of Mexico Highland", "isCapital": true, "tier": 1, "urbanLevel": 5, "archetype": "Capital", "specialty": "ศูนย์กลางการเมือง การเงิน อุตสาหกรรม และคมนาคมแห่งเม็กซิโก", "lon": -99.1332, "lat": 19.4326, "geo": [1617, 1900], "x": 181, "y": 295, "terrain": "mountain", "popM": 22.1, "infrastructure": 85, "economy": 89, "safety": 77, "strategicImportance": 94}, {"id": "CITY_MX_MTY", "name": "Monterrey Nearshoring Industrial Giant", "stateId": "MX", "regionName": "Nuevo León Northern Industrial", "isCapital": false, "tier": 1, "urbanLevel": 5, "archetype": "Industrial City", "specialty": "เมืองหลวงอุตสาหกรรมเหล็ก ซีเมนต์ ยานยนต์ และอิเล็กทรอนิกส์เชื่อมสหรัฐฯ", "lon": -100.3161, "lat": 25.6866, "geo": [1594, 1769], "x": 179, "y": 271, "terrain": "mountain", "popM": 5.3, "infrastructure": 89, "economy": 93, "safety": 81, "strategicImportance": 91}, {"id": "CITY_MX_GDL", "name": "Guadalajara Mexican Silicon Valley", "stateId": "MX", "regionName": "Jalisco Western Highlands", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Technology City", "specialty": "ศูนย์ออกแบบเซมิคอนดักเตอร์ อิเล็กทรอนิกส์ และซอฟต์แวร์", "lon": -103.3496, "lat": 20.6597, "geo": [1533, 1875], "x": 171, "y": 290, "terrain": "plains", "popM": 5.3, "infrastructure": 86, "economy": 89, "safety": 78, "strategicImportance": 87}, {"id": "CITY_MX_VER", "name": "Veracruz Gulf Port & Naval Academy", "stateId": "MX", "regionName": "Gulf of Mexico Coast", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Port City", "specialty": "ท่าเรือการค้าหลักฝั่งอ่าวเม็กซิโก อู่ต่อเรือรบ และแหล่งพลังงาน", "lon": -96.1342, "lat": 19.1738, "geo": [1677, 1906], "x": 188, "y": 297, "terrain": "plains", "popM": 0.9, "infrastructure": 84, "economy": 85, "safety": 80, "strategicImportance": 88}, {"id": "CITY_MX_TIJ", "name": "Tijuana Pacific Electronics & Aero Border", "stateId": "MX", "regionName": "Baja California Border", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Border City", "specialty": "ฐานผลิตชิ้นส่วนการบิน อุปกรณ์การแพทย์ และอิเล็กทรอนิกส์ข้ามพรมแดนแปซิฟิก", "lon": -117.0382, "lat": 32.5149, "geo": [1259, 1620], "x": 143, "y": 235, "terrain": "plains", "popM": 2.2, "infrastructure": 85, "economy": 88, "safety": 74, "strategicImportance": 86}, {"id": "CITY_MX_PBC", "name": "Puebla Automotive & Military Industry", "stateId": "MX", "regionName": "Central Plateau East", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "ฐานผลิตยานยนต์และโรงงานสรรพาวุธกองทัพเม็กซิโก", "lon": -98.2063, "lat": 19.0414, "geo": [1636, 1908], "x": 183, "y": 297, "terrain": "mountain", "popM": 3.2, "infrastructure": 84, "economy": 86, "safety": 81, "strategicImportance": 83}, {"id": "CITY_MX_CUN", "name": "Cancún / Cozumel Yucatán Strait Watch", "stateId": "MX", "regionName": "Yucatán Channel Caribbean", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Financial City", "specialty": "ศูนย์รายได้ท่องเที่ยวเงินตราต่างประเทศและจุดเฝ้าระวังช่องแคบยูกาตัน", "lon": -86.8515, "lat": 21.1619, "geo": [1863, 1864], "x": 214, "y": 288, "terrain": "plains", "popM": 1.0, "infrastructure": 87, "economy": 89, "safety": 83, "strategicImportance": 82}, {"id": "CITY_MX_CJS", "name": "Ciudad Juárez / Chihuahua Manufacturing", "stateId": "MX", "regionName": "Rio Grande Northern Frontier", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Border City", "specialty": "นิคมอุตสาหกรรม Maquiladora ส่งออกอิเล็กทรอนิกส์และยานยนต์", "lon": -106.4245, "lat": 31.6904, "geo": [1472, 1638], "x": 168, "y": 243, "terrain": "desert", "popM": 1.6, "infrastructure": 83, "economy": 86, "safety": 73, "strategicImportance": 84}, {"id": "CITY_BR_SAO", "name": "São Paulo South American Megalopolis", "stateId": "BR", "regionName": "Southeast Industrial & Financial Core", "isCapital": false, "tier": 1, "urbanLevel": 5, "archetype": "Financial City", "specialty": "ศูนย์กลางการเงิน ตลาดหลักทรัพย์ อุตสาหกรรมยานยนต์ และการบิน Embraer (São José dos Campos)", "lon": -46.6333, "lat": -23.5505, "geo": [2667, 2773], "x": 291, "y": 421, "terrain": "urban", "popM": 22.6, "infrastructure": 87, "economy": 92, "safety": 78, "strategicImportance": 95}, {"id": "CITY_BR_SSA", "name": "Salvador / Camaçari Petrochemical Port", "stateId": "BR", "regionName": "Bahia Northeast Atlantic", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Port City", "specialty": "ศูนย์ปิโตรเคมี ท่าเรือแอตแลนติก และฐานทัพเรือภาคตะวันออกเฉียงเหนือ", "lon": -38.5016, "lat": -12.9777, "geo": [2830, 2555], "x": 325, "y": 398, "terrain": "plains", "popM": 3.9, "infrastructure": 80, "economy": 82, "safety": 76, "strategicImportance": 83}, {"id": "CITY_BR_BHZ", "name": "Belo Horizonte Iron Ore & Mining Core", "stateId": "BR", "regionName": "Minas Gerais Mineral Heartland", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Mining City", "specialty": "แหล่งแร่เหล็ก ทองคำ นิโอเบียม (Vale) และอุตสาหกรรมเหล็กกล้า", "lon": -43.9345, "lat": -19.9167, "geo": [2721, 2697], "x": 297, "y": 406, "terrain": "mountain", "popM": 6.0, "infrastructure": 83, "economy": 86, "safety": 81, "strategicImportance": 89}, {"id": "CITY_BR_POA", "name": "Porto Alegre Southern Agro & Defense", "stateId": "BR", "regionName": "Rio Grande do Sul Southern Cone", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Agricultural City", "specialty": "ศูนย์กลางเกษตรกรรม อิเล็กทรอนิกส์ และกองบัญชาการทหารภาคใต้", "lon": -51.2177, "lat": -30.0346, "geo": [2576, 2913], "x": 291, "y": 465, "terrain": "plains", "popM": 4.4, "infrastructure": 84, "economy": 86, "safety": 81, "strategicImportance": 85}, {"id": "CITY_BR_REC", "name": "Recife / Suape Atlantic Choke Port", "stateId": "BR", "regionName": "Pernambuco Atlantic Bulge", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Port City", "specialty": "ท่าเรือน้ำลึก Suape อู่ต่อเรือ และจุดที่ใกล้ทวีปแอฟริกา-ยุโรปที่สุดของอเมริกาใต้", "lon": -34.877, "lat": -8.0476, "geo": [2902, 2455], "x": 345, "y": 392, "terrain": "plains", "popM": 4.1, "infrastructure": 81, "economy": 82, "safety": 77, "strategicImportance": 86}, {"id": "CITY_BR_CWB", "name": "Curitiba / Paranaguá Grain Export Hub", "stateId": "BR", "regionName": "Paraná Southern Plateau", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Industrial City", "specialty": "เมืองต้นแบบโครงสร้างพื้นฐาน ยานยนต์ และท่าเรือส่งออกถั่วเหลือง-ธัญพืช", "lon": -49.2733, "lat": -25.4284, "geo": [2614, 2813], "x": 289, "y": 436, "terrain": "plains", "popM": 3.7, "infrastructure": 88, "economy": 88, "safety": 84, "strategicImportance": 85}, {"id": "CITY_AR_BUE", "name": "Buenos Aires Río de la Plata Capital", "stateId": "AR", "regionName": "Pampas Estuary Metropolis", "isCapital": true, "tier": 1, "urbanLevel": 5, "archetype": "Capital", "specialty": "ศูนย์บัญชาการรัฐบาล การเงิน ท่าเรือส่งออกธัญพืช และอุตสาหกรรมแห่งชาติ", "lon": -58.3816, "lat": -34.6037, "geo": [2432, 3014], "x": 281, "y": 501, "terrain": "urban", "popM": 15.5, "infrastructure": 85, "economy": 86, "safety": 80, "strategicImportance": 94}, {"id": "CITY_AR_COR", "name": "Córdoba FAdeA Aerospace & Auto Hub", "stateId": "AR", "regionName": "Central Sierras Core", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Aerospace City", "specialty": "โรงงานสร้างเครื่องบินทหาร FAdeA อุตสาหกรรมยานยนต์ มหาวิทยาลัย และซอฟต์แวร์", "lon": -64.1888, "lat": -31.4201, "geo": [2316, 2943], "x": 268, "y": 491, "terrain": "plains", "popM": 1.6, "infrastructure": 84, "economy": 85, "safety": 83, "strategicImportance": 87}, {"id": "CITY_AR_ROS", "name": "Rosario Paraná Agro-Export Mega Port", "stateId": "AR", "regionName": "Paraná River Pampas Belt", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Agricultural City", "specialty": "ศูนย์กลางแปรรูปและส่งออกถั่วเหลือง-ข้าวสาลีที่ใหญ่ที่สุดแห่งหนึ่งในโลก", "lon": -60.6393, "lat": -32.9442, "geo": [2387, 2977], "x": 276, "y": 496, "terrain": "plains", "popM": 1.3, "infrastructure": 83, "economy": 87, "safety": 78, "strategicImportance": 88}, {"id": "CITY_AR_MDZ", "name": "Mendoza Andes Pass & Nuclear Tech", "stateId": "AR", "regionName": "Cuyo Andean Foothills", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Energy City", "specialty": "ประตูการค้าข้ามเทือกเขาแอนดีส พลังงาน และสถาบันวิจัยฟิสิกส์นิวเคลียร์", "lon": -68.8458, "lat": -32.8895, "geo": [2223, 2976], "x": 256, "y": 498, "terrain": "mountain", "popM": 1.1, "infrastructure": 83, "economy": 83, "safety": 84, "strategicImportance": 83}, {"id": "CITY_AR_BHI", "name": "Bahía Blanca / Puerto Belgrano Fleet Base", "stateId": "AR", "regionName": "Southern Buenos Aires Coast", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Naval Base City", "specialty": "ฐานทัพเรือหลัก Puerto Belgrano ท่าเรือปิโตรเคมี และปลายท่อก๊าซ Vaca Muerta", "lon": -62.2663, "lat": -38.7183, "geo": [2355, 3109], "x": 272, "y": 505, "terrain": "plains", "popM": 0.4, "infrastructure": 84, "economy": 85, "safety": 86, "strategicImportance": 91}, {"id": "CITY_AR_MDQ", "name": "Mar del Plata Submarine & Atlantic Port", "stateId": "AR", "regionName": "South Atlantic Coast", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Naval Base City", "specialty": "ฐานเรือดำน้ำและกองเรือลาดตระเวนมหาสมุทรแอตแลนติกใต้", "lon": -57.5426, "lat": -38.0055, "geo": [2449, 3092], "x": 283, "y": 505, "terrain": "plains", "popM": 0.7, "infrastructure": 82, "economy": 81, "safety": 84, "strategicImportance": 85}, {"id": "CITY_AR_USH", "name": "Ushuaia Tierra del Fuego Antarctic Gate", "stateId": "AR", "regionName": "Beagle Channel Southern Tip", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Military City", "specialty": "ฐานส่งกำลังบำรุงใต้สุดของโลก ควบคุมช่องแคบเดรกและประตูสู่แอนตาร์กติกา", "lon": -68.303, "lat": -54.8019, "geo": [2234, 3516], "x": 251, "y": 505, "terrain": "mountain", "popM": 0.1, "infrastructure": 80, "economy": 79, "safety": 89, "strategicImportance": 89}, {"id": "CITY_AU_CBR", "name": "Canberra Federal Defense HQ (แคนเบอร์รา)", "stateId": "AU", "regionName": "Australian Capital Territory", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Military City", "specialty": "ศูนย์บัญชาการกลาโหม รัฐสภา ข่าวกรองไซเบอร์ (ASD) และอวกาศ", "lon": 149.13, "lat": -35.2809, "geo": [6583, 3030], "x": 862, "y": 472, "terrain": "plains", "popM": 0.5, "infrastructure": 94, "economy": 92, "safety": 95, "strategicImportance": 92}, {"id": "CITY_AU_MEL", "name": "Melbourne Manufacturing & Biotech Core", "stateId": "AU", "regionName": "Port Phillip Victoria", "isCapital": false, "tier": 1, "urbanLevel": 5, "archetype": "Industrial City", "specialty": "มหานครการเงิน วิจัยเวชภัณฑ์ ยานเกราะ (Geelong) และอุตสาหกรรมการบิน", "lon": 144.9631, "lat": -37.8136, "geo": [6499, 3088], "x": 850, "y": 500, "terrain": "urban", "popM": 5.2, "infrastructure": 93, "economy": 93, "safety": 91, "strategicImportance": 90}, {"id": "CITY_AU_BNE", "name": "Brisbane Amberley Air & Army Hub", "stateId": "AU", "regionName": "Southeast Queensland", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Military City", "specialty": "ที่ตั้งกองพลยานเกราะและฐานทัพอากาศ RAAF Amberley (F/A-18F & KC-30A)", "lon": 153.0251, "lat": -27.4698, "geo": [6660, 2857], "x": 875, "y": 456, "terrain": "plains", "popM": 2.6, "infrastructure": 91, "economy": 91, "safety": 92, "strategicImportance": 89}, {"id": "CITY_AU_ADL", "name": "Adelaide Osborne Submarine & Frigate Yard", "stateId": "AU", "regionName": "South Australia Gulf St Vincent", "isCapital": false, "tier": 3, "urbanLevel": 4, "archetype": "Naval Base City", "specialty": "อู่ต่อเรือดำน้ำพลังงานนิวเคลียร์ AUKUS เรือฟริเกตชั้น Hunter และเรดาร์ Jindalee", "lon": 138.6007, "lat": -34.9285, "geo": [6372, 3022], "x": 833, "y": 503, "terrain": "plains", "popM": 1.4, "infrastructure": 92, "economy": 90, "safety": 93, "strategicImportance": 93}, {"id": "CITY_AU_TSV", "name": "Townsville Coral Sea Expeditionary Base", "stateId": "AU", "regionName": "North Queensland Coast", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Military City", "specialty": "ฐานทัพบก Lavarack Barracks และฐานส่งกำลังสู่แปซิฟิกใต้", "lon": 146.8169, "lat": -19.259, "geo": [6536, 2684], "x": 860, "y": 450, "terrain": "plains", "popM": 0.2, "infrastructure": 87, "economy": 85, "safety": 91, "strategicImportance": 87}, {"id": "CITY_ZA_PRY", "name": "Pretoria Executive & Denel Defense (พริทอเรีย)", "stateId": "ZA", "regionName": "Gauteng Administrative Capital", "isCapital": true, "tier": 1, "urbanLevel": 4, "archetype": "Capital", "specialty": "เมืองหลวงบริหาร กองบัญชาการทหารสูงสุด และกลุ่มอุตสาหกรรมอาวุธ Denel", "lon": 28.2293, "lat": -25.7479, "geo": [4165, 2820], "x": 527, "y": 474, "terrain": "plains", "popM": 2.8, "infrastructure": 83, "economy": 84, "safety": 78, "strategicImportance": 92}, {"id": "CITY_ZA_JNB", "name": "Johannesburg Gold & Financial Core", "stateId": "ZA", "regionName": "Witwatersrand Mining & Finance", "isCapital": false, "tier": 1, "urbanLevel": 5, "archetype": "Financial City", "specialty": "ศูนย์กลางตลาดทุน ธนาคาร และเหมืองแร่ทองคำ-แพลทินัมแห่งแอฟริกา", "lon": 28.0473, "lat": -26.2041, "geo": [4161, 2830], "x": 526, "y": 476, "terrain": "urban", "popM": 6.1, "infrastructure": 83, "economy": 88, "safety": 73, "strategicImportance": 91}, {"id": "CITY_ZA_CPT", "name": "Cape Town Cape Route Port (เคปทาวน์)", "stateId": "ZA", "regionName": "Western Cape Peninsula", "isCapital": false, "tier": 2, "urbanLevel": 5, "archetype": "Port City", "specialty": "เมืองหลวงนิติบัญญัติ ท่าเรือแหลมกู๊ดโฮป และศูนย์เทคโนโลยี", "lon": 18.4241, "lat": -33.9249, "geo": [3968, 2999], "x": 498, "y": 505, "terrain": "mountain", "popM": 4.8, "infrastructure": 86, "economy": 87, "safety": 77, "strategicImportance": 91}, {"id": "CITY_ZA_DUR", "name": "Durban Indian Ocean Mega Port (เดอร์บัน)", "stateId": "ZA", "regionName": "KwaZulu-Natal Coast", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Port City", "specialty": "ท่าเรือขนส่งตู้คอนเทนเนอร์และโรงกลั่นน้ำมันใหญ่ที่สุดในแอฟริกาตอนใต้", "lon": 31.0218, "lat": -29.8587, "geo": [4220, 2909], "x": 534, "y": 491, "terrain": "plains", "popM": 3.2, "infrastructure": 82, "economy": 85, "safety": 75, "strategicImportance": 89}, {"id": "CITY_ZA_SIM", "name": "Simon's Town South Atlantic Fleet Base", "stateId": "ZA", "regionName": "False Bay Cape Point", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Naval Base City", "specialty": "ฐานทัพเรือหลักประจำการเรือฟริเกตชั้น Valour และเรือดำน้ำคุมเส้นทางเดินเรืออ้อมแหลม", "lon": 18.4333, "lat": -34.1933, "geo": [3969, 3005], "x": 498, "y": 505, "terrain": "mountain", "popM": 0.2, "infrastructure": 85, "economy": 80, "safety": 85, "strategicImportance": 92}, {"id": "CITY_ZA_PLZ", "name": "Gqeberha / Coega Automotive & Deep Port", "stateId": "ZA", "regionName": "Eastern CapeAlgoa Bay", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Industrial City", "specialty": "ฐานผลิตยานยนต์และท่าเรือน้ำลึก Coega", "lon": 25.6022, "lat": -33.9608, "geo": [4112, 3000], "x": 518, "y": 505, "terrain": "plains", "popM": 1.3, "infrastructure": 81, "economy": 82, "safety": 78, "strategicImportance": 82}, {"id": "CITY_ZA_BFN", "name": "Bloemfontein Central Judicial & Armored Base", "stateId": "ZA", "regionName": "Free State Heartland", "isCapital": false, "tier": 4, "urbanLevel": 3, "archetype": "Military City", "specialty": "เมืองหลวงตุลาการ เกษตรกรรม และฐานยานเกราะ/พลร่มภาคกลาง", "lon": 26.2041, "lat": -29.0852, "geo": [4124, 2892], "x": 521, "y": 487, "terrain": "plains", "popM": 0.9, "infrastructure": 80, "economy": 79, "safety": 80, "strategicImportance": 81}, {"id": "CITY_NG_ABV", "name": "Abuja Federal Capital (อาบูจา)", "stateId": "NG", "regionName": "Central Federal Capital Territory", "isCapital": true, "tier": 1, "urbanLevel": 4, "archetype": "Capital", "specialty": "เมืองหลวงรัฐบาลกลาง กองบัญชาการกลาโหม และศูนย์โทรคมนาคม", "lon": 7.3986, "lat": 9.0765, "geo": [3748, 2112], "x": 476, "y": 340, "terrain": "plains", "popM": 3.8, "infrastructure": 81, "economy": 82, "safety": 77, "strategicImportance": 91}, {"id": "CITY_NG_LOS", "name": "Lagos Megacity & Dangote Refinery (ลากอส)", "stateId": "NG", "regionName": "Gulf of Guinea Lagoon Coast", "isCapital": false, "tier": 1, "urbanLevel": 5, "archetype": "Financial City", "specialty": "มหานครเศรษฐกิจฟินเทค ท่าเรือน้ำลึก Lekki และโรงกลั่นน้ำมันขนาดยักษ์ Dangote", "lon": 3.3792, "lat": 6.5244, "geo": [3668, 2163], "x": 464, "y": 349, "terrain": "urban", "popM": 16.5, "infrastructure": 80, "economy": 90, "safety": 75, "strategicImportance": 95}, {"id": "CITY_NG_KAN", "name": "Kano Northern Commercial & Agri Hub (คาโน)", "stateId": "NG", "regionName": "Sahelian Northern Savanna", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Agricultural City", "specialty": "ศูนย์กลางการค้าและเกษตรกรรมแห่งไนจีเรียเหนือ", "lon": 8.592, "lat": 12.0022, "geo": [3772, 2052], "x": 480, "y": 329, "terrain": "plains", "popM": 4.3, "infrastructure": 73, "economy": 77, "safety": 68, "strategicImportance": 81}, {"id": "CITY_NG_PHC", "name": "Port Harcourt Niger Delta Oil & LNG", "stateId": "NG", "regionName": "Niger Delta Energy Core", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "Energy City", "specialty": "หัวใจการผลิตน้ำมันดิบและส่งออกก๊าซธรรมชาติเหลว (Bonny LNG) ของแอฟริกาตะวันตก", "lon": 7.0498, "lat": 4.8156, "geo": [3741, 2197], "x": 474, "y": 356, "terrain": "forest", "popM": 3.5, "infrastructure": 76, "economy": 88, "safety": 69, "strategicImportance": 93}, {"id": "CITY_NG_IBA", "name": "Ibadan Southwestern Academic & Agro Center", "stateId": "NG", "regionName": "Oyo Southwestern Belt", "isCapital": false, "tier": 2, "urbanLevel": 4, "archetype": "University City", "specialty": "มหาวิทยาลัยวิจัยเก่าแก่และศูนย์แปรรูปเกษตรอุตสาหกรรม", "lon": 3.947, "lat": 7.3775, "geo": [3679, 2146], "x": 466, "y": 346, "terrain": "plains", "popM": 3.9, "infrastructure": 76, "economy": 79, "safety": 77, "strategicImportance": 79}, {"id": "CITY_NG_KAD", "name": "Kaduna Defense Industry & Military Academy", "stateId": "NG", "regionName": "North-Central Corridor", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Military City", "specialty": "ที่ตั้งโรงเรียนนายร้อยไนจีเรีย (NDA) และโรงงานผลิตอาวุธป้องกันประเทศ DICON", "lon": 7.4388, "lat": 10.5105, "geo": [3749, 2083], "x": 476, "y": 335, "terrain": "plains", "popM": 1.9, "infrastructure": 75, "economy": 76, "safety": 68, "strategicImportance": 86}, {"id": "CITY_NG_ENU", "name": "Enugu Southeastern Coal & Manufacturing", "stateId": "NG", "regionName": "Southeastern Highlands", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Mining City", "specialty": "แหล่งถ่านหินและอุตสาหกรรมการผลิตภาคตะวันออกเฉียงใต้", "lon": 7.5105, "lat": 6.4584, "geo": [3750, 2164], "x": 475, "y": 350, "terrain": "plains", "popM": 1.1, "infrastructure": 75, "economy": 77, "safety": 74, "strategicImportance": 78}, {"id": "CITY_ET_ADD", "name": "Addis Ababa African Diplomatic Capital", "stateId": "ET", "regionName": "Central Ethiopian Highlands", "isCapital": true, "tier": 1, "urbanLevel": 4, "archetype": "Capital", "specialty": "เมืองหลวงรัฐบาลสหพันธรัฐ สำนักงานใหญ่สหภาพแอฟริกา และศูนย์การบิน Ethiopian Airlines", "lon": 38.7578, "lat": 8.9806, "geo": [4375, 2114], "x": 561, "y": 341, "terrain": "mountain", "popM": 5.5, "infrastructure": 79, "economy": 82, "safety": 76, "strategicImportance": 93}, {"id": "CITY_ET_DIR", "name": "Dire Dawa Djibouti Rail Corridor Gate", "stateId": "ET", "regionName": "Eastern Rift Valley Corridor", "isCapital": false, "tier": 2, "urbanLevel": 3, "archetype": "Logistics Hub", "specialty": "ชุมทางรถไฟไฟฟ้าและท่อส่งเชื้อเพลิงเชื่อมท่าเรือจิบูตีออกสู่ทะเลแดง", "lon": 41.8553, "lat": 9.6009, "geo": [4437, 2101], "x": 570, "y": 339, "terrain": "mountain", "popM": 0.6, "infrastructure": 77, "economy": 78, "safety": 74, "strategicImportance": 90}, {"id": "CITY_ET_MQX", "name": "Mekelle Northern Highland Bastion", "stateId": "ET", "regionName": "Tigray Northern Plateau", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Military City", "specialty": "เมืองยุทธศาสตร์ภาคเหนือ อุตสาหกรรมซีเมนต์ และเหมืองแร่", "lon": 39.4753, "lat": 13.4967, "geo": [4390, 2022], "x": 560, "y": 324, "terrain": "mountain", "popM": 0.6, "infrastructure": 71, "economy": 72, "safety": 68, "strategicImportance": 83}, {"id": "CITY_ET_GDQ", "name": "Gondar / GERD Blue Nile Power Shield", "stateId": "ET", "regionName": "Amhara Lake Tana & Blue Nile", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Energy City", "specialty": "ศูนย์ควบคุมความมั่นคงลุ่มน้ำไนล์สีน้ำเงินและเขื่อนผลิตไฟฟ้ายักษ์ GERD", "lon": 37.4667, "lat": 12.6, "geo": [4349, 2040], "x": 555, "y": 327, "terrain": "mountain", "popM": 0.5, "infrastructure": 73, "economy": 76, "safety": 70, "strategicImportance": 91}, {"id": "CITY_ET_BJR", "name": "Bahir Dar Lake Tana Agro & Aviation Base", "stateId": "ET", "regionName": "Blue Nile Source Basin", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Agricultural City", "specialty": "ศูนย์เกษตรกรรมชลประทานและฐานทัพอากาศภาคตะวันตกเฉียงเหนือ", "lon": 37.3908, "lat": 11.5936, "geo": [4348, 2061], "x": 556, "y": 331, "terrain": "mountain", "popM": 0.5, "infrastructure": 74, "economy": 75, "safety": 73, "strategicImportance": 82}, {"id": "CITY_ET_AWA", "name": "Hawassa Industrial Park & Southern Hub", "stateId": "ET", "regionName": "Great Rift Valley South", "isCapital": false, "tier": 3, "urbanLevel": 3, "archetype": "Industrial City", "specialty": "นิคมอุตสาหกรรมสิ่งทอและศูนย์การค้าภาคใต้เชื่อมเคนยา", "lon": 38.4763, "lat": 7.0621, "geo": [4370, 2152], "x": 561, "y": 348, "terrain": "mountain", "popM": 0.6, "infrastructure": 76, "economy": 77, "safety": 77, "strategicImportance": 80}];
  const NEW_CAMPS_V170 = [{"id": "NAVB_TH_SATTAHIP", "name": "ฐานทัพเรือสัตหีบ / กองเรือยุทธการ (Sattahip Fleet Base)", "stateId": "TH", "type": "naval_base", "lon": 100.9, "lat": 12.66, "geo": [5618, 2039], "x": 745, "y": 353, "terrain": "plains", "troops": 18500}, {"id": "AFB_TH_KORAT", "name": "กองบิน 1 นครราชสีมา (Wing 1 Fighter Airbase)", "stateId": "TH", "type": "airbase", "lon": 102.08, "lat": 14.93, "geo": [5642, 1993], "x": 748, "y": 340, "terrain": "plains", "troops": 8200}, {"id": "CAMP_TH_PHITSANULOK", "name": "ค่ายสมเด็จพระนเรศวรมหาราช กองทัพภาคที่ 3", "stateId": "TH", "type": "permanent_camp", "lon": 100.26, "lat": 16.83, "geo": [5605, 1954], "x": 740, "y": 332, "terrain": "plains", "troops": 19500}, {"id": "LOGB_TH_KHONKAEN", "name": "ศูนย์ส่งกำลังบำรุงและคลังยุทธปัจจัยอีสาน-หนองคาย", "stateId": "TH", "type": "logistics_base", "lon": 102.82, "lat": 16.45, "geo": [5656, 1962], "x": 749, "y": 330, "terrain": "plains", "troops": 9500}, {"id": "NAVB_TH_PHANGNGA", "name": "ฐานทัพเรือพังงา กองทัพเรือภาคที่ 3 (Andaman Naval Base)", "stateId": "TH", "type": "naval_base", "lon": 98.22, "lat": 8.56, "geo": [5564, 2122], "x": 735, "y": 366, "terrain": "plains", "troops": 11000}, {"id": "INTB_TH_DOIINTHANON", "name": "สถานีเรดาร์และข่าวกรองยุทธศาสตร์ภาคเหนือ", "stateId": "TH", "type": "intel_base", "lon": 98.48, "lat": 18.59, "geo": [5570, 1918], "x": 732, "y": 326, "terrain": "mountain", "troops": 4500}, {"id": "CAMP_PH_AGUINALDO", "name": "Camp Aguinaldo & Northern Luzon Command", "stateId": "PH", "type": "permanent_camp", "lon": 121.06, "lat": 14.61, "geo": [6021, 1999], "x": 800, "y": 324, "terrain": "plains", "troops": 22000}, {"id": "NAVB_PH_SUBIC", "name": "Subic Bay Naval Operating Base", "stateId": "PH", "type": "naval_base", "lon": 120.28, "lat": 14.81, "geo": [6006, 1995], "x": 798, "y": 323, "terrain": "plains", "troops": 12500}, {"id": "AFB_PH_CLARK", "name": "Clark Tactical Air Command Base", "stateId": "PH", "type": "airbase", "lon": 120.56, "lat": 15.18, "geo": [6011, 1988], "x": 799, "y": 321, "terrain": "plains", "troops": 8500}, {"id": "CAMP_MY_GEMAS", "name": "Kem Syed Sirajuddin Combined Arms Base", "stateId": "MY", "type": "permanent_camp", "lon": 102.62, "lat": 2.58, "geo": [5652, 2242], "x": 749, "y": 382, "terrain": "plains", "troops": 21000}, {"id": "NAVB_MY_LUMUT", "name": "Lumut & Sepanggar Fleet Command Base", "stateId": "MY", "type": "naval_base", "lon": 100.62, "lat": 4.22, "geo": [5612, 2209], "x": 743, "y": 378, "terrain": "plains", "troops": 13000}, {"id": "AFB_MY_BUTTERWORTH", "name": "RMAF Butterworth Air Defense Base", "stateId": "MY", "type": "airbase", "lon": 100.39, "lat": 5.46, "geo": [5608, 2184], "x": 742, "y": 375, "terrain": "plains", "troops": 7500}, {"id": "NAVB_SG_CHANGI", "name": "Changi Naval Base & Automated Munitions Depot", "stateId": "SG", "type": "naval_base", "lon": 104.02, "lat": 1.32, "geo": [5680, 2267], "x": 753, "y": 387, "terrain": "urban", "troops": 14000}, {"id": "AFB_SG_TENGAH", "name": "RSAF Tengah & Paya Lebar Airbase", "stateId": "SG", "type": "airbase", "lon": 103.71, "lat": 1.38, "geo": [5674, 2266], "x": 752, "y": 387, "terrain": "urban", "troops": 9500}, {"id": "CAMP_PK_RAWALPINDI", "name": "Rawalpindi GHQ & Mangla Strike Corps", "stateId": "PK", "type": "permanent_camp", "lon": 73.04, "lat": 33.58, "geo": [5061, 1596], "x": 661, "y": 257, "terrain": "plains", "troops": 36000}, {"id": "AFB_PK_SARGODHA", "name": "PAF Mushaf Sargodha Central Airbase", "stateId": "PK", "type": "airbase", "lon": 72.66, "lat": 32.05, "geo": [5053, 1630], "x": 661, "y": 265, "terrain": "plains", "troops": 12000}, {"id": "MSLB_PK_KHUSHAB", "name": "Pakistan Strategic Forces Missile Command", "stateId": "PK", "type": "missile_base", "lon": 72.35, "lat": 32.29, "geo": [5047, 1625], "x": 660, "y": 264, "terrain": "mountain", "troops": 9500}, {"id": "NAVB_PK_KARACHI", "name": "Karachi & Ormara Jinnah Naval Base", "stateId": "PK", "type": "naval_base", "lon": 66.97, "lat": 24.84, "geo": [4939, 1787], "x": 641, "y": 300, "terrain": "desert", "troops": 14500}, {"id": "CAMP_SA_KKMC", "name": "King Khalid Military City (Hafar Al-Batin)", "stateId": "SA", "type": "permanent_camp", "lon": 45.99, "lat": 27.98, "geo": [4520, 1719], "x": 575, "y": 276, "terrain": "desert", "troops": 28000}, {"id": "AFB_SA_SULTAN", "name": "Prince Sultan & King Abdulaziz Airbase", "stateId": "SA", "type": "airbase", "lon": 47.58, "lat": 24.06, "geo": [4552, 1803], "x": 578, "y": 293, "terrain": "desert", "troops": 11500}, {"id": "NAVB_SA_JUBAIL", "name": "King Abdulaziz Eastern Fleet Naval Base", "stateId": "SA", "type": "naval_base", "lon": 49.68, "lat": 26.96, "geo": [4594, 1741], "x": 586, "y": 282, "terrain": "desert", "troops": 11000}, {"id": "CAMP_IR_TEHRAN", "name": "IRGC Ground & Khatam al-Anbiya Defense HQ", "stateId": "IR", "type": "permanent_camp", "lon": 51.45, "lat": 35.72, "geo": [4629, 1548], "x": 599, "y": 241, "terrain": "mountain", "troops": 34000}, {"id": "MSLB_IR_KHORRAMABAD", "name": "Zagros Underground Ballistic Missile Base", "stateId": "IR", "type": "missile_base", "lon": 48.35, "lat": 33.48, "geo": [4567, 1598], "x": 587, "y": 251, "terrain": "mountain", "troops": 12500}, {"id": "NAVB_IR_BANDAR", "name": "Bandar Abbas 1st Naval Region Fortress", "stateId": "IR", "type": "naval_base", "lon": 56.28, "lat": 27.15, "geo": [4726, 1737], "x": 611, "y": 286, "terrain": "desert", "troops": 15000}, {"id": "AFB_IL_NEVATIM", "name": "Nevatim F-35I Stealth & Arrow Missile Base", "stateId": "IL", "type": "airbase", "lon": 35.01, "lat": 31.21, "geo": [4300, 1649], "x": 549, "y": 263, "terrain": "desert", "troops": 11000}, {"id": "CAMP_IL_GLILOT", "name": "IDF Northern Armored & Unit 8200 Intel Base", "stateId": "IL", "type": "intel_base", "lon": 34.81, "lat": 32.14, "geo": [4296, 1628], "x": 549, "y": 258, "terrain": "plains", "troops": 18000}, {"id": "NAVB_IL_HAIFA", "name": "Haifa Submarine & Missile Boat Base", "stateId": "IL", "type": "naval_base", "lon": 34.99, "lat": 32.82, "geo": [4300, 1613], "x": 550, "y": 255, "terrain": "plains", "troops": 8000}, {"id": "AFB_AE_DHAFRA", "name": "Al Dhafra Joint Air Warfare Center", "stateId": "AE", "type": "airbase", "lon": 54.55, "lat": 24.25, "geo": [4691, 1799], "x": 605, "y": 297, "terrain": "desert", "troops": 9500}, {"id": "CAMP_AE_ZAYED", "name": "Zayed Military City Armored Command", "stateId": "AE", "type": "permanent_camp", "lon": 54.65, "lat": 24.42, "geo": [4693, 1796], "x": 605, "y": 296, "terrain": "desert", "troops": 17500}, {"id": "CAMP_FR_MOURMELON", "name": "1st French Armored Division Camp Mourmelon", "stateId": "FR", "type": "permanent_camp", "lon": 4.36, "lat": 49.13, "geo": [3687, 1224], "x": 483, "y": 174, "terrain": "plains", "troops": 24000}, {"id": "NAVB_FR_TOULON", "name": "Toulon Carrier & Mediterranean Fleet Base", "stateId": "FR", "type": "naval_base", "lon": 5.91, "lat": 43.11, "geo": [3718, 1374], "x": 489, "y": 199, "terrain": "plains", "troops": 16000}, {"id": "AFB_FR_SAINTDIZIER", "name": "Saint-Dizier Nuclear & Rafale Airbase", "stateId": "FR", "type": "airbase", "lon": 4.9, "lat": 48.63, "geo": [3698, 1236], "x": 486, "y": 176, "terrain": "plains", "troops": 9500}, {"id": "CAMP_DE_MUNSTER", "name": "Munster Panzertruppenschule & 1st Panzer Div", "stateId": "DE", "type": "permanent_camp", "lon": 10.09, "lat": 52.99, "geo": [3802, 1121], "x": 501, "y": 157, "terrain": "plains", "troops": 26000}, {"id": "AFB_DE_BUCHEL", "name": "Laage / Büchel Tactical Air Force Wing", "stateId": "DE", "type": "airbase", "lon": 7.06, "lat": 50.17, "geo": [3741, 1196], "x": 494, "y": 169, "terrain": "plains", "troops": 9000}, {"id": "NAVB_DE_WILHELMSHAVEN", "name": "Wilhelmshaven North Sea Fleet Base", "stateId": "DE", "type": "naval_base", "lon": 8.14, "lat": 53.52, "geo": [3763, 1107], "x": 494, "y": 155, "terrain": "plains", "troops": 10500}, {"id": "CAMP_IT_CECCHIGNOLA", "name": "Cecchignola & Ariete Armored Brigade Base", "stateId": "IT", "type": "permanent_camp", "lon": 12.66, "lat": 45.96, "geo": [3853, 1304], "x": 512, "y": 187, "terrain": "plains", "troops": 21000}, {"id": "NAVB_IT_TARANTO", "name": "Taranto Naval Station Mar Grande", "stateId": "IT", "type": "naval_base", "lon": 17.23, "lat": 40.45, "geo": [3945, 1438], "x": 520, "y": 209, "terrain": "plains", "troops": 13500}, {"id": "AFB_IT_AMENDOLA", "name": "Amendola F-35A & Eurofighter Airbase", "stateId": "IT", "type": "airbase", "lon": 15.71, "lat": 41.54, "geo": [3914, 1412], "x": 517, "y": 205, "terrain": "plains", "troops": 8500}, {"id": "CAMP_PL_WESOLA", "name": "18th Mechanized 'Iron' Division Base", "stateId": "PL", "type": "permanent_camp", "lon": 21.23, "lat": 52.25, "geo": [4025, 1141], "x": 535, "y": 162, "terrain": "plains", "troops": 29000}, {"id": "AFB_PL_LASK", "name": "32nd Tactical Air Base Łask (F-35/F-16)", "stateId": "PL", "type": "airbase", "lon": 19.18, "lat": 51.55, "geo": [3984, 1160], "x": 530, "y": 165, "terrain": "plains", "troops": 9500}, {"id": "LOGB_PL_RZESZOW", "name": "Rzeszów-Jasionka Eastern Flank Logistics Hub", "stateId": "PL", "type": "logistics_base", "lon": 22.02, "lat": 50.11, "geo": [4040, 1198], "x": 537, "y": 171, "terrain": "plains", "troops": 11000}, {"id": "CAMP_ES_ZARAGOZA", "name": "San Gregorio Castillejos Armored Base", "stateId": "ES", "type": "permanent_camp", "lon": -0.89, "lat": 41.72, "geo": [3582, 1408], "x": 462, "y": 204, "terrain": "plains", "troops": 20000}, {"id": "NAVB_ES_ROTA", "name": "Rota Atlantic-Gibraltar Naval Station", "stateId": "ES", "type": "naval_base", "lon": -6.35, "lat": 36.63, "geo": [3473, 1527], "x": 443, "y": 226, "terrain": "plains", "troops": 12000}, {"id": "AFB_ES_TORREJON", "name": "Torrejón & Morón Tactical Airbase", "stateId": "ES", "type": "airbase", "lon": -3.45, "lat": 40.49, "geo": [3531, 1437], "x": 453, "y": 208, "terrain": "plains", "troops": 8000}, {"id": "CAMP_CA_PETAWAWA", "name": "CFB Petawawa & Edmonton Mechanized Base", "stateId": "CA", "type": "permanent_camp", "lon": -77.29, "lat": 45.91, "geo": [2054, 1305], "x": 238, "y": 176, "terrain": "forest", "troops": 18000}, {"id": "NAVB_CA_HALIFAX", "name": "CFB Halifax & Esquimalt Fleet Base", "stateId": "CA", "type": "naval_base", "lon": -63.58, "lat": 44.66, "geo": [2328, 1336], "x": 283, "y": 186, "terrain": "plains", "troops": 10000}, {"id": "AFB_CA_COLDLAKE", "name": "CFB Cold Lake NORAD Interceptor Base", "stateId": "CA", "type": "airbase", "lon": -110.28, "lat": 54.41, "geo": [1394, 1083], "x": 158, "y": 140, "terrain": "forest", "troops": 7500}, {"id": "CAMP_MX_CAMPO1", "name": "Campo Militar No. 1 Central Command", "stateId": "MX", "type": "permanent_camp", "lon": -99.23, "lat": 19.45, "geo": [1615, 1900], "x": 181, "y": 295, "terrain": "mountain", "troops": 24000}, {"id": "AFB_MX_SANTALUCIA", "name": "Base Aérea Militar No. 1 Santa Lucía", "stateId": "MX", "type": "airbase", "lon": -98.98, "lat": 19.74, "geo": [1620, 1894], "x": 181, "y": 294, "terrain": "mountain", "troops": 8500}, {"id": "NAVB_MX_MANZANILLO", "name": "Veracruz & Manzanillo Naval Command", "stateId": "MX", "type": "naval_base", "lon": -96.12, "lat": 19.19, "geo": [1678, 1905], "x": 189, "y": 297, "terrain": "plains", "troops": 9500}, {"id": "CAMP_AR_CAMPO_MAYO", "name": "Campo de Mayo & Córdoba Airborne Base", "stateId": "AR", "type": "permanent_camp", "lon": -58.66, "lat": -34.53, "geo": [2427, 3013], "x": 281, "y": 501, "terrain": "plains", "troops": 18500}, {"id": "NAVB_AR_BELGRANO", "name": "Puerto Belgrano South Atlantic Naval Base", "stateId": "AR", "type": "naval_base", "lon": -62.1, "lat": -38.88, "geo": [2358, 3113], "x": 272, "y": 505, "terrain": "plains", "troops": 10500}, {"id": "AFB_AR_TANDIL", "name": "VI Brigada Aérea Tandil Fighter Base", "stateId": "AR", "type": "airbase", "lon": -59.23, "lat": -37.24, "geo": [2415, 3074], "x": 279, "y": 505, "terrain": "plains", "troops": 6500}, {"id": "CAMP_ZA_LOHATLA", "name": "Lohatla Combat Training & Tempe Armored Base", "stateId": "ZA", "type": "training_base", "lon": 23.08, "lat": -28.05, "geo": [4062, 2870], "x": 512, "y": 483, "terrain": "plains", "troops": 17500}, {"id": "NAVB_ZA_SIMONSTOWN", "name": "Simon's Town Cape Sea Route Naval Base", "stateId": "ZA", "type": "naval_base", "lon": 18.43, "lat": -34.19, "geo": [3969, 3005], "x": 498, "y": 505, "terrain": "mountain", "troops": 8500}, {"id": "AFB_ZA_MAKHADO", "name": "AFB Makhado & Waterkloof Air Command", "stateId": "ZA", "type": "airbase", "lon": 29.69, "lat": -23.16, "geo": [4194, 2765], "x": 532, "y": 464, "terrain": "plains", "troops": 6500}, {"id": "CAMP_NG_KADUNA", "name": "Kaduna 1st Mechanized Division Base", "stateId": "NG", "type": "permanent_camp", "lon": 7.44, "lat": 10.55, "geo": [3749, 2082], "x": 476, "y": 335, "terrain": "plains", "troops": 23000}, {"id": "NAVB_NG_APAPA", "name": "Western Naval Command Lagos & Bonny Base", "stateId": "NG", "type": "naval_base", "lon": 3.36, "lat": 6.44, "geo": [3667, 2165], "x": 464, "y": 350, "terrain": "urban", "troops": 10000}, {"id": "AFB_NG_MAKURDI", "name": "Makurdi Tactical Air Command Base", "stateId": "NG", "type": "airbase", "lon": 8.61, "lat": 7.7, "geo": [3772, 2139], "x": 479, "y": 345, "terrain": "plains", "troops": 7500}, {"id": "CAMP_ET_BISHOFTU", "name": "Bishoftu Defense & Highland Corps Base", "stateId": "ET", "type": "permanent_camp", "lon": 38.98, "lat": 8.75, "geo": [4380, 2118], "x": 562, "y": 342, "terrain": "mountain", "troops": 24000}, {"id": "AFB_ET_HARAR_MEDA", "name": "Harar Meda Main Air Force Base", "stateId": "ET", "type": "airbase", "lon": 39.01, "lat": 8.71, "geo": [4380, 2119], "x": 562, "y": 342, "terrain": "mountain", "troops": 8000}, {"id": "MSLB_US_VANDENBERG", "name": "Vandenberg Space & Strategic Missile Base", "stateId": "US", "type": "missile_base", "lon": -120.57, "lat": 34.74, "geo": [1189, 1570], "x": 126, "y": 221, "terrain": "plains", "troops": 12000}, {"id": "NAVB_CN_YULIN", "name": "Yulin Hainan Underground Submarine & Carrier Base", "stateId": "CN", "type": "naval_base", "lon": 109.55, "lat": 18.22, "geo": [5791, 1925], "x": 771, "y": 320, "terrain": "plains", "troops": 18000}, {"id": "MSLB_CN_QINGHAI", "name": "PLA Rocket Force DF-41 Strategic Missile Base", "stateId": "CN", "type": "missile_base", "lon": 97.37, "lat": 37.37, "geo": [5547, 1510], "x": 703, "y": 221, "terrain": "mountain", "troops": 14000}, {"id": "MSLB_RU_PLESETSK", "name": "Plesetsk Cosmodrome & Strategic Missile Base", "stateId": "RU", "type": "missile_base", "lon": 40.57, "lat": 62.92, "geo": [4411, 833], "x": 591, "y": 116, "terrain": "forest", "troops": 15000}, {"id": "NAVB_IN_KARWAR", "name": "INS Kadamba Karwar Western Fleet Megabase", "stateId": "IN", "type": "naval_base", "lon": 74.14, "lat": 14.77, "geo": [5083, 1996], "x": 665, "y": 343, "terrain": "plains", "troops": 15500}, {"id": "NAVB_JP_YOKOSUKA", "name": "Yokosuka & Kure Maritime Self-Defense Fleet Base", "stateId": "JP", "type": "naval_base", "lon": 139.67, "lat": 35.29, "geo": [6393, 1558], "x": 857, "y": 220, "terrain": "plains", "troops": 14500}, {"id": "NAVB_KR_JINHAE", "name": "Jinhae & Jeju Republic of Korea Fleet Base", "stateId": "KR", "type": "naval_base", "lon": 128.66, "lat": 35.14, "geo": [6173, 1561], "x": 825, "y": 225, "terrain": "plains", "troops": 13500}, {"id": "NAVB_GB_CLYDE", "name": "HMNB Clyde (Faslane) & Portsmouth Fleet Base", "stateId": "GB", "type": "naval_base", "lon": -4.82, "lat": 56.06, "geo": [3504, 1037], "x": 441, "y": 143, "terrain": "mountain", "troops": 12500}, {"id": "NAVB_AU_STIRLING", "name": "HMAS Stirling & Tindal Forward Base", "stateId": "AU", "type": "naval_base", "lon": 115.68, "lat": -32.22, "geo": [5914, 2961], "x": 784, "y": 462, "terrain": "plains", "troops": 10500}];
  const NEW_COMPANIES_V170 = [{"id": "COMP_TH_PTT", "name": "PTT Global Energy & Petrochemical Public Co.", "stateId": "TH", "cityId": "CITY_TH_RYG", "sector": "energy_logistics", "capitalB": 48, "productivity": 90, "specialty": "HEMTT_Truck", "rndLevel": 82, "exportCap": 85}, {"id": "COMP_TH_MARSUN", "name": "Marsun & Bangkok Dock Naval Shipbuilding", "stateId": "TH", "cityId": "CITY_TH_SPK", "sector": "defense_naval_aero", "capitalB": 24, "productivity": 84, "specialty": "FFG_Constellation", "rndLevel": 78, "exportCap": 72}, {"id": "COMP_TH_RVCONNEX", "name": "RV Connex & Thai Aerospace Cyber Defense", "stateId": "TH", "cityId": "CITY_TH_PTE", "sector": "defense_aerospace", "capitalB": 22, "productivity": 87, "specialty": "RQ4_GlobalHawk", "rndLevel": 86, "exportCap": 76}, {"id": "COMP_US_RAYTHEON", "name": "RTX Raytheon Missiles & Space Defense", "stateId": "US", "cityId": "CITY_US_BOS", "sector": "defense_missiles", "capitalB": 88, "productivity": 93, "specialty": "Patriot_PAC3", "rndLevel": 95, "exportCap": 96}, {"id": "COMP_US_NVIDIA", "name": "NVIDIA-Silicon Valley Sovereign AI Corp", "stateId": "US", "cityId": "CITY_US_SFO", "sector": "semiconductor_ai", "capitalB": 140, "productivity": 97, "specialty": "E2D_Hawkeye", "rndLevel": 98, "exportCap": 95}, {"id": "COMP_US_HII", "name": "Huntington Ingalls Newport News Shipbuilding", "stateId": "US", "cityId": "CITY_US_ORF", "sector": "defense_naval_aero", "capitalB": 68, "productivity": 91, "specialty": "CVN_Ford", "rndLevel": 92, "exportCap": 84}, {"id": "COMP_CN_CSSC", "name": "CSSC Jiangnan & Dalian Naval Shipbuilding", "stateId": "CN", "cityId": "CITY_CN_DL", "sector": "defense_naval_aero", "capitalB": 96, "productivity": 94, "specialty": "DDG_Type055", "rndLevel": 91, "exportCap": 89}, {"id": "COMP_CN_SMIC_HW", "name": "Huawei-SMIC Semiconductor & Cyber Systems", "stateId": "CN", "cityId": "CITY_CN_SZ", "sector": "semiconductor_ai", "capitalB": 115, "productivity": 95, "specialty": "RQ4_GlobalHawk", "rndLevel": 94, "exportCap": 90}, {"id": "COMP_CN_CASIC", "name": "CASIC Strategic Missile & Space Corp", "stateId": "CN", "cityId": "CITY_CN_BJ", "sector": "defense_missiles", "capitalB": 82, "productivity": 92, "specialty": "HQ9B", "rndLevel": 93, "exportCap": 86}, {"id": "COMP_JP_TEL_SONY", "name": "Tokyo Electron & Sony Precision Photonics", "stateId": "JP", "cityId": "CITY_JP_TYO", "sector": "semiconductor_ai", "capitalB": 84, "productivity": 94, "specialty": "E2D_Hawkeye", "rndLevel": 95, "exportCap": 94}, {"id": "COMP_KR_HANWHA", "name": "Hanwha Aerospace & Hyundai Rotem Defense", "stateId": "KR", "cityId": "CITY_KR_PUS", "sector": "defense_land_logistics", "capitalB": 68, "productivity": 93, "specialty": "CAESAR_155", "rndLevel": 90, "exportCap": 95}, {"id": "COMP_KR_SAMSUNG", "name": "Samsung-SK Hynix HBM Semiconductor Combine", "stateId": "KR", "cityId": "CITY_KR_SEL", "sector": "semiconductor_ai", "capitalB": 120, "productivity": 96, "specialty": "Patriot_PAC3", "rndLevel": 96, "exportCap": 96}, {"id": "COMP_VN_VIETTEL", "name": "Viettel High-Tech Defense & Radar Corp", "stateId": "VN", "cityId": "CITY_VN_HAN", "sector": "defense_missiles", "capitalB": 34, "productivity": 86, "specialty": "S400_Triumf", "rndLevel": 82, "exportCap": 75}, {"id": "COMP_ID_PINDAD", "name": "DEFEND ID (PT Pindad / PT PAL / PT DI)", "stateId": "ID", "cityId": "CITY_ID_BDO", "sector": "defense_industrial", "capitalB": 38, "productivity": 84, "specialty": "FFG_Constellation", "rndLevel": 80, "exportCap": 76}, {"id": "COMP_PH_SUBIC", "name": "Subic Maritime & Luzon Defense Industries", "stateId": "PH", "cityId": "CITY_PH_SFS", "sector": "defense_naval_aero", "capitalB": 26, "productivity": 81, "specialty": "FFG_Constellation", "rndLevel": 76, "exportCap": 70}, {"id": "COMP_MY_PETRONAS", "name": "Petronas Energy & Boustead Naval Heavy Corp", "stateId": "MY", "cityId": "CITY_SG_KUL", "sector": "energy_logistics", "capitalB": 56, "productivity": 89, "specialty": "HEMTT_Truck", "rndLevel": 83, "exportCap": 88}, {"id": "COMP_SG_STENG", "name": "ST Engineering & Temasek Defense Tech", "stateId": "SG", "cityId": "CITY_SG_SIN", "sector": "defense_aerospace", "capitalB": 64, "productivity": 95, "specialty": "F35C", "rndLevel": 93, "exportCap": 91}, {"id": "COMP_MM_DDI", "name": "KaPaSa Directorate of Defense Industries", "stateId": "MM", "cityId": "CITY_MM_NPT", "sector": "defense_land_logistics", "capitalB": 14, "productivity": 70, "specialty": "BTR82A", "rndLevel": 65, "exportCap": 40}, {"id": "COMP_PK_PAC_HIT", "name": "Pakistan Aeronautical Complex & Heavy Industries Taxila", "stateId": "PK", "cityId": "CITY_PK_RWP", "sector": "defense_armor_aero", "capitalB": 32, "productivity": 83, "specialty": "Type99A", "rndLevel": 82, "exportCap": 78}, {"id": "COMP_IN_BEL_MDL", "name": "Mazagon Dock & Bharat Electronics Naval Combine", "stateId": "IN", "cityId": "CITY_IN_MB", "sector": "defense_naval_aero", "capitalB": 52, "productivity": 86, "specialty": "DDG_ArleighBurke", "rndLevel": 85, "exportCap": 80}, {"id": "COMP_RU_SUKHOI", "name": "United Aircraft Corp (Sukhoi/Tupolev) & Sevmash", "stateId": "RU", "cityId": "CITY_RU_MO", "sector": "defense_aerospace", "capitalB": 58, "productivity": 85, "specialty": "Su57_Felon", "rndLevel": 88, "exportCap": 86}, {"id": "COMP_GB_BAE", "name": "BAE Systems & Rolls-Royce Defense Group", "stateId": "GB", "cityId": "CITY_GB_LON", "sector": "defense_naval_aero", "capitalB": 76, "productivity": 91, "specialty": "CV_QueenElizabeth", "rndLevel": 92, "exportCap": 93}, {"id": "COMP_FR_DASSAULT", "name": "Dassault Aviation, Naval Group & Thales", "stateId": "FR", "cityId": "CITY_FR_PAR", "sector": "defense_aerospace", "capitalB": 74, "productivity": 92, "specialty": "Rafale_M", "rndLevel": 93, "exportCap": 95}, {"id": "COMP_DE_KMW_TKMS", "name": "KNDS Germany & ThyssenKrupp Marine Systems", "stateId": "DE", "cityId": "CITY_DE_MUC", "sector": "defense_land_air", "capitalB": 72, "productivity": 92, "specialty": "Leopard2A7", "rndLevel": 92, "exportCap": 93}, {"id": "COMP_EU_ASML", "name": "ASML Lithography & Saab-Kongsberg Nordic Defense", "stateId": "EU", "cityId": "CITY_EU_AMS", "sector": "semiconductor_ai", "capitalB": 110, "productivity": 96, "specialty": "IRIS_T_SLM", "rndLevel": 97, "exportCap": 97}, {"id": "COMP_IT_LEONARDO", "name": "Leonardo Aerospace & Fincantieri Naval Group", "stateId": "IT", "cityId": "CITY_EU_ROM", "sector": "defense_naval_aero", "capitalB": 56, "productivity": 89, "specialty": "LHD_Amphibious", "rndLevel": 89, "exportCap": 90}, {"id": "COMP_PL_PGZ", "name": "Polska Grupa Zbrojeniowa (PGZ) & Huta Stalowa Wola", "stateId": "PL", "cityId": "CITY_EU_WA", "sector": "defense_land_logistics", "capitalB": 38, "productivity": 86, "specialty": "M1A2_SEPv3", "rndLevel": 82, "exportCap": 79}, {"id": "COMP_ES_NAVANTIA", "name": "Navantia Naval Shipyards & Indra Defense", "stateId": "ES", "cityId": "CITY_EU_MAD", "sector": "defense_naval_aero", "capitalB": 44, "productivity": 88, "specialty": "FFG_Constellation", "rndLevel": 86, "exportCap": 87}, {"id": "COMP_TR_BAYKAR", "name": "Baykar Autonomous UAV & TAI Aerospace", "stateId": "TR", "cityId": "CITY_TR_ANK", "sector": "defense_aerospace", "capitalB": 46, "productivity": 90, "specialty": "RQ4_GlobalHawk", "rndLevel": 89, "exportCap": 93}, {"id": "COMP_SA_SAMI", "name": "Saudi Aramco & SAMI Military Industries", "stateId": "SA", "cityId": "CITY_SA_DMM", "sector": "energy_logistics", "capitalB": 125, "productivity": 93, "specialty": "M142_HIMARS", "rndLevel": 83, "exportCap": 95}, {"id": "COMP_IR_DIO", "name": "Iran Defense Industries Organization & Shahed Aero", "stateId": "IR", "cityId": "CITY_IR_THR", "sector": "defense_missiles", "capitalB": 36, "productivity": 84, "specialty": "Iskander_M", "rndLevel": 84, "exportCap": 78}, {"id": "COMP_IL_RAFAEL", "name": "Rafael Advanced Defense, IAI & Elbit Systems", "stateId": "IL", "cityId": "CITY_IL_TLV", "sector": "defense_missiles", "capitalB": 52, "productivity": 94, "specialty": "Patriot_PAC3", "rndLevel": 95, "exportCap": 94}, {"id": "COMP_AE_EDGE", "name": "EDGE Defense Group & ADNOC Sovereign Energy", "stateId": "AE", "cityId": "CITY_ME_DB", "sector": "defense_aerospace", "capitalB": 68, "productivity": 91, "specialty": "RQ4_GlobalHawk", "rndLevel": 87, "exportCap": 88}, {"id": "COMP_CA_CAE_GDLS", "name": "GDLS-Canada Armored & Bombardier Defense", "stateId": "CA", "cityId": "CITY_CA_YUL", "sector": "defense_land_logistics", "capitalB": 48, "productivity": 89, "specialty": "M2A4_Bradley", "rndLevel": 88, "exportCap": 88}, {"id": "COMP_MX_PEMEX_IND", "name": "Monterrey Industrial & Mexican Defense Combine", "stateId": "MX", "cityId": "CITY_MX_MTY", "sector": "defense_industrial", "capitalB": 42, "productivity": 85, "specialty": "HEMTT_Truck", "rndLevel": 79, "exportCap": 82}, {"id": "COMP_BR_EMBRAER", "name": "Embraer Defense & Avibras Aerospace", "stateId": "BR", "cityId": "CITY_BR_SAO", "sector": "defense_aerospace", "capitalB": 50, "productivity": 88, "specialty": "C17_Globemaster", "rndLevel": 87, "exportCap": 89}, {"id": "COMP_AR_INVAP", "name": "INVAP Nuclear/Radar & FAdeA Aircraft Corp", "stateId": "AR", "cityId": "CITY_AR_COR", "sector": "defense_aerospace", "capitalB": 28, "productivity": 82, "specialty": "IRIS_T_SLM", "rndLevel": 84, "exportCap": 76}, {"id": "COMP_AU_ASC_CEA", "name": "ASC Submarine Corp & CEA Phased Array Radar", "stateId": "AU", "cityId": "CITY_AU_ADL", "sector": "defense_naval_aero", "capitalB": 46, "productivity": 90, "specialty": "SSN_Virginia", "rndLevel": 89, "exportCap": 85}, {"id": "COMP_EG_AOI", "name": "Arab Organization for Industrialization & Suez Logistics", "stateId": "EG", "cityId": "CITY_EG_CAI", "sector": "defense_land_logistics", "capitalB": 32, "productivity": 81, "specialty": "M1A2_SEPv3", "rndLevel": 77, "exportCap": 75}, {"id": "COMP_ZA_DENEL", "name": "Denel Land Systems & Paramount Aerospace", "stateId": "ZA", "cityId": "CITY_ZA_PRY", "sector": "defense_land_logistics", "capitalB": 30, "productivity": 83, "specialty": "CAESAR_155", "rndLevel": 83, "exportCap": 82}, {"id": "COMP_NG_DANGOTE", "name": "Dangote Energy Refining & DICON Defense", "stateId": "NG", "cityId": "CITY_NG_LOS", "sector": "energy_logistics", "capitalB": 38, "productivity": 82, "specialty": "BTR82A", "rndLevel": 75, "exportCap": 78}, {"id": "COMP_ET_METEC", "name": "Ethiopian Aviation & Highland Engineering Corp", "stateId": "ET", "cityId": "CITY_ET_ADD", "sector": "defense_industrial", "capitalB": 20, "productivity": 78, "specialty": "PLZ05_155", "rndLevel": 72, "exportCap": 68}];
  const MAP_TH_CITY_V170 = {"CITY_TH_NKI": "หนองคาย", "CITY_TH_NBI": "นนทบุรี", "CITY_TH_PTE": "ปทุมธานี", "CITY_TH_SPK": "สมุทรปราการ", "CITY_TH_AYA": "อยุธยา", "CITY_TH_CTI": "จันทบุรี", "CITY_TH_TRT": "ตราด", "CITY_TH_HDY": "หาดใหญ่", "CITY_TH_SRI": "สระบุรี", "CITY_TH_NPT": "นครปฐม", "CITY_TH_PKN": "ประจวบคีรีขันธ์", "CITY_US_SFO": "ซานฟรานซิสโก", "CITY_US_BOS": "บอสตัน", "CITY_US_DFW": "ดัลลัส", "CITY_US_DET": "ดีทรอยต์", "CITY_US_PHL": "ฟิลาเดลเฟีย", "CITY_US_PHX": "ฟีนิกซ์", "CITY_US_ORF": "นอร์ฟอล์ก", "CITY_CN_TJ": "เทียนจิน", "CITY_CN_NJ": "หนานจิง", "CITY_CN_HZ": "หางโจว", "CITY_CN_HRB": "ฮาร์บิน", "CITY_CN_DL": "ต้าเหลียน", "CITY_CN_ZZ": "เจิ้งโจว", "CITY_CN_CS": "ฉางซา", "CITY_CN_SYX": "ซานย่า", "CITY_IN_PNQ": "ปูเน่", "CITY_IN_VTZ": "วิศาขาปัตนัม", "CITY_IN_JAI": "ชัยปุระ", "CITY_IN_LKO": "ลัคเนา", "CITY_IN_STV": "สุรัต", "CITY_IN_NAG": "นาคปุระ", "CITY_RU_NIZ": "นิจนีนอฟโกรอด", "CITY_RU_SAM": "ซามารา", "CITY_RU_KGD": "คาลินินกราด", "CITY_RU_KHV": "ฮาบารอฟสค์", "CITY_RU_KJA": "ครัสโนยาร์สค์", "CITY_JP_OSA": "โอซากา", "CITY_JP_KYO": "เกียวโต", "CITY_JP_UKB": "โกเบ", "CITY_JP_SDJ": "เซนได", "CITY_JP_KKJ": "คิตะคิวชู", "CITY_JP_OKA": "โอกินาวา", "CITY_DE_MUC": "มิวนิก", "CITY_DE_HAM": "ฮัมบูร์ก", "CITY_DE_CGN": "โคโลญ", "CITY_DE_STR": "ชตุทท์การ์ท", "CITY_DE_LEJ": "ไลพ์ซิก", "CITY_DE_KEL": "คีล", "CITY_DE_HAJ": "ฮันโนเวอร์", "CITY_FR_PAR": "ปารีส", "CITY_FR_MRS": "มาร์กเซย", "CITY_FR_LYS": "ลียง", "CITY_FR_TLS": "ตูลูส", "CITY_FR_TLN": "ตูลง", "CITY_FR_BES": "แบรสต์", "CITY_FR_BOD": "บอร์โด", "CITY_FR_NTE": "น็องต์", "CITY_FR_SXB": "สตราสบูร์ก", "CITY_GB_MAN": "แมนเชสเตอร์", "CITY_GB_BHX": "เบอร์มิงแฮม", "CITY_GB_EDI": "เอดินบะระ", "CITY_GB_LIV": "ลิเวอร์พูล", "CITY_GB_BRS": "บริสตอล", "CITY_GB_BFS": "เบลฟาสต์", "CITY_EU_CPH": "โคเปนเฮเกน", "CITY_EU_DUB": "ดับลิน", "CITY_EU_PRG": "ปราก", "CITY_EU_BUH": "บูคาเรสต์", "CITY_EU_HEL": "เฮลซิงกิ", "CITY_EU_LIS": "ลิสบอน", "CITY_IT_MIL": "มิลาน", "CITY_IT_NAP": "เนเปิลส์", "CITY_IT_TRN": "ตูริน", "CITY_IT_TAR": "ตารันโต", "CITY_IT_GOA": "เจนัว", "CITY_IT_VCE": "เวนิส", "CITY_IT_PMO": "ปาแลร์โม", "CITY_ES_BCN": "บาร์เซโลนา", "CITY_ES_VLC": "บาเลนเซีย", "CITY_ES_SVQ": "เซบียา", "CITY_ES_BIO": "บิลเบา", "CITY_ES_ZAZ": "ซาราโกซา", "CITY_ES_AGP": "มาลากา", "CITY_ES_ROT": "โรตา", "CITY_PL_KRK": "คราคูฟ", "CITY_PL_GDN": "กดัญสก์", "CITY_PL_WRO": "วรอตสวัฟ", "CITY_PL_POZ": "พอซนัน", "CITY_PL_LOD": "วูช", "CITY_PL_SZZ": "ชเชชิน", "CITY_KR_ICN": "อินชอน", "CITY_KR_TAE": "แทกู", "CITY_KR_DJN": "แทจอน", "CITY_KR_KWJ": "กวางจู", "CITY_KR_USN": "อุลซาน", "CITY_VN_VCA": "เกิ่นเทอ", "CITY_VN_CXR": "คัมรานห์", "CITY_VN_HUI": "เว้", "CITY_VN_BHA": "เบียนหว่า", "CITY_ID_BDO": "บันดุง", "CITY_ID_UPG": "มากัสซาร์", "CITY_ID_SRG": "เซมารัง", "CITY_ID_PLM": "ปาเล็มบัง", "CITY_ID_BTH": "บาตัม", "CITY_ID_BPN": "บาลิกปาปัน", "CITY_PH_MNL": "มะนิลา", "CITY_PH_QZN": "เกซอนซิตี", "CITY_PH_CEB": "เซบู", "CITY_PH_DVO": "ดาเวา", "CITY_PH_SFS": "ซูบิค", "CITY_PH_CRK": "คลาร์ก", "CITY_PH_ZAM": "ซัมบวงกา", "CITY_PH_ILO": "อิโลอิโล", "CITY_MY_JHB": "ยะโฮร์บาห์รู", "CITY_MY_BKI": "โกตากินะบะลู", "CITY_MY_KCH": "กูชิง", "CITY_MY_KUA": "กวนตัน", "CITY_MY_MLK": "มะละกา", "CITY_MY_LUM": "ลูมุต", "CITY_SG_JUR": "จูรง", "CITY_SG_CHG": "ชางงี", "CITY_SG_WDL": "เซเลตาร์", "CITY_MM_MLM": "เหม่าละแหม่ง", "CITY_MM_KYP": "จ้าวผิ่ว", "CITY_MM_MYT": "มิตจีนา", "CITY_MM_BSX": "พะสิม", "CITY_PK_ISB": "อิสลามาบัด", "CITY_PK_KHI": "การาจี", "CITY_PK_LHE": "ลาฮอร์", "CITY_PK_RWP": "ราวัลปินดี", "CITY_PK_GWD": "กวาดาร์", "CITY_PK_LYP": "ไฟซาลาบัด", "CITY_PK_PEW": "เปศวาร์", "CITY_PK_MUX": "มุลตาน", "CITY_TR_AYT": "อันตัลยา", "CITY_TR_ADA": "อาดานา", "CITY_TR_BTZ": "บูร์ซา", "CITY_TR_GZT": "กาซีอันเท็พ", "CITY_TR_SZF": "ซัมซุน", "CITY_SA_DMM": "ดัมมัม", "CITY_SA_JUB": "จูเบล", "CITY_SA_MKX": "มักกะห์", "CITY_SA_MED": "มะดีนะห์", "CITY_SA_TUU": "ตะบูก", "CITY_SA_YNB": "ยันบู", "CITY_IR_THR": "เตหะราน", "CITY_IR_IFN": "อิสฟาฮาน", "CITY_IR_BND": "บันดาร์อับบาส", "CITY_IR_MHD": "มัชฮัด", "CITY_IR_TBZ": "ทาบริซ", "CITY_IR_SYZ": "ชีราซ", "CITY_IR_AWZ": "อาห์วาซ", "CITY_IR_BUZ": "บูเชห์ร", "CITY_IL_JRS": "เยรูซาเลม", "CITY_IL_TLV": "เทลอาวีฟ", "CITY_IL_HFA": "ไฮฟา", "CITY_IL_BEV": "เบียร์เชบา", "CITY_IL_ASD": "อัชดอด", "CITY_IL_ETH": "เอลัต", "CITY_AE_DXB": "ดูไบ", "CITY_AE_SHJ": "ชาร์จาห์", "CITY_AE_FJR": "ฟูไจราห์", "CITY_AE_AAN": "อัลเอน", "CITY_AE_RKT": "ราสอัลไคมาห์", "CITY_ME_BAH": "มานามา", "CITY_ME_SLL": "ซาลาลาห์", "CITY_ME_DQM": "ดุกม์", "CITY_EG_GIZ": "กิซา", "CITY_EG_ASW": "อัสวาน", "CITY_EG_LXR": "ลักซอร์", "CITY_EG_MAN": "ดามิเอตตา", "CITY_EG_MUH": "มาร์ซามัตรูห์", "CITY_CA_YOW": "ออตตาวา", "CITY_CA_YYZ": "โตรอนโต", "CITY_CA_YUL": "มอนทรีออล", "CITY_CA_YVR": "แวนคูเวอร์", "CITY_CA_YYC": "คัลการี", "CITY_CA_YHZ": "แฮลิแฟกซ์", "CITY_CA_YEG": "เอดมันตัน", "CITY_CA_YWG": "วินนิเพก", "CITY_MX_MEX": "เม็กซิโกซิตี", "CITY_MX_MTY": "มอนเตร์เรย์", "CITY_MX_GDL": "กวาดาลาฮารา", "CITY_MX_VER": "เวรากรูซ", "CITY_MX_TIJ": "ติฮัวนา", "CITY_MX_PBC": "ปวยบลา", "CITY_MX_CUN": "แคนคูน", "CITY_MX_CJS": "ซิวดัดฮัวเรซ", "CITY_BR_SAO": "เซาเปาโล", "CITY_BR_SSA": "ซัลวาดอร์", "CITY_BR_BHZ": "เบโลโอรีซอนชี", "CITY_BR_POA": "ปอร์โตอาเลเกร", "CITY_BR_REC": "เรซีฟี", "CITY_BR_CWB": "กูรีตีบา", "CITY_AR_BUE": "บัวโนสไอเรส", "CITY_AR_COR": "กอร์โดบา", "CITY_AR_ROS": "โรซาริโอ", "CITY_AR_MDZ": "เมนโดซา", "CITY_AR_BHI": "บาเอียลังกา", "CITY_AR_MDQ": "มาร์เดลปลาตา", "CITY_AR_USH": "อูซัวยา", "CITY_AU_CBR": "แคนเบอร์รา", "CITY_AU_MEL": "เมลเบิร์น", "CITY_AU_BNE": "บริสเบน", "CITY_AU_ADL": "แอดิเลด", "CITY_AU_TSV": "ทาวน์สวิลล์", "CITY_ZA_PRY": "พริทอเรีย", "CITY_ZA_JNB": "โจฮันเนสเบิร์ก", "CITY_ZA_CPT": "เคปทาวน์", "CITY_ZA_DUR": "เดอร์บัน", "CITY_ZA_SIM": "ไซมอนส์ทาวน์", "CITY_ZA_PLZ": "พอร์ตเอลิซาเบธ", "CITY_ZA_BFN": "บลูมฟอนเทน", "CITY_NG_ABV": "อาบูจา", "CITY_NG_LOS": "ลากอส", "CITY_NG_KAN": "คาโน", "CITY_NG_PHC": "พอร์ตฮาร์คอร์ต", "CITY_NG_IBA": "อิบาดัน", "CITY_NG_KAD": "คาดูนา", "CITY_NG_ENU": "เอนูกู", "CITY_ET_ADD": "แอดดิสอาบาบา", "CITY_ET_DIR": "ดิเรดาวา", "CITY_ET_MQX": "เมเคลเล", "CITY_ET_GDQ": "กอนดาร์", "CITY_ET_BJR": "บาฮีร์ดาร์", "CITY_ET_AWA": "ฮาวาสซา"};
  const MAP_TH_CAMP_V170 = {"NAVB_TH_SATTAHIP": "ฐานทัพเรือสัตหีบ", "AFB_TH_KORAT": "กองบิน 1 โคราช", "CAMP_TH_PHITSANULOK": "ค่ายสมเด็จพระนเรศวรฯ", "LOGB_TH_KHONKAEN": "คลังส่งกำลังอีสาน", "NAVB_TH_PHANGNGA": "ฐานทัพเรือพังงา", "INTB_TH_DOIINTHANON": "สถานีเรดาร์ภาคเหนือ", "CAMP_PH_AGUINALDO": "ฐานทัพลูซอน", "NAVB_PH_SUBIC": "ฐานเรือซูบิค", "AFB_PH_CLARK": "ฐานบินคลาร์ก", "CAMP_MY_GEMAS": "ค่ายเกมาส", "NAVB_MY_LUMUT": "ฐานเรือลูมุต", "AFB_MY_BUTTERWORTH": "ฐานบินบัตเตอร์เวิร์ธ", "NAVB_SG_CHANGI": "ฐานเรือชางงี", "AFB_SG_TENGAH": "ฐานบินเทงกาห์", "CAMP_PK_RAWALPINDI": "ฐานทัพราวัลปินดี", "AFB_PK_SARGODHA": "ฐานบินซาร์โกดา", "MSLB_PK_KHUSHAB": "ฐานขีปนาวุธปากีสถาน", "NAVB_PK_KARACHI": "ฐานเรือการาจี", "CAMP_SA_KKMC": "ค่ายคิงคาลิด", "AFB_SA_SULTAN": "ฐานบินปรินซ์สุลต่าน", "NAVB_SA_JUBAIL": "ฐานเรือจูเบล", "CAMP_IR_TEHRAN": "ฐานทัพเตหะราน", "MSLB_IR_KHORRAMABAD": "ฐานขีปนาวุธซากรอส", "NAVB_IR_BANDAR": "ฐานเรือบันดาร์อับบาส", "AFB_IL_NEVATIM": "ฐานบินเนวาติม", "CAMP_IL_GLILOT": "ฐานทัพกลีลอต", "NAVB_IL_HAIFA": "ฐานเรือไฮฟา", "AFB_AE_DHAFRA": "ฐานบินอัลดาฟรา", "CAMP_AE_ZAYED": "ค่ายซาเยด", "CAMP_FR_MOURMELON": "ค่ายมูร์เมอลง", "NAVB_FR_TOULON": "ฐานเรือตูลง", "AFB_FR_SAINTDIZIER": "ฐานบินแซ็ง-ดีซีเย", "CAMP_DE_MUNSTER": "ค่ายมุนสเตอร์", "AFB_DE_BUCHEL": "ฐานบินลุฟท์วัฟเฟอ", "NAVB_DE_WILHELMSHAVEN": "ฐานเรือวิลเฮล์มสฮาเฟน", "CAMP_IT_CECCHIGNOLA": "ฐานทัพอิตาลี", "NAVB_IT_TARANTO": "ฐานเรือตารันโต", "AFB_IT_AMENDOLA": "ฐานบินอาเมนโดลา", "CAMP_PL_WESOLA": "ฐานยานเกราะโปแลนด์", "AFB_PL_LASK": "ฐานบินวาสก์", "LOGB_PL_RZESZOW": "ฐานส่งกำลังเชชูฟ", "CAMP_ES_ZARAGOZA": "ค่ายซานเกรกอริโอ", "NAVB_ES_ROTA": "ฐานเรือโรตา", "AFB_ES_TORREJON": "ฐานบินตอร์เรฮอน", "CAMP_CA_PETAWAWA": "ฐานทัพเพทาวาวา", "NAVB_CA_HALIFAX": "ฐานเรือแฮลิแฟกซ์", "AFB_CA_COLDLAKE": "ฐานบินโคลด์เลก", "CAMP_MX_CAMPO1": "ฐานทัพเม็กซิโก 1", "AFB_MX_SANTALUCIA": "ฐานบินซานตาลูเซีย", "NAVB_MX_MANZANILLO": "ฐานเรือเวรากรูซ", "CAMP_AR_CAMPO_MAYO": "ค่ายกัมโปเดมาโย", "NAVB_AR_BELGRANO": "ฐานเรือเบลกราโน", "AFB_AR_TANDIL": "ฐานบินทันดิล", "CAMP_ZA_LOHATLA": "ค่ายโลฮัตลา", "NAVB_ZA_SIMONSTOWN": "ฐานเรือไซมอนส์ทาวน์", "AFB_ZA_MAKHADO": "ฐานบินมาคาโด", "CAMP_NG_KADUNA": "ฐานทัพคาดูนา", "NAVB_NG_APAPA": "ฐานเรือลากอส", "AFB_NG_MAKURDI": "ฐานบินมาคูร์ดี", "CAMP_ET_BISHOFTU": "ฐานทัพบิชอฟตู", "AFB_ET_HARAR_MEDA": "ฐานบินฮาราร์เมดา", "MSLB_US_VANDENBERG": "ฐานอวกาศแวนเดนเบิร์ก", "NAVB_CN_YULIN": "ฐานเรือหยulinไหหลำ", "MSLB_CN_QINGHAI": "ฐานขีปนาวุธชิงไห่", "MSLB_RU_PLESETSK": "ฐานขีปนาวุธเปลเซตสค์", "NAVB_IN_KARWAR": "ฐานเรือคาร์วาร์", "NAVB_JP_YOKOSUKA": "ฐานเรือโยโกซูกะ", "NAVB_KR_JINHAE": "ฐานเรือจินแฮ", "NAVB_GB_CLYDE": "ฐานเรือไคลด์", "NAVB_AU_STIRLING": "ฐานเรือสเตอร์ลิง"};

  // State Deep Profiles for the 18 existing states
  const EXISTING_STATE_DEEP_PROFILES = {
    TH: {
      regimeCategory: 'Constitutional_Monarchy',
      politicalCulture: ' Pragmatic Balancing & Strategic Geo-Economic Hub',
      economicStructure: 'EEC Advanced Manufacturing, Global Food Export, Tourism & Mekong Logistics',
      doctrineType: 'Territorial Defense',
      industrialSpecialization: 'Armored Vehicles (Chaiseri), Naval Patrol/Frigates, Petrochemicals, Auto & Agro-Processing',
      diplomaticPersonality: 'Regional_Balancer',
      strategicPriorities: ['พัฒนาศูนย์กลางโลจิสติกส์และรถไฟความเร็วสูงหนองคาย-EEC', 'รักษาดุลยภาพการทูตระหว่างมหาอำนาจ', 'เสริมสร้างความมั่นคงอ่าวไทยและทะเลอันดามัน'],
      foreignPolicyTendencies: 'Omni-Directional Bamboo Diplomacy & ASEAN Centrality',
      rivalries: ['MM'],
      tradePartners: ['CN', 'US', 'JP', 'SG', 'MY', 'VN', 'IN', 'AE'],
      vulnerabilities: ['ความตึงเครียดชายแดนตะวันตก', 'การพึ่งพาการนำเข้าพลังงานน้ำมันดิบ', 'อุทกภัยลุ่มน้ำ'],
      resourceProfile: { oil: 45, gas: 68, coal: 42, iron: 48, copper: 44, rareEarths: 52, uranium: 20, foodGrain: 97, water: 88, timber: 72, semiconductors: 66, chemicals: 84 }
    },
    US: {
      regimeCategory: 'Democracy',
      politicalCulture: 'Federal Constitutional Superpower',
      economicStructure: 'Global Reserve Finance, AI/Semiconductors, Aerospace, Energy & Defense',
      doctrineType: 'Expeditionary',
      industrialSpecialization: '5th/6th Gen Stealth Aviation, Nuclear Supercarriers, AI Chips & Space Launch',
      diplomaticPersonality: 'Status_Quo_Guardian',
      strategicPriorities: ['รักษาความเป็นผู้นำเทคโนโลยี AI และอวกาศ', 'คุ้มครองพันธมิตรอินโด-แปซิฟิกและยุโรป', 'ครองความได้เปรียบกองเรือบรรทุกเครื่องบิน'],
      foreignPolicyTendencies: 'Global Alliance Network & Maritime Hegemony',
      rivalries: ['CN', 'RU', 'IR'],
      tradePartners: ['CA', 'MX', 'EU', 'JP', 'KR', 'GB', 'DE', 'IN', 'TH'],
      vulnerabilities: ['ภาระหนี้สาธารณะและการคลัง', 'ความขัดแย้งขั้วการเมืองภายใน', 'สายส่งกำลังบำรุงข้ามมหาสมุทรที่ยาวไกล'],
      resourceProfile: { oil: 94, gas: 96, coal: 88, iron: 82, copper: 78, rareEarths: 72, uranium: 75, foodGrain: 96, water: 86, timber: 90, semiconductors: 95, chemicals: 94 }
    },
    CN: {
      regimeCategory: 'One_Party',
      politicalCulture: 'Centralized Technocratic Socialist State',
      economicStructure: 'World Factory, Rare Earths, EV/Battery, Shipbuilding, High-Speed Rail & AI',
      doctrineType: 'Missile-centric',
      industrialSpecialization: 'Naval Shipbuilding, Hypersonic Missiles, Rare Earth Processing, Drones & Rail',
      diplomaticPersonality: 'Economic_Expansionist',
      strategicPriorities: ['ขยายโครงข่ายการค้าและรถไฟเชื่อมเอเชีย-ยุโรป-อาเซียน', 'พึ่งพาตนเองด้านเซมิคอนดักเตอร์ขั้นสูง', 'เสริมแสนยานุภาพทางทะเลและขีปนาวุธ A2/AD'],
      foreignPolicyTendencies: 'Belt & Road Geo-Economic Integration & Multipoles',
      rivalries: ['US', 'JP', 'IN', 'PH'],
      tradePartners: ['RU', 'TH', 'MY', 'SG', 'PK', 'SA', 'IR', 'BR', 'ZA', 'DE'],
      vulnerabilities: ['การพึ่งพาช่องแคบมะละกาในการนำเข้าน้ำมัน', 'การปิดล้อมเทคโนโลยีชิปขั้นสูง', 'โครงสร้างประชากร'],
      resourceProfile: { oil: 68, gas: 70, coal: 96, iron: 86, copper: 76, rareEarths: 98, uranium: 72, foodGrain: 86, water: 78, timber: 76, semiconductors: 89, chemicals: 95 }
    },
    EU: {
      regimeCategory: 'Federal_Union',
      politicalCulture: 'Supranational Parliamentary & Regulatory Union',
      economicStructure: 'EUV Lithography (ASML), Green Energy, Banking, Pharma & Maritime Shipping',
      doctrineType: 'Defensive',
      industrialSpecialization: 'Semiconductor Lithography Machines, Air Defense, Frigates & Clean Tech',
      diplomaticPersonality: 'Status_Quo_Guardian',
      strategicPriorities: ['รักษาเสถียรภาพตลาดเดียวและห่วงโซ่ชิป ASML', 'คุ้มครองทะเลบอลติกและทะเลเมดิเตอร์เรเนียน', 'เปลี่ยนผ่านสู่พลังงานสะอาด'],
      foreignPolicyTendencies: 'Normative Multilateralism & Collective Defense',
      rivalries: ['RU'],
      tradePartners: ['DE', 'FR', 'IT', 'ES', 'PL', 'GB', 'US', 'CN'],
      vulnerabilities: ['การตัดสินใจร่วมที่ต้องประสานหลายสมาชิก', 'การพึ่งพาการนำเข้าก๊าซและแร่หายาก'],
      resourceProfile: { oil: 44, gas: 48, coal: 52, iron: 72, copper: 58, rareEarths: 50, uranium: 55, foodGrain: 84, water: 88, timber: 84, semiconductors: 94, chemicals: 90 }
    },
    RU: {
      regimeCategory: 'Authoritarian',
      politicalCulture: 'Centralized Eurasian Security Directorate',
      economicStructure: 'Oil/Gas/LNG Superpower, Nuclear Energy, Strategic Minerals, Grain & Heavy Arms',
      doctrineType: 'Attritional',
      industrialSpecialization: 'SAM Systems (S-400/500), Nuclear Submarines, Hypersonic Missiles, Artillery & Nuclear Reactors',
      diplomaticPersonality: 'Territorial_Revisionist',
      strategicPriorities: ['รักษาเขตอิทธิพลความมั่นคงยูเรเซียและอาร์กติก', 'ส่งออกพลังงานและทรัพยากรสู่เอเชีย', 'คงศักยภาพนิวเคลียร์และปืนใหญ่เชิงลึก'],
      foreignPolicyTendencies: 'Hard-Power Eurasian Sovereign Realism',
      rivalries: ['US', 'EU', 'GB', 'PL', 'DE', 'FR'],
      tradePartners: ['CN', 'IN', 'TR', 'IR', 'EG'],
      vulnerabilities: ['มาตรการคว่ำบาตรทางการเงินและชิปตะวันตก', 'พรมแดนทางบกที่ยาวที่สุดในโลกต้องแบ่งกำลังหลายด้าน'],
      resourceProfile: { oil: 97, gas: 99, coal: 94, iron: 92, copper: 88, rareEarths: 90, uranium: 94, foodGrain: 90, water: 92, timber: 96, semiconductors: 56, chemicals: 86 }
    },
    JP: {
      regimeCategory: 'Constitutional_Monarchy',
      politicalCulture: 'High-Tech Maritime Parliamentary Democracy',
      economicStructure: 'Precision Robotics, Semiconductor Materials, Automotive, Shipbuilding & Finance',
      doctrineType: 'Naval Power',
      industrialSpecialization: 'Aegis Destroyers, AIP Submarines, Semiconductor Wafer Chemicals & Robotics',
      diplomaticPersonality: 'Tech_Innovator',
      strategicPriorities: ['ป้องกันหมู่เกาะและเส้นทางเดินเรือแปซิฟิกตะวันตก', 'เป็นผู้นำวัสดุเซมิคอนดักเตอร์และหุ่นยนต์', 'กระชับพันธมิตรความมั่นคงทางทะเล'],
      foreignPolicyTendencies: 'Free and Open Indo-Pacific Maritime Deterrence',
      rivalries: ['CN', 'RU'],
      tradePartners: ['US', 'TH', 'AU', 'IN', 'SG', 'PH', 'VN', 'TW'],
      vulnerabilities: ['ขาดแคลนพลังงานและทรัพยากรธรรมชาติในประเทศ', 'ภัยแผ่นดินไหวและประชากรสูงวัย'],
      resourceProfile: { oil: 22, gas: 25, coal: 30, iron: 35, copper: 40, rareEarths: 45, uranium: 30, foodGrain: 58, water: 85, timber: 74, semiconductors: 95, chemicals: 93 }
    },
    IN: {
      regimeCategory: 'Democracy',
      politicalCulture: 'Civilizational Federal Parliamentary Democracy',
      economicStructure: 'IT/Software Services, Pharmaceuticals, Space/Missile Industry & Growing Manufacturing',
      doctrineType: 'Combined Arms',
      industrialSpecialization: 'Supersonic Cruise Missiles (BrahMos), Indigenous Carriers, Software & Pharma',
      diplomaticPersonality: 'Regional_Balancer',
      strategicPriorities: ['ครองความได้เปรียบในมหาสมุทรอินเดีย', 'ขยายฐานอุตสาหกรรมการผลิตและเซมิคอนดักเตอร์', 'รักษาความมั่นคงพรมแดนหิมาลัยและตะวันตก'],
      foreignPolicyTendencies: 'Multi-Aligned Strategic Autonomy (Vishwamitra)',
      rivalries: ['PK', 'CN'],
      tradePartners: ['US', 'AE', 'RU', 'FR', 'JP', 'TH', 'SG', 'SA'],
      vulnerabilities: ['ต้องรับมือแนวรบทางบกสองด้านพร้อมกัน', 'ความต้องการนำเข้าน้ำมันดิบสูง'],
      resourceProfile: { oil: 48, gas: 52, coal: 86, iron: 88, copper: 68, rareEarths: 78, uranium: 65, foodGrain: 91, water: 72, timber: 70, semiconductors: 74, chemicals: 88 }
    },
    ME: {
      regimeCategory: 'Authoritarian',
      politicalCulture: 'Gulf Sovereign Council (Qatar-Kuwait-Oman-Bahrain)',
      economicStructure: 'LNG Super-Exporter, Sovereign Finance, Maritime Chokepoint & Drydock Services',
      doctrineType: 'Defensive',
      industrialSpecialization: 'Liquefied Natural Gas (LNG), Aviation Hub, Petrochemicals & Fleet Repair',
      diplomaticPersonality: 'Economic_Expansionist',
      strategicPriorities: ['รักษาเสถียรภาพการส่งออกก๊าซ LNG ผ่านช่องแคบฮอร์มุซ', 'เป็นตัวกลางเจรจาทางการทูตและการเงิน', 'พัฒนาท่าเรือน้ำลึกโอมานนอกอ่าวเปอร์เซีย'],
      foreignPolicyTendencies: 'Active Mediation & Energy Security Diplomacy',
      rivalries: [],
      tradePartners: ['US', 'EU', 'CN', 'JP', 'KR', 'IN', 'GB'],
      vulnerabilities: ['พื้นที่ขนาดเล็กใกล้สมรภูมิความขัดแย้งอ่าวเปอร์เซีย'],
      resourceProfile: { oil: 96, gas: 99, coal: 20, iron: 35, copper: 38, rareEarths: 45, uranium: 25, foodGrain: 35, water: 45, timber: 20, semiconductors: 48, chemicals: 88 }
    },
    VN: {
      regimeCategory: 'One_Party',
      politicalCulture: 'Socialist Developmental & Maritime Sovereignty State',
      economicStructure: 'Electronics Assembly, Rare Earths, Textiles, Agriculture & Shipbuilding',
      doctrineType: 'Territorial Defense',
      industrialSpecialization: 'Coastal Anti-Ship Defense, Electronics Manufacturing & Rice/Coffee Exports',
      diplomaticPersonality: 'Security_Focused',
      strategicPriorities: ['ป้องกันอธิปไตยทางทะเลและฐานทัพเรือคัมรานห์', 'ยกระดับห่วงโซ่อุปทานอิเล็กทรอนิกส์และแร่หายาก'],
      foreignPolicyTendencies: 'Four No’s Defense Policy & Economic Openness',
      rivalries: ['CN'],
      tradePartners: ['US', 'KR', 'JP', 'TH', 'SG', 'IN', 'RU'],
      vulnerabilities: ['ภูมิศาสตร์ประเทศเรียวยาวขนานชายฝั่งทะเล', 'พายุไต้ฝุ่นและน้ำเค็มรุกพื้นที่เกษตร'],
      resourceProfile: { oil: 58, gas: 62, coal: 72, iron: 62, copper: 58, rareEarths: 84, uranium: 35, foodGrain: 90, water: 82, timber: 75, semiconductors: 68, chemicals: 72 }
    },
    ID: {
      regimeCategory: 'Democracy',
      politicalCulture: 'Archipelagic Presidential Democracy (Nusantara Vision)',
      economicStructure: 'Nickel/EV Battery Minerals, Coal, Palm Oil, Maritime Trade & Defense Manufacturing',
      doctrineType: 'Naval Power',
      industrialSpecialization: 'Nickel Smelting, Frigate/Corvette Shipbuilding (PT PAL) & Tactical Aircraft',
      diplomaticPersonality: 'Regional_Balancer',
      strategicPriorities: ['ควบคุมช่องแคบยุทธศาสตร์เชื่อมมหาสมุทรแปซิฟิก-อินเดีย', 'แปรรูปแร่นิกเกิลและแบตเตอรี่ในประเทศ', 'พัฒนาเมืองหลวงใหม่นูซันตารา'],
      foreignPolicyTendencies: 'Bebas-Aktif (Independent & Active) Non-Alignment',
      rivalries: [],
      tradePartners: ['CN', 'JP', 'US', 'SG', 'MY', 'TH', 'AU', 'KR'],
      vulnerabilities: ['การส่งกำลังบำรุงและดูแลความมั่นคงหมู่เกาะกว่า 17,000 เกาะ', 'ภัยภูเขาไฟและแผ่นดินไหว'],
      resourceProfile: { oil: 76, gas: 82, coal: 95, iron: 72, copper: 86, rareEarths: 88, uranium: 45, foodGrain: 80, water: 84, timber: 92, semiconductors: 54, chemicals: 78 }
    },
    MM: {
      regimeCategory: 'Military_Junta',
      politicalCulture: 'Contested Military Rule & Ethnic Federal Conflict',
      economicStructure: 'Natural Gas, Heavy Rare Earths, Jade, Timber & Cross-Border Trade',
      doctrineType: 'Attritional',
      industrialSpecialization: 'Small Arms/Ordnance, Natural Gas Pipelines & Mineral Extraction',
      diplomaticPersonality: 'Security_Focused',
      strategicPriorities: ['รักษาอำนาจส่วนกลางและเส้นทางคมนาคมหลัก', 'รักษาแหล่งรายได้ก๊าซธรรมชาติและแร่หายาก'],
      foreignPolicyTendencies: 'Survivalist Regime Diplomacy',
      rivalries: ['TH'],
      tradePartners: ['CN', 'RU', 'IN'],
      vulnerabilities: ['สงครามกลางเมืองและกองกำลังชาติพันธุ์ติดอาวุธ', 'การคว่ำบาตรและภาวะเศรษฐกิจถดถอย'],
      resourceProfile: { oil: 52, gas: 74, coal: 50, iron: 55, copper: 72, rareEarths: 86, uranium: 48, foodGrain: 68, water: 82, timber: 88, semiconductors: 25, chemicals: 45 }
    },
    SG: {
      regimeCategory: 'Democracy',
      politicalCulture: 'Meritocratic Technocratic City-State',
      economicStructure: 'Global Financial Center, Automated Mega-Port, Wafer Fabrication, Oil Refining & Aerospace MRO',
      doctrineType: 'Air Superiority',
      industrialSpecialization: 'Precision Defense Electronics (ST Engineering), Semiconductor Fabs & Naval Automation',
      diplomaticPersonality: 'Tech_Innovator',
      strategicPriorities: ['รักษาความมั่นคงช่องแคบสิงคโปร์และเส้นทางเดินเรือโลก', 'คงความได้เปรียบกองทัพอากาศและกองทัพเรืออัจฉริยะ', 'เป็นศูนย์กลางการเงินและชิป'],
      foreignPolicyTendencies: 'Small-State Deterrence (“Poisonous Shrimp”) & Global Trade Rule of Law',
      rivalries: [],
      tradePartners: ['MY', 'TH', 'ID', 'US', 'CN', 'JP', 'EU', 'AU', 'AE'],
      vulnerabilities: ['ไม่มีพื้นที่ทางยุทธศาสตร์ (Zero Strategic Depth)', 'ต้องนำเข้าอาหารและทรัพยากรพื้นฐาน'],
      resourceProfile: { oil: 80, gas: 72, coal: 20, iron: 35, copper: 40, rareEarths: 38, uranium: 20, foodGrain: 35, water: 65, timber: 20, semiconductors: 93, chemicals: 91 }
    },
    KR: {
      regimeCategory: 'Democracy',
      politicalCulture: 'Industrial Powerhouse Presidential Democracy',
      economicStructure: 'HBM Memory Chips, Mega-Shipbuilding, K-Defense Arms Export, EV/Batteries & Steel',
      doctrineType: 'Mechanized',
      industrialSpecialization: 'MBTs (K2), SP Artillery (K9), Aegis Destroyers, Submarines & Memory Semiconductors',
      diplomaticPersonality: 'Tech_Innovator',
      strategicPriorities: ['เป็นผู้นำการส่งออกอาวุธมาตรฐานนาโต้และพันธมิตร', 'รักษาความเป็นเจ้าตลาดชิปหน่วยความจำ HBM และอู่ต่อเรือ', 'ป้องปรามภัยคุกคามคาบสมุทรเกาหลี'],
      foreignPolicyTendencies: 'Global Pivotal State & Defense Export Diplomacy',
      rivalries: ['CN', 'RU'],
      tradePartners: ['US', 'PL', 'AU', 'VN', 'TH', 'PH', 'JP'],
      vulnerabilities: ['เมืองหลวงอยู่ใกล้แนวปะทะชายแดน', 'ต้องนำเข้าพลังงานและวัตถุดิบต้นน้ำ'],
      resourceProfile: { oil: 30, gas: 32, coal: 35, iron: 45, copper: 45, rareEarths: 48, uranium: 40, foodGrain: 56, water: 80, timber: 65, semiconductors: 98, chemicals: 91 }
    },
    AU: {
      regimeCategory: 'Constitutional_Monarchy',
      politicalCulture: 'Indo-Pacific Federal Parliamentary Democracy',
      economicStructure: 'Iron Ore, Lithium, Uranium, LNG Export & Long-Range Maritime Defense',
      doctrineType: 'Naval Power',
      industrialSpecialization: 'Nuclear Submarine Sustainment (AUKUS), Over-the-Horizon Radar & Critical Minerals',
      diplomaticPersonality: 'Status_Quo_Guardian',
      strategicPriorities: ['คุ้มครองเส้นทางเดินเรือซีกโลกใต้และอินโด-แปซิฟิก', 'ส่งออกแร่เหล็ก ลิเธียม ยูเรเนียม และก๊าซ LNG'],
      foreignPolicyTendencies: 'AUKUS / Quad Forward Maritime Deterrence',
      rivalries: ['CN'],
      tradePartners: ['US', 'JP', 'GB', 'KR', 'SG', 'IN', 'ID'],
      vulnerabilities: ['ชายฝั่งทวีปขนาดใหญ่แต่ประชากรน้อย'],
      resourceProfile: { oil: 72, gas: 92, coal: 95, iron: 99, copper: 88, rareEarths: 94, uranium: 98, foodGrain: 90, water: 68, timber: 78, semiconductors: 56, chemicals: 78 }
    },
    GB: {
      regimeCategory: 'Constitutional_Monarchy',
      politicalCulture: 'Westminster Maritime & Financial Power',
      economicStructure: 'Global Finance, Aerospace (BAE/Rolls-Royce), Nuclear Submarines, Cyber & Pharma',
      doctrineType: 'Expeditionary',
      industrialSpecialization: 'Fleet Carriers, Nuclear Attack Submarines, Jet Engines & Electronic Warfare',
      diplomaticPersonality: 'Status_Quo_Guardian',
      strategicPriorities: ['ปฏิบัติการกองเรือบรรทุกเครื่องบินและเรือดำน้ำในแอตแลนติกเหนือ-อินโดแปซิฟิก', 'เป็นศูนย์กลางการเงินและการข่าวกรอง'],
      foreignPolicyTendencies: 'Euro-Atlantic & AUKUS Maritime Power Projection',
      rivalries: ['RU', 'AR'],
      tradePartners: ['US', 'EU', 'DE', 'FR', 'AU', 'CA', 'JP', 'SG'],
      vulnerabilities: ['ต้นทุนการดูแลกองเรือขนาดใหญ่เทียบกับงบประมาณการคลัง'],
      resourceProfile: { oil: 68, gas: 66, coal: 45, iron: 50, copper: 45, rareEarths: 44, uranium: 50, foodGrain: 66, water: 86, timber: 65, semiconductors: 82, chemicals: 86 }
    },
    TR: {
      regimeCategory: 'Democracy',
      politicalCulture: 'Eurasian Strait-Controlling Presidential Republic',
      economicStructure: 'Combat Drones (Baykar), Naval Shipbuilding (MİLGEM), Automotive, Steel & Transit Energy',
      doctrineType: 'Maneuver',
      industrialSpecialization: 'UCAV Drones, Corvettes/Frigates, Armored Vehicles & Precision Munitions',
      diplomaticPersonality: 'Territorial_Revisionist',
      strategicPriorities: ['ควบคุมช่องแคบบอสฟอรัสและดาร์ดาแนลส์', 'ขยายอิทธิพลในทะเลดำ เมดิเตอร์เรเนียน และคอเคซัส', 'พึ่งพาตนเองด้านอุตสาหกรรมอาวุธครบวงจร'],
      foreignPolicyTendencies: 'Autonomous Multi-Vector Balancing',
      rivalries: [],
      tradePartners: ['DE', 'RU', 'IT', 'AZ', 'PK', 'SA', 'EG'],
      vulnerabilities: ['แรงกดดันเงินเฟ้อและค่าเงิน', 'ภัยแผ่นดินไหวรุนแรง'],
      resourceProfile: { oil: 46, gas: 54, coal: 68, iron: 72, copper: 68, rareEarths: 72, uranium: 35, foodGrain: 82, water: 74, timber: 72, semiconductors: 66, chemicals: 78 }
    },
    EG: {
      regimeCategory: 'Authoritarian',
      politicalCulture: 'Nile-Suez Strategic Military-Backed Republic',
      economicStructure: 'Suez Canal Transit Revenue, East Med Gas, Tourism, Textiles & Petrochemicals',
      doctrineType: 'Defensive',
      industrialSpecialization: 'Suez Maritime Logistics, Armored Assembly & Fertilizers/Chemicals',
      diplomaticPersonality: 'Security_Focused',
      strategicPriorities: ['พิทักษ์ความมั่นคงและรายได้คลองสุเอซ', 'ปกป้องสิทธิการใช้น้ำแม่น้ำไนล์', 'รักษาดุลอำนาจโลกอาหรับและเมดิเตอร์เรเนียน'],
      foreignPolicyTendencies: 'Suez Gateway & Arab Pillar Diplomacy',
      rivalries: ['ET'],
      tradePartners: ['SA', 'AE', 'EU', 'FR', 'IT', 'CN', 'RU', 'US'],
      vulnerabilities: ['ความมั่นคงทางอาหารและการนำเข้าข้าวสาลี', 'ความเสี่ยงด้านปริมาณน้ำแม่น้ำไนล์'],
      resourceProfile: { oil: 66, gas: 78, coal: 35, iron: 60, copper: 55, rareEarths: 58, uranium: 30, foodGrain: 62, water: 58, timber: 25, semiconductors: 44, chemicals: 74 }
    },
    BR: {
      regimeCategory: 'Democracy',
      politicalCulture: 'South American Continental Federal Republic',
      economicStructure: 'Global Food/Agribusiness Powerhouse, Deepwater Oil (Pre-Salt), Iron Ore & Embraer Aviation',
      doctrineType: 'Territorial Defense',
      industrialSpecialization: 'Military Transport/Tactical Aircraft (Embraer), Submarines, Biofuels & Iron Ore',
      diplomaticPersonality: 'Economic_Expansionist',
      strategicPriorities: ['เป็นผู้นำเศรษฐกิจและความมั่นคงทวีปอเมริกาใต้', 'ปกป้องทรัพยากรแอมะซอนและแหล่งน้ำมันแอตแลนติกใต้ (Blue Amazon)'],
      foreignPolicyTendencies: 'Global South & BRICS+ Multipolar Diplomacy',
      rivalries: [],
      tradePartners: ['CN', 'US', 'AR', 'EU', 'ES', 'ZA', 'IN'],
      vulnerabilities: ['โครงสร้างพื้นฐานการขนส่งระยะไกลภายในทวีป'],
      resourceProfile: { oil: 88, gas: 78, coal: 55, iron: 98, copper: 82, rareEarths: 90, uranium: 84, foodGrain: 99, water: 98, timber: 98, semiconductors: 58, chemicals: 84 }
    }
  };

  // Resource Profiles for the 18 New States
  const NEW_STATE_RESOURCE_PROFILES = {
    PH: { oil: 38, gas: 48, coal: 52, iron: 58, copper: 82, rareEarths: 76, uranium: 25, foodGrain: 72, water: 82, timber: 74, semiconductors: 68, chemicals: 60 },
    MY: { oil: 78, gas: 88, coal: 48, iron: 55, copper: 58, rareEarths: 74, uranium: 25, foodGrain: 68, water: 86, timber: 84, semiconductors: 84, chemicals: 85 },
    PK: { oil: 38, gas: 54, coal: 68, iron: 58, copper: 74, rareEarths: 62, uranium: 76, foodGrain: 78, water: 58, timber: 45, semiconductors: 42, chemicals: 66 },
    SA: { oil: 99, gas: 94, coal: 25, iron: 52, copper: 60, rareEarths: 68, uranium: 55, foodGrain: 42, water: 40, timber: 15, semiconductors: 52, chemicals: 94 },
    IR: { oil: 94, gas: 97, coal: 62, iron: 84, copper: 86, rareEarths: 78, uranium: 74, foodGrain: 72, water: 54, timber: 42, semiconductors: 52, chemicals: 86 },
    IL: { oil: 30, gas: 74, coal: 25, iron: 35, copper: 42, rareEarths: 45, uranium: 60, foodGrain: 55, water: 78, timber: 25, semiconductors: 92, chemicals: 86 },
    AE: { oil: 95, gas: 92, coal: 20, iron: 45, copper: 48, rareEarths: 50, uranium: 45, foodGrain: 38, water: 52, timber: 15, semiconductors: 68, chemicals: 89 },
    FR: { oil: 38, gas: 40, coal: 35, iron: 68, copper: 55, rareEarths: 52, uranium: 86, foodGrain: 92, water: 88, timber: 82, semiconductors: 86, chemicals: 90 },
    DE: { oil: 35, gas: 38, coal: 74, iron: 76, copper: 64, rareEarths: 56, uranium: 40, foodGrain: 82, water: 86, timber: 80, semiconductors: 90, chemicals: 96 },
    IT: { oil: 42, gas: 48, coal: 35, iron: 62, copper: 54, rareEarths: 48, uranium: 35, foodGrain: 78, water: 80, timber: 68, semiconductors: 78, chemicals: 84 },
    PL: { oil: 35, gas: 46, coal: 88, iron: 68, copper: 86, rareEarths: 52, uranium: 38, foodGrain: 86, water: 80, timber: 82, semiconductors: 68, chemicals: 82 },
    ES: { oil: 34, gas: 42, coal: 48, iron: 66, copper: 72, rareEarths: 58, uranium: 48, foodGrain: 84, water: 70, timber: 72, semiconductors: 72, chemicals: 82 },
    CA: { oil: 95, gas: 92, coal: 84, iron: 92, copper: 88, rareEarths: 88, uranium: 97, foodGrain: 94, water: 98, timber: 97, semiconductors: 76, chemicals: 86 },
    MX: { oil: 82, gas: 70, coal: 58, iron: 76, copper: 88, rareEarths: 68, uranium: 45, foodGrain: 78, water: 72, timber: 74, semiconductors: 70, chemicals: 80 },
    AR: { oil: 78, gas: 88, coal: 48, iron: 68, copper: 84, rareEarths: 92, uranium: 68, foodGrain: 96, water: 88, timber: 76, semiconductors: 54, chemicals: 76 },
    ZA: { oil: 45, gas: 52, coal: 92, iron: 90, copper: 84, rareEarths: 94, uranium: 88, foodGrain: 76, water: 62, timber: 68, semiconductors: 56, chemicals: 82 },
    NG: { oil: 92, gas: 90, coal: 62, iron: 68, copper: 58, rareEarths: 64, uranium: 42, foodGrain: 72, water: 74, timber: 70, semiconductors: 42, chemicals: 76 },
    ET: { oil: 32, gas: 48, coal: 42, iron: 58, copper: 62, rareEarths: 66, uranium: 35, foodGrain: 74, water: 92, timber: 68, semiconductors: 38, chemicals: 54 }
  };

  Object.keys(NEW_STATE_RESOURCE_PROFILES).forEach((sid) => {
    const r = NEW_STATE_RESOURCE_PROFILES[sid];
    const stDef = NEW_STATES_V170.find((x) => x.id === sid);
    STRATEGIC_RESOURCE_PROFILES[sid] = {
      oil: r.oil,
      semiconductors: r.semiconductors,
      rareEarths: r.rareEarths,
      foodGrain: r.foodGrain,
      exportSpecialty: stDef ? stDef.industrialSpecialization : 'อุตสาหกรรมและทรัพยากรยุทธศาสตร์'
    };
  });

  INITIAL_NUCLEAR_WARHEADS.FR = 290;
  INITIAL_NUCLEAR_WARHEADS.PK = 170;
  INITIAL_NUCLEAR_WARHEADS.IL = 90;

  // Add Chokepoints for Gibraltar, Bab el-Mandeb, and Panama/Luzon
  STRATEGIC_CHOKEPOINTS.CHK_BAB_EL_MANDEB = { id: 'CHK_BAB_EL_MANDEB', name: 'ช่องแคบบับเอลมันเดบ (Bab el-Mandeb Red Sea Gate)', controllerStateId: 'SA', cityId: 'CITY_ME_JED', dailyTradeB: 12.8, status: 'Open', desc: 'ประตูทางใต้ของทะเลแดงเชื่อมมหาสมุทรอินเดียและคลองสุเอซ' };
  STRATEGIC_CHOKEPOINTS.CHK_GIBRALTAR = { id: 'CHK_GIBRALTAR', name: 'ช่องแคบยิบรอลตาร์ (Strait of Gibraltar)', controllerStateId: 'ES', cityId: 'CITY_ES_ROT', dailyTradeB: 11.5, status: 'Open', desc: 'ทางออกเดียวจากทะเลเมดิเตอร์เรเนียนสู่มหาสมุทรแอตแลนติก' };
  STRATEGIC_CHOKEPOINTS.CHK_LUZON = { id: 'CHK_LUZON', name: 'ช่องแคบลูซอนและทะเลฟิลิปปินส์ (Luzon Strait)', controllerStateId: 'PH', cityId: 'CITY_PH_SFS', dailyTradeB: 13.4, status: 'Open', desc: 'เส้นทางเดินเรือและสายเคเบิลใต้น้ำหลักเชื่อมทะเลจีนใต้กับแปซิฟิกตะวันตก' };
  STRATEGIC_CHOKEPOINTS.CHK_CAPE_GOOD_HOPE = { id: 'CHK_CAPE_GOOD_HOPE', name: 'เส้นทางเดินเรือแหลมกู๊ดโฮป (Cape of Good Hope Route)', controllerStateId: 'ZA', cityId: 'CITY_ZA_SIM', dailyTradeB: 9.8, status: 'Open', desc: 'เส้นทางเดินเรือหลักเชื่อมมหาสมุทรอินเดียและแอตแลนติกใต้' };

  // Country-specific Political Faction Ecosystems (Section 18)
  const COUNTRY_FACTION_ECOSYSTEMS = {
    Constitutional_Monarchy: [
      { id: 'GOV_COALITION', name: 'พรรคร่วมรัฐบาลสายปฏิรูปเศรษฐกิจ (Coalition Economic Reformers)', type: 'Government', baseInfluence: 34 },
      { id: 'CONSERVATIVE_ESTABLISHMENT', name: 'กลุ่มอนุรักษนิยมและสถาบันความมั่นคง (Conservative & Security Establishment)', type: 'Conservative', baseInfluence: 26 },
      { id: 'PROGRESSIVE_OPPOSITION', name: 'ฝ่ายค้านก้าวหน้าและคนรุ่นใหม่ (Progressive Reformist Opposition)', type: 'Opposition', baseInfluence: 22 },
      { id: 'BUSINESS_CHAMBER', name: 'สภาอุตสาหกรรมและกลุ่มทุนระดับชาติ (Industrial & Business Conglomerates)', type: 'Business', baseInfluence: 18 }
    ],
    Democracy: [
      { id: 'RULING_PARTY', name: 'พรรคแกนนำรัฐบาล (Governing Majority Party)', type: 'Government', baseInfluence: 35 },
      { id: 'MAIN_OPPOSITION', name: 'พรรคฝ่ายค้านหลัก (Parliamentary Opposition)', type: 'Opposition', baseInfluence: 28 },
      { id: 'TECH_INDUSTRIAL_LOBBY', name: 'กลุ่มทุนเทคโนโลยีและอุตสาหกรรมป้องกันประเทศ (Defense & Tech Lobby)', type: 'Business', baseInfluence: 20 },
      { id: 'LABOR_REGIONAL', name: 'สหภาพแรงงานและตัวแทนผลประโยชน์ภูมิภาค (Labor & Regional Union)', type: 'Socialist', baseInfluence: 17 }
    ],
    One_Party: [
      { id: 'CENTRAL_TECHNOCRATS', name: 'คณะกรรมการกลางสายเทคโนแครตและอุตสาหกรรม (Central Industrial Technocrats)', type: 'Government', baseInfluence: 44 },
      { id: 'MILITARY_HAWKS', name: 'คณะกรรมาธิการทหารสายยุทธศาสตร์เชิงรุก (Strategic Military Hawks)', type: 'Military', baseInfluence: 28 },
      { id: 'STATE_CHAMPIONS', name: 'กลุ่มรัฐวิสาหกิจยักษ์ใหญ่และเซมิคอนดักเตอร์ (State Enterprise Champions)', type: 'Industrial', baseInfluence: 18 },
      { id: 'REGIONAL_REFORMERS', name: 'กลุ่มผู้บริหารมณฑลชายฝั่งและนักปฏิรูปเศรษฐกิจ (Coastal Economic Reformers)', type: 'Reformist', baseInfluence: 10 }
    ],
    Authoritarian: [
      { id: 'SOVEREIGN_COUNCIL', name: 'สภาความมั่นคงและชนชั้นนำผู้ปกครอง (Sovereign Executive Elite)', type: 'Government', baseInfluence: 42 },
      { id: 'SECURITY_APPARATUS', name: 'กองทัพและหน่วยข่าวกรองความมั่นคง (Military & Security Apparatus)', type: 'Military', baseInfluence: 30 },
      { id: 'ENERGY_OLIGARCHS', name: 'กลุ่มทุนพลังงานและกองทุนความมั่งคั่ง (Energy & Sovereign Capital)', type: 'Business', baseInfluence: 18 },
      { id: 'UNDERGROUND_REFORM', name: 'เครือข่ายนักวิชาการและฝ่ายค้านใต้ดิน (Dissident & Reform Network)', type: 'Opposition', baseInfluence: 10 }
    ],
    Military_Junta: [
      { id: 'JUNTA_COMMAND', name: 'คณะผู้บัญชาการทหารสูงสุด (Supreme Military Council)', type: 'Military', baseInfluence: 48 },
      { id: 'REGIONAL_ETHNIC_FORCES', name: 'กองกำลังภูมิภาคและกลุ่มต่อต้านติดอาวุธ (Regional & Resistance Forces)', type: 'Regional', baseInfluence: 26 },
      { id: 'DEMOCRATIC_UNDERGROUND', name: 'ขบวนการประชาธิปไตยและแนวร่วมประชาชน (Democratic Opposition Network)', type: 'Opposition', baseInfluence: 16 },
      { id: 'CRONY_CONGLOMERATES', name: 'กลุ่มทุนสัมปทานทรัพยากร (Resource Concession Conglomerates)', type: 'Business', baseInfluence: 10 }
    ],
    Federal_Union: [
      { id: 'FEDERAL_COMMISSION', name: 'คณะกรรมาธิการสหภาพและสายบูรณาการ (Federal Integrationists)', type: 'Government', baseInfluence: 36 },
      { id: 'NATIONAL_SOVEREIGNTISTS', name: 'กลุ่มพิทักษ์อธิปไตยรัฐสมาชิก (National Sovereigntist Bloc)', type: 'Conservative', baseInfluence: 24 },
      { id: 'GREEN_TECH_COALITION', name: 'พันธมิตรอุตสาหกรรมสีเขียวและเทคโนโลยี (Green & High-Tech Coalition)', type: 'Reformist', baseInfluence: 22 },
      { id: 'DEFENSE_INDUSTRIAL_BLOC', name: 'กลุ่มความร่วมมือกลาโหมยุโรป (European Defense Industrial Bloc)', type: 'Military', baseInfluence: 18 }
    ]
  };

  // Ensure every state has deep v1.7.0 identity, politics, resources, industry, space, media, readiness & anti-snowball fields
  function ensureStateDeepProfileV170(world, st) {
    if (!st) return;
    const prof = EXISTING_STATE_DEEP_PROFILES[st.id] || NEW_STATES_V170.find((x) => x.id === st.id) || {};
    const resProf = prof.resourceProfile || NEW_STATE_RESOURCE_PROFILES[st.id] || {
      oil: 55, gas: 55, coal: 55, iron: 60, copper: 60, rareEarths: 55,
      uranium: 35, foodGrain: 75, water: 75, timber: 65, semiconductors: 60, chemicals: 70
    };

    if (!st.regimeCategory) st.regimeCategory = prof.regimeCategory || (/Monarchy/i.test(st.governmentType) ? 'Constitutional_Monarchy' : /Junta|Council/i.test(st.governmentType) ? 'Military_Junta' : /Socialist/i.test(st.governmentType) ? 'One_Party' : 'Democracy');
    if (!st.politicalCulture) st.politicalCulture = prof.politicalCulture || 'Constitutional National Governance';
    if (!st.economicStructure) st.economicStructure = prof.economicStructure || 'Diversified Industrial & Trade Economy';
    if (!st.doctrineType) st.doctrineType = prof.doctrineType || (st.policy === 'Naval Expansion' ? 'Naval Power' : st.policy === 'Militarist' ? 'Offensive' : 'Defensive');
    if (!st.industrialSpecialization) st.industrialSpecialization = prof.industrialSpecialization || 'Manufacturing, Logistics & Defense Support';
    if (!st.diplomaticPersonality) st.diplomaticPersonality = prof.diplomaticPersonality || 'Regional_Balancer';
    if (!st.strategicPriorities) st.strategicPriorities = prof.strategicPriorities || ['รักษาความมั่นคงอธิปไตย', 'พัฒนาเศรษฐกิจและโครงสร้างพื้นฐาน', 'เสริมสร้างพันธมิตร'];
    if (!st.foreignPolicyTendencies) st.foreignPolicyTendencies = prof.foreignPolicyTendencies || 'Pragmatic Bilateral & Regional Diplomacy';
    if (!st.rivalries) st.rivalries = (prof.rivalries || []).slice();
    if (!st.tradePartners) { const topPeers = Object.values(world.states).filter((o) => o && o.id !== st.id && !o.isExiled).sort((a, b) => (b.gdpB || 0) - (a.gdpB || 0)).slice(0, 5).map((o) => o.id); st.tradePartners = (prof.tradePartners || topPeers).slice(); }
    if (!st.vulnerabilities) st.vulnerabilities = (prof.vulnerabilities || ['ความผันผวนของเศรษฐกิจโลก']).slice();

    // 12 Resources (Section 26)
    if (!st.resources12) {
      st.resources12 = { ...resProf };
    }
    if (!st.resources) st.resources = st.resources12;
    const hadStrategicRes = !!st.strategicResources;
    ensureStateStrategicResources(world, st);
    if (!hadStrategicRes) {
      st.strategicResources.oil = st.resources12.oil;
      st.strategicResources.semiconductors = st.resources12.semiconductors;
      st.strategicResources.rareEarths = st.resources12.rareEarths;
      st.strategicResources.foodGrain = st.resources12.foodGrain;
    }

    // 9 Industrial Sectors (Section 27)
    if (!st.industrialSectors) {
      const baseInd = Math.min(96, Math.max(45, Math.round(st.educationIndex * 0.6 + (st.gdpB > 3000 ? 35 : st.gdpB > 1200 ? 25 : 15))));
      st.industrialSectors = {
        civilianIndustry: clamp(baseInd + 4, 40, 98),
        militaryIndustry: clamp(baseInd + (st.policy === 'Militarist' ? 8 : 0), 38, 98),
        aerospaceIndustry: clamp(baseInd + (['US', 'CN', 'FR', 'RU', 'GB', 'DE', 'JP', 'IN', 'BR', 'TR', 'IL'].includes(st.id) ? 10 : -5), 35, 98),
        shipbuilding: clamp(baseInd + (['CN', 'KR', 'JP', 'US', 'IT', 'FR', 'GB', 'DE', 'ES', 'ID', 'PH'].includes(st.id) ? 10 : -6), 30, 98),
        vehicleIndustry: clamp(baseInd + (['DE', 'JP', 'CN', 'US', 'KR', 'MX', 'FR', 'IT', 'BR'].includes(st.id) ? 9 : 0), 40, 98),
        electronics: clamp(baseInd + (['KR', 'JP', 'CN', 'US', 'SG', 'MY', 'VN', 'DE', 'IL', 'NL', 'TW'].includes(st.id) ? 8 : -2), 38, 98),
        semiconductor: clamp(st.resources12.semiconductors, 25, 99),
        energyIndustry: clamp(Math.round((st.resources12.oil + st.resources12.gas) * 0.52), 35, 99),
        chemicalIndustry: clamp(st.resources12.chemicals || baseInd, 38, 98)
      };
    }

    // Political Ecosystem & Factions (Section 18)
    if (!st.factions || st.factions.length === 0) {
      const tpl = COUNTRY_FACTION_ECOSYSTEMS[st.regimeCategory] || COUNTRY_FACTION_ECOSYSTEMS.Democracy;
      st.factions = tpl.map((f) => ({
        id: `${st.id}_${f.id}`,
        name: f.name,
        type: f.type,
        influence: f.baseInfluence,
        satisfaction: clamp(Math.round((st.stability + st.approval) * 0.5 + (f.type === 'Opposition' ? -12 : 4)), 25, 95),
        leaderNpcId: null
      }));
    }

    // 10 Internal Political Pressures (Section 19)
    if (!st.politicalPressures) {
      const isAuth = ['Authoritarian', 'One_Party', 'Military_Junta'].includes(st.regimeCategory);
      st.politicalPressures = {
        governmentPopularity: st.approval || 75,
        oppositionStrength: isAuth ? 28 : clamp(100 - (st.approval || 75) + 12, 15, 85),
        militaryInfluence: st.regimeCategory === 'Military_Junta' ? 88 : st.policy === 'Militarist' ? 68 : 42,
        businessInfluence: (st.gdpB || 0) >= 1800 || (st.educationIndex || 70) >= 88 ? 72 : 58,
        publicUnrest: clamp(100 - (st.stability || 80), 5, 90),
        eliteSupport: clamp(Math.round((st.stability + st.approval) * 0.52), 30, 96),
        regionalDissatisfaction: st.id === 'MM' ? 72 : 18,
        corruptionPressure: clamp(105 - (st.educationIndex || 80), 10, 75),
        economicPressure: clamp(Math.round((st.taxRate || 0.2) * 140), 12, 85),
        ideologicalPolarization: isAuth ? 35 : 44
      };
    }

    // Dictatorship Underground System (Section 20) & Democracy Dynamics (Section 21)
    if (!st.underground) {
      const isAuth = ['Authoritarian', 'One_Party', 'Military_Junta'].includes(st.regimeCategory);
      st.underground = {
        active: isAuth,
        dissidentNetwork: isAuth ? (st.id === 'MM' ? 68 : 22) : 8,
        militaryPlotLevel: isAuth ? (st.id === 'MM' ? 45 : 14) : 5,
        secretFundingB: isAuth ? 2.5 : 0,
        foreignSponsorId: null,
        intelSuppression: isAuth ? 76 : 40
      };
    }
    if (!st.democracyState) {
      st.democracyState = {
        nextElectionYear: 2026 + ((hashStr(st.id) % 4) + 1),
        coalitionStability: clamp(st.stability + 4, 30, 98),
        activeScandal: null,
        strikeLevel: 0,
        policyDispute: null
      };
    }

    // Space & Satellite Constellation (Section 44)
    if (!st.spaceProgram) {
      const spaceTier = ((st.gdpB || 0) >= 3500 && (st.techLevel || 70) >= 82) || ['US', 'CN', 'RU', 'FR', 'IN', 'JP'].includes(st.id) ? 3 : ((st.gdpB || 0) >= 900 && (st.techLevel || 70) >= 75) || ['GB', 'DE', 'IT', 'KR', 'IL', 'AE', 'CA', 'AU', 'BR', 'TR', 'IR', 'PK', 'SA', 'SG'].includes(st.id) ? 2 : 1;
      st.spaceProgram = {
        spaceTier,
        reconSatellites: spaceTier === 3 ? 14 : spaceTier === 2 ? 4 : 1,
        commsSatellites: spaceTier === 3 ? 18 : spaceTier === 2 ? 6 : 2,
        navSatellites: spaceTier === 3 ? 24 : spaceTier === 2 ? 4 : 0,
        weatherSatellites: spaceTier === 3 ? 8 : spaceTier === 2 ? 3 : 1,
        earlyWarningSatellites: spaceTier === 3 ? 10 : spaceTier === 2 ? 2 : 0,
        intelBonusPct: spaceTier === 3 ? 22 : spaceTier === 2 ? 10 : 4,
        missileAccuracyBonusPct: spaceTier === 3 ? 18 : spaceTier === 2 ? 8 : 2
      };
    }

    // Media & Information Operations (Section 46)
    if (!st.informationOps) {
      st.informationOps = {
        mediaControl: ['One_Party', 'Authoritarian', 'Military_Junta'].includes(st.regimeCategory) ? 82 : 38,
        warSupport: 55,
        diplomaticReputation: clamp(Math.round(st.stability * 0.8 + 15), 25, 96),
        lastCampaignType: 'แถลงการณ์นโยบายเศรษฐกิจและความมั่นคงแห่งชาติ',
        lastCampaignTick: 0
      };
    }

    // 12-Factor Military Readiness (Section 31)
    if (!st.militaryReadiness) {
      st.militaryReadiness = {
        personnelReadiness: 88,
        equipmentReadiness: 86,
        training: 85,
        morale: 86,
        ammunition: 88,
        fuel: 88,
        spareParts: 85,
        maintenance: 87,
        commandQuality: 84,
        intelligence: 82 + (st.spaceProgram.intelBonusPct || 0) * 0.4,
        communications: 86,
        logisticsCapacity: 85,
        overallScore: 86
      };
    }

    // Anti-Snowball Burden (Section 87)
    if (st.adminBurden === undefined) st.adminBurden = 8;
    if (st.logisticsBurden === undefined) st.logisticsBurden = 10;
    if (st.occupationCostB === undefined) st.occupationCostB = 0;

    // State History (Section 49)
    if (!st.history) {
      st.history = [
        { year: 2026, date: '2026-01-01', type: 'FOUNDATION', text: `เริ่มต้นยุคปี 2026 ภายใต้ระบอบ ${st.governmentType} และนโยบาย ${st.policy}` }
      ];
    }
  }

  // Ensure every city has Tier 1-4, Archetype (14 types), Facilities, 12 Resources, Connectivity & History (Sections 7, 8, 9)
  function ensureCityDeepProfileV170(world, city) {
    if (!city) return;
    ensureCityOccupationFields(world, city);
    const st = world.states[city.stateId];

    if (!city.tier) {
      if (city.isCapital && (city.popM >= 8 || (st && st.gdpB >= 3000))) city.tier = 1;
      else if (city.urbanLevel >= 5 || city.popM >= 10) city.tier = 1;
      else if (city.isCapital || city.urbanLevel === 4 || city.popM >= 2.2) city.tier = 2;
      else if (city.urbanLevel === 3) city.tier = 3;
      else city.tier = 4;
    }

    if (!city.archetype) {
      const sp = (city.specialty || '') + ' ' + (city.name || '');
      if (city.isCapital) city.archetype = 'Capital';
      else if (/การเงิน|Finance|Financial|ตลาดทุน|ท่องเที่ยว/i.test(sp)) city.archetype = 'Financial City';
      else if (/ฐานทัพเรือ|อู่ต่อเรือ|Naval|Fleet|Submarine/i.test(sp)) city.archetype = 'Naval Base City';
      else if (/ท่าเรือ|Port|Strait|Canal|Maritime/i.test(sp)) city.archetype = 'Port City';
      else if (/อากาศยาน|การบิน|Aerospace|Aero|Fighter|Bomber|Space/i.test(sp)) city.archetype = 'Aerospace City';
      else if (/เซมิคอนดักเตอร์|ชิป|Tech|AI|ซอฟต์แวร์|Science|ไซเบอร์/i.test(sp)) city.archetype = 'Technology City';
      else if (/มหาวิทยาลัย|การศึกษา|University|Academic/i.test(sp)) city.archetype = 'University City';
      else if (/พลังงาน|น้ำมัน|ปิโตรเคมี|ก๊าซ|เขื่อน|Energy|Oil|LNG|Refinery|Nuclear/i.test(sp)) city.archetype = 'Energy City';
      else if (/เหมือง|แร่|Mining|Mineral|Iron|Gold|Lithium/i.test(sp)) city.archetype = 'Mining City';
      else if (/พรมแดน|ชายแดน|Border|Frontier|หนองคาย|เชียงราย|กาญจนบุรี/i.test(sp)) city.archetype = 'Border City';
      else if (/โลจิสติกส์|ชุมทาง|รถไฟ|Logistics|Rail|Crossroads/i.test(sp)) city.archetype = 'Logistics Hub';
      else if (/ฐานทัพ|กองทัพ|กองบิน|ป้อม|Military|Command|Armored|Bastion/i.test(sp)) city.archetype = 'Military City';
      else if (/เกษตร|อาหาร|ข้าว|Agri|Granary/i.test(sp)) city.archetype = 'Agricultural City';
      else city.archetype = 'Industrial City';
    }

    const arch = city.archetype;
    if (city.economicOutput === undefined) city.economicOutput = +(Math.max(8, (city.popM || 1.5) * (city.economy || 82) * 0.22)).toFixed(1);
    if (city.stability === undefined) city.stability = city.safety || (st ? st.stability : 84);
    if (city.development === undefined) city.development = Math.round(((city.infrastructure || 82) + (city.economy || 82)) * 0.5);
    if (city.education === undefined) city.education = clamp((st ? st.educationIndex : 80) + (arch === 'University City' || arch === 'Technology City' ? 8 : 0), 45, 99);
    if (city.health === undefined) city.health = clamp(Math.round((city.infrastructure || 80) * 0.95 + 4), 45, 99);
    if (city.industry === undefined) city.industry = clamp((city.economy || 80) + (['Industrial City', 'Aerospace City', 'Naval Base City'].includes(arch) ? 8 : -2), 35, 99);
    if (city.commerce === undefined) city.commerce = clamp((city.economy || 80) + (['Financial City', 'Capital', 'Port City', 'Border City'].includes(arch) ? 8 : 0), 35, 99);
    if (city.agriculture === undefined) city.agriculture = clamp(arch === 'Agricultural City' ? 92 : city.terrain === 'plains' ? 74 : 45, 15, 99);
    if (city.energy === undefined) city.energy = clamp(arch === 'Energy City' ? 95 : 72, 30, 99);

    if (city.fuelStorage === undefined) city.fuelStorage = (city.urbanLevel || 3) * 1200 + (arch === 'Energy City' || arch === 'Port City' ? 2500 : 0);
    if (city.ammoStorage === undefined) city.ammoStorage = (city.urbanLevel || 3) * 900 + (arch === 'Military City' || arch === 'Naval Base City' ? 2000 : 0);
    if (city.foodStorage === undefined) city.foodStorage = (city.urbanLevel || 3) * 1400 + (arch === 'Agricultural City' ? 2500 : 0);
    if (city.sparePartsStorage === undefined) city.sparePartsStorage = (city.urbanLevel || 3) * 650 + (arch === 'Industrial City' ? 1500 : 0);
    if (city.militaryPresence === undefined) city.militaryPresence = clamp(Math.round((city.troops || 3500) / 120) + (['Military City', 'Naval Base City', 'Border City'].includes(arch) ? 35 : 15), 10, 100);

    const isCoastal = ['Port City', 'Naval Base City'].includes(arch) || /Port|Naval|Sea|Coast|Bay|Strait|ท่าเรือ|ชายฝั่ง|อ่าว/i.test(city.specialty + ' ' + city.name);
    if (city.airport === undefined) city.airport = city.tier === 1 ? 5 : city.tier === 2 || arch === 'Aerospace City' ? 4 : 3;
    if (city.port === undefined) city.port = isCoastal ? (city.tier <= 2 ? 5 : 4) : (/River|แม่น้ำ/i.test(city.regionName + ' ' + city.specialty) ? 3 : 0);
    if (city.rail === undefined) city.rail = (city.tier <= 2 || arch === 'Logistics Hub' || arch === 'Border City') ? 4 : 3;
    if (city.roadConnectivity === undefined) city.roadConnectivity = clamp((city.infrastructure || 82) + (arch === 'Logistics Hub' || arch === 'Border City' ? 6 : 0), 40, 99);
    if (city.strategicImportance === undefined) {
      city.strategicImportance = clamp((city.isCapital ? 95 : (5 - (city.tier || 3)) * 18 + 30) + (['Naval Base City', 'Port City', 'Border City', 'Energy City', 'Technology City'].includes(arch) ? 10 : 0), 35, 99);
    }

    if (!city.localFaction) {
      city.localFaction = st && st.factions && st.factions[0] ? st.factions[hashStr(city.id) % st.factions.length].name : FACTIONS[0];
    }
    if (city.localUnrest === undefined) city.localUnrest = city.unrest || 8;

    if (!city.facilities) {
      city.facilities = {
        university: city.tier <= 2 || arch === 'University City' || arch === 'Technology City',
        industrialZones: ['Industrial City', 'Port City', 'Logistics Hub', 'Capital', 'Energy City'].includes(arch) || city.urbanLevel >= 4,
        techSector: ['Technology City', 'Capital', 'Financial City', 'University City', 'Aerospace City'].includes(arch),
        shipyard: ['Naval Base City', 'Port City'].includes(arch),
        aircraftFactory: arch === 'Aerospace City' || (city.isCapital && st && st.gdpB > 2500),
        tankFactory: ['Industrial City', 'Military City'].includes(arch) && (city.urbanLevel >= 4),
        semiconductorPlant: arch === 'Technology City' || ['CITY_SG_PEN', 'CITY_SG_WDL', 'CITY_KR_SEL', 'CITY_JP_TYO', 'CITY_CN_SZ', 'CITY_US_SFO', 'CITY_US_PHX', 'CITY_EU_AMS', 'CITY_DE_LEJ'].includes(city.id),
        refinery: ['Energy City', 'Port City'].includes(arch),
        powerPlant: true,
        logisticsHub: ['Logistics Hub', 'Port City', 'Border City', 'Capital'].includes(arch)
      };
    }

    if (!city.resourceProduction) {
      const r12 = (st && st.resources12) || { oil: 50, gas: 50, coal: 50, iron: 50, copper: 50, rareEarths: 50, uranium: 30, foodGrain: 70, water: 75, timber: 60, semiconductors: 55, chemicals: 65 };
      city.resourceProduction = {
        oil: arch === 'Energy City' ? Math.round(r12.oil * 0.45) : Math.round(r12.oil * 0.1),
        gas: arch === 'Energy City' ? Math.round(r12.gas * 0.45) : Math.round(r12.gas * 0.1),
        coal: arch === 'Mining City' ? Math.round(r12.coal * 0.4) : Math.round(r12.coal * 0.1),
        iron: ['Mining City', 'Industrial City'].includes(arch) ? Math.round(r12.iron * 0.4) : Math.round(r12.iron * 0.1),
        copper: arch === 'Mining City' ? Math.round(r12.copper * 0.4) : Math.round(r12.copper * 0.1),
        rareEarths: arch === 'Mining City' ? Math.round(r12.rareEarths * 0.45) : Math.round(r12.rareEarths * 0.08),
        uranium: arch === 'Mining City' ? Math.round(r12.uranium * 0.35) : 0,
        foodGrain: arch === 'Agricultural City' ? Math.round(r12.foodGrain * 0.5) : Math.round(r12.foodGrain * 0.18),
        water: 25,
        timber: city.terrain === 'forest' ? 35 : 10,
        semiconductors: city.facilities.semiconductorPlant ? Math.round(r12.semiconductors * 0.5) : 5,
        chemicals: city.facilities.refinery || city.facilities.industrialZones ? Math.round(r12.chemicals * 0.35) : 8
      };
    }
    if (!city.resources) city.resources = city.resourceProduction;

    if (!city.localHistory) {
      city.localHistory = [
        { year: 2026, text: `${city.name} ทำหน้าที่เป็น ${city.archetype} (${city.specialty || 'ศูนย์กลางภูมิภาค'}) ของ ${city.stateId}` }
      ];
    }
  }

  // Build Abstract Route Network between Cities (Domestic & Cross-Border Trade/Rail/Maritime Routes, Section 74 & 75)
  function buildCityRouteNetworkV170(world) {
    const allCities = Object.values(world.cities);
    allCities.forEach((c) => {
      if (c.connectedCityIds && c.connectedCityIds.length >= 2) return;
      const sameState = allCities
        .filter((o) => o.id !== c.id && o.stateId === c.stateId)
        .sort((a, b) => Math.hypot(a.x - c.x, a.y - c.y) - Math.hypot(b.x - c.x, b.y - c.y))
        .slice(0, 3)
        .map((o) => o.id);
      const crossBorder = (c.archetype === 'Border City' || c.archetype === 'Port City' || c.isCapital)
        ? allCities
            .filter((o) => o.stateId !== c.stateId)
            .sort((a, b) => Math.hypot(a.x - c.x, a.y - c.y) - Math.hypot(b.x - c.x, b.y - c.y))
            .slice(0, 2)
            .map((o) => o.id)
        : [];
      c.connectedCityIds = [...new Set([...sameState, ...crossBorder])];
    });
    // PR-305: Deterministic symmetric closure pass (B ∈ A.connectedCityIds ⇔ A ∈ B.connectedCityIds)
    const symAdj = {};
    allCities.forEach((c) => {
      symAdj[c.id] = new Set((c.connectedCityIds || []).filter((id) => id && id !== c.id && world.cities[id]));
    });
    allCities.forEach((c) => {
      symAdj[c.id].forEach((nbId) => {
        if (symAdj[nbId]) symAdj[nbId].add(c.id);
      });
    });
    allCities.forEach((c) => {
      c.connectedCityIds = Array.from(symAdj[c.id]).sort();
    });
    allCities.forEach((c) => {
      c.strategicRoutes = (c.connectedCityIds || []).map((toId) => {
        const dest = world.cities[toId];
        const distKm = dest ? Math.max(45, Math.round(Math.hypot(dest.x - c.x, dest.y - c.y) * 18)) : 250;
        const rType = dest && dest.stateId !== c.stateId
          ? ((c.port >= 3 && dest.port >= 3) ? 'Maritime Trade Route' : 'Cross-Border Rail & Trade')
          : (c.rail >= 4 && dest && dest.rail >= 4 ? 'High-Speed Rail & Logistics' : 'National Highway & Rail');
        return { toCityId: toId, type: rType, distance: distKm };
      });
    });
  }

  // Enrich Military Bases with specialized Base Types & Air/Naval Capacities (Sections 38, 39, 40, 41)
  function ensureCampDeepProfileV170(world, camp) {
    if (!camp) return;
    if (!camp.baseCategory) {
      const mapType = {
        permanent_camp: 'Army Base (ค่ายทหารบก/ยานเกราะ)',
        airbase: 'Air Base (ฐานทัพอากาศ)',
        naval_base: 'Naval Base (ฐานทัพเรือ)',
        logistics_base: 'Logistics Base (ศูนย์ส่งกำลังบำรุง)',
        training_base: 'Training Base (ศูนย์ฝึกศึกษาทางทหาร)',
        missile_base: 'Missile Base (ฐานขีปนาวุธยุทธศาสตร์)',
        intel_base: 'Intelligence Base (สถานีเรดาร์และข่าวกรอง)',
        temp_camp: 'Forward Operating Base (ฐานปฏิบัติการส่วนหน้า)'
      };
      camp.baseCategory = mapType[camp.type] || 'Army Base (ค่ายทหารหลัก)';
    }
    // Link camp to nearest domestic city (Section 41: Cities <-> Military)
    if (!camp.linkedCityId) {
      const stCities = Object.values(world.cities).filter((c) => c.stateId === camp.stateId);
      if (stCities.length > 0) {
        const nearest = stCities.slice().sort((a, b) => Math.hypot(a.x - camp.x, a.y - camp.y) - Math.hypot(b.x - camp.x, b.y - camp.y))[0];
        camp.linkedCityId = nearest.id;
      }
    }
    // Airbase capacity attributes (Section 39)
    if (camp.runwayCapacity === undefined) camp.runwayCapacity = camp.type === 'airbase' ? 120 : 24;
    if (camp.aircraftCapacity === undefined) camp.aircraftCapacity = camp.type === 'airbase' ? 96 : camp.type === 'naval_base' ? 36 : 18;
    if (camp.fuelStorage === undefined) camp.fuelStorage = camp.type === 'logistics_base' ? 9000 : camp.type === 'airbase' || camp.type === 'naval_base' ? 6000 : 4200;
    if (camp.weaponsStorage === undefined) camp.weaponsStorage = camp.type === 'logistics_base' || camp.type === 'missile_base' ? 8500 : 4000;
    if (camp.maintenanceCapacity === undefined) camp.maintenanceCapacity = camp.type === 'airbase' || camp.type === 'naval_base' ? 94 : 88;
    if (camp.airDefenseRating === undefined) camp.airDefenseRating = camp.type === 'missile_base' || camp.type === 'airbase' ? 92 : 80;
    // Naval base capacity attributes (Section 40)
    if (camp.berthCapacity === undefined) camp.berthCapacity = camp.type === 'naval_base' ? 28 : 0;
    if (camp.repairCapacity === undefined) camp.repairCapacity = camp.type === 'naval_base' ? 92 : 0;
    if (camp.dryDockCount === undefined) camp.dryDockCount = camp.type === 'naval_base' ? 4 : 0;
  }

  // Ensure every NPC has full v1.7.0 attributes, career tracks, ideologies & relationships (Sections 12-17, 50)
  function ensureNPCDeepProfileV170(world, npc, rngInstance) {
    if (!npc) return;
    const rng = rngInstance || new SeededRNG((world.seed || 2026) + hashStr(npc.id));
    const posDef = POSITION_MATRIX[npc.positionId] || POSITION_MATRIX.JUNIOR_OFFICER;
    if (!npc.firstName || !npc.lastName) {
      const parts = String(npc.name || "Officer").split(" ");
      if (!npc.firstName) npc.firstName = parts[0] || "Officer";
      if (!npc.lastName) npc.lastName = parts.slice(1).join(" ") || "Unknown";
    }
    if (npc.birthYear === undefined) npc.birthYear = (world.year || 2026) - (npc.age || 35);
    if (!npc.region) npc.region = world.states[npc.stateId]?.region || "NorthAmerica";
    if (npc.stage === undefined) npc.stage = posDef.stage;
    if (npc.tier === undefined) npc.tier = posDef.tier;
    if (npc.authority === undefined) npc.authority = posDef.authority;
    if (!npc.positionTitle) npc.positionTitle = posDef.title;
    if (npc.education && !npc.education.specialty) {
      npc.education.specialty = npc.track === "military" ? "ยุทธศาสตร์ทหารและการส่งกำลังบำรุงร่วม" : "รัฐประศาสนศาสตร์และเศรษฐศาสตร์มหภาค";
    }
    if (npc.personality && !npc.personality.archetypeLabel) {
      const archObj = ARCHETYPES.find((a) => a.id === npc.personality.archetype);
      npc.personality.archetypeLabel = archObj ? archObj.label : "ผู้ปฏิบัติงานมืออาชีพ";
    }
    if (!npc.shortTermGoal) npc.shortTermGoal = "สร้างผลงานในตำแหน่งและเพิ่มความพร้อมของหน่วยงาน";
    if (!npc.longTermGoal) npc.longTermGoal = getCareerTargetForArchetype(npc.personality?.archetype || "quiet_professional", npc.track);
    if (!npc.careerPhase) npc.careerPhase = npc.stage >= 6 ? "ปฏิบัติหน้าที่บริหารระดับสูง" : npc.stage >= 3 ? "สะสมผลงานและสร้างเครือข่ายเพื่อเลื่อนขั้น" : "กำลังศึกษาและฝึกอบรม";
    if (!npc.lastDecisionText) npc.lastDecisionText = "ตรวจสอบความพร้อมของหน่วยงานในรับผิดชอบ";
    if (!npc.memories) npc.memories = [];
    if (!Array.isArray(npc.careerHistory)) {
      npc.careerHistory = [{ year: world.year || 2026, positionId: npc.positionId, title: posDef.title, note: `ปฏิบัติงานในสังกัด ${npc.stateId}` }];
    } else {
      npc.careerHistory.forEach((ch) => {
        if (!ch.title) ch.title = POSITION_MATRIX[ch.positionId]?.title || ch.positionId;
        if (!ch.note) ch.note = `ปฏิบัติงานในสังกัด ${npc.stateId}`;
      });
    }
    let _npcRng = null;
    const getNpcRng = () => _npcRng || (_npcRng = new SeededRNG((((Number.isFinite(world.seed) ? world.seed : 2026) + hashStr(String(npc.id || '')) * 2654435761) >>> 0)));
    ensureNPCHumanPsychology(world, npc, getNpcRng());

    if (npc._staggerOffset === undefined) npc._staggerOffset = hashStr(npc.id) % 7;
    if (!npc.nationality) npc.nationality = npc.stateId;
    if (!npc.currentCityId) {
      if (npc.assignedNodeId && world.cities[npc.assignedNodeId]) npc.currentCityId = npc.assignedNodeId;
      else if (npc.homeCityId && world.cities[npc.homeCityId]) npc.currentCityId = npc.homeCityId;
      else {
        const cap = Object.values(world.cities).find((c) => c.stateId === npc.stateId && c.isCapital);
        npc.currentCityId = cap ? cap.id : npc.homeCityId;
      }
    }
    if (!npc.occupation) {
      const posDef = POSITION_MATRIX[npc.positionId];
      npc.occupation = posDef ? posDef.title : npc.positionTitle || 'ข้าราชการ/เจ้าหน้าที่รัฐ';
    }
    // 4 Career Track Scores (Section 12)
    if (npc.politicalTrack === undefined) npc.politicalTrack = npc.track === 'political' ? getNpcRng().int(65, 95) : getNpcRng().int(20, 55);
    if (npc.militaryTrack === undefined) npc.militaryTrack = npc.track === 'military' ? getNpcRng().int(68, 96) : getNpcRng().int(15, 45);
    if (npc.adminTrack === undefined) npc.adminTrack = (npc.track === 'civilian' || npc.track === 'political') ? getNpcRng().int(62, 92) : getNpcRng().int(25, 58);
    if (npc.businessTrack === undefined) npc.businessTrack = npc.track === 'business' ? getNpcRng().int(68, 95) : getNpcRng().int(20, 52);

    // Core Character Attributes (Section 12)
    if (npc.ambition === undefined) npc.ambition = npc.personality ? npc.personality.ambition : 65;
    if (npc.loyalty === undefined) npc.loyalty = npc.personality ? npc.personality.loyalty : 72;
    if (npc.planning === undefined) npc.planning = clamp(Math.round((npc.intelligence * 0.55) + (npc.knowledge.logistics * 0.45)), 35, 99);
    if (npc.leadership === undefined) npc.leadership = clamp(Math.round((npc.authority * 0.45) + (npc.experience.commandExp * 0.35) + 25), 35, 99);
    if (npc.charisma === undefined) npc.charisma = clamp(getNpcRng().int(42, 94), 30, 99);
    if (npc.discipline === undefined) npc.discipline = clamp(npc.track === 'military' ? getNpcRng().int(68, 96) : getNpcRng().int(50, 90), 30, 99);
    if (npc.integrity === undefined) npc.integrity = npc.personality ? npc.personality.integrity : 70;
    if (npc.riskTolerance === undefined) npc.riskTolerance = clamp(100 - (npc.personality ? npc.personality.caution : 50), 15, 95);

    if (!npc.politicalIdeology) npc.politicalIdeology = (npc.personality && npc.personality.ideology) || getNpcRng().pick(['Constitutionalist', 'Reformist', 'Nationalist', 'Social-Democrat', 'Conservative', 'Pragmatist']);
    if (!npc.militaryIdeology) npc.militaryIdeology = getNpcRng().pick(['Combined Arms Maneuver', 'Maritime & Air Deterrence', 'Precision Artillery & Missile', 'Territorial Defense', 'Network-Centric Warfare']);
    if (!npc.economicIdeology) npc.economicIdeology = getNpcRng().pick(['Industrial State-Guided', 'Free-Market Export', 'Tech & Innovation-Led', 'Welfare & Infrastructure', 'Resource Sovereign']);

    if (!npc.personalGoals) {
      npc.personalGoals = [
        npc.shortTermGoal || 'สร้างผลงานในตำแหน่งปัจจุบัน',
        npc.longTermGoal || 'ก้าวขึ้นสู่ตำแหน่งบริหารระดับสูงของประเทศ'
      ];
    }
    if (!npc.relationships) npc.relationships = [];
    if (npc.failures === undefined) npc.failures = npc.mistakes || 0;
  }

  // Build Personal Relationships Network within each State (Section 17: friend, ally, mentor, student, rival, enemy, subordinate, superior, family, political_partner, military_rival, business_partner)
  function buildNPCRelationshipNetworkV170(world, rng) {
    const byState = {};
    Object.values(world.npcs).forEach((n) => {
      if (!n.alive) return;
      (byState[n.stateId] = byState[n.stateId] || []).push(n);
    });

    Object.keys(byState).forEach((stId) => {
      const list = byState[stId].sort((a, b) => b.authority - a.authority);
      if (list.length < 3) return;
      const head = list[0];
      for (let i = 0; i < list.length; i++) {
        const a = list[i];
        if (!a.relationships) a.relationships = [];
        if (a.relationships.length >= 3) continue;

        // 1. Superior / Subordinate or Mentor / Student
        if (i > 0 && head && head.id !== a.id && i <= 10) {
          const isSameFaction = a.faction === head.faction;
          const relType = isSameFaction ? (a.track === 'political' ? 'politicalPartner' : 'ally') : (a.track === 'military' && a.ambition > 78 ? 'military_rival' : 'subordinate');
          a.relationships.push({ targetId: head.id, type: relType, strength: isSameFaction ? 78 : 55 });
        }
        // 2. Peer Rival or Ally in same track
        const peer = list[(i + 1) % list.length];
        if (peer && peer.id !== a.id) {
          const isRival = a.track === peer.track && Math.abs(a.stage - peer.stage) <= 1 && a.ambition >= 65 && peer.ambition >= 65 && a.faction !== peer.faction;
          const rType = isRival
            ? (a.track === 'military' ? 'military_rival' : 'rival')
            : a.lastName === peer.lastName
            ? 'family'
            : a.age - peer.age >= 12
            ? 'mentor'
            : peer.age - a.age >= 12
            ? 'student'
            : a.track === 'business'
            ? 'business_partner'
            : 'friend';
          a.relationships.push({ targetId: peer.id, type: rType, strength: isRival ? -65 : 72 });
        }
      }
    });
  }

  // Populate 1,850+ Meaningful Initial NPCs across all 36 States, Age Brackets & Professional Tracks (Sections 11-16)
  function populateInitialNPCsV170(world, rng) {
    const usedNames = new Set();
    Object.values(world.npcs).forEach((n) => usedNames.add(n.name));

    function makeUniqueNPC(opts) {
      const npc = generateContextualNPC(world, rng, opts);
      // Ensure zero duplicate full names across the world (Section 91)
      let guard = 0;
      while (usedNames.has(npc.name) && guard++ < 12) {
        const st = world.states[npc.stateId];
        const pool = NAME_POOLS[st ? st.region : 'NorthAmerica'] || NAME_POOLS.NorthAmerica;
        const fRaw = rng.pick(npc.gender === 'M' ? pool.male : pool.female);
        const lRaw = rng.pick(pool.last);
        const midPool = pool.male.concat(pool.female);
        const midInitial = guard > 5 ? ' ' + rng.pick(midPool).charAt(0).toUpperCase() + '.' : '';
        npc.firstName = fRaw.charAt(0).toUpperCase() + fRaw.slice(1);
        npc.lastName = lRaw.charAt(0).toUpperCase() + lRaw.slice(1);
        npc.name = `${npc.firstName}${midInitial} ${npc.lastName}`;
      }
      usedNames.add(npc.name);
      ensureNPCDeepProfileV170(world, npc, rng);
      return npc;
    }

    // 1. Ensure every City (all 335+ cities!) has its own dedicated City Governor
    Object.values(world.cities).forEach((city) => {
      const gov = city.governorId ? world.npcs[city.governorId] : null;
      const sharedGov = gov && gov.assignedNodeId !== city.id;
      if (!gov || sharedGov) {
        const newGov = makeUniqueNPC({
          stateId: city.stateId,
          age: rng.int(36, 62),
          track: 'civilian',
          archetype: city.tier <= 2 ? 'city_builder' : 'quiet_professional',
          positionId: 'CITY_GOVERNOR',
          homeCityId: city.id,
          assignedNodeId: city.id
        });
        city.governorId = newGov.id;
      }
    });

    // 2. Ensure every Military Base (all 96 bases!) has its own dedicated Base Commander
    Object.values(world.camps).forEach((camp) => {
      const cmd = camp.commanderId ? world.npcs[camp.commanderId] : null;
      const st = world.states[camp.stateId];
      if (!cmd || (st && st.positions.SUPREME_COMMANDER === cmd.id)) {
        const newCmd = makeUniqueNPC({
          stateId: camp.stateId,
          age: rng.int(38, 56),
          track: 'military',
          archetype: camp.type === 'logistics_base' ? 'logistics_master' : 'military_purist',
          positionId: 'BASE_COMMANDER',
          homeCityId: camp.linkedCityId || null,
          assignedNodeId: camp.id
        });
        camp.commanderId = newCmd.id;
      }
    });

    // 3. Ensure every Company (all 50 companies!) has a dedicated CEO + CFO + CTO
    world.companies.forEach((co) => {
      if (!co.ceoId || !world.npcs[co.ceoId]) {
        const ceo = makeUniqueNPC({
          stateId: co.stateId,
          age: rng.int(42, 64),
          track: 'business',
          archetype: 'opportunist',
          positionId: 'CEO_DIRECTOR',
          homeCityId: co.cityId,
          assignedNodeId: co.id
        });
        co.ceoId = ceo.id;
      }
      if (!co.cfoId) {
        const cfo = makeUniqueNPC({
          stateId: co.stateId,
          age: rng.int(35, 55),
          track: 'business',
          archetype: 'opportunist',
          positionId: 'CFO_EXECUTIVE',
          homeCityId: co.cityId,
          assignedNodeId: co.id
        });
        co.cfoId = cfo.id;
      }
      if (!co.ctoId) {
        const cto = makeUniqueNPC({
          stateId: co.stateId,
          age: rng.int(34, 54),
          track: 'business',
          archetype: 'city_builder',
          positionId: 'CTO_EXECUTIVE',
          homeCityId: co.cityId,
          assignedNodeId: co.id
        });
        co.ctoId = cto.id;
      }
    });

    // 4. For each of the 36 States, staff full Cabinet, Military High Command, Faction Leaders, Diplomats, Scientists & Generational Age Pipeline
    const roleRosterPerState = [
      // Senior Political & Cabinet (Age 45-68)
      { pos: 'PRIME_MINISTER', track: 'political', ageMin: 46, ageMax: 66, arch: 'power_seeker', stateKey: 'PRIME_MINISTER' },
      { pos: 'FOREIGN_MINISTER', track: 'political', ageMin: 44, ageMax: 64, arch: 'ideologue', stateKey: 'FOREIGN_MINISTER' },
      { pos: 'INTERIOR_MINISTER', track: 'political', ageMin: 45, ageMax: 63, arch: 'power_seeker', stateKey: 'INTERIOR_MINISTER' },
      { pos: 'INDUSTRY_MINISTER', track: 'civilian', ageMin: 42, ageMax: 62, arch: 'city_builder', stateKey: 'INDUSTRY_MINISTER' },
      { pos: 'PARTY_LEADER', track: 'political', ageMin: 45, ageMax: 67, arch: 'power_seeker', stateKey: 'PARTY_LEADER' },
      { pos: 'OPPOSITION_LEADER', track: 'political', ageMin: 40, ageMax: 62, arch: 'ideologue', stateKey: 'OPPOSITION_LEADER' },
      { pos: 'DEPUTY_MINISTER', track: 'political', ageMin: 38, ageMax: 55, arch: 'city_builder' },
      { pos: 'MP_LEGISLATOR', track: 'political', ageMin: 32, ageMax: 60, arch: 'ideologue' },
      { pos: 'MP_LEGISLATOR', track: 'political', ageMin: 35, ageMax: 64, arch: 'power_seeker' },
      { pos: 'POLITICAL_STRATEGIST', track: 'political', ageMin: 34, ageMax: 54, arch: 'ideologue' },
      { pos: 'DIPLOMAT', track: 'political', ageMin: 36, ageMax: 58, arch: 'quiet_professional' },
      { pos: 'DIPLOMAT', track: 'political', ageMin: 32, ageMax: 50, arch: 'ideologue' },

      // Military Service Chiefs & Commanders (Age 36-62)
      { pos: 'ARMY_CHIEF', track: 'military', ageMin: 48, ageMax: 61, arch: 'military_purist', stateKey: 'ARMY_CHIEF' },
      { pos: 'NAVY_CHIEF', track: 'military', ageMin: 47, ageMax: 60, arch: 'military_purist', stateKey: 'NAVY_CHIEF' },
      { pos: 'AIR_FORCE_CHIEF', track: 'military', ageMin: 46, ageMax: 59, arch: 'military_purist', stateKey: 'AIR_FORCE_CHIEF' },
      { pos: 'INTELLIGENCE_CHIEF', track: 'military', ageMin: 44, ageMax: 60, arch: 'ideologue', stateKey: 'INTELLIGENCE_CHIEF' },
      { pos: 'THEATER_COMMANDER', track: 'military', ageMin: 45, ageMax: 58, arch: 'military_purist' },
      { pos: 'ARMY_COMMANDER', track: 'military', ageMin: 44, ageMax: 57, arch: 'military_purist' },
      { pos: 'CORPS_COMMANDER', track: 'military', ageMin: 42, ageMax: 54, arch: 'military_purist' },
      { pos: 'DIVISION_COMMANDER', track: 'military', ageMin: 39, ageMax: 51, arch: 'military_purist' },
      { pos: 'DIVISION_COMMANDER', track: 'military', ageMin: 38, ageMax: 50, arch: 'logistics_master' },
      { pos: 'BRIGADE_COMMANDER', track: 'military', ageMin: 35, ageMax: 46, arch: 'military_purist' },
      { pos: 'BATTALION_COMMANDER', track: 'military', ageMin: 31, ageMax: 41, arch: 'military_purist' },
      { pos: 'FLEET_COMMANDER', track: 'military', ageMin: 42, ageMax: 55, arch: 'military_purist' },
      { pos: 'SQUADRON_COMMANDER', track: 'military', ageMin: 32, ageMax: 43, arch: 'military_purist' },
      { pos: 'OPERATIONS_OFFICER', track: 'military', ageMin: 30, ageMax: 42, arch: 'military_purist' },
      { pos: 'TRAINING_OFFICER', track: 'military', ageMin: 33, ageMax: 48, arch: 'quiet_professional' },
      { pos: 'MEDICAL_OFFICER', track: 'military', ageMin: 32, ageMax: 50, arch: 'quiet_professional' },
      { pos: 'ENGINEER_OFFICER', track: 'military', ageMin: 30, ageMax: 46, arch: 'city_builder' },

      // Business, Civilian & Academic / Scientific Track
      { pos: 'COMPANY_CHAIRMAN', track: 'business', ageMin: 50, ageMax: 68, arch: 'opportunist' },
      { pos: 'CHIEF_SCIENTIST', track: 'civilian', ageMin: 40, ageMax: 64, arch: 'city_builder', stateKey: 'CHIEF_SCIENTIST' },
      { pos: 'PROFESSOR_ACADEMIC', track: 'civilian', ageMin: 38, ageMax: 65, arch: 'quiet_professional' },
      { pos: 'JOURNALIST_MEDIA', track: 'civilian', ageMin: 28, ageMax: 52, arch: 'ideologue' },

      // Generational Youth & Rising Pipeline (Age 20-35 + Elder 70+)
      { pos: 'MID_OFFICER', track: 'military', ageMin: 29, ageMax: 37, arch: 'military_purist' },
      { pos: 'MID_OFFICER', track: 'civilian', ageMin: 29, ageMax: 37, arch: 'city_builder' },
      { pos: 'JUNIOR_OFFICER', track: 'military', ageMin: 23, ageMax: 29, arch: 'military_purist' },
      { pos: 'JUNIOR_OFFICER', track: 'political', ageMin: 24, ageMax: 30, arch: 'power_seeker' },
      { pos: 'JUNIOR_OFFICER', track: 'business', ageMin: 23, ageMax: 29, arch: 'opportunist' },
      { pos: 'CADET_TRAINEE', track: 'military', ageMin: 20, ageMax: 23, arch: 'military_purist' },
      { pos: 'CADET_TRAINEE', track: 'civilian', ageMin: 20, ageMax: 23, arch: 'city_builder' },
      { pos: 'APPLICANT', track: 'political', ageMin: 20, ageMax: 22, arch: 'power_seeker' },
      { pos: 'RETIRED', track: 'political', ageMin: 70, ageMax: 78, arch: 'ideologue' }
    ];

    Object.values(world.states).forEach((st) => {
      const stCities = Object.values(world.cities).filter((c) => c.stateId === st.id);
      const cap = stCities.find((c) => c.isCapital) || stCities[0];
      const capId = cap ? cap.id : null;

      // Ensure core 5 positions exist first
      ['HEAD_OF_STATE', 'DEFENSE_MINISTER', 'SUPREME_COMMANDER', 'LOGISTICS_CHIEF', 'FINANCE_MINISTER'].forEach((pk) => {
        if (!st.positions[pk] || !world.npcs[st.positions[pk]]) {
          const tr = pk === 'HEAD_OF_STATE' ? 'political' : pk === 'FINANCE_MINISTER' ? 'civilian' : 'military';
          const n = makeUniqueNPC({
            stateId: st.id,
            age: rng.int(46, 64),
            track: tr,
            positionId: pk,
            homeCityId: capId,
            assignedNodeId: capId
          });
          st.positions[pk] = n.id;
        }
      });

      roleRosterPerState.forEach((spec, idx) => {
        const homeCity = stCities[idx % Math.max(1, stCities.length)] || cap;
        const npc = makeUniqueNPC({
          stateId: st.id,
          age: rng.int(spec.ageMin, spec.ageMax),
          track: spec.track,
          archetype: spec.arch,
          positionId: spec.pos,
          homeCityId: homeCity ? homeCity.id : capId,
          assignedNodeId: homeCity ? homeCity.id : capId
        });
        if (spec.pos === 'RETIRED') npc.retired = true;
        if (spec.stateKey) st.positions[spec.stateKey] = npc.id;
      });

      // Assign Faction Leaders
      const stPolNpcs = Object.values(world.npcs).filter((n) => n.alive && n.stateId === st.id && n.tier >= 2);
      if (st.factions && stPolNpcs.length > 0) {
        st.factions.forEach((fac, fIdx) => {
          fac.leaderNpcId = stPolNpcs[fIdx % stPolNpcs.length].id;
        });
      }
    });

    // Ensure all NPCs (including base 276) have full v1.7.0 profile & 100% unique names
    const finalSeenNames = new Set();
    Object.values(world.npcs).forEach((n) => {
      let g = 0;
      while (finalSeenNames.has(n.name) && g++ < 80) {
        const st = world.states[n.stateId];
        const pool = NAME_POOLS[st ? st.region : "NorthAmerica"] || NAME_POOLS.NorthAmerica;
        const fRaw = rng.pick(n.gender === "M" ? pool.male : pool.female);
        const lRaw = rng.pick(pool.last);
        const mRaw = g > 8 ? " " + rng.pick(n.gender === "M" ? pool.male : pool.female) : "";
        n.firstName = fRaw.charAt(0).toUpperCase() + fRaw.slice(1);
        n.lastName = lRaw.charAt(0).toUpperCase() + lRaw.slice(1);
        n.name = `${n.firstName}${mRaw} ${n.lastName}`;
      }
      finalSeenNames.add(n.name);
      ensureNPCDeepProfileV170(world, n, rng);
    });
    // Build personal relationships across NPCs
    buildNPCRelationshipNetworkV170(world, rng);
  }

  // AI Candidate Selection for Vacancies & Succession (Sections 95, 96, 97)
  function selectBestCandidateForRole(world, stateId, positionId, assignedNodeId = null, rngInstance = null) {
    const st = world.states[stateId];
    if (!st) return null;
    const rng = rngInstance || new SeededRNG((world.seed || 2026) + world.tick + hashStr(stateId + positionId));
    const posDef = POSITION_MATRIX[positionId] || POSITION_MATRIX.SENIOR_OFFICIAL;
    const head = st.positions.HEAD_OF_STATE ? world.npcs[st.positions.HEAD_OF_STATE] : null;

    const cabinetIds = positionId === 'CITY_GOVERNOR' ? new Set(Object.values(st.positions || {}).filter(Boolean)) : null;
    const cands = Object.values(world.npcs).filter(
      (n) => n && n.alive && !n.retired && !((n.imprisonedUntilTick || 0) > (world.tick || 0)) &&
        n.stateId === stateId && n.positionId !== 'HEAD_OF_STATE' && n.stage >= 3 &&
        (positionId !== 'CITY_GOVERNOR' || (n.id !== assignedNodeId && !cabinetIds.has(n.id) && n.positionId !== 'CITY_GOVERNOR'))
    );

    if (cands.length === 0) {
      const fallback = generateContextualNPC(world, rng, {
        stateId,
        age: rng.int(36, 54),
        track: posDef.track === 'mixed' ? 'civilian' : posDef.track || 'civilian',
        positionId,
        assignedNodeId
      });
      ensureNPCDeepProfileV170(world, fallback, rng);
      return fallback;
    }

    let best = null;
    let bestScore = -9999;

    for (let i = 0; i < cands.length; i++) {
      const c = cands[i];
      let score = c.meritScore * 0.35 + c.intelligence * 0.2 + (c.reputation || 50) * 0.2 + c.stage * 6;
      if (posDef.track && c.track === posDef.track) score += 22;
      if (positionId === 'SUPREME_COMMANDER' || positionId === 'DEFENSE_MINISTER' || positionId === 'BASE_COMMANDER') {
        score += (c.knowledge.military || 50) * 0.3 + (c.experience.combatExp || 20) * 0.25 + (c.leadership || 50) * 0.2;
      } else if (positionId === 'LOGISTICS_CHIEF') {
        score += (c.knowledge.logistics || 50) * 0.45 + (c.planning || 50) * 0.25;
      } else if (positionId === 'FINANCE_MINISTER' || positionId === 'CEO_DIRECTOR') {
        score += (c.knowledge.economics || 50) * 0.4;
      } else {
        score += (c.knowledge.politics || 50) * 0.25 + (c.knowledge.administration || 50) * 0.25;
      }
      // Political alignment & personal relationship with Head of State (Section 17 & 97)
      if (head && head.id !== c.id) {
        if (c.faction === head.faction) score += 12;
        if (c.relationships) {
          const relToHead = c.relationships.find((r) => r.targetId === head.id);
          if (relToHead) {
            if (['ally', 'friend', 'politicalPartner', 'political_partner', 'mentor', 'family'].includes(relToHead.type)) score += 16;
            if (['rival', 'enemy', 'military_rival'].includes(relToHead.type)) score -= 22;
          }
        }
      }
      if (c.age >= 35 && c.age <= 62) score += 8;
      if (score > bestScore) {
        bestScore = score;
        best = c;
      }
    }
    return best;
  }

  // Deep Bilateral Diplomatic Dimensions & International Blocs Initialization (Sections 22, 23, 24)
  function ensureDeepDiplomacyAndBlocsV170(world) {
    const stateIds = Object.keys(world.states);
    for (let i = 0; i < stateIds.length; i++) {
      const a = stateIds[i];
      const stA = world.states[a];
      if (!stA.relations) stA.relations = {};
      for (let j = 0; j < stateIds.length; j++) {
        const b = stateIds[j];
        if (a === b) continue;
        const stB = world.states[b];
        if (!stA.relations[b]) stA.relations[b] = { status: 'Peace', score: 60 };
        const rel = stA.relations[b];
        if (rel.tradeVolumeB === undefined) {
          const isPartner = (stA.tradePartners || []).includes(b) || (stB.tradePartners || []).includes(a);
          const isRival = (stA.rivalries || []).includes(b) || (stB.rivalries || []).includes(a);
          if (isRival && rel.status === 'Peace' && rel.score > 42) {
            rel.score = 36;
          } else if (isPartner && rel.status === 'Peace' && rel.score < 68) {
            rel.score = 74;
          }
          rel.tradeVolumeB = +((Math.min(stA.gdpB, stB.gdpB) * 0.018 * (isPartner ? 1.8 : 0.7) * (rel.score / 60))).toFixed(1);
          rel.militaryCoop = rel.status === 'Alliance' ? 85 : isPartner ? 58 : 25;
          rel.diplomaticTrust = rel.score;
          rel.economicDependency = clamp(Math.round((rel.tradeVolumeB / Math.max(100, stA.gdpB)) * 400), 5, 85);
          rel.intelSharing = rel.status === 'Alliance' ? 80 : 20;
          rel.rivalryScore = isRival ? 78 : clamp(100 - rel.score, 5, 95);
          const dist = (stA.mapCenter && stB.mapCenter) ? Math.hypot(stA.mapCenter.x - stB.mapCenter.x, stA.mapCenter.y - stB.mapCenter.y) : 300;
          rel.borderTension = dist < 95 ? (isRival ? 72 : 24) : 5;
          rel.historicalGrievance = isRival ? 65 : 10;
          rel.strategicPartnership = isPartner || rel.status === 'Alliance';
          rel.proxyLevel = 0;
          rel.armsDependency = ['US', 'CN', 'RU', 'FR', 'DE', 'KR', 'GB', 'IL'].includes(b) && isPartner ? 45 : 10;
        }
      }
    }

    // Ensure International Blocs (Section 24)
    const blocDefs = [
      { id: 'ALLIANCE_NATO', name: 'สนธิสัญญาแอตแลนติกเหนือ (NATO Collective Defense)', type: 'Mutual Defense Treaty', leaderId: 'US', members: ['US', 'GB', 'FR', 'DE', 'IT', 'PL', 'ES', 'CA', 'TR', 'EU'], sharedGoals: 'การป้องกันร่วมตามมาตรา 5 และความมั่นคงยูโร-แอตแลนติก', foundedYear: 1949, cohesion: 86, militaryContribution: 92, economicContribution: 78, internalDisagreements: 18, exitConditions: 'ความขัดแย้งทางยุทธศาสตร์รุนแรงหรือเปลี่ยนระบอบการปกครอง' },
      { id: 'ALLIANCE_ASEAN', name: 'ประชาคมเศรษฐกิจและความมั่นคงอาเซียน (ASEAN Community)', type: 'Economic Bloc', leaderId: ['TH', 'VN', 'ID', 'PH', 'MY', 'SG', 'MM'].filter((id) => world.states[id]).sort((a, b) => (world.states[b].gdpB || 0) - (world.states[a].gdpB || 0))[0] || 'ID', members: ['TH', 'VN', 'ID', 'PH', 'MY', 'SG', 'MM'], sharedGoals: 'ตลาดเดียวอาเซียน ความเป็นกลางทางยุทธศาสตร์ และความมั่นคงช่องแคบมะละกา-ลุ่มน้ำโขง', foundedYear: 1967, cohesion: 82, militaryContribution: 58, economicContribution: 88, internalDisagreements: 22, exitConditions: 'สงครามระหว่างรัฐสมาชิก' },
      { id: 'ALLIANCE_SCO_EURASIA', name: 'องค์การความร่วมมือเซี่ยงไฮ้และพันธมิตรยูเรเซีย (SCO Strategic Pact)', type: 'Strategic Partnership', leaderId: 'CN', members: ['CN', 'RU', 'PK', 'IR'], sharedGoals: 'ความมั่นคงภูมิภาคยูเรเซีย พลังงาน และการคานอำนาจขั้วเดียว', foundedYear: 2001, cohesion: 80, militaryContribution: 84, economicContribution: 82, internalDisagreements: 20, exitConditions: 'ความขัดแย้งพรมแดนหรือเปลี่ยนขั้วพันธมิตร' },
      { id: 'ALLIANCE_INDO_PACIFIC_QUAD', name: 'พันธมิตรเทคโนโลยีและความมั่นคงอินโด-แปซิฟิก (AUKUS & Indo-Pacific Partnership)', type: 'Technology Partnership', leaderId: 'US', members: ['US', 'JP', 'AU', 'GB', 'KR', 'IN'], sharedGoals: 'ความมั่นคงทางทะเลอินโด-แปซิฟิก เซมิคอนดักเตอร์ และเรือดำน้ำ/AI', foundedYear: 2021, cohesion: 84, militaryContribution: 86, economicContribution: 85, internalDisagreements: 15, exitConditions: 'ถอนตัวจากข้อตกลงความมั่นคงทางทะเล' },
      { id: 'ALLIANCE_EU_SINGLE_MARKET', name: 'สหภาพเศรษฐกิจและกลาโหมยุโรป (European Union & PESCO Bloc)', type: 'Economic Bloc', leaderId: 'DE', members: ['EU', 'DE', 'FR', 'IT', 'ES', 'PL'], sharedGoals: 'ตลาดร่วมยุโรป อุตสาหกรรมป้องกันประเทศร่วม และความมั่นคงพลังงาน', foundedYear: 1993, cohesion: 88, militaryContribution: 76, economicContribution: 95, internalDisagreements: 16, exitConditions: 'ประชามติแยกตัวหรือวิกฤตการคลัง' },
      { id: 'ALLIANCE_GCC_GULF', name: 'สภาความร่วมมืออ่าวอาหรับและโล่คาบสมุทร (GCC Peninsula Shield)', type: 'Defensive Alliance', leaderId: 'SA', members: ['SA', 'AE', 'ME', 'EG'], sharedGoals: 'ความมั่นคงพลังงานอ่าวเปอร์เซีย-ทะเลแดง และกองทุนความมั่งคั่งร่วม', foundedYear: 1981, cohesion: 83, militaryContribution: 78, economicContribution: 90, internalDisagreements: 14, exitConditions: 'ความขัดแย้งนโยบายพลังงานหรือภูมิภาค' },
      { id: 'ALLIANCE_BRICS_PLUS', name: 'กลุ่มความร่วมมือเศรษฐกิจโลกใต้ (BRICS+ Economic & Resource Bloc)', type: 'Trade Bloc', leaderId: 'CN', members: ['CN', 'RU', 'IN', 'BR', 'ZA', 'EG', 'AE', 'IR', 'ET'], sharedGoals: 'การค้าด้วยสกุลเงินท้องถิ่น ความมั่นคงอาหาร-พลังงาน และการเงินโลกหลายขั้ว', foundedYear: 2009, cohesion: 75, militaryContribution: 45, economicContribution: 89, internalDisagreements: 28, exitConditions: 'สงครามโดยตรงระหว่างสมาชิกหลัก' },
      { id: 'ALLIANCE_AFRICAN_UNION', name: 'สหภาพความมั่นคงและการค้าเสรีทวีปแอฟริกา (African Continental Pact)', type: 'Economic Bloc', leaderId: 'ZA', members: ['ZA', 'NG', 'ET', 'EG'], sharedGoals: 'เขตการค้าเสรีทวีปแอฟริกา (AfCFTA) และการพัฒนาโครงสร้างพื้นฐาน', foundedYear: 2002, cohesion: 76, militaryContribution: 54, economicContribution: 78, internalDisagreements: 24, exitConditions: 'สงครามแย่งชิงทรัพยากรน้ำหรือพรมแดน' },
      { id: 'ALLIANCE_AMERICAS_TRADE', name: 'พันธมิตรการค้าและอุตสาหกรรมทวีปอเมริกา (USMCA & Mercosur Bridge)', type: 'Trade Bloc', leaderId: 'US', members: ['US', 'CA', 'MX', 'BR', 'AR'], sharedGoals: 'ห่วงโซ่อุปทานอุตสาหกรรมแร่สำคัญ อาหาร และพลังงานแห่งทวีปอเมริกา', foundedYear: 2020, cohesion: 79, militaryContribution: 52, economicContribution: 91, internalDisagreements: 19, exitConditions: 'สงครามการค้าและกำแพงภาษีรุนแรง' }
    ];

    if (!world.alliances) world.alliances = [];
    blocDefs.forEach((b) => {
      const validMembers = b.members.filter((m) => world.states[m]);
      if (validMembers.length < 2) return;
      const existing = world.alliances.find((a) => a.id === b.id);
      if (!existing) {
        world.alliances.push({ ...b, members: validMembers });
      } else {
        Object.assign(existing, { ...b, members: validMembers });
      }
    });

    // Ensure all existing alliances have v1.7.0 fields
    world.alliances.forEach((al) => {
      if (!al.leaderId) al.leaderId = al.members[0] || Object.keys(world.states || {}).sort()[0] || null;
      if (!al.sharedGoals) al.sharedGoals = 'ความร่วมมือด้านความมั่นคงและเศรษฐกิจระหว่างประเทศสมาชิก';
      if (al.militaryContribution === undefined) al.militaryContribution = 75;
      if (al.economicContribution === undefined) al.economicContribution = 75;
      if (al.internalDisagreements === undefined) al.internalDisagreements = 15;
      if (!al.exitConditions) al.exitConditions = 'ความขัดแย้งทางผลประโยชน์แห่งชาติหรือสงคราม';
    });
  }

  // Research Institutions (Universities, Government Labs, Military Labs, Corporate R&D — Section 43)
  function ensureResearchInstitutionsV170(world) {
    if (world.researchInstitutes && Object.keys(world.researchInstitutes).length > 0) return;
    world.researchInstitutes = {};
    const instDefs = [
      { id: 'RINST_TH_NSTDA', name: 'สำนักงานพัฒนาวิทยาศาสตร์และเทคโนโลยีแห่งชาติ & สถาบันเทคโนโลยีป้องกันประเทศ (NSTDA / DTI Lab)', stateId: 'TH', cityId: 'CITY_TH_PTE', type: 'Government Lab', specialty: 'roboticsUav', outputRate: 86 },
      { id: 'RINST_TH_CHULA', name: 'ศูนย์วิจัยวิศวกรรมและ AI จุฬาลงกรณ์-ธรรมศาสตร์-ขอนแก่น', stateId: 'TH', cityId: 'CITY_TH_BKK', type: 'University', specialty: 'aiComputing', outputRate: 84 },
      { id: 'RINST_US_DARPA', name: 'DARPA & MIT Lincoln Defense Laboratory', stateId: 'US', cityId: 'CITY_US_BOS', type: 'Military Lab', specialty: 'aerospace', outputRate: 98 },
      { id: 'RINST_US_SILICON', name: 'Silicon Valley Frontier AI & Quantum Consortium', stateId: 'US', cityId: 'CITY_US_SFO', type: 'Corporate R&D', specialty: 'aiComputing', outputRate: 99 },
      { id: 'RINST_CN_CAS', name: 'Chinese Academy of Sciences (CAS) & Tsinghua National Lab', stateId: 'CN', cityId: 'CITY_CN_BJ', type: 'Government Lab', specialty: 'missiles', outputRate: 97 },
      { id: 'RINST_CN_SHENZHEN', name: 'Greater Bay Semiconductor & Autonomous Drone R&D Institute', stateId: 'CN', cityId: 'CITY_CN_SZ', type: 'Corporate R&D', specialty: 'electronics', outputRate: 96 },
      { id: 'RINST_JP_TODAI', name: 'University of Tokyo & ATLA Defense Tech Institute', stateId: 'JP', cityId: 'CITY_JP_TYO', type: 'Government Lab', specialty: 'radarSensors', outputRate: 95 },
      { id: 'RINST_KR_ADD', name: 'Agency for Defense Development (ADD Daejeon) & KAIST', stateId: 'KR', cityId: 'CITY_KR_DJN', type: 'Military Lab', specialty: 'landSystems', outputRate: 94 },
      { id: 'RINST_EU_FRAUNHOFER', name: 'ASML Veldhoven & Fraunhofer-Max Planck Research Network', stateId: 'DE', cityId: 'CITY_DE_MUC', type: 'Government Lab', specialty: 'manufacturing', outputRate: 95 },
      { id: 'RINST_FR_CEA', name: 'CEA Nuclear & ONERA Aerospace Research Lab', stateId: 'FR', cityId: 'CITY_FR_PAR', type: 'Military Lab', specialty: 'nuclearTech', outputRate: 94 },
      { id: 'RINST_GB_QINETIQ', name: 'Porton Down / QinetiQ & Oxbridge AI-Bio Lab', stateId: 'GB', cityId: 'CITY_GB_LON', type: 'Military Lab', specialty: 'cyberWarfare', outputRate: 93 },
      { id: 'RINST_RU_KURCHATOV', name: 'Kurchatov Nuclear Institute & TsAGI Aerohydrodynamic Center', stateId: 'RU', cityId: 'CITY_RU_MO', type: 'Military Lab', specialty: 'missiles', outputRate: 91 },
      { id: 'RINST_IN_DRDO', name: 'DRDO & ISRO Bengaluru Aerospace-Space Complex', stateId: 'IN', cityId: 'CITY_IN_BG', type: 'Government Lab', specialty: 'aerospace', outputRate: 90 },
      { id: 'RINST_IL_TECHNION', name: 'Technion & Weizmann Cyber-Missile Defense Institute', stateId: 'IL', cityId: 'CITY_IL_HFA', type: 'University', specialty: 'cyberWarfare', outputRate: 95 },
      { id: 'RINST_SG_ASTAR', name: 'A*STAR & DSO National Laboratories Singapore', stateId: 'SG', cityId: 'CITY_SG_SIN', type: 'Government Lab', specialty: 'electronics', outputRate: 94 }
    ];
    instDefs.forEach((d) => {
      if (!world.states[d.stateId]) return;
      const sci = Object.values(world.npcs).find((n) => n.alive && n.stateId === d.stateId && (n.positionId === 'CHIEF_SCIENTIST' || n.positionId === 'CTO_EXECUTIVE'));
      world.researchInstitutes[d.id] = {
        ...d,
        directorNpcId: sci ? sci.id : null,
        projectsCompleted: 1
      };
    });
  }

  // Master v1.7.0 World Initialization & Upgrade Function
  function ensureWorldSystemsV170(world) {
    if (!world) return world;
    const rng = new SeededRNG((world.seed || 202611717) + 170);
    if (!Array.isArray(world.companies)) world.companies = [];

    // 1. Add the 18 New States (bringing total initial states from 18 to 36!)
    NEW_STATES_V170.forEach((cfg) => {
      if (!world.states[cfg.id]) {
        world.states[cfg.id] = {
          ...cfg,
          relations: {},
          budgetAllocation: { military: 0.28, infrastructure: 0.30, education: 0.22, logistics: 0.20 },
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
      }
    });

    // 2. Apply City Reassignments (splitting EU -> FR/DE/IT/PL/ES, ME -> SA/AE/ME, SG -> MY/SG, and Songkhla/Hat Yai) — initial v1.7.0 upgrade only
    if (!world._v170) {
      Object.entries(CITY_REASSIGNMENTS_V170).forEach(([cid, rinfo]) => {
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
    }

    // 3. Add the 227 New Cities (bringing total initial cities to 335!)
    NEW_CITIES_V170.forEach((c) => {
      if (!world.cities[c.id] && world.states[c.stateId]) {
        const eq = createEmptyEquipmentBag();
        eq.logistics.HEMTT_Truck = c.urbanLevel >= 4 ? 32 : 20;
        eq.logistics.C17_Globemaster = c.isCapital ? 3 : c.urbanLevel >= 4 ? 1 : 0;
        world.cities[c.id] = {
          ...c,
          originalOwnerId: c.stateId,
          currentOwnerId: c.stateId,
          isOccupied: false,
          assimilation: 100,
          unrest: 5,
          resentment: 0,
          occupationPolicy: 'BALANCED',
          garrisonStrength: c.urbanLevel >= 4 ? 4200 : 2600,
          insurgentCells: 0,
          governorId: null,
          isFrontline: false,
          threatLevel: 0,
          activeProject: `พัฒนาโครงข่าย ${c.archetype} และโลจิสติกส์ภูมิภาค`,
          projectProgress: rng.int(25, 78),
          supplies: {
            fuel: c.urbanLevel >= 4 ? 1400 : 950,
            ammo: c.urbanLevel >= 4 ? 950 : 650,
            rations: c.urbanLevel >= 4 ? 1650 : 1150,
            spareParts: c.urbanLevel >= 4 ? 600 : 400
          },
          troops: c.urbanLevel >= 4 ? 4200 : 2600,
          equipment: eq
        };
      }
    });

    // 4. Add the 70 New Military Bases (bringing total military bases to 96 across 8 specialized types!)
    NEW_CAMPS_V170.forEach((cp) => {
      if (!world.camps[cp.id] && world.states[cp.stateId]) {
        const st = world.states[cp.stateId];
        const eq = createEmptyEquipmentBag();
        if (cp.type === 'airbase') {
          eq.aircraft[st.primaryFighter || 'F35A'] = 36;
          eq.aircraft[st.primaryCarrierFighter || 'F35C'] = 14;
          eq.airDefense[st.primarySAM || 'Patriot_PAC3'] = 24;
          eq.logistics.HEMTT_Truck = 35;
          eq.logistics.C17_Globemaster = 4;
        } else if (cp.type === 'naval_base') {
          eq.ships.FFG_Constellation = 3;
          eq.ships.DDG_ArleighBurke = 2;
          eq.ships.SSK_Soryu = 2;
          eq.airDefense[st.primarySAM || 'Patriot_PAC3'] = 22;
          eq.aircraft.MH60R_Seahawk = 10;
          eq.logistics.HEMTT_Truck = 30;
        } else if (cp.type === 'missile_base') {
          eq.artillery[st.primaryArtillery || 'M142_HIMARS'] = 64;
          eq.artillery.PHL191_MLRS = 24;
          eq.airDefense[st.primarySAM || 'Patriot_PAC3'] = 36;
          eq.logistics.HEMTT_Truck = 45;
        } else if (cp.type === 'logistics_base') {
          eq.logistics.HEMTT_Truck = 140;
          eq.logistics.C17_Globemaster = 8;
          eq.airDefense[st.primarySAM || 'Patriot_PAC3'] = 18;
        } else {
          eq.tanks[st.primaryTank || 'M1A2_SEPv3'] = 95;
          eq.apcs[st.primaryAPC || 'M2A4_Bradley'] = 135;
          eq.artillery[st.primaryArtillery || 'CAESAR_155'] = 58;
          eq.airDefense[st.primarySAM || 'IRIS_T_SLM'] = 24;
          eq.logistics.HEMTT_Truck = 55;
        }
        world.camps[cp.id] = {
          ...cp,
          commanderId: null,
          readiness: 91,
          fortification: cp.type === 'missile_base' || cp.type === 'permanent_camp' ? 86 : 78,
          supplies: {
            fuel: cp.type === 'logistics_base' ? 5200 : 2400,
            ammo: cp.type === 'logistics_base' || cp.type === 'missile_base' ? 4800 : 2200,
            rations: 2600,
            spareParts: 1050
          },
          daysOfSupply: 28,
          equipment: eq
        };
      }
    });

    // 5. Add the 42 New Companies (bringing total global corporations to 50!)
    NEW_COMPANIES_V170.forEach((co) => {
      if (!world.companies.some((x) => x.id === co.id) && world.states[co.stateId]) {
        world.companies.push({
          ...co,
          ceoId: null,
          cfoId: null,
          ctoId: null,
          lastOutputTick: 0,
          contractsCount: 2,
          exportRevenueB: +(co.capitalB * 0.12).toFixed(1),
          marketShare: rng.int(12, 38),
          solvency: 92
        });
      }
    });
    world.companies.forEach((co) => {
      if (co.rndLevel === undefined) co.rndLevel = 85;
      if (co.exportCap === undefined) co.exportCap = 82;
      if (co.contractsCount === undefined) co.contractsCount = 2;
      if (co.exportRevenueB === undefined) co.exportRevenueB = +(co.capitalB * 0.12).toFixed(1);
      if (co.solvency === undefined) co.solvency = 92;
    });

    // 6. Enrich all States, Cities & Bases with Deep v1.7.0 Profiles
    Object.values(world.states).forEach((st) => {
      ensureStateWorldSystems(world, st);
      ensureStateParliamentAndStrategicStatus(world, st);
      ensureStateDeepProfileV170(world, st);
    });
    Object.values(world.cities).forEach((c) => ensureCityDeepProfileV170(world, c));
    Object.values(world.camps).forEach((cp) => ensureCampDeepProfileV170(world, cp));
    buildCityRouteNetworkV170(world);
    syncCityIndex(world);

    // 7. Populate Expanded NPCs (~1,900+ meaningful NPCs across all 36 states) if not already populated
    if (Object.keys(world.npcs).length < 1500) {
      populateInitialNPCsV170(world, rng);
    } else {
      Object.values(world.npcs).forEach((n) => ensureNPCDeepProfileV170(world, n, rng));
    }

    // 8. Ensure Deep Diplomacy, International Blocs & Research Institutions
    ensureDeepDiplomacyAndBlocsV170(world);
    ensureResearchInstitutionsV170(world);
    if (!world.chronicleArchives) world.chronicleArchives = [];
    if (!world.globalMarket) {
      world.globalMarket = {
        oilPriceIndex: 100,
        chipSupplyIndex: 100,
        foodPriceIndex: 100,
        rareEarthIndex: 100,
        globalTradeVolumeB: 28500,
        activeGlobalCrisis: null
      };
    }

    // Force entity & military graph sync once after adding new states/camps
    if (!world._v170 || !world.armies || Object.keys(world.armies).length === 0 || !world.ships || Object.keys(world.ships).length === 0) {
      world._forceGraphSync = true;
      ensureDeepMilitaryGraphV150(world);
    }
    world._v170 = true;
    world.version = VERSION;
    return world;
  }

  // =========================================================================
  // DEEP SIMULATION CYCLES (POLITICS, ECONOMY, MILITARY, DIPLOMACY, TECH, EVENTS)
  // =========================================================================

  // 1. Internal Politics, Factions, Dictatorship Underground & Democracy Dynamics (Sections 18-21, 61)
  function runInternalPoliticsAndFactionsCycle(world, rng) {
    Object.values(world.states).forEach((st) => {
      if (st.isExiled) return;
      ensureStateDeepProfileV170(world, st);
      const pp = st.politicalPressures;
      const wars = getWarsOf(world, st.id);
      const isAtWar = wars.length > 0;
      const isAuth = ['Authoritarian', 'One_Party', 'Military_Junta'].includes(st.regimeCategory);

      // Update political pressures from real economic, military & fiscal conditions
      const taxPressure = Math.max(0, (st.taxRate - 0.22) * 180);
      const foodShortage = Math.max(0, 55 - (st.resources12?.foodGrain || 75)) * 0.6;
      const warStress = (st.warExhaustion || 0) * 0.55;
      const infStress = Math.max(0, (finiteNum(st.centralBank?.inflationPct, 2.5) - 4) * 3.5);
      const debtStress = Math.max(0, (finiteNum(st.sovereignDebt?.debtToGdpPct, 55) - 80) * 0.35);
      const sancStress = (st.sanctionedBy?.length || 0) * 4;
      const defaultStress = st.sovereignDebt?.creditRating === 'D' || st.sovereignDebt?.creditRating === 'SD' ? 22 : st.sovereignDebt?.creditRating === 'CCC' ? 12 : 0;
      pp.economicPressure = rnd1(clamp(taxPressure + foodShortage + (st.treasuryB < 30 ? 25 : 8) + infStress + debtStress + sancStress + defaultStress, 5, 98));
      pp.publicUnrest = rnd1(clamp((100 - st.stability) * 0.65 + pp.economicPressure * 0.25 + warStress * 0.2, 4, 98));
      pp.governmentPopularity = rnd1(clamp(st.approval * 0.8 + (100 - pp.economicPressure) * 0.2, 5, 98));
      const targetOpp = clamp(100 - pp.governmentPopularity + (isAuth ? -10 : 8) + (pp.economicPressure - 40) * 0.12, 10, 95);
      pp.oppositionStrength = rnd1(clamp((pp.oppositionStrength || targetOpp) * 0.65 + targetOpp * 0.35, 10, 95));
      pp.militaryInfluence = rnd1(clamp(pp.militaryInfluence + (isAtWar ? 1.2 : -0.3) + ((st.budgetAllocation?.military || 0.28) > 0.35 ? 0.6 : -0.2), 18, 96));
      pp.eliteSupport = rnd1(clamp((st.stability * 0.5) + (st.treasuryB > 80 ? 38 : 22) - warStress * 0.3 - defaultStress * 0.4, 15, 98));

      // Update Faction satisfaction & influence
      if (st.factions) {
        st.factions.forEach((f) => {
          if (f.type === 'Government') f.satisfaction = clamp(Math.round(pp.governmentPopularity), 15, 98);
          else if (f.type === 'Opposition') f.satisfaction = clamp(Math.round(100 - pp.publicUnrest * 0.7), 10, 95);
          else if (f.type === 'Military') f.satisfaction = clamp(Math.round(50 + (st.budgetAllocation?.military || 0.28) * 120 - (st.warExhaustion || 0) * 0.4), 15, 98);
          else if (f.type === 'Business' || f.type === 'Industrial') f.satisfaction = clamp(Math.round(85 - pp.economicPressure * 0.6), 15, 98);
        });
      }

      // A. Dictatorship / Authoritarian Underground Dynamics (Section 20 & Section 61 Multi-Factor Coup Score)
      if (isAuth && st.underground) {
        const ug = st.underground;
        ug.active = true;
        const pressureGain = (pp.publicUnrest > 45 ? 1.8 : -0.6) + (pp.economicPressure > 50 ? 1.4 : -0.4) + (warStress > 25 ? 1.5 : 0);
        ug.dissidentNetwork = rnd1(clamp(ug.dissidentNetwork + pressureGain, 5, 98));
        ug.militaryPlotLevel = rnd1(clamp(ug.militaryPlotLevel + (pp.militaryInfluence > 65 && st.stability < 55 ? 2.2 : -0.5), 4, 98));

        // Multi-factor Coup / Underground Uprising evaluation (Section 61: NO pure random!)
        const leader = st.positions.HEAD_OF_STATE ? world.npcs[st.positions.HEAD_OF_STATE] : null;
        const leaderStrength = leader ? (leader.authority * 0.4 + leader.intelligence * 0.3 + (leader.loyalty || 70) * 0.3) : 65;
        const coupScore =
          pp.militaryInfluence * 0.28 +
          (100 - st.stability) * 0.32 +
          pp.economicPressure * 0.20 +
          (100 - pp.eliteSupport) * 0.25 +
          ug.militaryPlotLevel * 0.30 -
          leaderStrength * 0.45 -
          (pp.governmentPopularity * 0.25);

        if (coupScore >= 42 && world.tick >= GRACE_TICKS_REBELLION && rng.chance(clamp((coupScore - 38) * 0.015, 0.02, 0.25))) {
          const plotter = [st.positions.SUPREME_COMMANDER, st.positions.ARMY_CHIEF, st.positions.DEFENSE_MINISTER]
            .map((id) => (id ? world.npcs[id] : null))
            .find((n) => n && n.alive && !n.retired);
          if (plotter) {
            ug.militaryPlotLevel = 15;
            triggerMilitaryCoup(world, plotter);
          }
        }
      }

      // B. Democracy Elections, Coalition Crises, Scandals & Strikes (Section 21)
      if (!isAuth && st.democracyState) {
        const ds = st.democracyState;
        ds.coalitionStability = rnd1(clamp((st.stability * 0.55) + (st.approval * 0.45) - pp.ideologicalPolarization * 0.15 - Math.max(0, pp.economicPressure - 55) * 0.18 - (st.warExhaustion || 0) * 0.08, 8, 98));
        if (!world._v260 && world.year >= ds.nextElectionYear && world.dayOfYear <= 35) {
          ds.nextElectionYear = world.year + 4;
          holdParliamentSession(world, st.id, 'election');
          st.history.unshift({ year: world.year, date: world.dateString, type: 'ELECTION', text: `จัดการเลือกตั้งทั่วไปตามวาระใน ${st.name} (เสถียรภาพรัฐบาลผสม ${ds.coalitionStability}%)` });
          if (st.history.length > 25) st.history.length = 25;
        } else if (ds.coalitionStability < 36 && rng.chance(0.18)) {
          // Early election or cabinet reshuffle
          if (!world._v260) ds.nextElectionYear = world.year + 4;
          holdParliamentSession(world, st.id, 'no_confidence');
        }
      }
    });
  }

  // 2. Economic Network, City Supply Chains, Anti-Snowball Burden & Company AI (Sections 25-28, 71, 87)
  function runEconomicSupplyNetworkCycle(world, rng) {
    const campsBySt = {};
    Object.values(world.camps).forEach((cp) => { if (cp && cp.stateId) (campsBySt[cp.stateId] = campsBySt[cp.stateId] || []).push(cp); });
    // Recompute Anti-Snowball Burden & City->State Resource/Industrial Chain
    Object.values(world.states).forEach((st) => {
      if (st.isExiled) return;
      if (!st.resources) ensureStateDeepProfileV170(world, st);
      const myCities = stateCities(world, st.id);
      const occCities = myCities.filter((c) => c.isOccupied);

      // Anti-Snowball (Section 87): Admin burden, Logistics burden, Occupation cost
      if (st.initialCityCount === undefined) st.initialCityCount = myCities.length;
      const excessCities = Math.max(0, myCities.length - Math.max(8, st.initialCityCount || myCities.length));
      st.adminBurden = rnd1(clamp(6 + excessCities * 1.5 + occCities.length * 4.5, 4, 75));
      st.logisticsBurden = rnd1(clamp(8 + excessCities * 1.2 + getWarsOf(world, st.id).length * 12, 5, 80));
      st.occupationCostB = rnd1(occCities.reduce((acc, c) => acc + ((100 - (c.assimilation || 50)) * 0.035), 0));

      if (st.occupationCostB > 0) {
        st.treasuryB = rnd1(Math.max(0, st.treasuryB - st.occupationCostB * 0.25));
      }

      // Aggregate City Resource Production & Industrial Facilities (Section 25)
      let portCount = 0;
      let tankFacCount = 0;
      let aeroFacCount = 0;
      let shipFacCount = 0;
      let chipFacCount = 0;
      let ironSupply = 0;
      let oilSupply = 0;

      for (let i = 0; i < myCities.length; i++) {
        const c = myCities[i];
        if (!c.facilities) ensureCityDeepProfileV170(world, c);
        const dmgFactor = c.isOccupied ? 0.55 : c.isFrontline ? 0.65 : 1.0;
        if (c.port >= 3) portCount++;
        if (c.facilities) {
          if (c.facilities.tankFactory) tankFacCount += dmgFactor;
          if (c.facilities.aircraftFactory) aeroFacCount += dmgFactor;
          if (c.facilities.shipyard) shipFacCount += dmgFactor;
          if (c.facilities.semiconductorPlant) chipFacCount += dmgFactor;
        }
        if (c.resourceProduction) {
          ironSupply += (c.resourceProduction.iron || 0) * dmgFactor;
          oilSupply += (c.resourceProduction.oil || 0) * dmgFactor;
        }
      }

      if (st.industrialSectors) {
        const ind = st.industrialSectors;
        if (chipFacCount > 0) ind.semiconductor = clamp(rnd1((ind.semiconductor || 50) + 0.2), 10, 99);
        if (aeroFacCount > 0) ind.aerospace = clamp(rnd1((ind.aerospace || 50) + 0.15), 10, 99);
        if (shipFacCount + portCount > 0) ind.shipbuilding = clamp(rnd1((ind.shipbuilding || 50) + 0.15), 10, 99);
        if (tankFacCount > 0) ind.militaryIndustry = clamp(rnd1((ind.militaryIndustry || 50) + 0.15), 10, 99);
      }

      // If resource/industrial cities are captured or blockaded, industrial output drops and state must import
      const blockaded = Boolean(st.strategicResources && st.strategicResources.blockadedBy);
      const activeSancList = (world.tradeWarV230?.measures || []).filter((m) => m && m.targetId === st.id && m.status === 'ACTIVE');
      const sanctionPain = activeSancList.reduce((acc, m) => acc + (m.level || 1) * 4, 0);
      const blockadePenalty = blockaded ? 22 : 0;
      const oilPenalty = oilSupply < 25 ? (25 - oilSupply) * 0.5 : 0;
      const ironPenalty = ironSupply < 15 ? 8 : 0;
      const sanctionPenalty = Math.min(25, sanctionPain * 0.3);
      st.supplyChainHealthPct = clamp(Math.round(98 - blockadePenalty - oilPenalty - ironPenalty - sanctionPenalty - (st.adminBurden || 0) * 0.25), 15, 100);

      // Small-state high-efficiency bonus (Section 88)
      if (myCities.length > 0 && myCities.length <= 5 && st.educationIndex >= 85) {
        st.treasuryB = rnd1(st.treasuryB + st.gdpB * 0.0025);
      }
    });

    // Global Chokepoint & Commodity Market Cycle (runs monthly on supply network cadence)
    if (world.chokepoints) {
      const gm = world.globalMarket || (world.globalMarket = { oilPriceIndex: 100, chipSupplyIndex: 100, foodPriceIndex: 100, gasPriceIndex: 100 });
      if (gm.gasPriceIndex === undefined) gm.gasPriceIndex = 100;
      let oilShock = 0;
      let chipShock = 0;
      let foodShock = 0;
      Object.values(world.chokepoints).forEach((cp) => {
        if (!cp) return;
        const city = cp.cityId && world.cities ? world.cities[cp.cityId] : null;
        if (city && city.stateId) cp.controllerStateId = city.stateId;
        const ctrlSt = cp.controllerStateId ? world.states[cp.controllerStateId] : null;
        const ctrlAtWar = ctrlSt ? getWarsOf(world, ctrlSt.id).length > 0 : false;
        const ctrlBlockaded = Boolean(ctrlSt?.strategicResources?.blockadedBy);
        const cityContested = Boolean(city && (city.isOccupied || city.isFrontline));
        let hostileCarrierNear = false;
        if (city && ctrlSt) {
          hostileCarrierNear = Object.values(world.carriers || {}).some((csg) => {
            if (!csg || csg.stateId === ctrlSt.id) return false;
            const rel = relOf(world, csg.stateId, ctrlSt.id);
            if (rel.status !== 'War') return false;
            return Math.hypot((csg.x || 0) - (city.x || 0), (csg.y || 0) - (city.y || 0)) <= 160;
          });
        }
        if (ctrlBlockaded || cityContested) {
          cp.status = 'Closed';
        } else if (ctrlAtWar || hostileCarrierNear) {
          cp.status = 'Disrupted';
        } else {
          cp.status = 'Open';
        }
        const disruptionWeight = cp.status === 'Closed' ? 1.0 : cp.status === 'Disrupted' ? 0.45 : 0;
        if (disruptionWeight > 0) {
          const tradeScale = (cp.dailyTradeB || 10) * disruptionWeight;
          if (cp.id === 'CHK_HORMUZ' || cp.id === 'CHK_BAB_EL_MANDEB' || cp.id === 'CHK_SUEZ') oilShock += tradeScale * 0.45;
          if (cp.id === 'CHK_MALACCA' || cp.id === 'CHK_LUZON') { chipShock += tradeScale * 0.55; oilShock += tradeScale * 0.25; }
          if (cp.id === 'CHK_BOSPHORUS' || cp.id === 'CHK_SUEZ' || cp.id === 'CHK_PANAMA') foodShock += tradeScale * 0.40;
        }
      });
      gm.oilPriceIndex = clamp(Math.round(gm.oilPriceIndex * 0.88 + 12 + oilShock), 75, 175);
      gm.chipSupplyIndex = clamp(Math.round(gm.chipSupplyIndex * 0.88 + 12 - chipShock), 45, 130);
      gm.foodPriceIndex = clamp(Math.round(gm.foodPriceIndex * 0.88 + 12 + foodShock), 75, 165);
      gm.gasPriceIndex = clamp(Math.round(gm.gasPriceIndex * 0.88 + 12 + oilShock * 0.85), 75, 170);

      if (gm.oilPriceIndex > 112 || gm.foodPriceIndex > 112) {
        const oilExcess = Math.max(0, gm.oilPriceIndex - 105) / 100;
        const foodExcess = Math.max(0, gm.foodPriceIndex - 105) / 100;
        Object.values(world.states).forEach((st) => {
          if (!st || st.isExiled || !st.centralBank) return;
          const oilRes = finiteNum(st.resources12?.oil ?? st.strategicResources?.oil, 45);
          if (oilRes < 50 && oilExcess > 0) {
            st.centralBank.inflationPct = +(clamp(finiteNum(st.centralBank.inflationPct, 2.5) + oilExcess * ((50 - oilRes) / 50) * 0.35, 0.2, 120)).toFixed(2);
          } else if (oilRes >= 70 && oilExcess > 0) {
            st.treasuryB = rnd1(finiteNum(st.treasuryB, 0) + Math.min(4.0, st.gdpB * oilExcess * 0.004));
          }
          if (foodExcess > 0 && finiteNum(st.resources12?.foodGrain, 55) < 50) {
            st.centralBank.inflationPct = +(clamp(finiteNum(st.centralBank.inflationPct, 2.5) + foodExcess * 0.12, 0.2, 120)).toFixed(2);
          }
        });
      }
    }

    // Company AI: R&D, Defense Contracts, Exports & Expansion (capitalB owned by V2.7.0 Entrepreneur Lifecycle)
    (world.companies || []).forEach((co) => {
      const st = world.states[co.stateId];
      if (!st || st.isExiled) return;
      const homeCity = co.cityId ? world.cities[co.cityId] : null;
      const cityIntact = !homeCity || (homeCity.stateId === st.id && !homeCity.isFrontline);

      if (!cityIntact) {
        co.productivity = Math.max(45, (co.productivity || 80) - 2);
        co.solvency = Math.max(20, (co.solvency || 85) - 3);
        return;
      }

      // Company fulfills state defense/industrial production contract
      const stateCamps = campsBySt[st.id] || [];
      const targetNode = stateCamps[0] || homeCity;
      if (targetNode && targetNode.equipment) {
        const spec = findEquipmentSpec(co.specialty);
        if (spec) {
          const cat = spec.categoryKey;
          const batch = cat === 'ships' ? (rng.chance(0.25) ? 1 : 0) : cat === 'aircraft' ? 2 : 5;
          if (batch > 0 && targetNode.equipment[cat]) {
            targetNode.equipment[cat][co.specialty] = (targetNode.equipment[cat][co.specialty] || 0) + batch;
          }
        }
        const isIndustrial = ['Defense', 'Aerospace', 'Automotive', 'Heavy_Industry', 'Machinery', 'Steel', 'Shipbuilding', 'Manufacturing', 'defense', 'energy'].some((k) => String(co.sector || '').includes(k));
        if (isIndustrial && targetNode.supplies) {
          const addParts = Math.min(120, Math.max(10, Math.round((co.capitalB || 10) * 1.5)));
          targetNode.supplies.spareParts = Math.min(5000, (targetNode.supplies.spareParts || 500) + addParts);
        }
      }

      // Export revenue discounted by sanctions/blockade (no $5B capitalB floor teleport!)
      const activeSanc = (world.tradeWarV230?.measures || []).filter((m) => m && m.targetId === st.id && m.status === 'ACTIVE');
      const sanctionWeight = activeSanc.reduce((acc, m) => acc + (m.level || 1), 0);
      const exportMult = clamp(1 - sanctionWeight * 0.08 - (st.strategicResources?.blockadedBy ? 0.35 : 0), 0.15, 1.0);
      co.exportRevenueB = rnd1(Math.max(0.02, (co.capitalB || 1) * 0.14 * exportMult));
      st.treasuryB = rnd1(finiteNum(st.treasuryB, 0) + co.exportRevenueB * 0.025);
      if (rng.chance(0.18)) {
        co.rndLevel = clamp((co.rndLevel || 80) + 1, 50, 99);
        st.researchPoints = Math.min(999, (st.researchPoints || 0) + 2);
      }
    });
  }

  // 3. City AI Governance Cycle (Section 69: Major cities make decisions; secondary cities use abstraction)
  function runCityGovernanceCycle(world, rng) {
    const cities = Object.values(world.cities);
    const econSumBySt = {};
    const econCntBySt = {};
    for (let i = 0; i < cities.length; i++) {
      const c = cities[i];
      const st = world.states[c.stateId];
      if (!st || st.isExiled || c.isOccupied || c.isFrontline) continue;
      if (c.tier <= 2) {
        // Tier 1 & Tier 2 City AI
        const govRaw = c.governorId ? world.npcs[c.governorId] : null;
        const gov = (govRaw && govRaw.alive && !govRaw.retired && govRaw.stateId === c.stateId && !((govRaw.imprisonedUntilTick || 0) > (world.tick || 0))) ? govRaw : null;
        const govSkill = gov ? (((gov.knowledge?.administration ?? gov.administrativeAbility ?? 60) + (gov.knowledge?.economics ?? 60)) / 200) : 0.7;
        c.projectProgress = (c.projectProgress || 40) + Math.round(6 * govSkill);
        if (c.projectProgress >= 100) {
          c.projectProgress = 15;
          if (c.infrastructure < c.economy) {
            c.infrastructure = clamp(rnd1(c.infrastructure + 1.2), 30, 99);
            c.activeProject = `ยกระดับโครงข่ายคมนาคมและโลจิสติกส์ (${c.archetype})`;
          } else {
            c.economy = clamp(rnd1(c.economy + 1.1), 30, 99);
            c.activeProject = `ขยายเขตอุตสาหกรรมและนวัตกรรม (${c.archetype})`;
          }
          const focus = c.regionalPolitics?.regionalParliament?.localPolicyFocus;
          if (focus && st.stability >= 35 && (st.treasuryB || 0) >= 10) {
            if (focus === 'INFRASTRUCTURE_BOOM') {
              c.infrastructure = clamp(rnd1(c.infrastructure + 0.5), 30, 99);
              st.treasuryB = rnd1(Math.max(0, st.treasuryB - 0.3));
            } else if (focus === 'WELFARE_POPULISM') {
              c.unrest = Math.max(0, rnd1((c.unrest || 15) - 1.2));
              if (c.regionalPolitics?.regionalParliament) {
                c.regionalPolitics.regionalParliament.localSupportPct = clamp((c.regionalPolitics.regionalParliament.localSupportPct || 65) + 1, 20, 98);
              }
            } else if (focus === 'GARRISON_SECURITY') {
              c.safety = clamp(rnd1((c.safety || 75) + 0.8), 10, 100);
            } else if (focus === 'TECH_FREE_ZONE') {
              c.economy = clamp(rnd1(c.economy + 0.5), 30, 99);
            } else if (focus === 'REGIONAL_AUTONOMY' && c.regionalPolitics?.regionalParliament) {
              c.regionalPolitics.regionalParliament.autonomyDemandPct = clamp((c.regionalPolitics.regionalParliament.autonomyDemandPct || 30) + 0.8, 10, 95);
            }
          }
        }
      } else {
        // Tier 3 & Tier 4 Regional Abstraction
        if (st.stability >= 75 && !c.isOccupied) {
          c.infrastructure = clamp(rnd1(c.infrastructure + 0.2), 30, 96);
          c.economy = clamp(rnd1(c.economy + 0.2), 30, 96);
        }
      }
      if (!c.isOccupied && !c.isFrontline && (c.unrest || 20) < 35 && (c.safety || 75) > 65) {
        c.popM = +((c.popM || 1) * 1.0002).toFixed(4);
      }
      c.economicOutput = +(Math.max(0.5, (c.popM || 1.5) * (c.economy || 60) * 0.22)).toFixed(1);
      econSumBySt[st.id] = (econSumBySt[st.id] || 0) + (c.economy || 65);
      econCntBySt[st.id] = (econCntBySt[st.id] || 0) + 1;
    }
    for (const sid in econSumBySt) {
      const st = world.states[sid];
      if (!st) continue;
      const avgEcon = econSumBySt[sid] / Math.max(1, econCntBySt[sid]);
      st._cityEconomyDeltaMod = clamp((avgEcon - 70) * 0.00004, -0.0015, 0.0015);
    }
  }

  // 4. Military Readiness, Base Network Capacities & Logistics Interdiction (Sections 31-41)
  function runMilitaryReadinessAndBaseLogisticsCycle(world, rng) {
    const campsBySt = {};
    Object.values(world.camps).forEach((cp) => { if (cp && cp.stateId) (campsBySt[cp.stateId] = campsBySt[cp.stateId] || []).push(cp); });
    Object.values(world.states).forEach((st) => {
      if (st.isExiled) return;
      if (!st.militaryReadiness) ensureStateDeepProfileV170(world, st);
      const camps = campsBySt[st.id] || [];
      if (camps.length === 0) return;

      let totFuel = 0, totAmmo = 0, totParts = 0, totTroops = 0;
      camps.forEach((cp) => {
        if (!cp.baseCategory) ensureCampDeepProfileV170(world, cp);
        totFuel += cp.supplies?.fuel || 0;
        totAmmo += cp.supplies?.ammo || 0;
        totParts += cp.supplies?.spareParts || 0;
        totTroops += cp.troops || 0;

        // Enforce Airbase aircraft capacity limit (Section 39)
        if (cp.type === 'airbase' && cp.equipment && cp.equipment.aircraft) {
          const curAc = sumCategory(cp.equipment, 'aircraft');
          if (curAc > cp.aircraftCapacity) {
            // Overflow aircraft transferred to secondary airbase or reserve
            const otherAb = camps.find((o) => o.id !== cp.id && o.type === 'airbase' && sumCategory(o.equipment, 'aircraft') < o.aircraftCapacity);
            if (otherAb) {
              const mKey = Object.keys(cp.equipment.aircraft).find((k) => cp.equipment.aircraft[k] > 4);
              if (mKey) {
                const moveN = Math.min(cp.equipment.aircraft[mKey] - 2, curAc - cp.aircraftCapacity);
                if (moveN > 0) {
                  cp.equipment.aircraft[mKey] -= moveN;
                  otherAb.equipment.aircraft[mKey] = (otherAb.equipment.aircraft[mKey] || 0) + moveN;
                }
              }
            }
          }
        }

        // City <-> Base Factory/Port Supply Chain replenishment (Section 36 & 41)
        const linkedCity = cp.linkedCityId ? world.cities[cp.linkedCityId] : null;
        if (linkedCity && linkedCity.stateId === st.id && !linkedCity.isOccupied) {
          const logBudgetMult = clamp(0.75 + finiteNum(st.budgetAllocation?.logistics, 0.20) * 1.4, 0.80, 1.35);
          const routeEff = ((linkedCity.rail || 3) * 0.1 + (linkedCity.roadConnectivity || 80) * 0.008) * (1 - (st.logisticsInterdictionPct || 0) / 100) * logBudgetMult;
          const addFuel = Math.round(45 * routeEff);
          const addAmmo = Math.round(40 * routeEff);
          cp.supplies.fuel = Math.min(cp.fuelStorage || 5000, finiteNum(cp.supplies.fuel, 0) + addFuel);
          cp.supplies.ammo = Math.min(cp.weaponsStorage || 4500, finiteNum(cp.supplies.ammo, 0) + addAmmo);
        }
        recomputeBaseCapacityPenalty(cp);
      });
      Object.values(world.militaryUnits || {}).forEach((u) => {
        if (!u || u.stateId !== st.id) return;
        const cp = u.campId ? world.camps[u.campId] : camps[0];
        if (cp && cp.supplies) {
          u.fuel = clamp(Math.round((finiteNum(cp.supplies.fuel, 0) / 2200) * 100), 0, 100);
          u.ammunition = clamp(Math.round((finiteNum(cp.supplies.ammo, 0) / 2000) * 100), 0, 100);
          u.supply = clamp(Math.round((u.fuel + u.ammunition) * 0.5), 0, 100);
        }
        if (typeof recalculateUnitCombatPowerV200 === 'function') {
          recalculateUnitCombatPowerV200(world, u);
        }
      });

      const avgFuel = totFuel / camps.length;
      const avgAmmo = totAmmo / camps.length;
      const avgParts = totParts / camps.length;
      const mr = st.militaryReadiness;
      const supCmd = st.positions.SUPREME_COMMANDER ? world.npcs[st.positions.SUPREME_COMMANDER] : null;

      mr.fuel = clamp(Math.round((avgFuel / 2200) * 100), 15, 100);
      mr.ammunition = clamp(Math.round((avgAmmo / 2000) * 100), 15, 100);
      mr.spareParts = clamp(Math.round((avgParts / 900) * 100), 20, 100);
      mr.maintenance = clamp(Math.round(mr.spareParts * 0.6 + (st.industrialSectors?.militaryIndustry || 75) * 0.4), 25, 100);
      mr.equipmentReadiness = clamp(Math.round((mr.maintenance * 0.55) + (mr.fuel * 0.25) + (mr.ammunition * 0.20)), 20, 100);
      mr.personnelReadiness = clamp(Math.round(85 - (st.warExhaustion || 0) * 0.25), 35, 100);
      mr.training = clamp(Math.round((st.educationIndex || 80) * 0.5 + (st.budgetAllocation?.military || 0.28) * 140), 40, 99);
      mr.morale = clamp(Math.round((st.stability * 0.45) + (st.informationOps?.warSupport || 55) * 0.35 + 20 - (st.warExhaustion || 0) * 0.3), 25, 100);
      mr.commandQuality = supCmd ? clamp(Math.round((supCmd.knowledge.military * 0.5) + (supCmd.leadership || 75) * 0.3 + (supCmd.planning || 75) * 0.2), 40, 99) : 75;
      mr.intelligence = clamp(Math.round(72 + (st.spaceProgram?.intelBonusPct || 8) + (st.nuclear?.cyberPower || 70) * 0.15), 35, 99);
      mr.communications = clamp(Math.round(78 + ((st.spaceProgram?.commsSatellites || 2) * 1.1) - (st.logisticsInterdictionPct || 0) * 0.4), 25, 99);
      mr.logisticsCapacity = clamp(Math.round(92 - (st.logisticsBurden || 10) * 0.45 - (st.logisticsInterdictionPct || 0) * 0.5), 25, 99);
      mr.overallScore = Math.round(
        (mr.personnelReadiness + mr.equipmentReadiness + mr.training + mr.morale + mr.ammunition + mr.fuel + mr.maintenance + mr.commandQuality + mr.logisticsCapacity) / 9
      );

      // Slowly heal temporary interdiction damage
      if (st.logisticsInterdictionPct > 0) {
        st.logisticsInterdictionPct = Math.max(0, st.logisticsInterdictionPct - 4);
      }
    });
  }

  // Logistics Interdiction Operation (Section 37: Air attack, Naval blockade, Port/Rail/Bridge destruction, Cyber disruption, Sabotage)
  function executeLogisticsInterdiction(world, attackerStateId, targetStateId, method = 'air_interdiction') {
    if (attackerStateId === targetStateId) return { ok: false, reason: 'ไม่สามารถตัดสายส่งกำลังบำรุงประเทศตนเองได้' };
    const atk = world.states[attackerStateId];
    const def = world.states[targetStateId];
    if (!atk || !def) return { ok: false, reason: 'ไม่พบรัฐผู้โจมตีหรือเป้าหมาย' };
    ensureStateDeepProfileV170(world, def);

    const methodLabels = {
      air_interdiction: 'การโจมตีทางอากาศตัดเส้นทางรถไฟและสะพานส่งกำลังบำรุง',
      naval_blockade: 'การปิดล้อมท่าเรือและเส้นทางลำเลียงทางทะเล',
      cyber_disruption: 'การโจมตีไซเบอร์ป่วนระบบควบคุมคลังยุทธปัจจัย',
      sabotage: 'หน่วยรบพิเศษวินาศกรรมคลังเชื้อเพลิงและชุมทางขนส่ง'
    };
    const label = methodLabels[method] || methodLabels.air_interdiction;
    const hitPct = method === 'air_interdiction' ? 18 : method === 'naval_blockade' ? 16 : 14;
    def.logisticsInterdictionPct = clamp((def.logisticsInterdictionPct || 0) + hitPct, 0, 65);

    const defCamps = Object.values(world.camps).filter((c) => c.stateId === def.id);
    defCamps.forEach((cp) => {
      if (!cp.supplies) return;
      cp.supplies.fuel = Math.max(0, Math.round(finiteNum(cp.supplies.fuel, 0) * 0.88));
      cp.supplies.ammo = Math.max(0, Math.round(finiteNum(cp.supplies.ammo, 0) * 0.90));
      cp.daysOfSupply = Math.max(0, (cp.daysOfSupply || 0) - 4);
    });

    const narrative = `💥🚂 [ปฏิบัติการตัดสายส่งกำลังบำรุง — Logistics Interdiction] ${atk.name} เปิดปฏิบัติการ${label}ต่อ ${def.name} ส่งผลให้ประสิทธิภาพสายส่งกำลังบำรุงของ ${def.shortName} ลดลง -${hitPct}% และคลังเชื้อเพลิง/กระสุนแนวหน้าลดฮวบ!`;
    addChronicle(world, 'MILITARY', narrative, atk.id);
    return { ok: true, interdictionPct: def.logisticsInterdictionPct, narrative };
  }

  // 5. War Objectives & War Escalation Ladder (Sections 33, 34, 35)
  const WAR_ESCALATION_LEVELS = [
    'Border Incident (ปะทะชายแดน)',
    'Limited Conflict (ความขัดแย้งจำกัดขอบเขต)',
    'Regional War (สงครามระดับภูมิภาค)',
    'Major War (สงครามเต็มรูปแบบ)',
    'Total War (มหาสงครามเบ็ดเสร็จ)'
  ];
  const WAR_OBJECTIVE_TYPES = [
    'Capture Strategic City (ยึดเมืองยุทธศาสตร์)',
    'Capture Port & Sea Lane (ยึดเมืองท่าและทางออกทะเล)',
    'Capture Resource Region (ยึดแหล่งทรัพยากรและพลังงาน)',
    'Destroy Military Capability (ทำลายศักยภาพทางทหาร)',
    'Capture Capital (ยึดครองเมืองหลวง)',
    'Force Peace & Reparations (บีบให้ลงนามสงบศึก)',
    'Regime Change (เปลี่ยนขั้วรัฐบาล)',
    'Defensive War (สงครามป้องกันอธิปไตย)'
  ];

  function ensureWarEscalationAndObjectives(world, war) {
    if (!war) return;
    const stA = world.states[war.attackerId];
    const stB = world.states[war.defenderId];
    if (war.escalationLevel === undefined) war.escalationLevel = 2; // Starts at Limited Conflict or Regional War
    war.escalationLabel = WAR_ESCALATION_LEVELS[clamp(war.escalationLevel - 1, 0, 4)];
    if (!war.strategicObjective) {
      if (stA && stA.policy === 'Naval Expansion') war.strategicObjective = WAR_OBJECTIVE_TYPES[1];
      else if (stA && stA.policy === 'Expansionist') war.strategicObjective = WAR_OBJECTIVE_TYPES[0];
      else war.strategicObjective = WAR_OBJECTIVE_TYPES[3];
    }
    const age = world.tick - (war.startTick || 0);
    const totalKia = ((war.casualtiesTotal?.[war.attackerId]?.kia || 0) + (war.casualtiesTotal?.[war.defenderId]?.kia || 0));
    const citiesCap = Object.values(war.citiesCaptured || {}).reduce((a, b) => a + b, 0);

    // Escalate or de-escalate based on war intensity & exhaustion
    let newLvl = war.escalationLevel;
    if (citiesCap >= 3 || totalKia > 25000) newLvl = Math.max(newLvl, 4);
    else if (citiesCap >= 1 || totalKia > 8000 || age > 90) newLvl = Math.max(newLvl, 3);
    if (stA && stB && stA.warExhaustion > 70 && stB.warExhaustion > 70 && newLvl > 2) {
      newLvl -= 1; // De-escalation as both sides exhaust reserves
    }
    if (newLvl !== war.escalationLevel) {
      war.escalationLevel = clamp(newLvl, 1, 5);
      war.escalationLabel = WAR_ESCALATION_LEVELS[war.escalationLevel - 1];
      war.intensity = war.escalationLevel >= 4 ? 'Total / High' : war.escalationLevel === 3 ? 'Regional Medium' : 'Limited';
    }
  }

  // 6. Space Satellite Launch & Information/Media Campaign Functions (Sections 44, 46)
  function launchSatelliteMission(world, stateId, satType = 'reconSatellites') {
    const st = world.states[stateId];
    if (!st || st.isExiled) return { ok: false, reason: 'ไม่พบรัฐ' };
    ensureStateDeepProfileV170(world, st);
    const costB = 12;
    if (st.treasuryB < costB) return { ok: false, reason: 'งบคงคลังไม่พอ ($12B)' };
    st.treasuryB = rnd1(st.treasuryB - costB);
    const sp = st.spaceProgram;
    const satKeyMap = { recon: 'reconSatellites', comms: 'commsSatellites', nav: 'navSatellites', weather: 'weatherSatellites', earlyWarning: 'earlyWarningSatellites' };
    const satKey = satKeyMap[satType] || satType;
    sp[satKey] = (sp[satKey] || 0) + 2;
    sp.intelBonusPct = clamp((sp.intelBonusPct || 8) + 2, 4, 35);
    sp.missileAccuracyBonusPct = clamp((sp.missileAccuracyBonusPct || 6) + 2, 2, 30);
    const narrative = `🛰️🚀 [ส่งดาวเทียมยุทธศาสตร์ขึ้นสู่วงโคจร] ${st.name} ส่งดาวเทียม (${satType}) เพิ่ม 2 ดวงเข้าสู่วงโคจรสำเร็จ ยกระดับข่าวกรองดาวเทียมเป็น +${sp.intelBonusPct}% และความแม่นยำขีปนาวุธเป็น +${sp.missileAccuracyBonusPct}%!`;
    addChronicle(world, 'MILITARY', narrative, st.id);
    return { ok: true, spaceProgram: sp, narrative };
  }

  function executeInformationCampaign(world, stateId, campaignType = 'propaganda') {
    const st = world.states[stateId];
    if (!st || st.isExiled) return { ok: false, reason: 'ไม่พบรัฐ' };
    ensureStateDeepProfileV170(world, st);
    const costB = 6;
    if (st.treasuryB < costB) return { ok: false, reason: 'งบคงคลังไม่พอ ($6B)' };
    st.treasuryB = rnd1(st.treasuryB - costB);
    const info = st.informationOps;
    info.lastCampaignTick = world.tick;
    if (campaignType === 'propaganda') {
      info.warSupport = clamp((info.warSupport || 55) + 8, 10, 98);
      st.approval = rnd1(clamp(st.approval + 3, 10, 98));
      info.lastCampaignType = 'แคมเปญปลุกใจรักชาติและสนับสนุนกองทัพ (National Propaganda)';
    } else if (campaignType === 'diplomatic_pr') {
      info.diplomaticReputation = clamp((info.diplomaticReputation || 70) + 6, 15, 99);
      info.lastCampaignType = 'การทูตสาธารณะและยกระดับภาพลักษณ์ระหว่างประเทศ (Reputation Management)';
    } else {
      st.stability = rnd1(clamp(st.stability + 3.5, 10, 98));
      info.lastCampaignType = 'แถลงการณ์รัฐบาลสร้างความเชื่อมั่นประชาชน (Press Conference)';
    }
    const narrative = `📺📢 [ปฏิบัติการข่าวสารและสื่อมวลชน] รัฐบาล ${st.name} ดำเนิน "${info.lastCampaignType}" ส่งผลให้ความนิยมเป็น ${st.approval}% เสถียรภาพ ${st.stability}% และแรงสนับสนุนยามสงคราม ${info.warSupport}%`;
    addChronicle(world, 'POLITICAL', narrative, st.id);
    return { ok: true, info, narrative };
  }

  // 7. Conditional Dynamic Events & Global Crises (Sections 47 & 73)
  function runDynamicEventsCycleV170(world, rng) {
    // Only trigger when prerequisites & probabilities align
    const liveStates = Object.values(world.states).filter((s) => !s.isExiled);
    if (liveStates.length === 0) return;

    // A. Global Crisis Check (every 180 ticks on t%45===25 schedule)
    if ((world.tick - 25) % 180 === 0 && rng.chance(0.18)) {
      const activeWarsCount = (world.wars || []).filter((w) => w.status === 'War').length;
      const gm = world.globalMarket || (world.globalMarket = { oilPriceIndex: 100, chipSupplyIndex: 100, foodPriceIndex: 100 });
      if (activeWarsCount >= 2) {
        gm.oilPriceIndex = clamp(gm.oilPriceIndex + 18, 70, 180);
        gm.activeGlobalCrisis = 'วิกฤตราคาน้ำมันและห่วงโซ่อุปทานโลกจากสงครามภูมิภาค';
        addChronicle(world, 'ECONOMIC', `🌍🛢️ [วิกฤตพลังงานโลก] สงครามที่ขยายตัวทำให้ดัชนีราคาน้ำมันโลกพุ่งสู่ ${gm.oilPriceIndex} จุด รัฐผู้ส่งออกพลังงานมีรายได้เพิ่ม ขณะที่รัฐผู้นำเข้าเผชิญแรงกดดันเงินเฟ้อ!`, null);
      } else {
        gm.oilPriceIndex = Math.round(gm.oilPriceIndex * 0.85 + 15);
        gm.activeGlobalCrisis = null;
      }
    }

    // B. State-Level Conditional Events (Political, Economic, Military, International, Natural)
    if (!rng.chance(0.32)) return;
    const st = rng.pick(liveStates);
    if (!st) return;
    ensureStateDeepProfileV170(world, st);
    const city = rng.pick(stateCities(world, st.id));

    if (st.politicalPressures && st.politicalPressures.corruptionPressure > 52 && rng.chance(0.35)) {
      st.approval = rnd1(clamp(st.approval - 3.5, 10, 98));
      addChronicle(world, 'POLITICAL', `⚖️📰 [ข่าวอื้อฉาวทางการเมือง] สื่อมวลชนเปิดโปงคดีทุจริตการจัดซื้อจัดจ้างใน ${st.name} ส่งผลให้คะแนนนิยมรัฐบาลลดลงเหลือ ${st.approval}%`, st.id);
    } else if (st.industrialSectors && st.industrialSectors.semiconductor >= 82 && rng.chance(0.35)) {
      st.gdpB = rnd1(st.gdpB * 1.008);
      st.researchPoints = (st.researchPoints || 0) + 12;
      addChronicle(world, 'ECONOMIC', `📟✨ [การขยายตัวอุตสาหกรรมเซมิคอนดักเตอร์และ AI] นิคมเทคโนโลยีที่ ${city ? city.name : st.name} เปิดสายการผลิตชิปรุ่นใหม่ ดัน GDP ของ ${st.shortName} สู่ $${st.gdpB}B`, st.id, city ? { cityId: city.id } : {});
    } else {
      // Joint Military Exercise with Ally or Trade Partner
      const partnerId = (st.tradePartners || []).find((p) => world.states[p] && !world.states[p].isExiled && relOf(world, st.id, p).status !== 'War');
      if (partnerId && world.states[partnerId]) {
        const partner = world.states[partnerId];
        relOf(world, st.id, partnerId).score = clamp(relOf(world, st.id, partnerId).score + 2, 0, 100);
        relOf(world, partnerId, st.id).score = relOf(world, st.id, partnerId).score;
        addChronicle(world, 'MILITARY', `🎖️🤝 [การซ้อมรบร่วมและข้อตกลงยุทธศาสตร์] กองทัพ ${st.name} และ ${partner.name} จัดการฝึกผสมทางทหารและยกระดับความมั่นคงห่วงโซ่อุปทานร่วมกัน`, st.id);
      }
    }
  }

  // 8. Chronicle Compression & History Bucketing (Section 77: Prevent RAM growth over 100 years)
  function compressWorldHistoryAndChronicle(world) {
    if (!world.chronicleArchives) world.chronicleArchives = [];
    if (world.chronicle && world.chronicle.length > 420) {
      const overflow = world.chronicle.splice(360);
      const majorCount = overflow.filter((e) => ['WAR', 'BATTLE', 'OCCUPATION', 'COUP', 'FOUNDATION', 'DIGEST'].includes(e.category)).length;
      if (overflow.length > 0) {
        world.chronicleArchives.unshift({
          year: world.year,
          tick: world.tick,
          eventsCompressed: overflow.length,
          majorEventsCount: majorCount,
          summary: `แฟ้มจดหมายเหตุปี ${world.year} (รวบรวมเหตุการณ์ย่อย ${overflow.length} รายการ, เหตุการณ์ยุทธศาสตร์สำคัญ ${majorCount} รายการ)`
        });
        if (world.chronicleArchives.length > 50) world.chronicleArchives.length = 50;
      }
    }
    // PR-403: Ring-buffer bounds for long-horizon Heap & Save < 3 MB budget
    if (Array.isArray(world.actionLedgerV270) && world.actionLedgerV270.length > 260) {
      world.actionLedgerV270.length = 260;
    }
    if (world.scandalV240 && Array.isArray(world.scandalV240.archive) && world.scandalV240.archive.length > 45) {
      world.scandalV240.archive.length = 45;
    }
    if (world.summitV230 && world.summitV230.cooldowns && typeof world.summitV230.cooldowns === 'object') {
      const nowT = world.tick || 0;
      for (const ck of Object.keys(world.summitV230.cooldowns)) {
        if ((world.summitV230.cooldowns[ck] || 0) < nowT) delete world.summitV230.cooldowns[ck];
      }
    }
    if (world.npcs) {
      const npcsArr = Object.values(world.npcs);
      for (let i = 0; i < npcsArr.length; i++) {
        const n = npcsArr[i];
        if (!n) continue;
        if (Array.isArray(n.actionLogV270)) {
          const cap = n.tier <= 1 ? 8 : 3;
          if (n.actionLogV270.length > cap) n.actionLogV270.length = cap;
        }
        if (Array.isArray(n.memories) && n.memories.length > 8) {
          n.memories.length = 8;
        }
      }
    }
    if (world.legislationV230) {
      const leg = world.legislationV230;
      if (Array.isArray(leg.enactedLaws) && leg.enactedLaws.length > 60) leg.enactedLaws.length = 60;
      if (Array.isArray(leg.retaliations) && leg.retaliations.length > 40) leg.retaliations.length = 40;
      if (Array.isArray(leg.executivePolicies) && leg.executivePolicies.length > 50) leg.executivePolicies.length = 50;
    }
    if (world.states) {
      const stArr = Object.values(world.states);
      for (let i = 0; i < stArr.length; i++) {
        const st = stArr[i];
        if (!st || !st.legislationV230) continue;
        const sl = st.legislationV230;
        if (Array.isArray(sl.enactedLaws) && sl.enactedLaws.length > 12) sl.enactedLaws.length = 12;
        if (Array.isArray(sl.activePolicies) && sl.activePolicies.length > 10) sl.activePolicies.length = 10;
        if (Array.isArray(sl.recentRetaliations) && sl.recentRetaliations.length > 8) sl.recentRetaliations.length = 8;
      }
    }
    if (world.partyV260) {
      const pv = world.partyV260;
      if (Array.isArray(pv.elections) && pv.elections.length > 60) pv.elections.length = 60;
      if (Array.isArray(pv.archive) && pv.archive.length > 30) pv.archive.length = 30;
      if (Array.isArray(pv.bans) && pv.bans.length > 40) pv.bans.length = 40;
      if (Array.isArray(pv.coalitions) && pv.coalitions.length > 40) pv.coalitions.length = 40;
      if (Array.isArray(pv.interferences) && pv.interferences.length > 24) pv.interferences.length = 24;
    }
    if (world.battles && typeof world.battles === "object") {
      const bKeys = Object.keys(world.battles);
      if (bKeys.length > 120) {
        const concluded = [];
        for (let i = 0; i < bKeys.length; i++) {
          const bk = bKeys[i];
          const b = world.battles[bk];
          if (b && b.status && b.status !== "Active" && b.status !== "Ongoing") {
            concluded.push([bk, b.endTick || b.startTick || 0]);
          }
        }
        if (concluded.length > 80) {
          concluded.sort((a, b) => a[1] - b[1]);
          const dropCount = concluded.length - 80;
          for (let i = 0; i < dropCount; i++) delete world.battles[concluded[i][0]];
        }
      }
    }
    if (world.theaterCommands && typeof world.theaterCommands === "object") {
      const tcKeys = Object.keys(world.theaterCommands);
      if (tcKeys.length > 60) {
        const activeWarIds = new Set(Object.values(world.wars || {}).filter((w) => isActiveWar(w)).map((w) => w.id));
        const inactive = [];
        for (let i = 0; i < tcKeys.length; i++) {
          const tk = tcKeys[i];
          const tc = world.theaterCommands[tk];
          if (tc && tc.warId && !activeWarIds.has(tc.warId)) {
            inactive.push([tk, tc.createdTick || tc.updatedTick || 0]);
          }
        }
        if (inactive.length > 30) {
          inactive.sort((a, b) => a[1] - b[1]);
          const dropCount = inactive.length - 30;
          for (let i = 0; i < dropCount; i++) delete world.theaterCommands[inactive[i][0]];
        }
      }
    }
  }

  // 9. Data Integrity Validation & Self-Healing System (Sections 93, 94, 95)
  function validateAndHealWorld(world, rngInstance = null) {
    if (!world || !world.states) return { healedCount: 0 };
    const rng = rngInstance || new SeededRNG((world.seed || 2026) + world.tick);
    let healedCount = 0;
    const validStateIds = Object.keys(world.states);
    const fallbackStateId = validStateIds[0] || null;

    // 1. Validate Cities
    Object.values(world.cities).forEach((c) => {
      if (!world.states[c.stateId]) {
        c.stateId = world.states[c.originalOwnerId] ? c.originalOwnerId : fallbackStateId;
        healedCount++;
      }
      const gov = c.governorId ? world.npcs[c.governorId] : null;
      if (!gov || !gov.alive || gov.retired) {
        const cand = selectBestCandidateForRole(world, c.stateId, 'CITY_GOVERNOR', c.id, rng);
        if (cand) {
          promoteNPC(world, cand, 'CITY_GOVERNOR', c.id);
          c.governorId = cand.id;
          healedCount++;
        }
      }
    });

    // 2. Validate Military Camps
    Object.values(world.camps).forEach((cp) => {
      if (!world.states[cp.stateId]) {
        cp.stateId = fallbackStateId;
        healedCount++;
      }
      const cmd = cp.commanderId ? world.npcs[cp.commanderId] : null;
      if (!cmd || !cmd.alive || cmd.retired) {
        const cand = selectBestCandidateForRole(world, cp.stateId, 'BASE_COMMANDER', cp.id, rng);
        if (cand) {
          promoteNPC(world, cand, 'BASE_COMMANDER', cp.id);
          cp.commanderId = cand.id;
          healedCount++;
        }
      }
    });

    // 3. Validate Carriers
    Object.values(world.carriers).forEach((csg) => {
      if (!world.states[csg.stateId]) {
        csg.stateId = fallbackStateId;
        healedCount++;
      }
      const adm = csg.commanderId ? world.npcs[csg.commanderId] : null;
      if (!adm || !adm.alive || adm.retired) {
        const cand = selectBestCandidateForRole(world, csg.stateId, 'CARRIER_ADMIRAL', csg.id, rng);
        if (cand) {
          promoteNPC(world, cand, 'CARRIER_ADMIRAL', csg.id);
          csg.commanderId = cand.id;
          healedCount++;
        }
      }
    });

    // 4. Validate Companies
    (world.companies || []).forEach((co) => {
      if (!world.states[co.stateId]) {
        co.stateId = fallbackStateId;
        healedCount++;
      }
      const ceo = co.ceoId ? world.npcs[co.ceoId] : null;
      if (!ceo || !ceo.alive || ceo.retired) {
        const cand = selectBestCandidateForRole(world, co.stateId, 'CEO_DIRECTOR', co.id, rng);
        if (cand) {
          promoteNPC(world, cand, 'CEO_DIRECTOR', co.id);
          co.ceoId = cand.id;
          healedCount++;
        }
      }
    });

    // 5. Validate State National Positions & Alliances
    Object.values(world.states).forEach((st) => {
      if (st.isExiled) return;
      ['HEAD_OF_STATE', 'DEFENSE_MINISTER', 'SUPREME_COMMANDER', 'LOGISTICS_CHIEF', 'FINANCE_MINISTER'].forEach((posKey) => {
        const cur = st.positions[posKey] ? world.npcs[st.positions[posKey]] : null;
        if (!cur || !cur.alive || cur.retired) {
          const cand = selectBestCandidateForRole(world, st.id, posKey, null, rng);
          if (cand) {
            promoteNPC(world, cand, posKey);
            st.positions[posKey] = cand.id;
            healedCount++;
          }
        }
      });
    });

    (world.alliances || []).forEach((al) => {
      al.members = (al.members || []).filter((m) => !!world.states[m]);
    });

    if (world.partyV260 && world.partyV260.parties) {
      const orphanPartyIds = new Set();
      Object.values(world.partyV260.parties).forEach((p) => {
        if (p && p.status !== 'DISSOLVED' && !world.states[p.stateId]) {
          p.status = 'DISSOLVED';
          p.seats = 0;
          p.dissolvedTick = world.tick || 0;
          orphanPartyIds.add(p.id);
          healedCount++;
        }
      });
      if (Array.isArray(world.partyV260.coalitions)) {
        world.partyV260.coalitions = world.partyV260.coalitions.filter((c) => c && !!world.states[c.stateId]);
      }
      if (Array.isArray(world.partyV260.contests)) {
        world.partyV260.contests = world.partyV260.contests.filter((c) => c && !!world.states[c.stateId] && !orphanPartyIds.has(c.partyId));
      }
    }

    return { ok: true, healedCount };
  }

  // 10. Developer Diagnostics & Telemetry Helper (Section 103)
  function getDevDiagnostics(world) {
    if (!world) return {};
    const npcs = Object.values(world.npcs || {});
    const alive = npcs.filter((n) => n.alive);
    const byTier = { 4: 0, 3: 0, 2: 0, 1: 0, 0: 0 };
    alive.forEach((n) => { byTier[n.tier || 0] = (byTier[n.tier || 0] || 0) + 1; });
    const tickTimes = (world.metrics && world.metrics.tickTimesMs) || [];
    const avgTickMs = tickTimes.length > 0 ? +(tickTimes.reduce((a, b) => a + b, 0) / tickTimes.length).toFixed(2) : 0;
    const maxTickMs = tickTimes.length > 0 ? +Math.max(...tickTimes).toFixed(2) : 0;
    const dirtyStates = Object.values(world.states || {}).filter((s) => s.logisticsDirty || s.frontlineDirty || s.vacancyDirty).length;

    return {
      version: world.version || VERSION,
      year: world.year,
      tick: world.tick,
      statesCount: Object.keys(world.states || {}).length,
      citiesCount: Object.keys(world.cities || {}).length,
      campsCount: Object.keys(world.camps || {}).length,
      carriersCount: Object.keys(world.carriers || {}).length,
      shipsCount: Object.keys(world.ships || {}).length,
      armiesCount: Object.keys(world.armies || {}).length,
      unitsCount: Object.keys(world.militaryUnits || {}).length,
      companiesCount: (world.companies || []).length,
      alliancesCount: (world.alliances || []).length,
      researchInstitutesCount: Object.keys(world.researchInstitutes || {}).length,
      totalNpcRecords: npcs.length,
      aliveNpcsCount: alive.length,
      npcsByTier: byTier,
      activeWarsCount: (world.wars || []).filter((w) => w.status === 'War').length,
      activeConvoysCount: (world.convoys || []).length,
      avgTickMs,
      maxTickMs,
      totalDecisions: world.metrics?.totalDecisions || 0,
      logisticsCalls: world.metrics?.logisticsCognitionCalls || 0,
      dirtyStatesCount: dirtyStates,
      chronicleCount: (world.chronicle || []).length,
      chronicleArchivesCount: (world.chronicleArchives || []).length
    };
  }

  // =========================================================================
  // HOOK v1.7.0 INTO createInitialWorld, stepDay, migrateWorld & calculateStateCombatPotential
  // =========================================================================
  // [PR-401] Collapsed into unified pipeline/registry (resolveEntity V1.7)


  // [PR-401] Collapsed into unified pipeline/registry (getEntityBreadcrumbs V1.7)


  // [PR-401] Collapsed into unified pipeline/registry (searchAllEntities V1.7)


  const _origCreateInitialWorldV170 = createInitialWorld;
  createInitialWorld = function (seed = 202611717) {
    const world = _origCreateInitialWorldV170(seed);
    ensureWorldSystemsV170(world);
    return world;
  };

  const _origCalcPotentialV170 = calculateStateCombatPotential;
  calculateStateCombatPotential = function (world, stateId) {
    const p = _origCalcPotentialV170(world, stateId);
    const st = world.states[stateId];
    if (!st) return p;
    // Apply doctrine, readiness, fuel/ammo & space intelligence modifiers (Sections 31, 32, 44)
    const mr = st.militaryReadiness;
    const overallScore = mr && Number.isFinite(mr.overallScore) ? mr.overallScore : 80;
    const readinessMod = clamp(0.65 + (overallScore / 100) * 0.45, 0.45, 1.25);
    const doc = st.doctrineType || 'Combined Arms';
    const landDocMod = ['Mechanized', 'Offensive', 'Attritional'].includes(doc) ? 1.08 : 1.0;
    const airDocMod = ['Air Superiority', 'Missile-centric', 'Expeditionary'].includes(doc) ? 1.10 : 1.0;
    const navDocMod = ['Naval Power', 'Expeditionary'].includes(doc) ? 1.12 : 1.0;

    p.landPower = Math.round(p.landPower * readinessMod * landDocMod);
    p.airPower = Math.round(p.airPower * readinessMod * airDocMod);
    p.navalPower = Math.round(p.navalPower * readinessMod * navDocMod);
    p.totalPower = p.landPower + p.airPower + p.navalPower;
    p.readinessScore = overallScore;
    p.doctrineType = doc;
    return p;
  };

  // [PR-401] Collapsed into unified pipeline/registry (stepDay V1.7)


  // [PR-402] Collapsed into unified 3-stage migrateWorld (migrateWorld V1.7)




  // =========================================================================
  // PATCH 2.0.0 — MEGA INTEGRATION PATCH
  // A. NPC & Power Network 2.0 (Formal Power != Real Power, 24+ Attributes,
  //    6 Power Sources, 15 Relationship Types, Power Network Graph, Kingmakers,
  //    Emergent Power, Career & Succession, Non-Omniscient Epistemic State,
  //    Importance-Scored Memory, Role-Based Decision Engine, Tier 0-3 LOD)
  // B. Political Simulation 2.0 (Contextual State Factions, 13 Faction Metrics,
  //    9 Gov Stability Metrics, Authoritarian Underground & Over-Suppression
  //    Backfire, Democratic Coalitions & Elections, 12 Political Crises,
  //    Foreign Influence on Politics)
  // C. Military Warfare 2.0 (Strategic->Operational->Tactical, State-Scaled
  //    Hierarchy, 15 Unit Stats, Commander Effects, 11 War Objectives,
  //    Multi-Front Pressure/Momentum/Weather, Factory-to-Front Logistics,
  //    Base Capacity Limits, Air/Naval Roles, Fog of War & Military Intel Ops)
  // D. Diplomacy 2.0 & Intelligence/Covert Action 2.0 (7 Tiers, 9 Bilateral
  //    Dimensions, 17 Diplomatic Actions, Conditional Alliance Behavior,
  //    Proxy Wars, Spy Networks, 10 Covert Actions, Exposure & Fallout)
  // E. 5x5 Cross-System Matrix, Natural Anti-Snowball, Automatic Story
  //    Detection, 4 Deep Reports, Debug "Why?" Inspector, Player Edit Cascade
  // =========================================================================

  const FORMAL_POSITION_MAP_V200 = {
    HEAD_OF_STATE: 'President',
    PRIME_MINISTER: 'Prime Minister',
    DEFENSE_MINISTER: 'Minister',
    FINANCE_MINISTER: 'Minister',
    FOREIGN_MINISTER: 'Minister',
    INTERIOR_MINISTER: 'Minister',
    INDUSTRY_MINISTER: 'Minister',
    DEPUTY_MINISTER: 'Minister',
    SUPREME_COMMANDER: 'Chief of Staff',
    ARMY_CHIEF: 'General',
    NAVY_CHIEF: 'General',
    AIR_FORCE_CHIEF: 'General',
    THEATER_COMMANDER: 'General',
    ARMY_COMMANDER: 'General',
    CORPS_COMMANDER: 'General',
    DIVISION_COMMANDER: 'General',
    BRIGADE_COMMANDER: 'General',
    BATTALION_COMMANDER: 'General',
    FLEET_COMMANDER: 'General',
    SQUADRON_COMMANDER: 'General',
    CARRIER_ADMIRAL: 'General',
    BASE_COMMANDER: 'General',
    LOGISTICS_CHIEF: 'General',
    CITY_GOVERNOR: 'Governor',
    PARTY_LEADER: 'Party Leader',
    OPPOSITION_LEADER: 'Opposition Leader',
    INTELLIGENCE_CHIEF: 'Intelligence Chief',
    DIPLOMAT: 'Diplomat',
    MP_LEGISLATOR: 'Bureaucrat',
    POLITICAL_STRATEGIST: 'Bureaucrat',
    SENIOR_OFFICIAL: 'Bureaucrat',
    CEO_DIRECTOR: 'CEO',
    COMPANY_CHAIRMAN: 'Business Leader',
    CFO_EXECUTIVE: 'Business Leader',
    CTO_EXECUTIVE: 'Business Leader',
    JOURNALIST_MEDIA: 'Media Owner',
    CHIEF_SCIENTIST: 'Academic Leader',
    PROFESSOR_ACADEMIC: 'Academic Leader'
  };

  const RELATIONSHIP_TYPES_V200 = [
    'ally', 'friend', 'mentor', 'protege', 'rival', 'enemy',
    'subordinate', 'superior', 'businessPartner', 'politicalPartner',
    'militaryComrade', 'ideologicalAlly', 'family', 'suspectedEnemy', 'secretContact'
  ];

  const POLITICAL_CRISIS_TYPES_V200 = [
    'cabinet_crisis', 'coalition_collapse', 'vote_of_no_confidence', 'corruption_scandal',
    'military_intervention', 'mass_protest', 'regional_rebellion', 'leadership_challenge',
    'succession_crisis', 'party_split', 'emergency_government', 'constitutional_crisis'
  ];

  const WAR_OBJECTIVES_V200 = [
    { id: 'capture_territory', label: 'Capture Territory (ยึดครองพื้นที่ยุทธศาสตร์)' },
    { id: 'capture_city', label: 'Capture City (ยึดเมืองสำคัญ)' },
    { id: 'destroy_enemy_military', label: 'Destroy Enemy Military (ทำลายกำลังรบหลักของข้าศึก)' },
    { id: 'defend_territory', label: 'Defend Territory (ปกป้องอธิปไตยและแนวพรมแดน)' },
    { id: 'secure_border', label: 'Secure Border (สถาปนาแนวกันชนและพรมแดนมั่นคง)' },
    { id: 'blockade', label: 'Blockade (ปิดล้อมทางทะเลและเส้นทางพาณิชย์)' },
    { id: 'regime_change', label: 'Regime Change (โค่นล้มและเปลี่ยนขั้วรัฐบาล)' },
    { id: 'force_concession', label: 'Force Concession (บีบบังคับให้ยอมจำนนและเปิดสัมปทาน)' },
    { id: 'protect_ally', label: 'Protect Ally (คุ้มครองประเทศพันธมิตร)' },
    { id: 'limited_intervention', label: 'Limited Intervention (แทรกแซงทางทหารจำกัดขอบเขต)' },
    { id: 'punitive_operation', label: 'Punitive Operation (ปฏิบัติการตอบโต้เชิงลงโทษ)' }
  ];

  const DIPLOMATIC_LEVELS_V200 = [
    'hostile', 'tense', 'neutral', 'friendly', 'partner', 'strategic_partner', 'alliance'
  ];

  const DIPLOMATIC_ACTIONS_V200 = [
    'negotiate', 'warn', 'threaten', 'demand', 'offer_aid', 'offer_weapons',
    'military_exercise', 'intelligence_sharing', 'sanctions', 'embargo',
    'trade_agreement', 'defense_agreement', 'alliance', 'mediation',
    'peace_proposal', 'ceasefire', 'secret_agreement'
  ];

  const COVERT_ACTION_SPECS_V200 = {
    spy_network: { id: 'spy_network', label: 'วางเครือข่ายสายลับ (Build Spy Network)', costB: 4.5, duration: 25, baseSuccess: 0.76, baseDetect: 0.14, category: 'espionage' },
    informants: { id: 'informants', label: 'แทรกซึมและซื้อตัวผู้ให้ข่าว (Recruit Informants)', costB: 3.5, duration: 20, baseSuccess: 0.78, baseDetect: 0.12, category: 'espionage' },
    political_contacts: { id: 'political_contacts', label: 'ติดต่อลับนักการเมืองและแกนนำพรรค (Political Contacts)', costB: 5.5, duration: 30, baseSuccess: 0.70, baseDetect: 0.18, category: 'political' },
    military_contacts: { id: 'military_contacts', label: 'ติดต่อลับนายพลและผู้บังคับหน่วย (Military Contacts)', costB: 6.5, duration: 30, baseSuccess: 0.64, baseDetect: 0.22, category: 'military' },
    industrial_espionage: { id: 'industrial_espionage', label: 'จารกรรมเทคโนโลยีอุตสาหกรรมและชิป (Industrial Espionage)', costB: 7.0, duration: 35, baseSuccess: 0.66, baseDetect: 0.20, category: 'economic' },
    counterintelligence: { id: 'counterintelligence', label: 'ปฏิบัติการต่อต้านข่าวกรองและกวาดล้างสายลับ (Counterintelligence)', costB: 4.0, duration: 20, baseSuccess: 0.82, baseDetect: 0.05, category: 'defense' },
    influence_operation: { id: 'influence_operation', label: 'ปฏิบัติการจิตวิทยาและแทรกแซงสื่อ (Influence Operation)', costB: 5.0, duration: 25, baseSuccess: 0.72, baseDetect: 0.19, category: 'political' },
    covert_funding: { id: 'covert_funding', label: 'ส่งเงินทุนลับสนับสนุนฝ่ายค้าน/กลุ่มอิทธิพล (Covert Funding)', costB: 8.5, duration: 30, baseSuccess: 0.68, baseDetect: 0.24, category: 'proxy' },
    sabotage: { id: 'sabotage', label: 'วินาศกรรมคลังอาวุธและโครงข่ายส่งกำลัง (Covert Sabotage)', costB: 9.0, duration: 20, baseSuccess: 0.60, baseDetect: 0.28, category: 'military' },
    intelligence_sharing: { id: 'intelligence_sharing', label: 'แบ่งปันข่าวกรองยุทธศาสตร์ให้พันธมิตร (Intelligence Sharing)', costB: 2.5, duration: 15, baseSuccess: 0.90, baseDetect: 0.08, category: 'diplomatic' }
  };

  const MILITARY_INTEL_SPECS_V200 = {
    reconnaissance: { id: 'reconnaissance', label: 'ลาดตระเวนทางยุทธวิธีแนวหน้า (Tactical Reconnaissance)', costB: 1.8, timeDays: 5, baseSuccess: 0.82, detectRisk: 0.15, reliability: 76 },
    surveillance: { id: 'surveillance', label: 'เฝ้าตรวจการณ์ด้วยโดรนและเรดาร์ (ISR Surveillance)', costB: 2.5, timeDays: 7, baseSuccess: 0.85, detectRisk: 0.12, reliability: 82 },
    signals_intelligence: { id: 'signals_intelligence', label: 'ดักรับสัญญาณสื่อสารทางทหาร (SIGINT)', costB: 3.5, timeDays: 10, baseSuccess: 0.78, detectRisk: 0.08, reliability: 85 },
    human_intelligence: { id: 'human_intelligence', label: 'ข่าวกรองบุคคลในกองบัญชาการข้าศึก (HUMINT)', costB: 4.5, timeDays: 14, baseSuccess: 0.68, detectRisk: 0.24, reliability: 88 },
    satellite_intelligence: { id: 'satellite_intelligence', label: 'ถ่ายภาพดาวเทียมความละเอียดสูง (IMINT Satellite)', costB: 3.0, timeDays: 3, baseSuccess: 0.92, detectRisk: 0.03, reliability: 92 },
    counterintelligence: { id: 'counterintelligence', label: 'พรางกำลังรบและต่อต้านข่าวกรองสนามรบ (Battlefield Counter-Intel)', costB: 2.2, timeDays: 7, baseSuccess: 0.84, detectRisk: 0.05, reliability: 84 }
  };

  // -------------------------------------------------------------------------
  // 1. NPC & POWER NETWORK 2.0 (Formal Power != Real Power)
  // -------------------------------------------------------------------------
  function getFormalPositionCategory(npc) {
    if (!npc) return 'Bureaucrat';
    const mapped = FORMAL_POSITION_MAP_V200[npc.positionId];
    if (mapped) return typeof mapped === 'string' ? mapped : (mapped.formalPosition || 'Bureaucrat');
    if (npc.track === 'military') return npc.stage >= 5 ? 'General' : 'Junior Officer';
    if (npc.track === 'business') return npc.stage >= 6 ? 'CEO' : 'Business Leader';
    if (npc.track === 'political') return npc.stage >= 6 ? 'Minister' : 'Party Leader';
    return 'Bureaucrat';
  }

  function computeNPCSimTier(npc) {
    // Prompt Section 45:
    // Tier 0: Head of state / major generals / major CEOs / intelligence chiefs (Full detail)
    // Tier 1: Senior officials / commanders / important politicians (Medium detail)
    // Tier 2: Normal NPCs (Periodic update)
    // Tier 3: Background population / junior pool (Aggregate simulation)
    if (!npc) return 2;
    const topPositions = ['HEAD_OF_STATE', 'PRIME_MINISTER', 'SUPREME_COMMANDER', 'ARMY_CHIEF', 'NAVY_CHIEF', 'AIR_FORCE_CHIEF', 'INTELLIGENCE_CHIEF', 'CEO_DIRECTOR', 'COMPANY_CHAIRMAN'];
    if (topPositions.includes(npc.positionId) || npc.tier >= 4) return 0;
    if (npc.tier === 3 || npc.stage >= 5 || ['DEFENSE_MINISTER', 'FINANCE_MINISTER', 'FOREIGN_MINISTER', 'INTERIOR_MINISTER', 'PARTY_LEADER', 'OPPOSITION_LEADER', 'CITY_GOVERNOR', 'BASE_COMMANDER', 'CARRIER_ADMIRAL'].includes(npc.positionId)) return 1;
    if (npc.tier === 2 || npc.stage >= 3) return 2;
    return 3;
  }

  function ensureNPCPowerModelV200(world, npc) {
    if (!npc) return;
    const st = world.states[npc.stateId];
    npc.formalPosition = npc.formalPosition || getFormalPositionCategory(npc);
    npc.formalAuthority = npc.authority ?? 50;
    npc.simTier = computeNPCSimTier(npc);

    // Core abilities & traits (Section 3.1)
    if (npc.competence === undefined) {
      npc.competence = clamp(Math.round((npc.intelligence || 70) * 0.45 + (npc.meritScore || 65) * 0.35 + (npc.planning || 68) * 0.20), 25, 99);
    }
    if (npc.charisma === undefined) npc.charisma = 68;
    if (npc.strategicAbility === undefined) {
      npc.strategicAbility = clamp(Math.round((npc.planning || 70) * 0.5 + (npc.intelligence || 70) * 0.3 + (npc.knowledge?.military || 50) * 0.2), 25, 99);
    }
    if (npc.administrativeAbility === undefined) {
      npc.administrativeAbility = clamp(Math.round((npc.knowledge?.administration || 60) * 0.55 + (npc.adminTrack || 55) * 0.45), 20, 99);
    }
    if (npc.militaryAbility === undefined) {
      npc.militaryAbility = clamp(Math.round((npc.knowledge?.military || 50) * 0.5 + (npc.experience?.combatExp || 30) * 0.25 + (npc.leadership || 65) * 0.25), 15, 99);
    }
    if (npc.diplomaticAbility === undefined) {
      npc.diplomaticAbility = clamp(Math.round((npc.knowledge?.politics || 55) * 0.5 + (npc.charisma || 65) * 0.3 + (npc.intelligence || 70) * 0.2), 20, 99);
    }
    if (npc.intelligenceAbility === undefined) {
      npc.intelligenceAbility = clamp(Math.round((npc.intelligence || 70) * 0.5 + (npc.planning || 68) * 0.3 + (npc.positionId === 'INTELLIGENCE_CHIEF' ? 18 : 0)), 20, 99);
    }
    if (npc.ideology === undefined) npc.ideology = npc.politicalIdeology || 'Pragmatist';
    if (npc.corruptionRisk === undefined) {
      npc.corruptionRisk = clamp(Math.round(100 - (npc.integrity || 72) + (npc.ambition || 60) * 0.15), 5, 95);
    }
    if (npc.reputation === undefined) {
      npc.reputation = clamp(Math.round((npc.meritScore || 65) * 0.6 + (npc.charisma || 65) * 0.25 + (npc.victories || 0) * 6), 15, 99);
    }
    if (npc.legitimacy === undefined) {
      npc.legitimacy = clamp(Math.round((st ? st.stability : 75) * 0.5 + (npc.reputation || 65) * 0.3 + (npc.integrity || 70) * 0.2), 15, 99);
    }
    if (npc.fear === undefined) {
      npc.fear = clamp(npc.track === 'military' || npc.positionId === 'INTELLIGENCE_CHIEF' ? 45 : 22, 5, 98);
    }
    if (npc.trust === undefined) {
      npc.trust = clamp(Math.round((npc.loyalty || 70) * 0.5 + (npc.integrity || 70) * 0.3 + 15), 10, 98);
    }
    if (npc.victories === undefined) npc.victories = 0;
    if (npc.scandalsCount === undefined) npc.scandalsCount = 0;
    if (npc.officersLoyal === undefined) npc.officersLoyal = npc.track === 'military' ? clamp(Math.round((npc.leadership || 70) * 0.7 + (npc.reputation || 65) * 0.3), 20, 98) : 15;
    if (npc.troopsLoyal === undefined) npc.troopsLoyal = npc.track === 'military' ? clamp(Math.round((npc.charisma || 65) * 0.4 + (npc.militaryAbility || 65) * 0.6), 20, 98) : 12;

    // Upgrade Relationships to 2.0 format (Section 3.4)
    if (!Array.isArray(npc.relationships)) npc.relationships = [];
    for (let i = 0; i < npc.relationships.length; i++) {
      const r = npc.relationships[i];
      if (r.type === 'student') r.type = 'protege';
      if (r.type === 'political_partner') r.type = 'politicalPartner';
      if (r.type === 'business_partner') r.type = 'businessPartner';
      if (r.type === 'military_rival') r.type = 'rival';
      const isPos = (r.strength || 0) >= 0 && !['rival', 'enemy', 'suspectedEnemy'].includes(r.type);
      if (r.trust === undefined) r.trust = isPos ? clamp(55 + Math.round((r.strength || 50) * 0.35), 10, 98) : clamp(30 + Math.round((r.strength || -40) * 0.25), 5, 60);
      if (r.loyalty === undefined) r.loyalty = isPos ? clamp(50 + Math.round((r.strength || 50) * 0.4), 10, 98) : 15;
      if (r.reciprocity === undefined) r.reciprocity = isPos ? 72 : 25;
      if (r.lastInteraction === undefined) r.lastInteraction = world.tick || 0;
      if (!r.reason) r.reason = isPos ? 'ร่วมงานในสายบังคับบัญชาและอุดมการณ์สอดคล้องกัน' : 'แข่งขันชิงอำนาจและขัดแย้งเชิงนโยบาย';
      if (!Array.isArray(r.history)) r.history = [`[${world.year || 2026}] ${r.reason}`];
      if (r.hidden === undefined) r.hidden = r.type === 'secretContact' || r.type === 'suspectedEnemy';
      if (!r.visibility) r.visibility = r.hidden ? 'hidden' : 'public';
    }

    // Recompute derived power sources & realInfluence if dirty or missing
    if (npc.realInfluence === undefined || npc._powerDirty) {
      recalculateNPCPowerModel(world, npc);
    }
  }

  function recalculateNPCPowerModel(world, npc) {
    if (!npc) return;
    const st = world.states[npc.stateId];
    const formalAuth = npc.authority ?? 50;
    const isTopExec = npc.positionId === 'HEAD_OF_STATE' || npc.positionId === 'PRIME_MINISTER';
    const isMil = npc.track === 'military';
    const isBiz = npc.track === 'business';
    const isIntel = npc.positionId === 'INTELLIGENCE_CHIEF';

    // Faction & Coalition context in state
    const factions = (st && st.factions) || [];
    const myFac = factions.find((f) => f.leaderNpcId === npc.id || f.name === npc.faction || f.type === npc.faction) || factions[0];
    const facInfluence = myFac ? (myFac.power ?? myFac.influence ?? 25) : 22;
    const facCohesion = myFac ? (myFac.cohesion ?? 75) : 72;

    // State stability & support multipliers (Section 2.1: Formal Power != Real Power!)
    const milSupportForGov = st ? (st.militaryLoyalty ?? (100 - (st.politicalPressures?.militaryInfluence || 35) * 0.4)) : 75;
    const eliteSupportForGov = st ? (st.eliteSupport ?? st.politicalPressures?.eliteSupport ?? 72) : 72;
    const pubApproval = st ? (st.approval ?? 70) : 70;
    const burCompliance = st ? (st.bureaucraticCompliance ?? 78) : 78;

    // 1. Political Power Source
    let polPosScore = ['President', 'Prime Minister', 'Minister', 'Party Leader', 'Opposition Leader', 'Governor'].includes(npc.formalPosition) ? formalAuth : formalAuth * 0.45;
    if (isTopExec) {
      // If party is split, military disloyal, business elite withdraws, public angry, bureaucracy resists -> formal leader loses real political power!
      const supportPenalty =
        (facCohesion < 55 ? (55 - facCohesion) * 0.45 : 0) +
        (milSupportForGov < 55 ? (55 - milSupportForGov) * 0.35 : 0) +
        (eliteSupportForGov < 55 ? (55 - eliteSupportForGov) * 0.30 : 0) +
        (pubApproval < 50 ? (50 - pubApproval) * 0.35 : 0) +
        (burCompliance < 55 ? (55 - burCompliance) * 0.25 : 0);
      polPosScore = clamp(polPosScore - supportPenalty, 18, 99);
    }
    const partyScore = clamp(Math.round(facInfluence * 1.4 + (npc.politicalTrack || 50) * 0.35), 10, 98);
    const coalitionScore = st && st.democracyState ? (st.democracyState.coalitionStability || 70) : (st ? st.stability : 70);
    const pubSupScore = clamp(Math.round((isTopExec ? pubApproval : (npc.charisma || 65) * 0.55 + (npc.reputation || 65) * 0.45) + (npc.victories || 0) * 5 - (npc.scandalsCount || 0) * 12), 5, 99);

    const politicalSource = {
      position: Math.round(polPosScore),
      party: partyScore,
      parliament: Math.round(coalitionScore * 0.85),
      coalition: Math.round(coalitionScore),
      publicSupport: pubSupScore,
      total: clamp(Math.round(polPosScore * 0.35 + partyScore * 0.25 + coalitionScore * 0.15 + pubSupScore * 0.25), 5, 99)
    };

    // 2. Military Power Source (Section 2.1 & 3.3: Generals can accumulate high real power!)
    const hasCommand = isMil || !!(npc.assignedNodeId && (world.camps[npc.assignedNodeId] || world.carriers[npc.assignedNodeId] || world.armies?.[npc.assignedNodeId]));
    const cmdScore = isMil ? clamp(formalAuth + (hasCommand ? 12 : 0), 15, 99) : (npc.positionId === 'DEFENSE_MINISTER' ? 68 : 12);
    const troopsLoyal = clamp(npc.troopsLoyal || (isMil ? 72 : 15), 5, 99);
    const officersLoyal = clamp(npc.officersLoyal || (isMil ? 70 : 15), 5, 99);
    const milRep = clamp(Math.round((npc.reputation || 65) * (isMil ? 1.0 : 0.4) + (npc.victories || 0) * 8), 5, 99);
    const militarySource = {
      command: cmdScore,
      troopsLoyalty: troopsLoyal,
      militaryReputation: milRep,
      victories: npc.victories || 0,
      officerNetwork: officersLoyal,
      total: clamp(Math.round(cmdScore * 0.30 + troopsLoyal * 0.25 + milRep * 0.25 + officersLoyal * 0.20 + (npc.victories || 0) * 4), 5, 99)
    };

    // 3. Economic Power Source
    const ownedCompany = (isBiz || (npc.assignedNodeId && String(npc.assignedNodeId).startsWith('COMP_'))) ? (world.companies || []).find((c) => c.ceoId === npc.id || c.cfoId === npc.id || c.ctoId === npc.id || c.founderId === npc.id || c.ownerNpcId === npc.id || (Array.isArray(c.ownersV270) && c.ownersV270.some((o) => o && o.npcId === npc.id))) : null;
    const compScore = ownedCompany ? clamp(Math.round(45 + (ownedCompany.capitalB || 30) * 0.45 + (ownedCompany.contractsCount || 1) * 5), 25, 99) : (isBiz ? 58 : 15);
    const wealthScore = clamp(Math.round(Math.min(98, (npc.wealthM || 5) * 1.2 + (isBiz ? 30 : 10))), 10, 99);
    const economicSource = {
      companyOwnership: compScore,
      wealth: wealthScore,
      industrialControl: ownedCompany ? clamp(Math.round(compScore * 0.9), 20, 98) : (npc.positionId === 'INDUSTRY_MINISTER' || npc.positionId === 'FINANCE_MINISTER' ? 78 : 20),
      tradeNetwork: clamp(Math.round((npc.businessTrack || 40) * 0.75 + (ownedCompany ? 22 : 0)), 10, 98),
      resourceAccess: st ? clamp(Math.round(((st.resources12?.oil || 50) + (st.resources12?.semiconductors || 50)) * 0.35 * (isBiz || isTopExec ? 1.2 : 0.5)), 10, 95) : 35,
      total: clamp(Math.round(compScore * 0.35 + wealthScore * 0.25 + (npc.businessTrack || 40) * 0.40), 5, 99)
    };

    // 4. Bureaucratic Power Source
    const bureaucraticSource = {
      ministry: ['Minister', 'Prime Minister', 'President', 'Governor', 'Bureaucrat'].includes(npc.formalPosition) ? clamp(formalAuth, 25, 96) : 22,
      civilServiceNetwork: clamp(Math.round((npc.administrativeAbility || 60) * 0.65 + (npc.experience?.governanceExp || 30) * 0.35), 15, 98),
      institutionalLoyalty: st ? Math.round(burCompliance) : 75,
      total: clamp(Math.round((npc.administrativeAbility || 60) * 0.5 + (npc.adminTrack || 50) * 0.3 + (isTopExec ? burCompliance * 0.2 : 12)), 8, 98)
    };

    // 5. Social Power Source
    const socialSource = {
      media: npc.formalPosition === 'Media Owner' || npc.positionId === 'POLITICAL_STRATEGIST' ? 86 : clamp(Math.round((npc.charisma || 65) * 0.65), 15, 92),
      culturalInfluence: clamp(Math.round((npc.reputation || 60) * 0.6 + (npc.legitimacy || 65) * 0.4), 15, 95),
      academicInfluence: npc.formalPosition === 'Academic Leader' ? 88 : clamp(Math.round((npc.intelligence || 70) * 0.5), 15, 90),
      regionalInfluence: npc.formalPosition === 'Governor' ? 82 : 45,
      total: clamp(Math.round(pubSupScore * 0.45 + (npc.charisma || 65) * 0.35 + (npc.reputation || 65) * 0.20), 10, 98)
    };

    // 6. Intelligence Power Source
    const secretContactsCount = (npc.relationships || []).filter((r) => r.hidden || r.type === 'secretContact').length;
    const intelligenceSource = {
      intelNetwork: isIntel ? 92 : clamp(Math.round((npc.intelligenceAbility || 60) * 0.6 + secretContactsCount * 12), 10, 96),
      secretsHeld: clamp((isIntel ? 75 : 20) + secretContactsCount * 15, 5, 98),
      informants: isIntel ? 85 : clamp(15 + secretContactsCount * 14, 5, 95),
      classifiedAccess: isIntel || isTopExec || npc.positionId === 'SUPREME_COMMANDER' ? 90 : 25,
      total: clamp(Math.round((isIntel ? 88 : (npc.intelligenceAbility || 55) * 0.55) + secretContactsCount * 10), 8, 99)
    };

    // Network Power from relationships (Allies, Partners, Subordinates, Mentors)
    let relBonus = 0;
    const rels = npc.relationships || [];
    let aliveRelsCount = 0;
    for (let i = 0; i < rels.length; i++) {
      const r = rels[i];
      const other = world.npcs[r.targetId || r.targetNpcId];
      if (!other || !other.alive) continue;
      aliveRelsCount++;
      const otherAuth = other.authority || 50;
      if (['ally', 'friend', 'mentor', 'protege', 'politicalPartner', 'businessPartner', 'militaryComrade', 'ideologicalAlly'].includes(r.type)) {
        relBonus += (otherAuth * 0.08) * ((r.trust || 65) / 100);
      } else if (['rival', 'enemy', 'suspectedEnemy'].includes(r.type)) {
        relBonus -= (otherAuth * 0.04);
      }
    }
    const networkPower = clamp(Math.round(42 + relBonus + aliveRelsCount * 4), 10, 99);
    const factionPower = clamp(Math.round(facInfluence * 1.35 + (myFac && myFac.leaderNpcId === npc.id ? 22 : 8)), 10, 99);
    const institutionalControl = clamp(Math.round(
      (isTopExec ? burCompliance * 0.45 + milSupportForGov * 0.35 + coalitionScore * 0.20 : formalAuth * 0.6 + bureaucraticSource.total * 0.4)
    ), 10, 99);

    // Sync player manual override if set
    const manualPol = npc._manualPoliticalPower;
    const manualMil = npc._manualMilitaryInfluence;
    const manualEco = npc._manualEconomicInfluence;

    npc.politicalPower = manualPol !== undefined ? manualPol : politicalSource.total;
    npc.militaryInfluence = manualMil !== undefined ? manualMil : militarySource.total;
    npc.economicInfluence = manualEco !== undefined ? manualEco : economicSource.total;
    npc.bureaucraticInfluence = bureaucraticSource.total;
    npc.publicSupport = pubSupScore;
    npc.institutionalControl = institutionalControl;
    npc.factionPower = factionPower;
    npc.networkPower = networkPower;

    // Real Power / Influence synthesis (Section 2.1: Formal Power != Real Power)
    // A General with huge militaryInfluence + publicSupport + networkPower can surpass a weak Prime Minister!
    const topDomains = [npc.politicalPower, npc.militaryInfluence, npc.economicInfluence, npc.bureaucraticInfluence, intelligenceSource.total].sort((a, b) => b - a);
    let computedReal = Math.round(
      topDomains[0] * 0.42 +
      topDomains[1] * 0.22 +
      npc.networkPower * 0.14 +
      npc.factionPower * 0.12 +
      npc.publicSupport * 0.10
    );
    if (isTopExec && (milSupportForGov < 45 || coalitionScore < 40 || pubApproval < 38)) {
      computedReal = Math.min(computedReal, Math.round(formalAuth * 0.58));
    }
    if (isMil && (npc.victories >= 2 || (st && (st.politicalPressures?.militaryInfluence || 35) >= 65))) {
      computedReal = Math.min(99, computedReal + 10 + Math.min(14, (npc.victories || 0) * 4));
    }
    npc.realInfluence = npc._manualRealInfluence !== undefined ? npc._manualRealInfluence : clamp(computedReal, 8, 99);

    npc.powerSources = {
      political: politicalSource,
      military: militarySource,
      economic: economicSource,
      bureaucratic: bureaucraticSource,
      social: socialSource,
      intelligence: intelligenceSource
    };

    npc.powerModel = {
      formalPosition: npc.formalPosition,
      formalAuthority: formalAuth,
      realInfluence: npc.realInfluence,
      politicalPower: npc.politicalPower,
      militaryInfluence: npc.militaryInfluence,
      economicInfluence: npc.economicInfluence,
      bureaucraticInfluence: npc.bureaucraticInfluence,
      publicSupport: npc.publicSupport,
      institutionalControl: npc.institutionalControl,
      factionPower: npc.factionPower,
      networkPower: npc.networkPower,
      reputation: npc.reputation,
      legitimacy: npc.legitimacy,
      loyalty: npc.loyalty,
      fear: npc.fear,
      trust: npc.trust,
      ambition: npc.ambition,
      riskTolerance: npc.riskTolerance,
      ideology: npc.ideology,
      corruptionRisk: npc.corruptionRisk,
      competence: npc.competence,
      charisma: npc.charisma,
      strategicAbility: npc.strategicAbility,
      administrativeAbility: npc.administrativeAbility,
      militaryAbility: npc.militaryAbility,
      diplomaticAbility: npc.diplomaticAbility,
      intelligenceAbility: npc.intelligenceAbility
    };

    // Debug/Observer explanation ("Why does this NPC have this power?")
    const reasons = [];
    reasons.push(`ตำแหน่งทางการ: ${npc.formalPosition} (Formal Auth ${formalAuth}) vs อำนาจจริง (Real Power ${npc.realInfluence})`);
    if (npc.realInfluence > formalAuth + 8) {
      reasons.push(`⚡ มีอำนาจจริงสูงกว่าตำแหน่ง เพราะฐานอิทธิพล (${topDomains[0]}) เครือข่ายพันธมิตร (${npc.networkPower}) และความสำเร็จ/บารมี (${npc.reputation})`);
    } else if (npc.realInfluence < formalAuth - 8) {
      reasons.push(`⚠️ อำนาจจริงต่ำกว่าตำแหน่งทางการ เนื่องจากพรรค/กลุ่มการเมืองขาดเอกภาพ (${facCohesion}%) หรือกองทัพ/กลุ่มทุน/ประชาชนไม่หนุนหลังเต็มที่`);
    }
    if (ownedCompany) reasons.push(`🏭 กุมอำนาจเศรษฐกิจผ่านบริษัท ${ownedCompany.name} (ทุน $${ownedCompany.capitalB}B)`);
    if (npc.victories > 0) reasons.push(`🎖️ ชนะสมรภูมิรบ ${npc.victories} ครั้ง ส่งผลให้ทหารใต้บังคับบัญชาภักดี ${troopsLoyal}%`);
    npc.whyPowerBreakdown = reasons;
    npc._powerDirty = false;
  }

  // Power Network Graph per State (Section 3.5: Supporters, Opponents, Most Powerful, Kingmaker, Rival, Mediator/Broker, Institutional Control)
  function analyzeStatePowerNetwork(world, stateId, preFilteredNpcs = null) {
    const st = world.states[stateId];
    if (!st) return null;
    const stateNpcs = preFilteredNpcs || Object.values(world.npcs).filter((n) => n.alive && !n.retired && n.stateId === stateId);
    const headId0 = st.positions?.HEAD_OF_STATE;
    const cmdId0 = st.positions?.SUPREME_COMMANDER;
    if (headId0 && world.npcs[headId0]) world.npcs[headId0]._powerDirty = true;
    if (cmdId0 && world.npcs[cmdId0]) world.npcs[cmdId0]._powerDirty = true;
    for (let i = 0; i < stateNpcs.length; i++) {
      const n = stateNpcs[i];
      if (n.realInfluence === undefined || n._powerDirty || n._manualRealInfluence !== undefined) {
        recalculateNPCPowerModel(world, n);
      }
    }

    const sortedByReal = stateNpcs.slice().sort((a, b) => (b.realInfluence || 0) - (a.realInfluence || 0));
    const headId = st.positions?.HEAD_OF_STATE;
    const headNpc = headId ? world.npcs[headId] : sortedByReal[0];
    const mostPowerful = sortedByReal[0] || headNpc;

    // Kingmaker: Powerful figure outside Head of State whose networkPower + factionPower/militaryInfluence/economicInfluence can tip the balance
    const kingmakerCandidates = sortedByReal.filter((n) => !headNpc || n.id !== headNpc.id);
    const kingmaker = kingmakerCandidates.sort(
      (a, b) => ((b.realInfluence || 0) * 0.45 + (b.networkPower || 0) * 0.35 + (b.factionPower || 0) * 0.20) -
                ((a.realInfluence || 0) * 0.45 + (a.networkPower || 0) * 0.35 + (a.factionPower || 0) * 0.20)
    )[0] || null;

    // Primary Rival to Head of State
    const rival = kingmakerCandidates
      .filter((n) => (n.faction && headNpc && n.faction !== headNpc.faction) || (n.relationships || []).some((r) => r.targetId === headId && ['rival', 'enemy', 'suspectedEnemy'].includes(r.type)) || (n.ambition || 50) >= 72)
      .sort((a, b) => (b.realInfluence || 0) - (a.realInfluence || 0))[0] || kingmakerCandidates[1] || null;

    // Mediator / Broker between Factions: NPC with positive relationships across different factions
    let broker = null;
    let bestCrossLinks = -1;
    for (let i = 0; i < Math.min(25, sortedByReal.length); i++) {
      const cand = sortedByReal[i];
      const crossFactions = new Set();
      (cand.relationships || []).forEach((r) => {
        if ((r.strength || 0) > 0) {
          const t = world.npcs[r.targetId];
          if (t && t.faction && t.faction !== cand.faction) crossFactions.add(t.faction);
        }
      });
      const score = crossFactions.size * 25 + (cand.diplomaticAbility || 50) * 0.4 + (cand.networkPower || 50) * 0.4;
      if (score > bestCrossLinks) {
        bestCrossLinks = score;
        broker = cand;
      }
    }

    // Supporters & Opponents of Head of State
    const supportersOfLeader = [];
    const opponentsOfLeader = [];
    if (headNpc) {
      sortedByReal.slice(0, 30).forEach((n) => {
        if (n.id === headNpc.id) return;
        const relToHead = (n.relationships || []).find((r) => r.targetId === headNpc.id);
        if (relToHead && (relToHead.strength < 0 || ['rival', 'enemy', 'suspectedEnemy'].includes(relToHead.type))) {
          opponentsOfLeader.push(n.id);
        } else if (relToHead && relToHead.strength > 0) {
          supportersOfLeader.push(n.id);
        } else if (n.faction === headNpc.faction && (n.loyalty || 65) >= 55) {
          supportersOfLeader.push(n.id);
        } else if (n.faction !== headNpc.faction && (n.ambition || 50) >= 68) {
          opponentsOfLeader.push(n.id);
        }
      });
    }

    // Institutional Control Map
    const topMil = stateNpcs.filter((n) => n.track === 'military').sort((a, b) => (b.militaryInfluence || 0) - (a.militaryInfluence || 0))[0];
    const topEco = stateNpcs.filter((n) => n.track === 'business' || (n.economicInfluence || 0) >= 70).sort((a, b) => (b.economicInfluence || 0) - (a.economicInfluence || 0))[0];
    const topBur = stateNpcs.filter((n) => n.track === 'civilian' || n.track === 'political').sort((a, b) => (b.bureaucraticInfluence || 0) - (a.bureaucraticInfluence || 0))[0];
    const topIntel = (st.positions?.INTELLIGENCE_CHIEF && world.npcs[st.positions.INTELLIGENCE_CHIEF]) || stateNpcs.sort((a, b) => (b.intelligenceAbility || 0) - (a.intelligenceAbility || 0))[0];
    const topMedia = stateNpcs.find((n) => n.positionId === 'JOURNALIST_MEDIA' || n.positionId === 'POLITICAL_STRATEGIST') || sortedByReal[0];

    // Power Chains (Section 3.5)
    const stateCompanies = (world.companies || []).filter((c) => c.stateId === stateId);
    const foreignIntelOps = (world.intelligenceOps || []).filter((op) => op.targetStateId === stateId && op.active);

    const net = {
      stateId,
      headOfStateId: headNpc ? headNpc.id : null,
      headFormalPower: headNpc ? headNpc.formalAuthority : 0,
      headRealPower: headNpc ? headNpc.realInfluence : 0,
      mostPowerfulNpcId: mostPowerful ? mostPowerful.id : null,
      kingmakerNpcId: kingmaker ? kingmaker.id : null,
      topRivalNpcId: rival ? rival.id : null,
      brokerNpcId: broker ? broker.id : null,
      supportersOfLeader,
      opponentsOfLeader,
      institutionalControl: {
        executive: headNpc ? headNpc.id : null,
        military: topMil ? topMil.id : null,
        economy: topEco ? topEco.id : null,
        bureaucracy: topBur ? topBur.id : null,
        intelligence: topIntel ? topIntel.id : null,
        media: topMedia ? topMedia.id : null
      },
      powerChains: [
        {
          chainType: 'Political-Corporate-Media Chain',
          nodes: [
            headNpc ? `person:${headNpc.id}` : `state:${stateId}`,
            st.positions?.PRIME_MINISTER ? `person:${st.positions.PRIME_MINISTER}` : `government:${stateId}`,
            topEco ? `person:${topEco.id}` : null,
            stateCompanies[0] ? `company:${stateCompanies[0].id}` : null,
            topMedia ? `person:${topMedia.id}` : null
          ].filter(Boolean),
          summary: `${headNpc ? headNpc.name : st.shortName} ➔ พรรครัฐบาล ➔ ${topEco ? topEco.name : 'กลุ่มทุน'} ➔ ${stateCompanies[0] ? stateCompanies[0].name : 'อุตสาหกรรมแห่งชาติ'} ➔ สื่อมวลชน/มติมหาชน (${st.approval}%)`
        },
        {
          chainType: 'Command-Military-Unit Chain',
          nodes: [
            headNpc ? `person:${headNpc.id}` : `state:${stateId}`,
            topMil ? `person:${topMil.id}` : null,
            `army:ARMY_${stateId}_1`,
            `unit:UNIT_${stateId}_1`
          ].filter(Boolean),
          summary: `${headNpc ? headNpc.name : st.shortName} ➔ ผบ.กองทัพ (${topMil ? topMil.name : '-'}) ➔ กองทัพที่ 1 ➔ หน่วยกำลังรบหลัก (ความภักดีกองทัพ ${st.militaryLoyalty ?? 80}%)`
        },
        ...(foreignIntelOps.length > 0
          ? [{
              chainType: 'Cross-Border Intelligence-Opposition Chain',
              nodes: [
                `state:${foreignIntelOps[0].sponsorStateId}`,
                `intelop:${foreignIntelOps[0].id}`,
                rival ? `person:${rival.id}` : `state:${stateId}`
              ],
              summary: `รัฐบาล ${foreignIntelOps[0].sponsorStateId} ➔ ข่าวกรอง (${foreignIntelOps[0].label}) ➔ ${rival ? rival.name : 'เครือข่ายฝ่ายค้าน'} ➔ แรงกดดันทางการเมืองใน ${st.shortName}`
            }]
          : [])
      ]
    };

    if (!world.powerNetworks) world.powerNetworks = {};
    world.powerNetworks[stateId] = net;
    return net;
  }

  // Emergent Power when a General wins wars/battles (Section 3.6)
  function recordGeneralVictoryEmergence(world, cmdNpc, battle, war) {
    if (!cmdNpc || !cmdNpc.alive) return;
    const st = world.states[cmdNpc.stateId];
    if (!st) return;

    cmdNpc.victories = (cmdNpc.victories || 0) + 1;
    cmdNpc.reputation = clamp((cmdNpc.reputation || 65) + 5, 10, 99);
    cmdNpc.troopsLoyal = clamp((cmdNpc.troopsLoyal || 72) + 4, 10, 99);
    cmdNpc.officersLoyal = clamp((cmdNpc.officersLoyal || 70) + 4, 10, 99);
    cmdNpc._powerDirty = true;
    ensureNPCPowerModelV200(world, cmdNpc);
    recordNPCMemory20(cmdNpc, world.year, 'victory', `นำทัพคว้าชัยชนะใน ${battle ? battle.name : 'สมรภูมิสำคัญ'} (ชัยชนะสะสม ${cmdNpc.victories} ครั้ง)`, 85, null);

    // If general wins multiple battles (victories >= 2), emergent power chain triggers!
    if (cmdNpc.victories >= 2) {
      if (st.politicalPressures) {
        st.politicalPressures.militaryInfluence = clamp(rnd1((st.politicalPressures.militaryInfluence || 40) + 4.5), 15, 98);
      }
      // Politicians approach the victorious general
      const politicians = Object.values(world.npcs).filter((n) => n.alive && n.stateId === st.id && n.track === 'political' && n.id !== cmdNpc.id);
      if (politicians.length > 0) {
        const pol = politicians[0];
        addOrUpdateNPCRelationship(world, pol, cmdNpc, 'politicalPartner', 74, 'เข้าหาแม่ทัพผู้มีชัยชนะเพื่อสร้างพันธมิตรทางการเมือง', false);
      }
      // Rival generals start opposing out of jealousy/balance
      const otherGenerals = Object.values(world.npcs).filter((n) => n.alive && n.stateId === st.id && n.track === 'military' && n.id !== cmdNpc.id && n.stage >= 5);
      if (otherGenerals.length > 0) {
        const rivGen = otherGenerals[0];
        addOrUpdateNPCRelationship(world, rivGen, cmdNpc, 'rival', -62, 'ระแวงอิทธิพลทางทหารและชื่อเสียงที่พุ่งสูงเกินไป', false);
      }
      // Military faction power rises
      const milFac = (st.factions || []).find((f) => f.type === 'Military' || f.id.includes('MILITARY'));
      if (milFac) {
        milFac.leaderNpcId = cmdNpc.id;
        milFac.influence = clamp((milFac.influence || 28) + 5, 10, 85);
        milFac.power = milFac.influence;
        milFac.publicSupport = clamp((milFac.publicSupport || 50) + 6, 10, 95);
      }
      // Government becomes cautious / nervous; foreign powers may attempt secret contact if general is ambitious
      const head = st.positions?.HEAD_OF_STATE ? world.npcs[st.positions.HEAD_OF_STATE] : null;
      if (head && head.id !== cmdNpc.id && cmdNpc.realInfluence >= head.realInfluence - 5) {
        addOrUpdateNPCRelationship(world, head, cmdNpc, 'suspectedEnemy', -45, 'รัฐบาลเริ่มระแวงแม่ทัพที่มีบารมีเหนือกองทัพและประชาชน', true);
        recordStoryHighlight(
          world,
          'RISING_GENERAL',
          `🎖️⚡ [มหาขุนพลผงาดท้าทายอำนาจรัฐ] ${cmdNpc.name} (${st.shortName}) ชนะศึกต่อเนื่องจนมีอำนาจจริง (Real Power ${cmdNpc.realInfluence}) เทียบเท่าผู้นำรัฐบาล นักการเมืองแห่เข้าหา ขณะที่นายพลคู่แข่งและทำเนียบรัฐบาลเริ่มระแวง!`,
          st.id,
          { personId: cmdNpc.id, warId: war?.id }
        );
      }
    }
  }

  function addOrUpdateNPCRelationship(world, npcA, npcB, type, strength, reason, hidden = false) {
    if (!npcA || !npcB || npcA.id === npcB.id) return;
    if (!Array.isArray(npcA.relationships)) npcA.relationships = [];
    let rel = npcA.relationships.find((r) => r.targetId === npcB.id);
    const isPos = strength >= 0 && !['rival', 'enemy', 'suspectedEnemy'].includes(type);
    if (!rel) {
      rel = {
        targetId: npcB.id,
        type,
        strength,
        trust: isPos ? 72 : 25,
        loyalty: isPos ? 70 : 15,
        reciprocity: isPos ? 75 : 20,
        lastInteraction: world.tick || 0,
        reason,
        history: [`[${world.year || 2026}] ${reason}`],
        hidden: !!hidden,
        visibility: hidden ? 'hidden' : 'public'
      };
      npcA.relationships.unshift(rel);
      if (npcA.relationships.length > 14) npcA.relationships.length = 14;
    } else {
      rel.type = type;
      rel.strength = clamp(strength, -100, 100);
      rel.trust = isPos ? clamp((rel.trust || 50) + 8, 5, 99) : clamp((rel.trust || 50) - 12, 5, 99);
      rel.lastInteraction = world.tick || 0;
      rel.reason = reason;
      rel.hidden = !!hidden;
      rel.visibility = hidden ? 'hidden' : 'public';
      if (!Array.isArray(rel.history)) rel.history = [];
      rel.history.unshift(`[${world.year || 2026}] ${reason}`);
      if (rel.history.length > 6) rel.history.length = 6;
    }
    npcA._powerDirty = true;
    // Wave 1: Bridge legacy relationship writes into npc.mind.relations
    if (typeof updateMindRelationV310 === 'function' && npcA.mind) {
      const mag = clamp(Math.abs(Number(strength) || 25), 8, 100);
      const delta = isPos
        ? { warmth: Math.round(mag * 0.26), trust: 6, respect: 4, debt: type === 'patron' ? 14 : 0 }
        : { warmth: -Math.round(mag * 0.30), trust: -10, grudge: Math.round(mag * 0.34), fear: type === 'enemy' ? 6 : 0 };
      updateMindRelationV310(world, npcA, npcB.id, delta, false);
    }
  }

  // Importance-Scored Memory System (Section 44)
  function recordNPCMemory20(npc, year, eventType, text, importance = 65, relatedEntityUri = null) {
    if (!npc) return;
    if (!Array.isArray(npc.memories)) npc.memories = [];
    npc.memories.unshift({
      year: year || 2026,
      type: eventType || 'event',
      text,
      importance: clamp(importance, 10, 100),
      relatedUri: relatedEntityUri
    });
    // Sort by importance + recency so high-importance memories (betrayal, victory, assassination_attempt, broken_treaty) are kept
    if (npc.memories.length > 12) {
      npc.memories.sort((a, b) => ((b.importance || 50) + (b.year || 2026) * 0.5) - ((a.importance || 50) + (a.year || 2026) * 0.5));
      npc.memories.length = 10;
    }
    // Wave 1: Bridge legacy memory20 writes into npc.mind.memories
    if (npc.mind && typeof addMindMemoryV310 === 'function' && text) {
      const et = String(eventType || 'general').toLowerCase();
      let mappedType = 'general';
      if (et.includes('betray') || et.includes('broken_treaty') || et.includes('assassination')) mappedType = 'betrayal';
      else if (et.includes('demot') || et.includes('humiliat') || et.includes('overthrow') || et.includes('coup')) mappedType = 'humiliation';
      else if (et.includes('victory') || et.includes('win')) mappedType = 'victory';
      else if (et.includes('defeat') || et.includes('loss')) mappedType = 'defeat';
      else if (et.includes('promot')) mappedType = 'promotion';
      else if (et.includes('scandal')) mappedType = 'scandal';
      else if (et.includes('debt')) mappedType = 'debt';
      else if (et.includes('promise')) mappedType = 'promise';
      const actorIds = [];
      if (typeof relatedEntityUri === 'string' && relatedEntityUri.includes(':')) {
        const parts = relatedEntityUri.split(':');
        if (parts[1]) actorIds.push(parts[1]);
      }
      addMindMemoryV310(null, npc, {
        year: year || 2026,
        type: mappedType,
        importance: clamp(importance, 10, 100),
        actorIds,
        text,
        _skipLegacyMirror: true
      });
    }
  }

  // Non-Omniscient Perception Model (Section 43: trueState vs knownState vs estimatedState vs suspectedState)
  function getNonOmniscientAssessment(world, observerStateId, targetStateId) {
    const obs = world.states[observerStateId];
    const tgt = world.states[targetStateId];
    if (!obs || !tgt) return null;

    const truePot = calculateStateCombatPotential(world, targetStateId);
    const spyNet = getOrInitSpyNetwork(world, observerStateId, targetStateId);
    const satBonus = obs.spaceProgram?.intelBonusPct || 6;
    const rel = obs.relations?.[targetStateId] || {};
    const intelShareBonus = (rel.intelSharing || 20) * 0.2;
    const counterIntelPenalty = (tgt.counterIntelLevel || 60) * 0.35;

    // Intel quality (0 to 100) determines how small the uncertainty band is
    const intelQuality = clamp(Math.round(35 + spyNet.networkStrength * 0.45 + satBonus + intelShareBonus - counterIntelPenalty), 15, 96);
    const uncertaintyPct = clamp(100 - intelQuality, 4, 85);

    // Deterministic pseudo-noise so estimate is not omniscient!
    const noiseSeed = hashStr(`${observerStateId}_${targetStateId}_${Math.floor((world.tick || 0) / 15)}`);
    const noiseFactor = 1 + (((noiseSeed % 200) - 100) / 100) * (uncertaintyPct / 140);

    const targetCamps = Object.values(world.camps).filter((c) => c.stateId === targetStateId);
    const targetUnits = Object.values(world.militaryUnits || {}).filter((u) => u.stateId === targetStateId);
    const knownUnitCount = Math.max(1, Math.round(targetUnits.length * (intelQuality / 100)));
    const suspectedUnitCount = Math.max(0, Math.round((targetUnits.length - knownUnitCount) * 0.7));
    const unknownUnitCount = Math.max(0, targetUnits.length - knownUnitCount - suspectedUnitCount);

    return {
      observerStateId,
      targetStateId,
      intelQuality,
      uncertaintyPct,
      knownState: {
        confirmedUnits: targetUnits.slice(0, knownUnitCount).map((u) => u.id),
        confirmedBases: targetCamps.slice(0, Math.max(1, Math.round(targetCamps.length * (intelQuality / 100)))).map((c) => c.id),
        regimeCategory: tgt.regimeCategory,
        knownAllies: alliesOf(world, targetStateId)
      },
      estimatedState: {
        estimatedTotalPower: Math.round(truePot.totalPower * noiseFactor),
        estimatedLandPower: Math.round(truePot.landPower * noiseFactor),
        estimatedAirPower: Math.round(truePot.airPower * noiseFactor),
        estimatedNavalPower: Math.round(truePot.navalPower * noiseFactor),
        estimatedReadiness: clamp(Math.round((tgt.militaryReadiness?.overallScore || 80) * noiseFactor), 20, 100),
        estimatedMorale: clamp(Math.round((tgt.militaryReadiness?.morale || 80) * noiseFactor), 20, 100),
        estimatedSupply: clamp(Math.round((truePot.supplyReadinessPct || 80) * noiseFactor), 15, 100),
        confidenceMarginPct: uncertaintyPct
      },
      suspectedState: {
        suspectedReserveUnits: suspectedUnitCount,
        unknownUnitsFog: unknownUnitCount,
        suspectedCovertOps: (world.intelligenceOps || []).filter((op) => op.sponsorStateId === targetStateId && op.targetStateId === observerStateId && (op.detected || intelQuality >= 72)).map((op) => op.id),
        suspectedNuclearCapability: (tgt.nuclear?.warheads || 0) > 0 || (tgt.nuclear?.progress || 0) >= 60
      },
      // Internal reference for Debug/Observer comparison ONLY (AI decisions MUST use estimatedState!)
      _debugTrueState: {
        trueTotalPower: truePot.totalPower,
        trueUnitsCount: targetUnits.length,
        trueReadiness: tgt.militaryReadiness?.overallScore || 85
      }
    };
  }

  // Succession & Replacement Handler for all 7 removal causes (Section 5: death, retire, dismissed, arrested, exiled, resigned, overthrown)
  function handleNPCSuccession(world, npc, causeType = 'resigned', reasonText = '') {
    if (!npc) return { ok: false };
    if (causeType !== 'death' && (npc.retired || npc.statusState === 'arrested' || npc.statusState === 'exiled')) {
      return { ok: false, reason: 'บุคคลนี้พ้นจากตำแหน่งหรือถูกควบคุมตัวไปแล้ว' };
    }
    const st = world.states[npc.stateId];
    const oldPosId = npc.positionId;
    const oldTitle = npc.positionTitle;
    const oldNodeId = npc.assignedNodeId;

    if (causeType === 'death') {
      handleNPCDeath(world, npc, reasonText || 'เสียชีวิตในระหว่างดำรงตำแหน่ง');
    } else if (causeType === 'retired') {
      retireNPC(world, npc);
    } else {
      // dismissed, arrested, exiled, resigned, overthrown
      unassignNPCFromPosts(world, npc);
      npc.statusState = causeType;
      if (causeType === 'arrested' || causeType === 'exiled') {
        npc.retired = true;
      }
      npc.positionId = 'SENIOR_OFFICIAL';
      npc.positionTitle = causeType === 'arrested' ? 'ถูกควบคุมตัวทางการเมือง (Detained)' : causeType === 'exiled' ? 'ลี้ภัยทางการเมือง (In Exile)' : 'อดีตผู้ดำรงตำแหน่ง (Former Official)';
      npc.authority = 20;
      npc._powerDirty = true;
      recordNPCMemory20(npc, world.year, 'demotion', `พ้นจากตำแหน่ง ${oldTitle} (${causeType}: ${reasonText})`, 90, null);
    }

    // Immediate candidate selection based on competence, seniority, faction, loyalty, relationships, ideology, reputation, institutional fit
    let successor = null;
    if (st && !st.isExiled && oldPosId && oldPosId !== 'RETIRED') {
      successor = selectBestCandidateForRole(world, st.id, oldPosId, oldNodeId);
      if (successor && successor.id !== npc.id) {
        unassignNPCFromPosts(world, successor, { keepPoliticalHouseRoles: true });
        promoteNPC(world, successor, oldPosId, oldNodeId);
        if (st.positions && st.positions[oldPosId] !== undefined) {
          st.positions[oldPosId] = successor.id;
        }
        if (oldNodeId) {
          if (world.cities[oldNodeId] && oldPosId === 'CITY_GOVERNOR') world.cities[oldNodeId].governorId = successor.id;
          if (world.camps[oldNodeId] && oldPosId === 'BASE_COMMANDER') world.camps[oldNodeId].commanderId = successor.id;
          if (world.carriers[oldNodeId] && oldPosId === 'CARRIER_ADMIRAL') world.carriers[oldNodeId].commanderId = successor.id;
          const co = (world.companies || []).find((c) => c.id === oldNodeId);
          if (co && oldPosId === 'CEO_DIRECTOR') co.ceoId = successor.id;
        }
        ensureNPCPowerModelV200(world, successor);
        recordNPCMemory20(successor, world.year, 'promotion', `ได้รับแต่งตั้งสืบทอดตำแหน่ง ${oldTitle} แทนที่ ${npc.name}`, 85, `person:${npc.id}`);
        addChronicle(
          world,
          'PERSON',
          `🔄👤 [การสืบทอดตำแหน่ง — Succession] ${successor.name} (Competence ${successor.competence}, Faction ${successor.faction}) ขึ้นดำรงตำแหน่ง ${oldTitle} แห่ง ${st.shortName} แทนที่ ${npc.name} (${causeType})`,
          st.id,
          { personId: successor.id }
        );
      }
    }
    if (st) analyzeStatePowerNetwork(world, st.id);
    return { ok: true, removedNpc: npc, successor };
  }

  // Role-Based NPC Decision Engine 2.0 (Section 42: Politician, General, Diplomat, Intelligence Chief)
  function evaluateNPCDecision20(world, npc, rng) {
    if (!npc || !npc.alive || npc.retired || npc.positionId === 'RETIRED') return null;
    const st = world.states[npc.stateId];
    if (!st || st.isExiled) return null;
    ensureNPCPowerModelV200(world, npc);
    if (typeof ensureHumanCoreV310 === 'function') ensureHumanCoreV310(world, npc, rng);

    const role = (typeof deriveMindFacetsV310 === 'function' ? deriveMindFacetsV310(npc).formalPosition : npc.formalPosition) || 'Official';
    npc.formalPosition = role;
    const isAtWar = getWarsOf(world, st.id).length > 0;
    const pp = st.politicalPressures || {};
    const options = [];

    if (['President', 'Prime Minister', 'Minister', 'Party Leader', 'Opposition Leader'].includes(role)) {
      if (role === 'Opposition Leader') {
        options.push(
          { id: 'attack_rival', labelTh: 'เปิดอภิปรายโจมตีฝ่ายรัฐบาล', baseScore: (pp.publicUnrest || 20) > 45 || st.approval < 55 ? 68 : 44, salience: 74, appeals: { order: -8, prosperity: 4, glory: 26, kin: 12, justice: 14, autonomy: 18, ideology: 22, legacy: 16 }, tags: { risk: 42, force: 38, public: 1, years: 0, habitId: 'attack_rival' }, relievesDrives: { power: 40, honor: 25 } },
          { id: 'campaign', labelTh: 'ลงพื้นที่รณรงค์ขยายฐานเสียงประชาชน', baseScore: 58, salience: 70, appeals: { order: 8, prosperity: 16, glory: 14, kin: 14, justice: 18, autonomy: 14, ideology: 18, legacy: 16 }, tags: { risk: 18, force: 0, public: 1, years: 1, habitId: 'campaign' }, relievesDrives: { belonging: 35, purpose: 30 } },
          { id: 'compromise', labelTh: 'เจรจาประนีประนอมข้ามขั้วเพื่อเสถียรภาพ', baseScore: 46, salience: 56, appeals: { order: 24, prosperity: 20, glory: -10, kin: 8, justice: 12, autonomy: -6, ideology: -12, legacy: 10 }, tags: { risk: 20, force: 0, public: 1, years: 1, habitId: 'compromise' }, requiresTrust: true }
        );
      } else {
        options.push(
          { id: 'reform', labelTh: 'ผลักดันปฏิรูปเศรษฐกิจและโครงสร้างรัฐ', baseScore: (pp.economicPressure || 25) > 45 ? 66 : 48, salience: 72, appeals: { order: 12, prosperity: 34, glory: 10, kin: 4, justice: 24, autonomy: 10, ideology: 14, legacy: 26 }, tags: { risk: 34, force: 0, public: 1, years: 2, habitId: 'reform' }, reformLevel: 75, identity: 'reformer', relievesDrives: { wealth: 35, purpose: 30 } },
          { id: 'compromise', labelTh: 'ประนีประนอมแบ่งสรรอำนาจกับพรรคร่วม', baseScore: (st.coalitionStability || 70) < 58 ? 66 : 46, salience: 66, appeals: { order: 24, prosperity: 14, glory: -8, kin: 18, justice: 14, autonomy: -6, ideology: -8, legacy: 8 }, tags: { risk: 16, force: 0, public: 1, years: 1, habitId: 'compromise' }, requiresTrust: true, relievesDrives: { belonging: 30, security: 25 } },
          { id: 'recruit_ally', labelTh: 'ดึงชนชั้นนำและกลุ่มทุนเข้าร่วมเครือข่ายอำนาจ', baseScore: 52, salience: 64, appeals: { order: 14, prosperity: 12, glory: 14, kin: 26, justice: -6, autonomy: 6, ideology: 4, legacy: 10 }, tags: { risk: 24, force: 0, covert: 1, years: 1, habitId: 'recruit_ally' }, identity: 'patron', relievesDrives: { power: 35, belonging: 25 } },
          { id: 'suppress', labelTh: 'ใช้มาตรการเข้มงวดปราบปรามฝ่ายต่อต้าน', baseScore: st.stability < 45 ? 64 : 30, salience: st.stability < 50 ? 74 : 44, appeals: { order: 30, prosperity: -16, glory: 12, kin: 6, justice: -34, autonomy: -12, ideology: 8, legacy: -14 }, tags: { risk: 58, force: 82, corrupt: 30, impulse: 35, public: 1, years: 0, habitId: 'suppress' }, violatesRedLines: ['NEVER_ORDER_MASS_CRACKDOWN'], betrayIdentity: 'reformer', relievesDrives: { security: 40, power: 35 } },
          { id: 'corrupt_skim', labelTh: 'ยักยอกงบจัดซื้อเข้าเครือข่ายพวกพ้อง', baseScore: 44, salience: 52, appeals: { order: -10, prosperity: 26, glory: -14, kin: 30, justice: -40, autonomy: 4, ideology: -10, legacy: -22 }, tags: { risk: 52, force: 0, corrupt: 85, covert: 1, public: 0, years: 0, habitId: 'corrupt_skim' }, violatesRedLines: ['NEVER_TAKE_DIRTY_BRIBE'], betrayIdentity: 'reformer', relievesDrives: { wealth: 50, belonging: 25 } }
        );
      }
    } else if (role === 'General' || role === 'Chief of Staff') {
      const lowSupplyCamp = Object.values(world.camps).find((c) => c.stateId === st.id && (c.daysOfSupply || 25) < 15);
      if (lowSupplyCamp) {
        options.push({ id: 'request_supply', labelTh: `เร่งขอขบวนส่งกำลังบำรุงด่วนให้ ${lowSupplyCamp.name}`, baseScore: 80, salience: 88, appeals: { order: 32, prosperity: 6, glory: 8, kin: 14, justice: 10, autonomy: 8, ideology: 0, legacy: 8 }, tags: { risk: 10, force: 0, public: 0, years: 0, habitId: 'request_supply' }, relievesDrives: { security: 45 } });
      }
      if (isAtWar) {
        const war = getWarsOf(world, st.id)[0];
        const enemyId = war.attackerId === st.id ? war.defenderId : war.attackerId;
        const intel = getNonOmniscientAssessment(world, st.id, enemyId);
        const myPot = calculateStateCombatPotential(world, st.id);
        const estRatio = myPot.totalPower / Math.max(200, intel?.estimatedState?.estimatedTotalPower || 1000);
        options.push(
          { id: 'attack', labelTh: `สั่งเปิดฉากรุกแนวหน้าใส่ ${enemyId} (Ratio ${estRatio.toFixed(2)})`, baseScore: estRatio >= 0.95 ? 70 : 40, salience: 78, appeals: { order: 12, prosperity: -16, glory: 38, kin: 8, justice: 0, autonomy: 16, ideology: 10, legacy: 30 }, tags: { risk: estRatio >= 1.1 ? 45 : 75, force: 90, impulse: 30, public: 1, years: 0, habitId: 'attack' }, targets: [enemyId], identity: 'soldier', relievesDrives: { honor: 45, power: 25 } },
          { id: 'defend', labelTh: `วางแนวตั้งรับเชิงลึกและรักษาขุมกำลังต้าน ${enemyId}`, baseScore: estRatio < 0.95 ? 70 : 48, salience: 74, appeals: { order: 28, prosperity: 10, glory: -6, kin: 14, justice: 8, autonomy: 14, ideology: 0, legacy: 6 }, tags: { risk: 22, force: 25, public: 0, years: 1, habitId: 'defend' }, targets: [enemyId], relievesDrives: { security: 40 } }
        );
      }
      options.push(
        { id: 'lobby_government', labelTh: 'กดดันรัฐบาลเพิ่มงบกลาโหมและความพร้อมรบ', baseScore: (st.budgetAllocation?.military || 0.28) < 0.26 ? 64 : 38, salience: 62, appeals: { order: 22, prosperity: -10, glory: 20, kin: 14, justice: -4, autonomy: 12, ideology: 8, legacy: 14 }, tags: { risk: 30, force: 20, public: 1, years: 1, habitId: 'lobby_government' }, identity: 'soldier', relievesDrives: { power: 35, security: 30 } },
        { id: 'train', labelTh: 'จัดฝึกซ้อมรบยกระดับความพร้อมหน่วยทหาร', baseScore: 54, salience: 66, appeals: { order: 24, prosperity: 4, glory: 16, kin: 10, justice: 8, autonomy: 10, ideology: 4, legacy: 14 }, tags: { risk: 10, force: 10, public: 0, years: 1, habitId: 'train' }, identity: 'soldier', relievesDrives: { security: 25, honor: 20 } }
      );
    } else if (role === 'Diplomat') {
      const rivals = st.rivalries || [];
      options.push(
        { id: 'negotiate', labelTh: 'เจรจาการค้าและลดความตึงเครียดชายแดน', baseScore: 60, salience: 74, appeals: { order: 20, prosperity: 30, glory: 6, kin: 8, justice: 18, autonomy: 10, ideology: 6, legacy: 16 }, tags: { risk: 16, force: 0, public: 1, years: 2, habitId: 'negotiate' }, identity: 'diplomat', requiresTrust: true, relievesDrives: { wealth: 32, security: 24, purpose: 22 } },
        { id: 'seek_alliance', labelTh: 'เดินสายแสวงหาพันธมิตรความมั่นคงร่วม', baseScore: rivals.length > 0 ? 64 : 44, salience: 68, appeals: { order: 26, prosperity: 10, glory: 14, kin: 16, justice: 10, autonomy: -6, ideology: 10, legacy: 14 }, tags: { risk: 26, force: 10, public: 1, years: 2, habitId: 'seek_alliance' }, requiresTrust: true, relievesDrives: { security: 38, belonging: 24 } },
        { id: 'seek_aid', labelTh: 'เจรจาขอความช่วยเหลือฉุกเฉินจากมิตรประเทศ', baseScore: isAtWar && st.treasuryB < 80 ? 74 : 34, salience: isAtWar ? 76 : 42, appeals: { order: 18, prosperity: 26, glory: -18, kin: 12, justice: 6, autonomy: -20, ideology: 0, legacy: -6 }, tags: { risk: 22, force: 0, public: 1, years: 0, habitId: 'seek_aid' }, violatesRedLines: ['NEVER_ACCEPT_FOREIGN_VASSALAGE'], relievesDrives: { wealth: 35, security: 30 } }
      );
    } else if (role === 'Intelligence Chief') {
      const suspectedForeignOps = (world.intelligenceOps || []).filter((op) => op.targetStateId === st.id && op.active);
      options.push(
        { id: 'counterspy', labelTh: 'สั่งปฏิบัติการต่อต้านข่าวกรองสกัดการแทรกแซง', baseScore: suspectedForeignOps.length > 0 ? 76 : 52, salience: 78, appeals: { order: 32, prosperity: 4, glory: 14, kin: 10, justice: 12, autonomy: 24, ideology: 8, legacy: 12 }, tags: { risk: 24, force: 20, covert: 1, public: 0, years: 0, habitId: 'counterspy' }, relievesDrives: { security: 45 } },
        { id: 'infiltrate', labelTh: 'ส่งสายลับแทรกซึมรวบรวมข่าวกรองรัฐคู่แข่ง', baseScore: (st.rivalries || []).length > 0 ? 64 : 42, salience: 70, appeals: { order: 16, prosperity: 6, glory: 20, kin: 6, justice: -12, autonomy: 18, ideology: 10, legacy: 16 }, tags: { risk: 54, force: 30, covert: 1, corrupt: 25, public: 0, years: 1, habitId: 'infiltrate' }, relievesDrives: { power: 32, security: 24 } },
        { id: 'monitor', labelTh: 'เฝ้าระวังความมั่นคงและเครือข่ายภายในประเทศ', baseScore: 54, salience: 66, appeals: { order: 26, prosperity: 6, glory: 4, kin: 8, justice: -6, autonomy: 6, ideology: 4, legacy: 4 }, tags: { risk: 14, force: 15, covert: 1, public: 0, years: 0, habitId: 'monitor' }, isStatusQuo: true, relievesDrives: { security: 28 } }
      );
    } else {
      options.push({ id: 'administer', labelTh: 'บริหารหน่วยงานตามขอบเขตความรับผิดชอบ', baseScore: 58, salience: 72, appeals: { order: 20, prosperity: 20, glory: 4, kin: 10, justice: 14, autonomy: 6, ideology: 4, legacy: 8 }, tags: { risk: 10, force: 0, public: 0, years: 1, habitId: 'administer' }, isStatusQuo: true });
    }

    const res = typeof evaluateOptionsV310 === 'function'
      ? evaluateOptionsV310(world, npc, 'role_decision', options, rng, { inLossFrame: st.stability < 48 || isAtWar })
      : { actionId: options[0].id, choice: options[0], record: { reasonTh: options[0].labelTh } };

    const chosenAction = (res && res.actionId) || 'administer';
    const whyReason = (res && res.record && res.record.reasonTh) || 'ประเมินสถานการณ์และดำเนินการตามบทบาท';

    // Apply chosen effector
    if (chosenAction === 'attack_rival') {
      st.oppositionPressure = clamp(rnd1((st.oppositionPressure || 35) + 3.5), 10, 98);
    } else if (chosenAction === 'campaign') {
      npc.publicSupport = clamp((npc.publicSupport || 55) + 2, 10, 99);
    } else if (chosenAction === 'suppress') {
      executeAuthoritarianAction(world, st.id, 'intimidate', { silent: true });
    } else if (chosenAction === 'reform') {
      st.stability = clamp(rnd1(st.stability + 1.5), 10, 99);
      pp.economicPressure = clamp(rnd1((pp.economicPressure || 25) - 2.5), 5, 98);
    } else if (chosenAction === 'compromise') {
      st.coalitionStability = clamp(rnd1((st.coalitionStability || 65) + 4), 15, 99);
    } else if (chosenAction === 'recruit_ally') {
      npc.networkPower = clamp((npc.networkPower || 55) + 2, 10, 99);
    } else if (chosenAction === 'corrupt_skim') {
      npc.wealthM = rnd1((npc.wealthM || 10) + 12);
      st.treasuryB = Math.max(0, rnd1((st.treasuryB || 50) - 0.12));
      if (typeof observeOutcomeV310 === 'function') observeOutcomeV310(world, npc, { actionId: 'corrupt_skim', corruptAct: true, success: true }, rng);
    } else if (chosenAction === 'request_supply') {
      st.logisticsDirty = true;
    } else if (chosenAction === 'lobby_government' && st.budgetAllocation) {
      st.budgetAllocation.military = +(Math.min(0.42, st.budgetAllocation.military + 0.02)).toFixed(2);
      normalizeBudgetAllocation(st.budgetAllocation);
    } else if (chosenAction === 'train' && st.militaryReadiness) {
      st.militaryReadiness.training = clamp((st.militaryReadiness.training || 80) + 1, 30, 99);
    } else if (chosenAction === 'counterspy') {
      st.counterIntelLevel = clamp((st.counterIntelLevel || 65) + 3, 20, 98);
    } else if (chosenAction === 'negotiate') {
      st.economicPressure = clamp(rnd1((st.economicPressure || 25) - 2), 5, 98);
    } else if (chosenAction === 'seek_alliance') {
      st.stability = clamp(rnd1((st.stability || 65) + 1), 10, 99);
    }

    // Wave 1: Record habit & outcome learning for all role decisions (not just corrupt_skim)
    if (typeof observeOutcomeV310 === 'function' && chosenAction !== 'corrupt_skim' && chosenAction !== 'mind.wait') {
      observeOutcomeV310(world, npc, {
        actionId: chosenAction,
        success: true,
        memoryType: chosenAction === 'suppress' ? 'general' : undefined,
        importance: chosenAction === 'suppress' ? 58 : 40,
        text: chosenAction === 'suppress' ? `สั่งใช้มาตรการเข้มงวดควบคุมสถานการณ์ภายใน ${st.shortName}` : ''
      }, rng);
    }

    npc.lastDecisionAction = chosenAction;
    npc.lastDecisionReason = whyReason;
    npc.lastDecisionText = `[${chosenAction}] ${whyReason}`;
    return { action: chosenAction, reason: whyReason, record: res ? res.record : null };
  }

  // -------------------------------------------------------------------------
  // 2. POLITICAL SIMULATION 2.0 (Factions, Stability, Dictatorship/Democracy, Crises, Foreign Influence)
  // -------------------------------------------------------------------------
  function ensurePoliticalSimulationV200(world, st) {
    if (!st) return;
    ensureStateDeepProfileV170(world, st);
    const isAuth = ['Authoritarian', 'One_Party', 'Military_Junta'].includes(st.regimeCategory);

    // Enrich Factions with all 13 required attributes (Sections 6 & 7)
    if (!Array.isArray(st.factions) || st.factions.length === 0) {
      const ecoTemplate = COUNTRY_FACTION_ECOSYSTEMS[st.regimeCategory] || COUNTRY_FACTION_ECOSYSTEMS.Democracy;
      st.factions = ecoTemplate.map((f) => ({ ...f, influence: f.baseInfluence }));
    }

    // Add contextual extra factions (Bureaucracy, Nationalist, Underground Resistance / Separatist where appropriate)
    const hasBureaucracy = st.factions.some((f) => f.id === 'BUREAUCRACY_FACTION' || f.type === 'Bureaucracy');
    if (!hasBureaucracy) {
      st.factions.push({
        id: 'BUREAUCRACY_FACTION',
        name: 'ข้าราชการประจำและเทคโนแครตกระทรวงหลัก (Civil Service & Technocratic Bureaucracy)',
        type: 'Bureaucracy',
        influence: 14
      });
    }
    if (isAuth && !st.factions.some((f) => f.type === 'Underground')) {
      st.factions.push({
        id: 'UNDERGROUND_RESISTANCE',
        name: 'ขบวนการต่อต้านใต้ดินและกลุ่มผู้ลี้ภัย (Underground Resistance & Dissidents)',
        type: 'Underground',
        influence: st.id === 'MM' ? 24 : 11
      });
    }

    const needNpcScan = st.factions.some((f) => !f.leaderNpcId || !world.npcs[f.leaderNpcId] || f.membership === undefined);
    const stNpcs = needNpcScan ? Object.values(world.npcs).filter((n) => n.alive && n.stateId === st.id) : [];
    st.factions.forEach((f, idx) => {
      if (f.power === undefined) f.power = f.influence ?? 20;
      f.influence = f.power;
      if (!f.leaderNpcId || !world.npcs[f.leaderNpcId]) {
        const match = stNpcs.find((n) =>
          (f.type === 'Military' && n.track === 'military') ||
          (f.type === 'Business' && n.track === 'business') ||
          (f.type === 'Opposition' && n.positionId === 'OPPOSITION_LEADER') ||
          (f.type === 'Government' && (n.positionId === 'HEAD_OF_STATE' || n.positionId === 'PRIME_MINISTER'))
        ) || stNpcs[idx % Math.max(1, stNpcs.length)];
        if (match) f.leaderNpcId = match.id;
      }
      f.leader = f.leaderNpcId;
      if (f.membership === undefined) {
        f.membership = Math.max(3, stNpcs.filter((n) => n.faction === f.name || n.faction === f.type).length);
      }
      if (!f.ideology) {
        f.ideology = f.type === 'Military' ? 'Security Nationalism' : f.type === 'Business' ? 'Market Corporatism' : f.type === 'Opposition' ? 'Democratic Reformism' : f.type === 'Underground' ? 'Anti-Regime Liberation' : 'Pragmatic Governance';
      }
      if (f.funding === undefined) {
        f.funding = f.type === 'Business' ? rnd1(st.gdpB * 0.015) : f.type === 'Government' ? rnd1(st.treasuryB * 0.08) : rnd1(st.gdpB * 0.005);
      }
      if (f.publicSupport === undefined) {
        f.publicSupport = f.type === 'Government' ? st.approval : f.type === 'Opposition' ? clamp(100 - st.approval, 15, 85) : 52;
      }
      if (f.institutionalSupport === undefined) {
        f.institutionalSupport = f.type === 'Government' || f.type === 'Bureaucracy' ? 76 : f.type === 'Military' ? 70 : 35;
      }
      if (f.militarySupport === undefined) {
        f.militarySupport = f.type === 'Military' ? 88 : f.type === 'Government' ? 68 : 20;
      }
      if (f.foreignSupport === undefined) {
        f.foreignSupport = f.type === 'Underground' || f.type === 'Opposition' ? (st.underground?.secretFundingB ? 35 : 10) : 15;
      }
      if (f.cohesion === undefined) f.cohesion = 78;
      if (f.radicalism === undefined) f.radicalism = f.type === 'Underground' ? 72 : f.type === 'Military' ? 45 : 25;
      if (!Array.isArray(f.objectives)) {
        f.objectives = f.type === 'Government'
          ? ['รักษาเสถียรภาพรัฐบาล', 'ผลักดันงบประมาณยุทธศาสตร์']
          : f.type === 'Military'
          ? ['เพิ่มงบกลาโหมและความพร้อมรบ', 'ขยายบทบาทความมั่นคงแห่งชาติ']
          : f.type === 'Business'
          ? ['ลดภาษีนิติบุคคลและขยายสัมปทานรัฐ', 'คุ้มครองเส้นทางการค้า']
          : ['ตรวจสอบรัฐบาลและผลักดันการปฏิรูปการเมือง'];
      }
      if (!Array.isArray(f.grievances)) {
        f.grievances = f.satisfaction < 50 ? ['ไม่พอใจการจัดสรรงบประมาณและนโยบายรัฐปัจจุบัน'] : [];
      }
      f.whyPowerBreakdown = [
        `อิทธิพลรวม (Power ${f.power}): สมาชิก ${f.membership} คน • ทุนสนับสนุน $${f.funding}B • แรงหนุนประชาชน ${f.publicSupport}% • แรงหนุนสถาบัน ${f.institutionalSupport}% • แรงหนุนกองทัพ ${f.militarySupport}% • ต่างชาติหนุน ${f.foreignSupport}%`
      ];
    });

    // Section 8: Government Stability 9-Metric Model
    const pp = st.politicalPressures || {};
    if (st.governmentStability === undefined) st.governmentStability = st.stability ?? 78;
    if (st.coalitionStability === undefined) st.coalitionStability = st.democracyState?.coalitionStability ?? clamp(st.stability + 3, 25, 98);
    if (st.militaryLoyalty === undefined) st.militaryLoyalty = clamp(100 - (pp.militaryInfluence || 35) * 0.35, 25, 98);
    if (st.bureaucraticCompliance === undefined) st.bureaucraticCompliance = clamp(Math.round(st.stability * 0.6 + 32 - (st.adminBurden || 8) * 0.4), 25, 98);
    if (st.publicApproval === undefined) st.publicApproval = st.approval ?? 72;
    if (st.oppositionPressure === undefined) st.oppositionPressure = pp.oppositionStrength ?? clamp(100 - st.approval, 10, 92);
    if (st.eliteSupport === undefined) st.eliteSupport = pp.eliteSupport ?? 74;
    if (st.economicPressure === undefined) st.economicPressure = pp.economicPressure ?? 22;
    if (st.legitimacy === undefined) st.legitimacy = clamp(Math.round(st.stability * 0.5 + st.approval * 0.35 + 15), 15, 99);

    // Section 9: Dictatorship / Authoritarian Politics (8 Opposition forms & suppression backfire)
    if (!st.authoritarianOpposition) {
      st.authoritarianOpposition = {
        undergroundOpposition: isAuth ? (st.underground?.dissidentNetwork || 28) : 8,
        exileGroups: st.politicalExile?.active ? 65 : (isAuth ? 24 : 5),
        dissidents: isAuth ? 32 : 10,
        militaryConspirators: isAuth ? (st.underground?.militaryPlotLevel || 18) : 6,
        intellectualOpposition: isAuth ? 30 : 18,
        regionalResistance: st.id === 'MM' ? 75 : (isAuth ? 25 : 12),
        laborResistance: clamp(Math.round((st.economicPressure || 20) * 0.7), 8, 85),
        foreignBackedOpposition: st.underground?.foreignSponsorId ? 55 : 12,
        fearLevel: isAuth ? 62 : 18,
        suppressionIntensity: isAuth ? 58 : 15,
        foreignCriticism: isAuth ? 42 : 10,
        sanctionsRisk: (st.sanctionedBy || []).length * 20 + (isAuth ? 25 : 5),
        lastRegimeAction: isAuth ? 'monitor' : 'negotiate'
      };
    }

    // Section 56 Creative Autonomy Political Subsystems
    if (!st.politicalSubsystems) {
      st.politicalSubsystems = {
        politicalFundingB: rnd1(st.gdpB * 0.008),
        lobbyingIntensity: 48,
        propagandaLevel: st.informationOps?.mediaControl || 45,
        mediaInfluence: 65,
        patronageNetwork: isAuth ? 72 : 42,
        activeCrises: []
      };
    }
  }

  // Authoritarian Regime Actions with Over-Suppression Side Effects (Section 9)
  function executeAuthoritarianAction(world, stateId, actionType = 'monitor', opts = {}) {
    const st = world.states[stateId];
    if (!st) return { ok: false, reason: 'State not found' };
    ensurePoliticalSimulationV200(world, st);
    const ao = st.authoritarianOpposition;
    // Wave 3: Respect Head of State NEVER_ORDER_MASS_CRACKDOWN red line on autonomous crackdowns
    const authHead = st.positions?.HEAD_OF_STATE ? world.npcs[st.positions.HEAD_OF_STATE] : null;
    if (opts.fromAI && !opts.forceAction && ['arrest', 'censor', 'intimidate', 'eliminate_leadership'].includes(actionType) &&
        authHead && authHead.alive && authHead.mind && Array.isArray(authHead.mind.redLines) &&
        authHead.mind.redLines.includes('NEVER_ORDER_MASS_CRACKDOWN') && (st.stability || 60) >= 25) {
      actionType = 'negotiate';
    }
    ao.lastRegimeAction = actionType;

    let narrative = '';
    if (['arrest', 'censor', 'intimidate', 'eliminate_leadership'].includes(actionType)) {
      const severity = actionType === 'eliminate_leadership' ? 18 : actionType === 'arrest' ? 12 : 8;
      ao.suppressionIntensity = clamp(ao.suppressionIntensity + severity, 10, 99);
      ao.fearLevel = clamp(ao.fearLevel + severity * 0.9, 10, 99);
      ao.dissidents = clamp(ao.dissidents - severity * 0.5, 5, 95);

      // Over-suppression backfire (Section 9: fear ↑ -> legitimacy ↓ -> underground resistance ↑ -> foreign criticism ↑ -> sanctions risk ↑)
      if (ao.suppressionIntensity >= 62) {
        st.legitimacy = clamp(rnd1(st.legitimacy - severity * 0.55), 10, 99);
        ao.undergroundOpposition = clamp(rnd1(ao.undergroundOpposition + severity * 0.65), 10, 99);
        ao.foreignCriticism = clamp(rnd1(ao.foreignCriticism + severity * 0.7), 5, 99);
        ao.sanctionsRisk = clamp(rnd1(ao.sanctionsRisk + severity * 0.6), 5, 99);
        if (st.underground) st.underground.dissidentNetwork = ao.undergroundOpposition;
        narrative = `🚨⛓️ [ผลตีกลับจากการปราบปราม — Suppression Backfire] รัฐบาล ${st.name} ใช้มาตรการ [${actionType}] อย่างรุนแรง ส่งผลให้ความกลัวพุ่งสู่ ${ao.fearLevel}% แต่ความชอบธรรมลดลงเหลือ ${st.legitimacy}% ขบวนการต่อต้านใต้ดินขยายตัวเป็น ${ao.undergroundOpposition}% และเสี่ยงถูกคว่ำบาตร (${ao.sanctionsRisk}%)!`;
        if (authHead && authHead.alive && typeof observeOutcomeV310 === 'function') {
          observeOutcomeV310(world, authHead, {
            actionId: 'politics.authoritarian_crackdown',
            success: false,
            memoryType: 'general',
            importance: 64,
            valueTags: ['order', 'justice'],
            text: `การปราบปราม (${actionType}) เกิดผลตีกลับใน ${st.name} ความชอบธรรมลดเหลือ ${st.legitimacy}%`
          });
        }
      } else {
        st.stability = clamp(rnd1(st.stability + 2.5), 10, 99);
        narrative = `🛡️🔒 [มาตรการควบคุมความมั่นคงภายใน] รัฐบาล ${st.name} ดำเนินมาตรการ [${actionType}] สกัดกั้นกลุ่มต่อต้าน (Fear ${ao.fearLevel}%)`;
      }
    } else if (actionType === 'negotiate' || actionType === 'reform' || actionType === 'co_opt_opposition') {
      ao.suppressionIntensity = clamp(ao.suppressionIntensity - 8, 5, 95);
      ao.fearLevel = clamp(ao.fearLevel - 6, 5, 95);
      ao.undergroundOpposition = clamp(ao.undergroundOpposition - 7, 5, 95);
      st.legitimacy = clamp(rnd1(st.legitimacy + 5), 10, 99);
      st.stability = clamp(rnd1(st.stability + 3), 10, 99);
      narrative = `🕊️🏛️ [การผ่อนปรนและดึงแนวร่วมทางการเมือง] รัฐบาล ${st.name} เลือกแนวทาง [${actionType}] ลดแรงต้านใต้ดินเหลือ ${ao.undergroundOpposition}% และฟื้นฟูความชอบธรรมสู่ ${st.legitimacy}%`;
    } else {
      // monitor / infiltrate
      ao.militaryConspirators = clamp(ao.militaryConspirators - 4, 4, 95);
      narrative = `👁️📡 [การเฝ้าระวังและแทรกซึมเครือข่ายต่อต้าน] หน่วยความมั่นคง ${st.shortName} เฝ้าติดตามกลุ่มผู้เห็นต่างและสกัดแผนสมคบคิดในกองทัพ`;
    }

    if (!opts.silent) {
      addChronicle(world, 'POLITICAL', narrative, st.id);
    }
    return { ok: true, actionType, authoritarianOpposition: ao, narrative };
  }

  // Condition-Driven Political Crisis Engine (Section 11: 12 Crisis Types)
  function evaluatePoliticalCrisesV200(world, st, rng) {
    if (!st || st.isExiled) return null;
    ensurePoliticalSimulationV200(world, st);
    const isAuth = ['Authoritarian', 'One_Party', 'Military_Junta'].includes(st.regimeCategory);
    let crisisType = null;
    let crisisTitle = '';
    let crisisDesc = '';

    // Evaluate deterministic conditions first
    if (st.militaryLoyalty < 52 && (st.politicalPressures?.militaryInfluence || 40) > 58 && st.stability < 60) {
      crisisType = 'military_intervention';
      crisisTitle = 'วิกฤตทหารแทรกแซงการเมืองและยื่นคำขาดต่อรัฐบาล (Military Intervention)';
      crisisDesc = `กองทัพมีความภักดีต่อรัฐบาลเพียง ${st.militaryLoyalty}% ขณะที่อิทธิพลทหารสูงถึง ${st.politicalPressures?.militaryInfluence}% ผู้นำกองทัพจึงกดดันรัฐบาลโดยตรง`;
      st.stability = clamp(rnd1(st.stability - 5), 10, 99);
      const crisisHead = st.positions?.HEAD_OF_STATE ? world.npcs[st.positions.HEAD_OF_STATE] : null;
      const crisisSup = st.positions?.SUPREME_COMMANDER ? world.npcs[st.positions.SUPREME_COMMANDER] : null;
      if (crisisHead && crisisHead.alive && crisisHead.mind && typeof observeOutcomeV310 === 'function') {
        crisisHead.mind.affect.paranoia = clamp((crisisHead.mind.affect.paranoia || 15) + 18, 0, 100);
        crisisHead.mind.affect.stress = clamp((crisisHead.mind.affect.stress || 25) + 16, 0, 100);
        observeOutcomeV310(world, crisisHead, {
          actionId: 'politics.military_ultimatum',
          success: false,
          humiliation: true,
          memoryType: 'betrayal',
          importance: 78,
          actors: crisisSup ? [crisisSup.id] : [],
          valueTags: ['order', 'autonomy'],
          relationDelta: crisisSup ? { warmth: -30, trust: -40, grudge: 42 } : undefined,
          text: `กองทัพยื่นคำขาดแทรกแซงรัฐบาลใน ${st.name} (ความภักดี ${st.militaryLoyalty}%)`
        });
      }
    } else if (!isAuth && st.coalitionStability < 38) {
      crisisType = 'coalition_collapse';
      crisisTitle = 'วิกฤตพรรคร่วมรัฐบาลถอนตัวและรัฐบาลผสมล่ม (Coalition Collapse)';
      crisisDesc = `เสถียรภาพพรรคร่วมรัฐบาลลดต่ำถึง ${st.coalitionStability}% ทำให้พรรคร่วมถอนตัวและต้องจัดตั้งรัฐบาลใหม่`;
      holdParliamentSession(world, st.id, 'no_confidence');
      st.coalitionStability = 58;
    } else if (!isAuth && st.oppositionPressure > 68 && st.publicApproval < 45) {
      crisisType = 'vote_of_no_confidence';
      crisisTitle = 'ญัตติอภิปรายไม่ไว้วางใจนายกรัฐมนตรี (Vote of No Confidence)';
      crisisDesc = `ฝ่ายค้านรวบรวมเสียงกดดัน (${st.oppositionPressure}%) เมื่อคะแนนนิยมรัฐบาลลดเหลือ ${st.publicApproval}%`;
      holdParliamentSession(world, st.id, 'no_confidence');
    } else if (st.economicPressure > 64 && st.publicApproval < 48) {
      crisisType = 'mass_protest';
      crisisTitle = 'การชุมนุมประท้วงใหญ่ทั่วประเทศจากวิกฤตปากท้อง (Mass Protest)';
      crisisDesc = `แรงกดดันทางเศรษฐกิจพุ่งถึง ${st.economicPressure}% จุดชนวนการประท้วงใหญ่ในเมืองหลวงและเมืองเศรษฐกิจหลัก`;
      st.stability = clamp(rnd1(st.stability - 4), 10, 99);
    } else if ((st.politicalPressures?.corruptionPressure || 30) > 60) {
      crisisType = 'corruption_scandal';
      crisisTitle = 'วิกฤตข่าวอื้อฉาวทุจริตระดับรัฐมนตรี (Major Corruption Scandal)';
      crisisDesc = `การตรวจสอบพบเครือข่ายอุปถัมภ์และทุจริตงบประมาณ ส่งผลให้รัฐมนตรีต้องลาออกและรัฐบาลเสียความชอบธรรม`;
      st.legitimacy = clamp(rnd1(st.legitimacy - 5), 10, 99);
      st.politicalPressures.corruptionPressure = 38;
    } else if (st.bureaucraticCompliance < 45 && st.legitimacy < 48) {
      crisisType = 'constitutional_crisis';
      crisisTitle = 'วิกฤตการณ์รัฐธรรมนูญและอำนาจสถาบันขัดแย้ง (Constitutional Crisis)';
      crisisDesc = `ฝ่ายบริหาร นิติบัญญัติ และระบบราชการ (${st.bureaucraticCompliance}%) ขัดแย้งในการใช้อำนาจรัฐ`;
    }

    if (crisisType) {
      const rec = {
        id: `CRISIS_${st.id}_${world.tick}`,
        type: crisisType,
        title: crisisTitle,
        desc: crisisDesc,
        year: world.year,
        date: world.dateString,
        tick: world.tick
      };
      if (!st.politicalSubsystems.activeCrises) st.politicalSubsystems.activeCrises = [];
      st.politicalSubsystems.activeCrises.unshift(rec);
      if (st.politicalSubsystems.activeCrises.length > 8) st.politicalSubsystems.activeCrises.length = 8;
      st.history.unshift({ year: world.year, date: world.dateString, type: 'CRISIS', text: `${crisisTitle}: ${crisisDesc}` });
      if (st.history.length > 25) st.history.length = 25;
      addChronicle(world, 'POLITICAL', `⚠️🏛️ [${crisisTitle} — ${st.name}] ${crisisDesc}`, st.id);
      recordStoryHighlight(world, 'POLITICAL_CRISIS_' + crisisType.toUpperCase(), `⚠️🏛️ [${crisisTitle}] ใน ${st.name}: ${crisisDesc}`, st.id);
    }
    return crisisType;
  }

  // Foreign Influence on Domestic Politics (Section 12 & Section 33: Diplomacy <-> Politics Connection)
  function executeForeignPoliticalInfluence(world, sponsorStateId, targetStateId, actionType = 'support_opposition', opts = {}) {
    const sponsor = world.states[sponsorStateId];
    const target = world.states[targetStateId];
    if (!sponsor || !target || sponsorStateId === targetStateId) return { ok: false, reason: 'Invalid states' };
    ensurePoliticalSimulationV200(world, sponsor);
    ensurePoliticalSimulationV200(world, target);

    const costMap = {
      support_government: 8,
      support_opposition: 9,
      fund_factions: 7,
      provide_weapons: 12,
      provide_intelligence: 5,
      diplomatic_protection: 4,
      economic_pressure: 6,
      sanctions: 5,
      media_influence: 5,
      covert_support: 10
    };
    const costB = opts.costB ?? (costMap[actionType] || 7);
    if (sponsor.treasuryB < costB) return { ok: false, reason: `งบคงคลังของ ${sponsor.shortName} ไม่พอ ($${costB}B)` };
    sponsor.treasuryB = rnd1(sponsor.treasuryB - costB);

    const spyNet = getOrInitSpyNetwork(world, sponsorStateId, targetStateId);
    const detectChance = clamp(
      (['support_opposition', 'provide_weapons', 'covert_support', 'fund_factions'].includes(actionType) ? 0.28 : 0.10) +
      ((target.counterIntelLevel || 60) - (spyNet.networkStrength || 45)) * 0.003,
      0.05,
      0.65
    );
    const rng = new SeededRNG((world.seed || 2026) + world.tick * 131 + hashStr(sponsorStateId + targetStateId + actionType));
    const detected = opts.forceDetected !== undefined ? opts.forceDetected : rng.chance(detectChance);

    const oppFac = (target.factions || []).find((f) => f.type === 'Opposition' || f.type === 'Underground') || target.factions?.[1];
    const govFac = (target.factions || []).find((f) => f.type === 'Government') || target.factions?.[0];
    const rel = relOf(world, sponsorStateId, targetStateId);
    const revRel = relOf(world, targetStateId, sponsorStateId);

    let effectSummary = '';
    if (actionType === 'support_opposition' || actionType === 'covert_support' || actionType === 'fund_factions' || actionType === 'provide_weapons') {
      // Prompt Section 33: Country A supports Country B opposition -> opposition funding ↑ -> faction power ↑ -> government suspicion ↑ -> intelligence activity ↑ -> diplomatic tension ↑
      if (oppFac) {
        oppFac.funding = rnd1((oppFac.funding || 10) + costB * 0.8);
        oppFac.foreignSupport = clamp((oppFac.foreignSupport || 15) + 14, 5, 98);
        oppFac.power = clamp((oppFac.power || 25) + 5, 5, 85);
        oppFac.influence = oppFac.power;
      }
      if (target.underground) {
        target.underground.secretFundingB = rnd1((target.underground.secretFundingB || 0) + costB * 0.6);
        target.underground.foreignSponsorId = sponsorStateId;
      }
      if (target.authoritarianOpposition) {
        target.authoritarianOpposition.foreignBackedOpposition = clamp((target.authoritarianOpposition.foreignBackedOpposition || 15) + 12, 5, 98);
      }
      target.oppositionPressure = clamp(rnd1((target.oppositionPressure || 35) + 5), 10, 98);
      target.stability = clamp(rnd1(target.stability - 2.5), 10, 99);
      rel.intelligenceActivity = clamp((rel.intelligenceActivity || 25) + 12, 5, 99);
      revRel.intelligenceActivity = rel.intelligenceActivity;
      effectSummary = `ทุนฝ่ายค้านใน ${target.shortName} เพิ่มเป็น $${oppFac ? oppFac.funding : costB}B • อิทธิพลฝ่ายค้านเพิ่มเป็น ${oppFac ? oppFac.power : 30}% • แรงกดดันต่อรัฐบาลเพิ่มเป็น ${target.oppositionPressure}%`;
    } else if (actionType === 'support_government' || actionType === 'diplomatic_protection') {
      // Prompt Section 33: Economic/political aid -> economic influence ↑ -> pro-A faction stronger -> government relationship improves
      if (govFac) {
        govFac.funding = rnd1((govFac.funding || 20) + costB * 0.8);
        govFac.power = clamp((govFac.power || 35) + 4, 10, 88);
        govFac.influence = govFac.power;
      }
      target.treasuryB = rnd1(target.treasuryB + costB * 0.6);
      target.stability = clamp(rnd1(target.stability + 2.5), 10, 99);
      rel.score = clamp((rel.score || 55) + 8, 5, 100);
      revRel.score = rel.score;
      rel.diplomaticTrust = clamp((rel.diplomaticTrust || 55) + 8, 5, 100);
      revRel.diplomaticTrust = rel.diplomaticTrust;
      rel.economicDependency = clamp((rel.economicDependency || 25) + 6, 5, 98);
      syncDiplomaticTierV200(rel);
      syncDiplomaticTierV200(revRel);
      effectSummary = `เสริมเสถียรภาพรัฐบาล ${target.shortName} (+2.5%) และยกระดับความสัมพันธ์ทวิภาคีเป็น ${rel.score}/100 (${rel.tier20})`;
    } else if (actionType === 'sanctions' || actionType === 'economic_pressure') {
      if (!target.sanctionedBy) target.sanctionedBy = [];
      if (!target.sanctionedBy.includes(sponsorStateId)) target.sanctionedBy.push(sponsorStateId);
      target.economicPressure = clamp(rnd1((target.economicPressure || 25) + 8), 5, 99);
      rel.economicPressure = clamp((rel.economicPressure || 20) + 18, 5, 99);
      rel.score = clamp((rel.score || 50) - 12, 0, 100);
      revRel.score = rel.score;
      syncDiplomaticTierV200(rel);
      syncDiplomaticTierV200(revRel);
      effectSummary = `กดดันทางเศรษฐกิจต่อ ${target.shortName} ทำให้อัตราแรงกดดันเศรษฐกิจพุ่งเป็น ${target.economicPressure}%`;
    } else {
      // media_influence / provide_intelligence
      target.oppositionPressure = clamp(rnd1((target.oppositionPressure || 35) + 3), 10, 98);
      effectSummary = `ปฏิบัติการข่าวสารและข่าวกรองส่งผลต่อการเมืองภายในของ ${target.shortName}`;
    }

    // Section 32: Discovery & Diplomatic Fallout
    let falloutNarrative = '';
    if (detected && ['support_opposition', 'provide_weapons', 'covert_support', 'fund_factions'].includes(actionType)) {
      rel.score = clamp((rel.score || 50) - 18, 0, 100);
      revRel.score = rel.score;
      rel.diplomaticTrust = clamp((rel.diplomaticTrust || 50) - 22, 0, 100);
      revRel.diplomaticTrust = rel.diplomaticTrust;
      rel.borderTension = clamp((rel.borderTension || 20) + 16, 0, 100);
      revRel.borderTension = rel.borderTension;
      syncDiplomaticTierV200(rel);
      syncDiplomaticTierV200(revRel);
      target.counterIntelLevel = clamp((target.counterIntelLevel || 60) + 6, 20, 99);

      falloutNarrative = `🕵️‍♂️🚨 [เปิดโปงการแทรกแซงทางการเมืองข้ามชาติ!] หน่วยต่อต้านข่าวกรองของ ${target.name} ตรวจพบว่า ${sponsor.name} แอบดำเนินปฏิบัติการ [${actionType}] (${effectSummary}) — ความสัมพันธ์ทวิภาคีดิ่งลงเหลือ ${rel.score}/100 (${rel.tier20}) เกิดวิกฤตการทูตและการประท้วงอย่างรุนแรง!`;
      addChronicle(world, 'DIPLOMACY', falloutNarrative, target.id, { sponsorStateId, targetStateId });
      recordStoryHighlight(world, 'FOREIGN_INTERFERENCE_EXPOSED', falloutNarrative, target.id, { sponsorStateId, targetStateId });
    } else {
      falloutNarrative = `🌐🏛️ [อิทธิพลต่างชาติต่อการเมืองภายใน] ${sponsor.name} ดำเนินปฏิบัติการ [${actionType}] ต่อ ${target.name} (${effectSummary})`;
      if (!opts.silent) addChronicle(world, 'DIPLOMACY', falloutNarrative, sponsor.id);
    }

    return {
      ok: true,
      actionType,
      costB,
      detected,
      detectionChance: +detectChance.toFixed(2),
      effectSummary,
      narrative: falloutNarrative
    };
  }

  // -------------------------------------------------------------------------
  // 3. MILITARY WARFARE 2.0 (Hierarchy, Unit Data, Commander Effect, Objectives, Fronts, Logistics, Base Capacity, Fog of War & Intel)
  // -------------------------------------------------------------------------
  function ensureMilitaryWarfareV200(world) {
    if (!world) return;
    if (!world.militaryUnits || Object.keys(world.militaryUnits).length === 0) ensureDeepMilitaryGraphV150(world);

    // 1. State-Scaled Hierarchy (Section 14: State -> Military -> Service -> Command -> Army/Corps -> Division -> Brigade -> Battalion -> Unit)
    Object.values(world.states).forEach((st) => {
      const gdp = st.gdpB || 500;
      const scale = gdp >= 3000 ? 'Superpower Full Echelon (8 Levels: State ➔ Service ➔ Theater Command ➔ Field Army ➔ Corps ➔ Division ➔ Brigade ➔ Battalion)'
        : gdp >= 1200 ? 'Regional Power Echelon (6 Levels: State ➔ Service ➔ Command ➔ Corps/Army ➔ Division ➔ Brigade)'
        : 'Compact Defense Force (5 Levels: State ➔ Service ➔ Command ➔ Brigade ➔ Battalion)';
      st.militaryScaleProfile = scale;
      if (st.mobilizationLevel === undefined) st.mobilizationLevel = getWarsOf(world, st.id).length > 0 ? 65 : 25;
      if (st.reserveForces === undefined) st.reserveForces = Math.round((st.gdpB || 500) * 45);
      if (st.prisonersHeld === undefined) st.prisonersHeld = 0;
    });

    // 2. Enrich all Military Units (Section 15: 15 canonical unit fields)
    Object.values(world.militaryUnits || {}).forEach((u) => {
      const st = world.states[u.stateId];
      const cmd = u.commanderId ? world.npcs[u.commanderId] : null;
      if (u.personnel === undefined) u.personnel = u.troops || 10000;
      u.troops = u.personnel;
      if (!u.commander) u.commander = u.commanderId;
      if (!u.doctrine) u.doctrine = st ? st.doctrineType || 'Combined Arms' : 'Combined Arms';
      if (u.experience === undefined) u.experience = cmd ? (cmd.experience?.combatExp || 65) : 65;
      if (u.supply === undefined) u.supply = 88;
      if (u.ammunition === undefined) u.ammunition = 88;
      if (u.fuel === undefined) u.fuel = 88;
      if (u.maintenance === undefined) u.maintenance = 90;
      if (u.intelligence === undefined) u.intelligence = st?.militaryReadiness?.intelligence || 80;
      if (u.mobility === undefined) u.mobility = u.unitType?.includes('Armored') ? 88 : 78;
      if (!u.echelonLevel) {
        u.echelonLevel = (st && st.gdpB >= 2000) ? 'Division (กองพล)' : 'Brigade (กองพลน้อย/กรมผสม)';
      }
      // Recompute unit combatPower including Commander Effect & Supply Shortage Effect (Sections 15, 16, 19)
      recalculateUnitCombatPowerV200(world, u);
    });

    // 3. Enforce Base Capacity Limits & Effects (Sections 20 & 23)
    Object.values(world.camps || {}).forEach((cp) => {
      ensureCampDeepProfileV170(world, cp);
      const stUnits = Object.values(world.militaryUnits || {}).filter((u) => u.campId === cp.id).map((u) => u.id);
      cp.stationedUnits = stUnits;
      if (cp.capacity === undefined) {
        cp.capacity = cp.type === 'airbase' ? (cp.aircraftCapacity || 96) : cp.type === 'naval_base' ? (cp.berthCapacity || 28) : 35000;
      }
      if (cp.maintenance === undefined) cp.maintenance = cp.maintenanceCapacity || 90;
      if (cp.strategicImportance === undefined) cp.strategicImportance = cp.type === 'missile_base' || cp.type === 'naval_base' || cp.type === 'airbase' ? 92 : 82;

      // Check over-capacity penalty (Section 23: stateless non-compounding readiness/maintenance/vulnerability)
      recomputeBaseCapacityPenalty(cp);
    });

    // 4. Enrich Active Wars & Fronts with Warfare 2.0 fields (Sections 17, 18, 24, 25)
    (world.wars || []).forEach((war) => {
      ensureWarMultiFrontsV200(world, war);
    });
  }

  function recalculateUnitCombatPowerV200(world, u) {
    if (!u) return 0;
    const cmd = u.commanderId ? world.npcs[u.commanderId] : null;
    if (cmd && cmd.militaryAbility === undefined) ensureNPCPowerModelV200(world, cmd);

    // Section 16: Commander Effect
    const cmdMil = cmd ? (cmd.militaryAbility || 65) : 60;
    const cmdLog = cmd ? (cmd.knowledge?.logistics || 60) : 60;
    const cmdMorale = cmd ? (cmd.charisma || 65) : 60;
    const cmdIntel = cmd ? (cmd.intelligenceAbility || 60) : 60;
    const cmdComp = cmd ? (cmd.competence || 65) : 60;

    const commanderMult = cmd
      ? clamp(
          0.75 + (cmdMil / 100) * 0.25 + (cmdLog / 100) * 0.12 + (cmdMorale / 100) * 0.10 + (cmdIntel / 100) * 0.08 - (cmdComp < 45 ? 0.15 : 0),
          0.60,
          1.40
        )
      : 0.85;

    // Section 19: Non-Compounding Supply Shortage Penalties
    if (u.baseReadiness === undefined) u.baseReadiness = u.readiness || 85;
    if (u.baseMobility === undefined) u.baseMobility = u.mobility || 80;
    if (u.baseMorale === undefined) u.baseMorale = u.morale || 80;

    const supAvg = (finiteNum(u.supply, 85) + finiteNum(u.ammunition, 85) + finiteNum(u.fuel, 85)) / 3;
    if (supAvg < 55) {
      const shortage = (55 - supAvg) * 0.25;
      u.readiness = clamp(Math.round(u.baseReadiness - shortage), 15, 100);
      u.mobility = clamp(Math.round(u.baseMobility - shortage * 1.1), 15, 100);
      u.morale = clamp(Math.round(u.baseMorale - shortage * 0.9), 15, 100);
      u.attritionRatePct = rnd1(clamp((55 - supAvg) * 0.18, 0.5, 12));
    } else {
      u.readiness = u.baseReadiness;
      u.mobility = u.baseMobility;
      u.morale = u.baseMorale;
      u.attritionRatePct = 0.2;
    }

    let realEqCount = Number.isFinite(u.equipmentCount) ? u.equipmentCount : null;
    if (realEqCount === null && u.campId && world.camps && world.camps[u.campId] && world.camps[u.campId].equipment) {
      const camp = world.camps[u.campId];
      let campEqTotal = 0;
      for (const catKey in camp.equipment) {
        const bucket = camp.equipment[catKey];
        if (bucket && typeof bucket === 'object') {
          for (const itemKey in bucket) campEqTotal += finiteNum(bucket[itemKey], 0);
        }
      }
      const campTroops = Math.max(1, finiteNum(camp.troops, 0));
      const share = clamp(finiteNum(u.personnel, 10000) / campTroops, 0.15, 1.0);
      realEqCount = Math.max(0, Math.round(campEqTotal * share));
      u.equipmentCount = realEqCount;
    }
    const eqScore = (realEqCount !== null ? realEqCount : 120) * 8;
    const basePower = ((u.personnel || 10000) * 0.12 + eqScore) * ((u.readiness || 85) / 100) * ((u.morale || 85) / 100) * (supAvg / 100);
    u.combatPower = Math.max(50, Math.round(basePower * commanderMult));
    u.commanderEffectSummary = cmd
      ? `ผบ. ${cmd.name} (Mil ${cmdMil}, Log ${cmdLog}, Comp ${cmdComp} ➔ ตัวคูณการรบ ×${commanderMult.toFixed(2)})`
      : 'ไม่มี ผบ. ประจำหน่วย (×0.85)';
    return u.combatPower;
  }

  function ensureWarMultiFrontsV200(world, war) {
    if (!war) return;
    ensureWarMultiFronts(world, war);
    ensureWarEscalationAndObjectives(world, war);

    const stA = world.states[war.attackerId];
    const stB = world.states[war.defenderId];
    if (!war.objectiveId) {
      if (stA?.policy === 'Naval Expansion') war.objectiveId = 'blockade';
      else if (stA?.policy === 'Expansionist') war.objectiveId = 'capture_city';
      else if (stA?.policy === 'Militarist') war.objectiveId = 'destroy_enemy_military';
      else war.objectiveId = 'capture_territory';
    }
    const objSpec = WAR_OBJECTIVES_V200.find((o) => o.id === war.objectiveId) || WAR_OBJECTIVES_V200[0];
    war.strategicObjective = objSpec.label;

    // Pre-attack Intelligence & Fog of War assessment for both sides (Sections 24 & 25)
    war.intelAssessment = {
      [war.attackerId]: getNonOmniscientAssessment(world, war.attackerId, war.defenderId),
      [war.defenderId]: getNonOmniscientAssessment(world, war.defenderId, war.attackerId)
    };

    const unitsA = Object.values(world.militaryUnits || {}).filter((u) => u.stateId === war.attackerId).map((u) => u.id);
    const unitsB = Object.values(world.militaryUnits || {}).filter((u) => u.stateId === war.defenderId).map((u) => u.id);
    const cmdA = stA?.positions?.SUPREME_COMMANDER || stA?.positions?.ARMY_CHIEF || null;
    const cmdB = stB?.positions?.SUPREME_COMMANDER || stB?.positions?.ARMY_CHIEF || null;
    const weathers = ['Clear (แจ่มใส)', 'Monsoon Rain (ฝนตกหนัก/โคลน)', 'Overcast (เมฆปกคลุม)', 'Heatwave (อากาศร้อนจัด)'];

    (war.fronts || []).forEach((fr, idx) => {
      fr.attacker = war.attackerId;
      fr.defender = war.defenderId;
      if (!fr.location) fr.location = fr.name;
      if (!fr.units) fr.units = [...unitsA.slice(0, 2), ...unitsB.slice(0, 2)];
      if (!fr.commander) fr.commander = { attackerCommanderId: cmdA, defenderCommanderId: cmdB };
      const supA = stA?.militaryReadiness ? Math.round((stA.militaryReadiness.fuel + stA.militaryReadiness.ammunition) * 0.5) : 82;
      const supB = stB?.militaryReadiness ? Math.round((stB.militaryReadiness.fuel + stB.militaryReadiness.ammunition) * 0.5) : 82;
      fr.supplyStatus = { attackerSupply: supA, defenderSupply: supB };
      if (!fr.weather) fr.weather = weathers[(idx + Math.floor((world.tick || 0) / 10)) % weathers.length];
      if (fr.strategicValue === undefined) fr.strategicValue = idx === 0 ? 94 : idx === 1 ? 82 : 88;
      const ratio = (fr.attackerPower + 100) / Math.max(100, fr.defenderPower + 100);
      fr.pressure = clamp(Math.round(ratio * 55), 10, 99);
      fr.momentum = clamp(Math.round(((fr.controlPct || 50) - 50) * 1.8), -95, 95);
      fr.whyWarDecision = [
        `เป้าหมายสงคราม (Objective): ${war.strategicObjective}`,
        `ทำไมจึงรุก/ตั้งรับ: กำลังประเมินฝ่ายรุก ${fr.attackerPower} vs ฝ่ายรับ ${fr.defenderPower} (Pressure ${fr.pressure}, Momentum ${fr.momentum > 0 ? '+' : ''}${fr.momentum})`,
        `สถานะเสบียงแนวรบ: ${war.attackerId} ${supA}% vs ${war.defenderId} ${supB}% • สภาพอากาศ ${fr.weather}`
      ];
    });
  }

  // Military Intelligence Operation (Section 26: reconnaissance, surveillance, signals_intelligence, human_intelligence, satellite_intelligence, counterintelligence)
  function executeMilitaryIntelOp(world, actorStateId, targetStateId, opType = 'reconnaissance') {
    const actor = world.states[actorStateId];
    const target = world.states[targetStateId];
    if (!actor || !target) return { ok: false, reason: 'Invalid states' };
    const spec = MILITARY_INTEL_SPECS_V200[opType] || MILITARY_INTEL_SPECS_V200.reconnaissance;
    if (opType === 'satellite_intelligence' && (actor.spaceProgram?.reconSatellites || 0) < 1) {
      return { ok: false, reason: `${actor.shortName} ยังไม่มีดาวเทียมลาดตระเวนในวงโคจร` };
    }
    if (actor.treasuryB < spec.costB) return { ok: false, reason: `งบคงคลังไม่พอ ($${spec.costB}B)` };
    actor.treasuryB = rnd1(actor.treasuryB - spec.costB);

    const spyNet = getOrInitSpyNetwork(world, actorStateId, targetStateId);
    const rng = new SeededRNG((world.seed || 2026) + world.tick * 97 + hashStr(actorStateId + targetStateId + opType));
    const successChance = clamp(spec.baseSuccess + (actor.militaryReadiness?.intelligence || 75) * 0.002 - (target.counterIntelLevel || 60) * 0.002, 0.25, 0.96);
    const succeeded = rng.chance(successChance);
    const detected = rng.chance(spec.detectRisk);

    if (succeeded) {
      spyNet.networkStrength = clamp(spyNet.networkStrength + 8, 10, 99);
      spyNet.lastIntelReliability = spec.reliability;
      if (actor.militaryReadiness) {
        actor.militaryReadiness.intelligence = clamp((actor.militaryReadiness.intelligence || 80) + 3, 20, 99);
      }
    }
    const assessment = getNonOmniscientAssessment(world, actorStateId, targetStateId);
    const narrative = `📡🔍 [ข่าวกรองทางทหาร — ${spec.label}] ${actor.name} ปฏิบัติการข่าวกรองต่อ ${target.name}: ${succeeded ? `สำเร็จ (ลดความคลาดเคลื่อน Fog of War เหลือ ±${assessment.uncertaintyPct}%, ความน่าเชื่อถือ ${spec.reliability}%)` : 'ถูกระบบลวงทางยุทธวิธีสกัดกั้น'}${detected ? ' (ฝ่ายตรงข้ามตรวจพบสัญญาณ!)' : ''}`;
    addChronicle(world, 'MILITARY', narrative, actor.id);
    return { ok: true, succeeded, detected, reliability: spec.reliability, assessment, narrative };
  }

  // -------------------------------------------------------------------------
  // 4. DIPLOMACY 2.0 & INTELLIGENCE / COVERT ACTION 2.0 (Sections 27-32)
  // -------------------------------------------------------------------------
  function syncDiplomaticTierV200(rel) {
    if (!rel) return 'neutral';
    const sc = rel.score ?? 55;
    if (rel.status === 'War' || sc < 20) rel.tier20 = 'hostile';
    else if (rel.status === 'Hostile' || sc < 38) rel.tier20 = 'tense';
    else if (rel.status === 'Alliance' || sc >= 86) rel.tier20 = 'alliance';
    else if (sc >= 76) rel.tier20 = 'strategic_partner';
    else if (sc >= 66) rel.tier20 = 'partner';
    else if (sc >= 54) rel.tier20 = 'friendly';
    else rel.tier20 = 'neutral';
    return rel.tier20;
  }

  function ensureDiplomacyAndIntelV200(world) {
    if (!world) return;
    if (world._dipIntelV200Ready && world.intelligenceOps && world.spyNetworks) return;
    ensureDeepDiplomacyAndBlocsV170(world);
    if (!Array.isArray(world.intelligenceOps)) world.intelligenceOps = [];
    if (!world.spyNetworks) world.spyNetworks = {};
    if (!Array.isArray(world.storyHighlights)) world.storyHighlights = [];

    const stateIds = Object.keys(world.states);
    for (let i = 0; i < stateIds.length; i++) {
      const a = stateIds[i];
      const stA = world.states[a];
      if (stA.counterIntelLevel === undefined) {
        stA.counterIntelLevel = clamp(Math.round(62 + (stA.militaryReadiness?.intelligence || 75) * 0.25), 30, 96);
      }
      for (let j = 0; j < stateIds.length; j++) {
        const b = stateIds[j];
        if (a === b) continue;
        const stB = world.states[b];
        const rel = stA.relations[b];
        if (!rel) continue;
        // 9 Required Bilateral Dimensions (Section 27):
        // trust, tradeDependency, militaryDependency, diplomaticTrust, ideologicalAffinity, borderTension, historicalGrievance, intelligenceActivity, economicPressure
        if (rel.trust === undefined) rel.trust = rel.diplomaticTrust ?? rel.score ?? 55;
        if (rel.tradeDependency === undefined) rel.tradeDependency = rel.economicDependency ?? 25;
        if (rel.militaryDependency === undefined) rel.militaryDependency = rel.armsDependency ?? 15;
        if (rel.diplomaticTrust === undefined) rel.diplomaticTrust = rel.trust;
        if (rel.ideologicalAffinity === undefined) {
          rel.ideologicalAffinity = stA.regimeCategory === stB.regimeCategory ? 78 : 42;
        }
        if (rel.borderTension === undefined) rel.borderTension = 15;
        if (rel.historicalGrievance === undefined) rel.historicalGrievance = (stA.rivalries || []).includes(b) ? 68 : 12;
        if (rel.intelligenceActivity === undefined) rel.intelligenceActivity = (stA.rivalries || []).includes(b) ? 55 : 18;
        if (rel.economicPressure === undefined) rel.economicPressure = (stB.sanctionedBy || []).includes(a) ? 65 : 10;
        syncDiplomaticTierV200(rel);
        rel.whyDiplomacy = `ระดับ ${rel.tier20.toUpperCase()} (Score ${rel.score}) • Trust ${rel.trust} • พึ่งพาการค้า ${rel.tradeDependency}% • พึ่งพาทหาร ${rel.militaryDependency}% • อุดมการณ์ ${rel.ideologicalAffinity}% • ตึงเครียดชายแดน ${rel.borderTension}%`;
      }
    }

    world._dipIntelV200Ready = true;
    // Seed initial active intelligence operations if empty so UI & tests have immediate live operations
    if (world.intelligenceOps.length === 0) {
      const seedPairs = [
        { s: 'US', t: 'CN', op: 'industrial_espionage' },
        { s: 'CN', t: 'US', op: 'spy_network' },
        { s: 'IL', t: 'IR', op: 'sabotage' },
        { s: 'RU', t: 'UA', op: 'influence_operation' }
      ];
      seedPairs.forEach((p, idx) => {
        if (world.states[p.s] && world.states[p.t]) {
          const spec = COVERT_ACTION_SPECS_V200[p.op];
          world.intelligenceOps.push({
            id: `INTELOP_${p.s}_${p.t}_${idx + 1}`,
            sponsorStateId: p.s,
            targetStateId: p.t,
            opType: p.op,
            label: spec.label,
            costB: spec.costB,
            duration: spec.duration,
            remainingDays: spec.duration - 5,
            successChance: spec.baseSuccess,
            discoveryChance: spec.baseDetect,
            informantLoyalty: 76,
            agentRisk: 22,
            active: true,
            succeeded: true,
            detected: false,
            consequence: 'กำลังรวบรวมข่าวกรองเชิงลึกและขยายเครือข่ายสายลับ',
            whyOutcome: `ศักยภาพข่าวกรองของ ${p.s} (${world.states[p.s].militaryReadiness?.intelligence || 85}) สูงกว่าระดับตรวจจับเบื้องต้นของ ${p.t}`
          });
        }
      });
    }
  }

  function getOrInitSpyNetwork(world, sponsorId, targetId) {
    if (!world || !sponsorId || !targetId || sponsorId === targetId) return null;
    if (!world.spyNetworks) world.spyNetworks = {};
    const key = `${sponsorId}_${targetId}`;
    if (!world.spyNetworks[key]) {
      const stS = world.states[sponsorId];
      const isRival = (stS?.rivalries || []).includes(targetId);
      world.spyNetworks[key] = {
        id: `SPYNET_${key}`,
        sponsorStateId: sponsorId,
        targetStateId: targetId,
        networkStrength: isRival ? 54 : 32,
        informantsCount: isRival ? 6 : 2,
        politicalContacts: isRival ? 2 : 1,
        militaryContacts: isRival ? 2 : 0,
        informantLoyalty: 75,
        agentRisk: isRival ? 28 : 14,
        lastIntelReliability: 78
      };
    }
    return world.spyNetworks[key];
  }

  // Conditional Alliance Behavior (Section 29: Ally evaluates treatyObligation, nationalInterest, militaryCapability, domesticPolitics, economicCost, publicOpinion, riskOfEscalation)
  function evaluateAllyIntervention(world, allyStateId, belligerentStateId, enemyStateId, war = null) {
    const ally = world.states[allyStateId];
    const bell = world.states[belligerentStateId];
    const enemy = world.states[enemyStateId];
    if (!ally || !bell || !enemy || ally.isExiled) return { willJoinWar: false, supportType: 'none', score: 0, breakdown: {} };

    const relToBell = relOf(world, allyStateId, belligerentStateId);
    const relToEnemy = relOf(world, allyStateId, enemyStateId);
    const sharedAlliance = (world.alliances || []).find((a) => a.members.includes(allyStateId) && a.members.includes(belligerentStateId));

    const treatyObligation = relToBell.status === 'Alliance' ? 85 : sharedAlliance ? ((/defen[cs]e/i.test(String(sharedAlliance.type || '')) || sharedAlliance.category === 'MILITARY_DEFENSE') ? 82 : 55) : 25;
    const nationalInterest = clamp(Math.round((100 - (relToEnemy.score || 50)) * 0.6 + (relToBell.tradeDependency || 30) * 0.4), 10, 95);
    const allyPot = calculateStateCombatPotential(world, allyStateId);
    const enemyPot = calculateStateCombatPotential(world, enemyStateId);
    const militaryCapability = clamp(Math.round((allyPot.totalPower / Math.max(300, enemyPot.totalPower)) * 60), 15, 95);
    const domesticPolitics = clamp(Math.round((ally.stability || 70) * 0.6 + (ally.coalitionStability || 70) * 0.4 - (ally.warExhaustion || 0) * 0.8), 5, 95);
    const economicCost = clamp(Math.round((relToEnemy.tradeDependency || 20) * 0.7 + (ally.treasuryB < 60 ? 35 : 15)), 10, 95);
    const publicOpinion = clamp(Math.round((ally.informationOps?.warSupport || 50) * 0.7 + (ally.approval || 65) * 0.3), 10, 95);
    const riskOfEscalation = (enemy.nuclear?.warheads || 0) > 0 ? 78 : 35;

    const interventionScore = Math.round(
      treatyObligation * 0.25 +
      nationalInterest * 0.20 +
      militaryCapability * 0.18 +
      domesticPolitics * 0.15 +
      publicOpinion * 0.12 -
      economicCost * 0.18 -
      riskOfEscalation * 0.12
    );

    const willJoinWar = interventionScore >= 48 && ally.stability >= 45 && (ally.warExhaustion || 0) < 55;
    const supportType = willJoinWar ? 'direct_military_intervention' : interventionScore >= 28 ? 'proxy_weapons_and_intel_aid' : 'diplomatic_statement_only';

    const whyAlliance = `คะแนนตัดสินใจช่วยพันธมิตร ${interventionScore}/100 (พันธะสัญญา ${treatyObligation}, ผลประโยชน์ชาติ ${nationalInterest}, ขีดความสามารถทหาร ${militaryCapability}, การเมืองภายใน ${domesticPolitics}, ต้นทุนเศรษฐกิจ -${economicCost}, ความเสี่ยงบานปลาย -${riskOfEscalation}) ➔ ${supportType}`;
    return {
      willJoinWar,
      supportType,
      score: interventionScore,
      whyAlliance,
      breakdown: { treatyObligation, nationalInterest, militaryCapability, domesticPolitics, economicCost, publicOpinion, riskOfEscalation }
    };
  }

  // 17 Diplomatic Actions (Section 28)
  function executeDiplomaticAction20(world, actorStateId, targetStateId, actionType = 'negotiate', opts = {}) {
    const A = world.states[actorStateId];
    const B = world.states[targetStateId];
    if (!A || !B || actorStateId === targetStateId) return { ok: false, reason: 'Invalid states' };
    ensureDiplomacyAndIntelV200(world);
    const rel = relOf(world, actorStateId, targetStateId);
    const rev = relOf(world, targetStateId, actorStateId);

    let msg = '';
    switch (actionType) {
      case 'negotiate':
        rel.score = clamp(rel.score + 6, 0, 100);
        rel.trust = clamp((rel.trust || 50) + 6, 0, 100);
        rel.borderTension = clamp((rel.borderTension || 20) - 5, 0, 100);
        msg = `🤝 [การเจรจาทางการทูต] ${A.name} และ ${B.name} เปิดโต๊ะเจรจาทวิภาคี ยกระดับความไว้วางใจเป็น ${rel.trust}%`;
        break;
      case 'warn':
      case 'threaten':
      case 'demand':
        rel.score = clamp(rel.score - (actionType === 'threaten' ? 10 : 6), 0, 100);
        rel.borderTension = clamp((rel.borderTension || 20) + 12, 0, 100);
        rel.trust = clamp((rel.trust || 50) - 8, 0, 100);
        msg = `⚠️📢 [${actionType.toUpperCase()}] ${A.name} ส่งคำเตือนและแรงกดดันทางการทูตต่อ ${B.name} (ความตึงเครียดพรมแดน ${rel.borderTension}%)`;
        break;
      case 'offer_aid':
        if (A.treasuryB >= 10) {
          A.treasuryB = rnd1(A.treasuryB - 10);
          B.treasuryB = rnd1(B.treasuryB + 10);
        }
        rel.score = clamp(rel.score + 9, 0, 100);
        rel.trust = clamp((rel.trust || 50) + 8, 0, 100);
        rel.tradeDependency = clamp((rel.tradeDependency || 25) + 6, 0, 100);
        // Diplomacy <-> Politics: Pro-A faction in B gains strength!
        if (B.factions && B.factions[0]) {
          B.factions[0].power = clamp((B.factions[0].power || 35) + 3, 5, 90);
          B.factions[0].influence = B.factions[0].power;
        }
        msg = `💝💰 [ความช่วยเหลือทางเศรษฐกิจ] ${A.name} มอบเงินช่วยเหลือ $10B แก่ ${B.name} เสริมสร้างอิทธิพลทางเศรษฐกิจและความสัมพันธ์ (${rel.score}/100)`;
        break;
      case 'offer_weapons':
        executeInternationalArmsDeal(world, B.id, A.id);
        rel.militaryDependency = clamp((rel.militaryDependency || 20) + 12, 0, 100);
        rel.score = clamp(rel.score + 7, 0, 100);
        msg = `📦🛡️ [ส่งมอบอาวุธยุทโธปกรณ์] ${A.name} ส่งมอบอาวุธและที่ปรึกษาทางทหารให้ ${B.name} (ความพึ่งพาทางทหาร ${rel.militaryDependency}%)`;
        break;
      case 'military_exercise':
        rel.militaryCoop = clamp((rel.militaryCoop || 50) + 10, 0, 100);
        rel.score = clamp(rel.score + 5, 0, 100);
        if (A.militaryReadiness) A.militaryReadiness.training = clamp((A.militaryReadiness.training || 82) + 2, 30, 99);
        if (B.militaryReadiness) B.militaryReadiness.training = clamp((B.militaryReadiness.training || 82) + 2, 30, 99);
        // Military <-> Diplomacy: Neighboring rivals feel threatened!
        (A.rivalries || []).forEach((rId) => {
          const rRel = relOf(world, A.id, rId);
          if (rRel) rRel.borderTension = clamp((rRel.borderTension || 25) + 8, 0, 100);
        });
        msg = `🎖️🚢 [การซ้อมรบร่วมทางยุทธศาสตร์] ${A.name} และ ${B.name} จัดการซ้อมรบผสม เพิ่มการป้องปรามแต่ทำให้ประเทศคู่แข่งระแวงเพิ่มขึ้น`;
        break;
      case 'intelligence_sharing':
        rel.intelSharing = clamp((rel.intelSharing || 30) + 15, 0, 100);
        rel.trust = clamp((rel.trust || 50) + 7, 0, 100);
        msg = `🛰️🔐 [ข้อตกลงแบ่งปันข่าวกรอง] ${A.name} และ ${B.name} เชื่อมโยงเครือข่ายข่าวกรองร่วม (${rel.intelSharing}%)`;
        break;
      case 'sanctions':
      case 'embargo':
        if (!B.sanctionedBy) B.sanctionedBy = [];
        if (!B.sanctionedBy.includes(A.id)) B.sanctionedBy.push(A.id);
        rel.score = clamp(rel.score - 15, 0, 100);
        rel.economicPressure = clamp((rel.economicPressure || 20) + 22, 0, 100);
        B.economicPressure = clamp(rnd1((B.economicPressure || 25) + 8), 5, 99);
        msg = `🚫📉 [${actionType === 'embargo' ? 'การปิดล้อมทางการค้า (Embargo)' : 'มาตรการคว่ำบาตร (Sanctions)'}] ${A.name} ประกาศคว่ำบาตร ${B.name} กระทบห่วงโซ่อุปทานและเพิ่มแรงกดดันเศรษฐกิจเป็น ${B.economicPressure}%`;
        break;
      case 'trade_agreement':
        rel.tradeVolumeB = rnd1((rel.tradeVolumeB || 15) * 1.2 + 5);
        rel.tradeDependency = clamp((rel.tradeDependency || 25) + 8, 0, 100);
        rel.score = clamp(rel.score + 8, 0, 100);
        A.gdpB = rnd1(A.gdpB + 12);
        B.gdpB = rnd1(B.gdpB + 12);
        msg = `📈🚢 [ความตกลงการค้าเสรีทวิภาคี] ${A.name} และ ${B.name} ลงนามขยายการค้าสู่ $${rel.tradeVolumeB}B/ปี`;
        break;
      case 'defense_agreement':
      case 'alliance':
        setDiplomaticStatus(world, A.id, B.id, 'Alliance');
        rel.score = 90;
        rel.trust = 88;
        rel.militaryCoop = 88;
        msg = `🛡️🤝 [สนธิสัญญาป้องกันร่วม/พันธมิตร] ${A.name} และ ${B.name} ยกระดับเป็นพันธมิตรทางทหารอย่างเป็นทางการ`;
        break;
      case 'mediation':
      case 'peace_proposal':
      case 'ceasefire': {
        const war = (world.wars || []).find((w) => (w.attackerId === A.id && w.defenderId === B.id) || (w.attackerId === B.id && w.defenderId === A.id));
        if (war) {
          endWarPeace(world, war, A.id, B.id, 'ข้อตกลงหยุดยิงและสันติภาพทางการทูต');
        } else {
          setDiplomaticStatus(world, A.id, B.id, 'Peace');
        }
        rel.score = Math.max(55, rel.score);
        rel.borderTension = Math.max(10, (rel.borderTension || 40) - 20);
        msg = `🕊️📜 [${actionType === 'ceasefire' ? 'ข้อตกลงหยุดยิง' : 'แผนสันติภาพและการไกล่เกลี่ย'}] ${A.name} และ ${B.name} บรรลุข้อตกลงยุติการปะทะ`;
        break;
      }
      case 'secret_agreement':
        rel.secretPact = true;
        rel.intelSharing = clamp((rel.intelSharing || 30) + 18, 0, 100);
        rel.trust = clamp((rel.trust || 50) + 10, 0, 100);
        msg = `🕶️📜 [ข้อตกลงลับทางยุทธศาสตร์] ${A.name} และ ${B.name} ทำข้อตกลงลับด้านข่าวกรองและความมั่นคง`;
        break;
    }

    // Mirror bilateral fields
    rev.score = rel.score;
    rev.trust = rel.trust;
    rev.diplomaticTrust = rel.trust;
    rev.borderTension = rel.borderTension;
    rev.tradeDependency = rel.tradeDependency;
    rev.militaryDependency = rel.militaryDependency;
    rev.economicPressure = rel.economicPressure;
    syncDiplomaticTierV200(rel);
    syncDiplomaticTierV200(rev);
    rel.whyDiplomacy = `Action ล่าสุด: ${actionType} • ระดับ ${rel.tier20.toUpperCase()} (Score ${rel.score}, Trust ${rel.trust}, Tension ${rel.borderTension}%)`;
    rev.whyDiplomacy = rel.whyDiplomacy;

    addChronicle(world, 'DIPLOMACY', msg, A.id);
    return { ok: true, actionType, relation: rel, narrative: msg };
  }

  // Covert Intelligence & Proxy Operations (Sections 30, 31, 32)
  function executeCovertIntelOp(world, sponsorStateId, targetStateId, opType = 'spy_network', opts = {}) {
    const sponsor = world.states[sponsorStateId];
    const target = world.states[targetStateId];
    if (!sponsor || !target || sponsorStateId === targetStateId) return { ok: false, reason: 'Invalid states' };
    ensureDiplomacyAndIntelV200(world);

    const spec = COVERT_ACTION_SPECS_V200[opType] || COVERT_ACTION_SPECS_V200.spy_network;
    if (sponsor.treasuryB < spec.costB) return { ok: false, reason: `งบคงคลังของ ${sponsor.shortName} ไม่พอ ($${spec.costB}B)` };
    sponsor.treasuryB = rnd1(sponsor.treasuryB - spec.costB);

    const spyNet = getOrInitSpyNetwork(world, sponsorStateId, targetStateId);
    const rng = new SeededRNG((world.seed || 2026) + world.tick * 173 + hashStr(sponsorStateId + targetStateId + opType));
    const sponsorIntel = sponsor.militaryReadiness?.intelligence || 80;
    const targetCI = target.counterIntelLevel || 65;

    const successChance = clamp(spec.baseSuccess + (sponsorIntel - targetCI) * 0.004 + spyNet.networkStrength * 0.002, 0.18, 0.95);
    const discoveryChance = clamp(spec.baseDetect + (targetCI - sponsorIntel) * 0.003 + (spyNet.agentRisk || 20) * 0.002, 0.04, 0.65);

    const succeeded = opts.forceSuccess !== undefined ? opts.forceSuccess : rng.chance(successChance);
    const detected = opts.forceDetected !== undefined ? opts.forceDetected : (opType !== 'counterintelligence' && rng.chance(discoveryChance));

    let consequence = '';
    if (opType === 'counterintelligence') {
      sponsor.counterIntelLevel = clamp((sponsor.counterIntelLevel || 65) + 6, 20, 99);
      const hostileNet = getOrInitSpyNetwork(world, targetStateId, sponsorStateId);
      hostileNet.networkStrength = clamp(hostileNet.networkStrength - 12, 5, 95);
      consequence = `ยกระดับการต่อต้านข่าวกรองของ ${sponsor.shortName} เป็น ${sponsor.counterIntelLevel}% และทำลายสายลับของ ${target.shortName}`;
    } else if (succeeded) {
      if (opType === 'spy_network' || opType === 'informants') {
        spyNet.networkStrength = clamp(spyNet.networkStrength + 10, 10, 99);
        spyNet.informantsCount += 2;
        consequence = `ขยายเครือข่ายสายลับใน ${target.shortName} สู่ระดับ ${spyNet.networkStrength}% (ผู้ให้ข่าว ${spyNet.informantsCount} ราย)`;
      } else if (opType === 'political_contacts' || opType === 'covert_funding' || opType === 'influence_operation') {
        executeForeignPoliticalInfluence(world, sponsorStateId, targetStateId, 'support_opposition', { costB: 0, forceDetected: detected, silent: true });
        spyNet.politicalContacts += 1;
        consequence = `แทรกแซงการเมืองและหนุนฝ่ายค้านใน ${target.shortName} (แรงกดดันฝ่ายค้าน ${target.oppositionPressure}%)`;
      } else if (opType === 'military_contacts') {
        spyNet.militaryContacts += 1;
        target.militaryLoyalty = clamp((target.militaryLoyalty || 75) - 5, 15, 99);
        // Secret contact with a general in target state
        const targetGen = Object.values(world.npcs).find((n) => n.alive && n.stateId === target.id && n.track === 'military' && n.stage >= 5);
        const sponsorIntelChief = sponsor.positions?.INTELLIGENCE_CHIEF ? world.npcs[sponsor.positions.INTELLIGENCE_CHIEF] : null;
        if (targetGen && sponsorIntelChief) {
          addOrUpdateNPCRelationship(world, sponsorIntelChief, targetGen, 'secretContact', 58, `สายลับ ${sponsor.shortName} ติดต่อลับกับนายพลของ ${target.shortName}`, true);
        }
        consequence = `สร้างสายสัมพันธ์ลับในกองทัพ ${target.shortName} ส่งผลให้ความภักดีกองทัพต่อรัฐบาลลดลงเหลือ ${target.militaryLoyalty}%`;
      } else if (opType === 'industrial_espionage') {
        sponsor.researchPoints = (sponsor.researchPoints || 0) + 18;
        consequence = `จารกรรมข้อมูลเทคโนโลยีจาก ${target.shortName} สำเร็จ (+18 แต้มวิจัย R&D)`;
      } else if (opType === 'sabotage') {
        executeLogisticsInterdiction(world, sponsorStateId, targetStateId, 'sabotage');
        consequence = `วินาศกรรมคลังเสบียงและสายส่งกำลังบำรุงใน ${target.shortName} สำเร็จ`;
      } else {
        consequence = `แบ่งปันข้อมูลข่าวกรองเชิงลึกสำเร็จ`;
      }
    } else {
      consequence = `ปฏิบัติการถูกสกัดกั้นโดยหน่วยต่อต้านข่าวกรองของ ${target.shortName} (Counter-Intel ${targetCI}%)`;
    }

    const rel = relOf(world, sponsorStateId, targetStateId);
    const rev = relOf(world, targetStateId, sponsorStateId);
    rel.intelligenceActivity = clamp((rel.intelligenceActivity || 25) + 10, 5, 99);
    rev.intelligenceActivity = rel.intelligenceActivity;

    if (detected) {
      // Section 32: Intelligence Discovery Fallout!
      rel.score = clamp((rel.score || 50) - 18, 0, 100);
      rev.score = rel.score;
      rel.trust = clamp((rel.trust || 50) - 20, 0, 100);
      rev.trust = rel.trust;
      rel.borderTension = clamp((rel.borderTension || 20) + 15, 0, 100);
      rev.borderTension = rel.borderTension;
      syncDiplomaticTierV200(rel);
      syncDiplomaticTierV200(rev);
      spyNet.networkStrength = clamp(spyNet.networkStrength - 10, 5, 95);
      consequence += ` • 🚨 ถูกเปิดโปง! ความสัมพันธ์ลดลงเหลือ ${rel.score}/100 (${rel.tier20}) และเกิดวิกฤตการทูต!`;
      if (typeof observeOutcomeV310 === 'function') {
        [target.positions?.HEAD_OF_STATE, target.positions?.FOREIGN_MINISTER].filter(Boolean).forEach((nid) => {
          const tn = world.npcs[nid];
          if (tn && tn.alive) {
            observeOutcomeV310(world, tn, {
              actionId: 'intel.exposed_foreign_op',
              success: false,
              memoryType: 'betrayal',
              importance: 72,
              actors: [sponsorStateId],
              valueTags: ['autonomy', 'order'],
              relationDelta: { warmth: -22, trust: -30, grudge: 32 },
              text: `จับได้ว่า ${sponsor.shortName} ส่งสายลับดำเนินปฏิบัติการลับ (${opType}) ใน ${target.shortName}`
            });
          }
        });
      }
    }

    const opRecord = {
      id: `INTELOP_${sponsorStateId}_${targetStateId}_${world.tick}_${(world.intelligenceOps?.length || 0) + 1}`,
      sponsorStateId,
      targetStateId,
      opType,
      label: spec.label,
      costB: spec.costB,
      duration: spec.duration,
      remainingDays: spec.duration,
      successChance: +successChance.toFixed(2),
      discoveryChance: +discoveryChance.toFixed(2),
      informantLoyalty: spyNet.informantLoyalty,
      agentRisk: spyNet.agentRisk,
      active: !detected,
      succeeded,
      detected,
      date: world.dateString,
      year: world.year,
      consequence,
      whyOutcome: `โอกาสสำเร็จ ${(successChance * 100).toFixed(0)}% (Intel ${sponsor.shortName} ${sponsorIntel} vs Counter-Intel ${target.shortName} ${targetCI}, เครือข่ายสายลับ ${spyNet.networkStrength}%) • โอกาสถูกตรวจพบ ${(discoveryChance * 100).toFixed(0)}%`
    };

    world.intelligenceOps.unshift(opRecord);
    if (world.intelligenceOps.length > 45) world.intelligenceOps.length = 45;

    const chronText = detected
      ? `🕵️‍♂️🚨 [ปฏิบัติการลับถูกเปิดโปง!] ${target.name} จับได้คาหนังคาเขาว่า ${sponsor.name} ดำเนินปฏิบัติการ "${spec.label}" — ${consequence}`
      : `🕵️‍♂️📡 [ปฏิบัติการข่าวกรองและปฏิบัติการลับ] ${sponsor.name} ดำเนิน "${spec.label}" ต่อเป้าหมาย ${target.name} — ${consequence}`;
    addChronicle(world, detected ? 'DIPLOMACY' : 'MILITARY', chronText, sponsor.id, { intelOpId: opRecord.id });
    if (detected) {
      recordStoryHighlight(world, 'INTELLIGENCE_EXPOSED', chronText, target.id, { intelOpId: opRecord.id });
    }
    return { ok: true, opRecord, narrative: chronText };
  }

  // -------------------------------------------------------------------------
  // 5. COMPANY CONNECTION, NATURAL ANTI-SNOWBALL, AUTOMATIC STORY DETECTION & 4 REPORTS
  // -------------------------------------------------------------------------
  function enrichCompaniesConnectionV200(world) {
    (world.companies || []).forEach((co) => {
      const st = world.states[co.stateId];
      const ceo = co.ceoId ? world.npcs[co.ceoId] : null;
      const isAtWar = st ? getWarsOf(world, st.id).length > 0 : false;
      if (isAtWar && co.sector?.includes('defense')) {
        co.contractsCount = Math.min(18, (co.contractsCount || 2) + 1);
        co.capitalB = rnd1(Math.min(650, (co.capitalB || 30) + 1.2));
      }
      if (co.capitalB > 380) {
        // Anti-Snowball (Section 54): Economic dominance -> competitors emerge and erode monopoly margin
        co.capitalB = rnd1(co.capitalB * 0.96);
      }
      co.militaryContracts = co.contractsCount || 2;
      co.governmentRelations = clamp(Math.round(68 + (co.contractsCount || 2) * 3), 25, 98);
      co.politicalInfluence = clamp(Math.round(35 + (co.capitalB || 30) * 0.4 + (co.contractsCount || 2) * 2.5), 15, 98);
      co.supplyChainRole = co.sector?.includes('semiconductor')
        ? 'ผลิตชิปเซมิคอนดักเตอร์และระบบเรดาร์/AI ต้นน้ำ'
        : co.sector?.includes('energy')
        ? 'กลั่นเชื้อเพลิงพลังงานและเคมีภัณฑ์ยุทธศาสตร์'
        : 'สายการผลิตยุทโธปกรณ์และอะไหล่ซ่อมบำรุงกองทัพ';
      co.strategicImportance = clamp(Math.round(60 + (co.capitalB || 30) * 0.3 + (co.rndLevel || 80) * 0.15), 40, 99);
      if (ceo) {
        ceo._manualEconomicInfluence = clamp(Math.max(ceo.economicInfluence || 60, co.politicalInfluence), 25, 99);
        ceo._powerDirty = true;
      }
    });
  }

  // Natural Anti-Snowball Mechanics (Sections 54 & 55: No artificial flat nerf; organic counter-forces!)
  function runNaturalAntiSnowballCycle(world, rng) {
    const liveStates = Object.values(world.states).filter((s) => !s.isExiled);
    liveStates.forEach((st) => {
      const myCitiesCount = (st.cities || []).length;
      if (st.initialCityCount === undefined) st.initialCityCount = myCitiesCount;
      const conqueredExcess = Math.max(0, myCitiesCount - Math.max(8, st.initialCityCount || myCitiesCount));
      const occCount = (st.occupiedCities || []).length;
      const potTotal = getPowerCached(world, st.id);

      // 1. Military / Territorial Expansion Dominance -> Neighboring states feel fear & form balancing coalition
      if (conqueredExcess >= 4 || (occCount >= 3 && potTotal >= 24000)) {
        const neighbors = liveStates.filter((o) => o.id !== st.id && (o.region === st.region || (o.rivalries || []).includes(st.id)));
        neighbors.forEach((nb) => {
          const rel = relOf(world, nb.id, st.id);
          rel.borderTension = clamp((rel.borderTension || 20) + 4, 0, 100);
          rel.trust = clamp((rel.trust || 50) - 3, 0, 100);
          syncDiplomaticTierV200(rel);
        });
      }

      // 2. Political Dominance -> Internal rivalry & opposition counter-mobilization
      const govFac = (st.factions || []).find((f) => f.type === 'Government');
      const oppFac = (st.factions || []).find((f) => f.type === 'Opposition' || f.type === 'Underground');
      if (govFac && govFac.power > 58 && oppFac) {
        govFac.cohesion = clamp((govFac.cohesion || 78) - 3, 30, 95); // Internal faction rivalry grows when too dominant
        oppFac.power = clamp((oppFac.power || 20) + 2, 10, 80);
        oppFac.influence = oppFac.power;
      }

      // 3. High NPC Personal Power -> Rivals emerge naturally (Section 54)
      const net = (world.powerNetworks && world.powerNetworks[st.id]) || analyzeStatePowerNetwork(world, st.id);
      if (net && net.mostPowerfulNpcId) {
        const topNpc = world.npcs[net.mostPowerfulNpcId];
        if (topNpc && topNpc.realInfluence >= 88 && net.topRivalNpcId && world.npcs[net.topRivalNpcId]) {
          const riv = world.npcs[net.topRivalNpcId];
          riv.ambition = clamp((riv.ambition || 65) + 3, 20, 99);
          addOrUpdateNPCRelationship(world, riv, topNpc, 'rival', -70, 'ก่อตั้งขั้วอำนาจคานบารมีผู้มีอิทธิพลสูงสุด', false);
        }
      }
    });
  }

  // Automatic Story Detection for Chronicle Highlights (Section 53)
  function recordStoryHighlight(world, storyType, text, stateId = null, refs = {}) {
    if (!Array.isArray(world.storyHighlights)) world.storyHighlights = [];
    // Avoid duplicate highlight in same year for same type+state
    if (world.storyHighlights.some((s) => s.storyType === storyType && s.stateId === stateId && s.year === world.year)) {
      return;
    }
    const item = {
      id: `STORY_${storyType}_${stateId || 'WORLD'}_${world.tick}`,
      storyType,
      year: world.year,
      date: world.dateString,
      tick: world.tick,
      stateId,
      text,
      refs
    };
    world.storyHighlights.unshift(item);
    if (world.storyHighlights.length > 45) world.storyHighlights.length = 45;
    addChronicle(world, 'STORY_HIGHLIGHT', `🌟 [Chronicle Highlight] ${text}`, stateId, refs);
  }

  function detectEmergentStories(world) {
    // Scan for organic emergent stories:
    // 1. Corporate dominance
    const dominantCorp = (world.companies || []).find((c) => (c.politicalInfluence || 0) >= 82 && (c.contractsCount || 0) >= 6);
    if (dominantCorp) {
      recordStoryHighlight(
        world,
        'CORPORATE_DOMINANCE',
        `🏭👑 [กลุ่มทุนผงาดกุมอำนาจรัฐ] บริษัท ${dominantCorp.name} (${dominantCorp.stateId}) ขยายสัญญาอาวุธและทุนสู่ $${dominantCorp.capitalB}B จนมีอิทธิพลทางการเมืองสูงถึง ${dominantCorp.politicalInfluence}/100!`,
        dominantCorp.stateId,
        { companyId: dominantCorp.id, personId: dominantCorp.ceoId }
      );
    }
    // 1b. New-generation politician rises to top leadership
    Object.values(world.states).forEach((st) => {
      if (st.isExiled) return;
      const head = st.positions?.HEAD_OF_STATE ? world.npcs[st.positions.HEAD_OF_STATE] : null;
      if (head && head.age <= 42 && head.realInfluence >= 75) {
        recordStoryHighlight(
          world,
          'NEW_GEN_LEADER',
          `🌟🏛️ [ผู้นำรุ่นใหม่ก้าวขึ้นสู่อำนาจสูงสุด] ${head.name} (วัย ${head.age} ปี, แนวคิด ${head.ideology}) ก้าวขึ้นเป็นผู้นำแห่ง ${st.name} ด้วยอำนาจจริง ${head.realInfluence}/100!`,
          st.id,
          { personId: head.id }
        );
      }
    });
    // 2. Small state holding off or defeating larger state
    (world.wars || []).forEach((w) => {
      const stA = world.states[w.attackerId];
      const stB = world.states[w.defenderId];
      if (!stA || !stB) return;
      if (stB.gdpB * 2.2 < stA.gdpB && (w.fronts?.[0]?.controlPct || 50) <= 38) {
        recordStoryHighlight(
          world,
          'ASYMMETRIC_DEFENSE',
          `🛡️🔥 [ยุทธศาสตร์อสมมาตรพลิกสมรภูมิ] ${stB.name} ซึ่งมีขนาดเศรษฐกิจเล็กกว่า สามารถต้านทานและตีโต้การรุกของมหาอำนาจ ${stA.name} จนแนวรบหลักถอยร่นเหลือ ${w.fronts[0].controlPct}%!`,
          stB.id,
          { warId: w.id }
        );
      }
    });
  }

  // 4 Comprehensive Reports Generator (Section 52: Political, Military, Diplomatic, Intelligence)
  function generateWorldReportsV200(world) {
    if (!world) return {};
    const states = Object.values(world.states).filter((s) => !s.isExiled);
    const aliveNpcs = Object.values(world.npcs).filter((n) => n.alive && !n.retired);

    // 1. Political Report
    const allFactions = [];
    states.forEach((s) => {
      ensurePoliticalSimulationV200(world, s);
      (s.factions || []).forEach((f) => {
        allFactions.push({ stateId: s.id, stateName: s.shortName, ...f });
      });
    });
    const strongestFactions = allFactions.sort((a, b) => (b.power || 0) - (a.power || 0)).slice(0, 8);
    const unstableGovernments = states.slice().sort((a, b) => (a.stability || 50) - (b.stability || 50)).slice(0, 8);
    const risingPoliticians = aliveNpcs
      .filter((n) => n.track === 'political' || ['President', 'Prime Minister', 'Minister', 'Party Leader', 'Opposition Leader'].includes(n.formalPosition))
      .sort((a, b) => (b.realInfluence || 0) - (a.realInfluence || 0))
      .slice(0, 8);
    const highMilInfluenceStates = states.slice().sort((a, b) => (b.politicalPressures?.militaryInfluence || 0) - (a.politicalPressures?.militaryInfluence || 0)).slice(0, 8);

    // 2. Military Report
    const strongestCommanders = aliveNpcs
      .filter((n) => n.track === 'military')
      .sort((a, b) => ((b.militaryAbility || 0) + (b.realInfluence || 0)) - ((a.militaryAbility || 0) + (a.realInfluence || 0)))
      .slice(0, 8);
    const supplyProblems = Object.values(world.camps)
      .filter((c) => (c.daysOfSupply || 25) < 18 || (c.overCapacityPenalty || 0) > 0)
      .sort((a, b) => (a.daysOfSupply || 25) - (b.daysOfSupply || 25))
      .slice(0, 8);
    const activeFronts = [];
    (world.wars || []).forEach((w) => {
      ensureWarMultiFrontsV200(world, w);
      (w.fronts || []).forEach((fr) => activeFronts.push({ warId: w.id, warName: w.name, ...fr }));
    });

    // 3. Diplomatic Report
    const deterioratingRelations = [];
    const seenPairs = new Set();
    states.forEach((sA) => {
      Object.entries(sA.relations || {}).forEach(([bId, rel]) => {
        const key = sA.id < bId ? `${sA.id}_${bId}` : `${bId}_${sA.id}`;
        if (seenPairs.has(key) || !world.states[bId]) return;
        seenPairs.add(key);
        if ((rel.score || 50) <= 42 || (rel.borderTension || 0) >= 45) {
          deterioratingRelations.push({ stateA: sA.id, stateB: bId, score: rel.score, tier: rel.tier20 || 'tense', borderTension: rel.borderTension || 30, status: rel.status });
        }
      });
    });
    deterioratingRelations.sort((a, b) => a.score - b.score);
    const sanctionedStates = states.filter((s) => (s.sanctionedBy || []).length > 0);

    // 4. Intelligence Report
    const activeIntelOps = (world.intelligenceOps || []).slice(0, 12);
    const detectedOps = (world.intelligenceOps || []).filter((op) => op.detected).slice(0, 10);
    const topSpyNetworks = Object.values(world.spyNetworks || {}).sort((a, b) => (b.networkStrength || 0) - (a.networkStrength || 0)).slice(0, 8);

    const reports = {
      politicalReport: { strongestFactions, unstableGovernments, risingPoliticians, highMilInfluenceStates },
      militaryReport: { strongestCommanders, supplyProblems, activeFronts, activeWarsCount: (world.wars || []).length },
      diplomaticReport: { alliances: world.alliances || [], deterioratingRelations: deterioratingRelations.slice(0, 10), sanctionedStates },
      intelligenceReport: { activeIntelOps, detectedOps, topSpyNetworks },
      storyHighlights: (world.storyHighlights || []).slice(0, 15)
    };
    world._reportsCache = reports;
    return reports;
  }

  // Debug / Observer "Why?" Inspector Tool (Section 64)
  function inspectEntityWhyV200(world, rawUri) {
    const resolved = resolveEntity(world, rawUri);
    if (!resolved) return { title: 'Unknown', explanations: [] };
    const d = resolved.data;

    if (resolved.type === 'person') {
      ensureNPCPowerModelV200(world, d);
      return {
        uri: resolved.uri,
        title: `🔍 Debug Inspector: ${d.name} (${d.stateId})`,
        sections: [
          { heading: '1. ทำไม NPC คนนี้จึงมีอำนาจระดับนี้? (Formal Power vs Real Power)', items: d.whyPowerBreakdown || [] },
          { heading: '2. แหล่งที่มาของอำนาจทั้ง 6 ด้าน (Power Sources Breakdown)', items: [
            `Political Power (${d.politicalPower}): ตำแหน่ง ${d.powerSources?.political?.position} | พรรค ${d.powerSources?.political?.party} | มวลชน ${d.powerSources?.political?.publicSupport}`,
            `Military Influence (${d.militaryInfluence}): การบังคับบัญชา ${d.powerSources?.military?.command} | ความภักดีทหาร ${d.powerSources?.military?.troopsLoyalty}% | ชัยชนะ ${d.victories || 0} ครั้ง`,
            `Economic Influence (${d.economicInfluence}): ธุรกิจ/บริษัท ${d.powerSources?.military ? d.powerSources.economic.companyOwnership : 0} | ความมั่งคั่ง $${d.wealthM}M`,
            `Bureaucratic (${d.bureaucraticInfluence}) | Network Power (${d.networkPower}) | Faction Power (${d.factionPower})`
          ] },
          { heading: '3. ทำไม NPC จึงตัดสินใจเลือก Action ล่าสุด?', items: [
            `Action ล่าสุด: ${d.lastDecisionAction || 'evaluate'}`,
            `เหตุผล: ${d.lastDecisionReason || d.lastDecisionText || 'ประเมินตามบทบาทและสถานการณ์'}`
          ] }
        ]
      };
    }
    if (resolved.type === 'state') {
      if (!d.politicalPressures) ensurePoliticalSimulationV200(world, d);
      const net = d._cachedPowerNetwork || d.powerNetwork || analyzeStatePowerNetwork(world, d.id);
      return {
        uri: resolved.uri,
        title: `🔍 Debug Inspector: ${d.name}`,
        sections: [
          { heading: '1. โครงสร้างอำนาจจริงภายในรัฐ (Power Network & Kingmaker)', items: [
            `ผู้นำทางการ: ${net?.headOfStateId ? world.npcs[net.headOfStateId]?.name : '-'} (Formal ${net?.headFormalPower} vs Real ${net?.headRealPower})`,
            `ผู้มีอำนาจจริงสูงสุด: ${net?.mostPowerfulNpcId ? world.npcs[net.mostPowerfulNpcId]?.name : '-'}`,
            `Kingmaker (ผู้ชี้ชะตาการเมือง): ${net?.kingmakerNpcId ? world.npcs[net.kingmakerNpcId]?.name : '-'}`,
            `คู่แข่งทางการเมืองหลัก (Primary Rival): ${net?.topRivalNpcId ? world.npcs[net.topRivalNpcId]?.name : '-'}`,
            `ตัวกลางประสานกลุ่มอำนาจ (Faction Broker): ${net?.brokerNpcId ? world.npcs[net.brokerNpcId]?.name : '-'}`
          ] },
          { heading: '2. สมการเสถียรภาพรัฐบาล (Government Stability Breakdown)', items: [
            `Government Stability: ${d.stability}% | Coalition Stability: ${d.coalitionStability}% | Legitimacy: ${d.legitimacy}%`,
            `Military Loyalty: ${d.militaryLoyalty}% | Bureaucratic Compliance: ${d.bureaucraticCompliance}% | Elite Support: ${d.eliteSupport}%`,
            `Public Approval: ${d.approval}% | Opposition Pressure: ${d.oppositionPressure}% | Economic Pressure: ${d.economicPressure}%`
          ] }
        ]
      };
    }
    if (resolved.type === 'war') {
      if (!Array.isArray(d.fronts) || d.fronts.length === 0) ensureWarMultiFrontsV200(world, d);
      return {
        uri: resolved.uri,
        title: `🔍 Debug Inspector: ${d.name}`,
        sections: [
          { heading: '1. ทำไมจึงโจมตี / ถอยร่น / ขาดแคลนเสบียงในแนวรบ?', items: (d.fronts || []).map((fr) => `${fr.name}: ${(fr.whyWarDecision || []).join(' • ')}`) },
          { heading: '2. การประเมินข่าวกรองและ Fog of War ก่อนปะทะ', items: Object.entries(d.intelAssessment || {}).map(([stId, ia]) => `${stId} ประเมินศัตรู: ความแม่นยำข่าวกรอง ${ia?.intelQuality}% (ความคลาดเคลื่อน Fog of War ±${ia?.uncertaintyPct}%, หน่วยที่ยังไม่ทราบ ${ia?.suspectedState?.unknownUnitsFog || 0} หน่วย)`) }
        ]
      };
    }
    return {
      uri: resolved.uri,
      title: `🔍 Debug Inspector: ${resolved.title}`,
      sections: [{ heading: 'ข้อมูลการตรวจสอบ', items: ['เชื่อมต่อกับระบบ Canonical Data Model เรียบร้อย'] }]
    };
  }

  // -------------------------------------------------------------------------
  // 6. PLAYER EDITS CASCADE & Immediate Simulation Respect (Sections 38, 48, 69)
  // -------------------------------------------------------------------------
  function applyPlayerEditCascade(world, category, entityId, changes = {}) {
    if (!world) return { ok: false };
    let logMsg = '';

    if (category === 'commander' || category === 'npc') {
      const npc = world.npcs[entityId];
      if (!npc) return { ok: false, reason: 'NPC not found' };
      npc.playerEdited = true;
      const boundsNpc = {
        age: [16, 110, true], intelligence: [0, 100, true], ambition: [0, 100, true],
        meritScore: [0, 100, true], realInfluence: [0, 100, true], politicalPower: [0, 100, true],
        militaryInfluence: [0, 100, true], economicInfluence: [0, 100, true], loyalty: [0, 100, true],
        reputation: [0, 100, true], satisfaction: [0, 100, true], militaryAbility: [0, 100, true]
      };
      const cleanChanges = {};
      Object.entries(changes || {}).forEach(([k, v]) => {
        if (boundsNpc[k]) {
          const [mn, mx, isInt] = boundsNpc[k];
          cleanChanges[k] = sanitizeEditNumber(v, npc[k] ?? 50, mn, mx, isInt);
        } else if (typeof v === 'number') {
          if (Number.isFinite(v)) cleanChanges[k] = v;
        } else if (typeof v === 'string') {
          cleanChanges[k] = v.trim().slice(0, 80);
        } else if (v !== undefined) {
          cleanChanges[k] = v;
        }
      });
      Object.assign(npc, cleanChanges);
      if (npc.personality && cleanChanges.ambition !== undefined) npc.personality.ambition = cleanChanges.ambition;
      if (npc.personality && npc.personality.ambition !== undefined && cleanChanges.ambition === undefined) npc.ambition = npc.personality.ambition;
      if (cleanChanges.politicalPower !== undefined) npc._manualPoliticalPower = cleanChanges.politicalPower;
      if (cleanChanges.militaryInfluence !== undefined) npc._manualMilitaryInfluence = cleanChanges.militaryInfluence;
      if (cleanChanges.economicInfluence !== undefined) npc._manualEconomicInfluence = cleanChanges.economicInfluence;
      if (typeof ensureHumanCoreV310 === "function") {
        ensureHumanCoreV310(world, npc);
        if (changes && changes.mindTraits && typeof changes.mindTraits === "object") {
          for (const tk of Object.keys(changes.mindTraits)) {
            if (Number.isFinite(changes.mindTraits[tk]) && npc.mind.traits[tk] !== undefined) {
              npc.mind.traits[tk] = Math.max(0, Math.min(100, Math.round(changes.mindTraits[tk])));
              if (!changes.unlockAll) npc.mind.locks["trait." + tk] = true;
            }
          }
          delete npc.mindTraits;
        }
        if (changes && changes.mindValues && typeof changes.mindValues === "object") {
          npc.mind.values = normalizeMindValuesV310(changes.mindValues);
          if (!changes.unlockAll) npc.mind.locks.values = true;
          delete npc.mindValues;
        }
        if (changes && Array.isArray(changes.mindRedLines)) {
          npc.mind.redLines = changes.mindRedLines.slice(0, 3);
          delete npc.mindRedLines;
        }
        if (changes && Array.isArray(changes.mindQuirks)) {
          npc.mind.quirks = changes.mindQuirks.slice(0, 2);
          delete npc.mindQuirks;
        }
        if (changes && changes.mindIdeology6 && typeof changes.mindIdeology6 === "object") {
          for (const ik of Object.keys(changes.mindIdeology6)) {
            if (Number.isFinite(changes.mindIdeology6[ik]) && npc.mind.ideology6[ik] !== undefined) {
              npc.mind.ideology6[ik] = Math.max(-100, Math.min(100, Math.round(changes.mindIdeology6[ik])));
            }
          }
          delete npc.mindIdeology6;
        }
        if (cleanChanges.intelligence !== undefined) { npc.mind.traits.intelligence = cleanChanges.intelligence; npc.mind.locks["trait.intelligence"] = true; }
        if (cleanChanges.ambition !== undefined) { npc.mind.traits.ambition = cleanChanges.ambition; npc.mind.locks["trait.ambition"] = true; }
        if (cleanChanges.loyalty !== undefined) { npc.mind.traits.loyaltyToOffice = cleanChanges.loyalty; npc.mind.locks["trait.loyaltyToOffice"] = true; }
        npc.cooldownUntilTick = 0;
        syncLegacyNpcFieldsV310(world, npc);
      }
      if (cleanChanges.realInfluence !== undefined) npc._manualRealInfluence = cleanChanges.realInfluence;
      npc._powerDirty = true;
      ensureNPCPowerModelV200(world, npc);

      // Cascade: Commander -> Unit -> Army -> Front -> War -> State -> Political Faction -> Diplomacy -> Chronicle (Section 69!)
      const st = world.states[npc.stateId];
      const isTopMilCmd = npc.positionId === 'SUPREME_COMMANDER' || npc.positionId === 'DEFENSE_MINISTER' || npc.positionId === 'ARMY_CHIEF';
      Object.values(world.militaryUnits || {}).filter((u) => u.commanderId === npc.id || (isTopMilCmd && u.stateId === npc.stateId)).forEach((u) => {
        recalculateUnitCombatPowerV200(world, u);
      });
      Object.values(world.armies || {}).filter((a) => a.commanderId === npc.id || (isTopMilCmd && a.stateId === npc.stateId)).forEach((a) => {
        a.readiness = clamp(Math.round((a.readiness || 85) * 0.7 + (npc.militaryAbility || 75) * 0.3), 20, 100);
      });
      (world.wars || []).filter((w) => w.attackerId === npc.stateId || w.defenderId === npc.stateId).forEach((w) => {
        ensureWarMultiFrontsV200(world, w);
      });
      if (st) {
        st.frontlineDirty = true;
        st.logisticsDirty = true;
        const milFac = (st.factions || []).find((f) => f.type === 'Military' || f.leaderNpcId === npc.id);
        if (milFac && npc.track === 'military') {
          milFac.power = clamp(Math.round((milFac.power || 28) * 0.6 + (npc.militaryInfluence || 70) * 0.4), 10, 92);
          milFac.influence = milFac.power;
        }
        analyzeStatePowerNetwork(world, st.id);
      }
      logMsg = `⚡✏️ [Edit Hub Cascade] แก้ไขข้อมูล ${npc.name} (${npc.formalPosition}, Real Power ${npc.realInfluence}) ส่งผลเชื่อมโยงถึงหน่วยรบ กองทัพ แนวรบ การเมืองภายใน และเครือข่ายอำนาจของ ${npc.stateId} ทันที!`;
    } else if (category === 'politics' || category === 'state') {
      const st = world.states[entityId];
      if (!st) return { ok: false, reason: 'State not found' };
      st.playerEdited = true;
      const boundsSt = {
        gdpB: [1, 1e6, false], treasuryB: [-50000, 5e5, false],
        stability: [0, 100, false], approval: [0, 100, false],
        coalitionStability: [0, 100, false], militaryLoyalty: [0, 100, false], legitimacy: [0, 100, false]
      };
      const cleanSt = {};
      Object.entries(changes || {}).forEach(([k, v]) => {
        if (boundsSt[k]) {
          const [mn, mx, isInt] = boundsSt[k];
          cleanSt[k] = sanitizeEditNumber(v, st[k] ?? 50, mn, mx, isInt);
        } else if (typeof v === 'number') {
          if (Number.isFinite(v)) cleanSt[k] = v;
        } else if (typeof v === 'string') {
          cleanSt[k] = v.trim().slice(0, 80);
        } else if (v !== undefined) {
          cleanSt[k] = v;
        }
      });
      const prevWarheads = st.nuclear?.warheads || 0;
      const prevTreasury = st.treasuryB || 0;
      const prevRegime = st.regimeCategory;
      Object.assign(st, cleanSt);
      if (changes && changes.nuclearWarheads !== undefined) {
        ensureStateParliamentAndStrategicStatus(world, st);
        st.nuclear.warheads = sanitizeEditNumber(changes.nuclearWarheads, prevWarheads, 0, 10000, true);
        if (st.nuclear.warheads > 0) st.nuclear.programProgress = 100;
      }
      if (cleanSt.gdpB !== undefined && st.sovereignDebt && Number.isFinite(st.sovereignDebt.totalDebtB)) {
        st.sovereignDebt.debtToGdpPct = +((st.sovereignDebt.totalDebtB / Math.max(1, st.gdpB)) * 100).toFixed(1);
      }
      // PR-303: Regime flip domino sync
      if (cleanSt.regimeCategory && cleanSt.regimeCategory !== prevRegime) {
        if (!st.democracyState) st.democracyState = {};
        st.democracyState.isDemocracy = (st.regimeCategory === 'Democracy' || st.regimeCategory === 'Constitutional_Monarchy');
        (world.alliances || []).forEach((al) => {
          if (al && Array.isArray(al.members) && al.members.includes(st.id) && al.leaderId && al.leaderId !== st.id) {
            const leader = world.states[al.leaderId];
            if (leader && leader.regimeCategory !== st.regimeCategory) {
              al.cohesion = clamp((al.cohesion || 75) - 12, 15, 99);
            }
          }
        });
      }
      ensurePoliticalSimulationV200(world, st);
      analyzeStatePowerNetwork(world, st.id);

      // PR-303: Reactive Threat AI & Domino Cascade on nuclear/treasury surges
      const newWarheads = st.nuclear?.warheads || 0;
      const nuclearSurged = (newWarheads - prevWarheads) >= 5 || (prevWarheads === 0 && newWarheads > 0);
      const treasurySurged = ((st.treasuryB || 0) - prevTreasury) >= 150 && (st.treasuryB || 0) >= Math.max(400, prevTreasury * 2.2);
      if (typeof calculateStateThreatPerceptionsV210 === 'function') {
        calculateStateThreatPerceptionsV210(world);
      }
      if (nuclearSurged || treasurySurged) {
        Object.keys(world.states).sort().forEach((oid) => {
          const other = world.states[oid];
          if (!other || other.isExiled || oid === st.id) return;
          const rel = relOf(world, oid, st.id);
          const rev = relOf(world, st.id, oid);
          if (!rel || rel.status === 'Alliance') return;
          const dist = (st.mapCenter && other.mapCenter) ? Math.hypot(st.mapCenter.x - other.mapCenter.x, st.mapCenter.y - other.mapCenter.y) : 300;
          if (dist < 220 || (nuclearSurged && ((other.gdpB || 0) >= 1500 || (other.nuclear?.warheads || 0) >= 50))) {
            const drop = nuclearSurged ? 18 : 12;
            rel.score = rev.score = clamp(rnd1((rel.score ?? 55) - drop), 0, 100);
            rel.borderTension = rev.borderTension = clamp(Math.round((rel.borderTension || 15) + drop), 0, 100);
            if (nuclearSurged && ((other.gdpB || 0) >= 1500 || (other.nuclear?.warheads || 0) >= 50) && rel.score < 60) {
              ensureStateParliamentAndStrategicStatus(world, st);
              if (!st.nuclear.sanctionedBy.includes(oid)) st.nuclear.sanctionedBy.push(oid);
              if (!st.sanctionedBy) st.sanctionedBy = [];
              if (!st.sanctionedBy.includes(oid)) st.sanctionedBy.push(oid);
            }
          }
        });
        if (typeof calculateStateThreatPerceptionsV210 === 'function') calculateStateThreatPerceptionsV210(world);
        const alarmed = Object.keys(world.states).sort().filter((oid) => {
          const o = world.states[oid];
          return o && !o.isExiled && oid !== st.id && o.relations?.[st.id]?.status !== 'Alliance' && (o.threatPerception?.[st.id] || 0) >= 62;
        });
        if (alarmed.length >= 2 && typeof formTargetedResistanceCoalitionV210 === 'function') {
          formTargetedResistanceCoalitionV210(world, st.id, alarmed.slice(0, 5));
        }
      }
      logMsg = `⚡🏛️ [Edit Hub Politics] ปรับปรุงโครงสร้างการเมืองและเสถียรภาพของ ${st.name} (Stability ${st.stability}%, Approval ${st.approval}%, Military Loyalty ${st.militaryLoyalty}%)`;
    } else if (category === 'city') {
      const city = world.cities && world.cities[entityId];
      if (!city) return { ok: false, reason: 'City not found' };
      const prevOwner = city.stateId;
      const wasCapital = !!city.isCapital;
      Object.assign(city, changes || {});
      // PR-303: Enforce single-capital invariant on city edits / transfers
      if (city.isCapital && city.stateId) {
        Object.values(world.cities).forEach((c) => {
          if (c && c.id !== city.id && c.stateId === city.stateId && c.isCapital) c.isCapital = false;
        });
      }
      if (prevOwner && prevOwner !== city.stateId && wasCapital) {
        const rem = Object.values(world.cities).filter((c) => c && c.stateId === prevOwner).sort((a, b) => (b.populationM || 0) - (a.populationM || 0));
        if (rem[0]) rem[0].isCapital = true;
      }
      if (typeof syncCityIndex === 'function') syncCityIndex(world);
      logMsg = `⚡🏙️ [Edit Hub City] ปรับปรุงข้อมูลเมือง ${city.name} (${city.stateId})`;
    } else if (category === 'diplomacy') {
      const { stateAId, stateBId, status, score, tradeDependency, militaryDependency } = changes;
      if (status) setDiplomaticStatus(world, stateAId, stateBId, status);
      const rel = relOf(world, stateAId, stateBId);
      const rev = relOf(world, stateBId, stateAId);
      if (rel && rev) {
        if (score !== undefined) { const s = sanitizeEditNumber(score, rel.score ?? 50, 0, 100); rel.score = s; rev.score = s; }
        if (tradeDependency !== undefined) { const td = sanitizeEditNumber(tradeDependency, rel.tradeDependency ?? 20, 0, 100); rel.tradeDependency = td; rev.tradeDependency = td; }
        if (militaryDependency !== undefined) { const md = sanitizeEditNumber(militaryDependency, rel.militaryDependency ?? 10, 0, 100); rel.militaryDependency = md; rev.militaryDependency = md; }
        syncDiplomaticTierV200(rel);
        syncDiplomaticTierV200(rev);
      }
      logMsg = `⚡🤝 [Edit Hub Diplomacy] ปรับความสัมพันธ์ ${stateAId} ↔ ${stateBId} เป็นระดับ ${rel?.tier20 || status} (Score ${rel?.score})`;
    } else if (category === 'war') {
      const war = (world.wars || []).find((w) => w.id === entityId);
      if (!war) return { ok: false, reason: 'War not found' };
      Object.assign(war, changes);
      ensureWarMultiFrontsV200(world, war);
      logMsg = `⚡⚔️ [Edit Hub War] ปรับปรุงเป้าหมายและแนวรบของ ${war.name} (Objective: ${war.strategicObjective})`;
    }

    if (logMsg) addChronicle(world, 'EDIT', logMsg, changes.stateId || null);
    return { ok: true, logMsg };
  }

  // -------------------------------------------------------------------------
  // 7. 8 MANDATORY SCENARIO TESTS RUNNER (Section 62)
  // -------------------------------------------------------------------------
  function runScenarioTestV200(scenarioId = 1) {
    const w = createInitialWorld(2026000 + scenarioId);
    const rng = new SeededRNG(9000 + scenarioId);

    if (scenarioId === 1) {
      // Scenario 1: Weak government + powerful military -> must produce military pressure / intervention
      const st = w.states.TH;
      st.stability = 34;
      st.approval = 36;
      st.militaryLoyalty = 35;
      st.politicalPressures.militaryInfluence = 82;
      const gen = w.npcs[st.positions.SUPREME_COMMANDER];
      gen._manualMilitaryInfluence = 92;
      gen._manualRealInfluence = 90;
      ensureNPCPowerModelV200(w, gen);
      const crisis = evaluatePoliticalCrisesV200(w, st, rng);
      const net = analyzeStatePowerNetwork(w, 'TH');
      return {
        scenarioId: 1,
        name: 'Weak Government + Powerful Military',
        passed: crisis === 'military_intervention' && gen.realInfluence > w.npcs[st.positions.HEAD_OF_STATE].realInfluence,
        details: `Crisis=${crisis}, General RealPower=${gen.realInfluence} vs Head RealPower=${w.npcs[st.positions.HEAD_OF_STATE].realInfluence}, Kingmaker=${net.kingmakerNpcId}`
      };
    }
    if (scenarioId === 2) {
      // Scenario 2: Strong dictator + underground opposition -> resistance dynamics & over-suppression backfire
      const st = w.states.IR;
      st.authoritarianOpposition.suppressionIntensity = 72;
      const legBefore = st.legitimacy;
      const ugBefore = st.authoritarianOpposition.undergroundOpposition;
      executeAuthoritarianAction(w, 'IR', 'arrest');
      return {
        scenarioId: 2,
        name: 'Strong Dictator + Underground Opposition',
        passed: st.legitimacy < legBefore && st.authoritarianOpposition.undergroundOpposition > ugBefore && st.authoritarianOpposition.fearLevel > 60,
        details: `Legitimacy ${legBefore}->${st.legitimacy}, Underground ${ugBefore}->${st.authoritarianOpposition.undergroundOpposition}, Fear=${st.authoritarianOpposition.fearLevel}`
      };
    }
    if (scenarioId === 3) {
      // Scenario 3: Two major powers -> balancing behavior & conditional alliance / deterrence
      const cityCountBefore = stateCities(w, 'US').length;
      // Simulate US military dominance triggering balancing tension in rivals
      for (let i = 0; i < 6; i++) {
        const c = Object.values(w.cities).find((x) => x.stateId === 'MX');
        if (c) c.stateId = 'US';
      }
      syncCityIndex(w);
      const tensionBefore = relOf(w, 'CN', 'US').borderTension;
      runNaturalAntiSnowballCycle(w, rng);
      const tensionAfter = relOf(w, 'CN', 'US').borderTension;
      return {
        scenarioId: 3,
        name: 'Two Major Powers Balancing Behavior',
        passed: tensionAfter > tensionBefore,
        details: `US expanded cities (${cityCountBefore}->${stateCities(w, 'US').length}) -> Rival borderTension rose ${tensionBefore}->${tensionAfter}`
      };
    }
    if (scenarioId === 4) {
      // Scenario 4: Small state vs large state -> asymmetric strategy & defense
      setDiplomaticStatus(w, 'CN', 'VN', 'War');
      const war = w.wars.find((x) => x.attackerId === 'CN' && x.defenderId === 'VN');
      ensureWarMultiFrontsV200(w, war);
      war.fronts[0].controlPct = 34; // VN holds mountain/territorial defense
      detectEmergentStories(w);
      return {
        scenarioId: 4,
        name: 'Small State vs Large State Asymmetric Strategy',
        passed: w.storyHighlights.some((s) => s.storyType === 'ASYMMETRIC_DEFENSE'),
        details: `VN asymmetric defense detected in Story Highlights (${w.storyHighlights[0]?.text || ''})`
      };
    }
    if (scenarioId === 5) {
      // Scenario 5: Long war -> logistics & economic exhaustion
      setDiplomaticStatus(w, 'RU', 'PL', 'War');
      const ru = w.states.RU;
      const stab0 = ru.stability;
      for (let i = 0; i < 120; i++) stepDay(w);
      return {
        scenarioId: 5,
        name: 'Long War Logistics & Economic Exhaustion',
        passed: (ru.warExhaustion || 0) > 0 && (ru.logisticsBurden || 0) > 12,
        details: `RU warExhaustion=${ru.warExhaustion}, logisticsBurden=${ru.logisticsBurden}, stability=${stab0}->${ru.stability}`
      };
    }
    if (scenarioId === 6) {
      // Scenario 6: Foreign power supports opposition -> diplomatic crisis
      const res = executeForeignPoliticalInfluence(w, 'US', 'IR', 'support_opposition', { forceDetected: true });
      return {
        scenarioId: 6,
        name: 'Foreign Power Supports Opposition -> Diplomatic Crisis',
        passed: res.ok && res.detected && relOf(w, 'US', 'IR').score < 35,
        details: res.narrative
      };
    }
    if (scenarioId === 7) {
      // Scenario 7: Famous general becomes politically powerful -> power network shifts
      setDiplomaticStatus(w, 'TH', 'MM', 'War');
      const war = w.wars[0];
      const gen = w.npcs[w.states.TH.positions.SUPREME_COMMANDER];
      const infBefore = gen.realInfluence;
      const bat1 = executeTacticalBattle(w, war, 0, rng);
      recordGeneralVictoryEmergence(w, gen, bat1, war);
      recordGeneralVictoryEmergence(w, gen, bat1, war);
      recordGeneralVictoryEmergence(w, gen, bat1, war);
      const net = analyzeStatePowerNetwork(w, 'TH');
      return {
        scenarioId: 7,
        name: 'Famous General Becomes Politically Powerful',
        passed: gen.victories >= 3 && gen.realInfluence > infBefore && (net.mostPowerfulNpcId === gen.id || net.kingmakerNpcId === gen.id),
        details: `General ${gen.name} victories=${gen.victories}, realInfluence ${infBefore}->${gen.realInfluence}, mostPowerful=${net.mostPowerfulNpcId}, kingmaker=${net.kingmakerNpcId}`
      };
    }
    if (scenarioId === 8) {
      // Scenario 8: Major intelligence operation exposed -> impacts diplomacy
      const scoreBefore = relOf(w, 'IL', 'IR').score;
      const opRes = executeCovertIntelOp(w, 'IL', 'IR', 'sabotage', { forceDetected: true });
      const scoreAfter = relOf(w, 'IL', 'IR').score;
      return {
        scenarioId: 8,
        name: 'Major Intelligence Operation Exposed',
        passed: opRes.ok && opRes.opRecord.detected && scoreAfter < scoreBefore,
        details: `Relation score ${scoreBefore}->${scoreAfter}, Tier=${relOf(w, 'IL', 'IR').tier20}`
      };
    }
    return { scenarioId, passed: true };
  }

  // Master v2.0.0 Initialization & Step Hook
  function ensureWorldSystemsV200(world) {
    if (!world) return world;
    if (!world._v170) ensureWorldSystemsV170(world);

    Object.values(world.states).forEach((st) => {
      ensurePoliticalSimulationV200(world, st);
    });
    if (!world._v200) {
      const npcsByState = {};
      Object.values(world.npcs).forEach((npc) => {
        if (!npc.alive) return;
        ensureNPCPowerModelV200(world, npc);
        if (!npc.retired) {
          (npcsByState[npc.stateId] = npcsByState[npc.stateId] || []).push(npc);
        }
      });
      ensureMilitaryWarfareV200(world);
      ensureDiplomacyAndIntelV200(world);
      enrichCompaniesConnectionV200(world);

      Object.keys(world.states).forEach((stId) => {
        analyzeStatePowerNetwork(world, stId, npcsByState[stId] || []);
      });
    } else {
      Object.values(world.npcs).forEach((npc) => {
        if (npc && npc.alive && npc.realInfluence === undefined) {
          ensureNPCPowerModelV200(world, npc);
        }
      });
      ensureMilitaryWarfareV200(world);
      ensureDiplomacyAndIntelV200(world);
      (world.companies || []).forEach((co) => {
        if (co && co.strategicImportance === undefined) {
          co.strategicImportance = clamp(Math.round(60 + (co.capitalB || 30) * 0.3 + (co.rndLevel || 80) * 0.15), 40, 99);
        }
      });
    }

    world._v200 = true;
    world.version = VERSION;
    return world;
  }

  // Hook into executeTacticalBattle so general victories & unit combat power & commander effects automatically run!
  const _origExecuteTacticalBattleV200 = executeTacticalBattle;
  executeTacticalBattle = function (world, war, frontIndex = 0, rngInstance = null) {
    ensureWarMultiFrontsV200(world, war);
    const battle = _origExecuteTacticalBattleV200(world, war, frontIndex, rngInstance);
    if (battle) {
      const wonA = /ฝ่ายรุก.*(สำเร็จ|ได้เปรียบ)/.test(battle.result);
      const winCmdId = wonA ? battle.attackerCommanderId : battle.defenderCommanderId;
      const loseCmdId = wonA ? battle.defenderCommanderId : battle.attackerCommanderId;
      if (winCmdId && world.npcs[winCmdId]) {
        recordGeneralVictoryEmergence(world, world.npcs[winCmdId], battle, war);
      }
      if (loseCmdId && world.npcs[loseCmdId]) {
        const loseCmd = world.npcs[loseCmdId];
        loseCmd.reputation = clamp((loseCmd.reputation || 60) - 3, 10, 99);
        loseCmd._powerDirty = true;
        recordNPCMemory20(loseCmd, world.year, 'defeat', `พ่ายแพ้ในการรบที่ ${battle.name}`, 80, `battle:${battle.id}`);
      }
      enrichCompaniesConnectionV200(world);
    }
    return battle;
  };

  // Hook into resolveEntity & searchAllEntities for intelop:, front:, powernet:, spynet:
  // [PR-401] Collapsed into unified pipeline/registry (resolveEntity V2.0)


  // [PR-401] Collapsed into unified pipeline/registry (searchAllEntities V2.0)


  const _origCreateInitialWorldV200 = createInitialWorld;
  createInitialWorld = function (seed = 202611717) {
    const world = _origCreateInitialWorldV200(seed);
    ensureWorldSystemsV200(world);
    return world;
  };

  // [PR-402] Collapsed into unified 3-stage migrateWorld (migrateWorld V2.0)


  // [PR-401] Collapsed into unified pipeline/registry (stepDay V2.0)



