/* =====================================================================
   GabBoo · Quran & prayer track for the Arabic course (always free).
   Understand what you say in salah, word by word: daily dhikr, the words
   of the prayer, sura al-Fatiha, little duas and sura al-Ikhlas.
   Every Arabic line carries full vowel marks (harakat).
   Each entry holds English and Bangla side by side; QURAN_AR(bn) picks one.
     word / sentence: [arabic, latin sound, english, bangla sound, bangla]
     blank:           [arabic with __, options, answer, english, bangla, why (en), why (bn)]
     guide card:      [title (en), title (bn), text (en), text (bn), examples]
   ===================================================================== */
(function () {
  const SECTIONS = [
    ['Dhikr and prayer', 'যিকির ও নামাজ', 'Bismillah, the words you say all day, and what you say in salah.', 'বিসমিল্লাহ, সারাদিনের যিকির, আর নামাজে যা বলেন।'],
    ['Sura al-Fatiha', 'সূরা আল-ফাতিহা', 'The seven verses you recite in every prayer, word by word.', 'প্রতি নামাজে পড়া সাতটি আয়াত, শব্দে শব্দে।'],
    ['Duas and short suras', 'দোয়া ও ছোট সূরা', 'Little duas for every day, and sura al-Ikhlas.', 'প্রতিদিনের ছোট দোয়া, আর সূরা আল-ইখলাস।']
  ];

  const UNITS = [
    { id: 'arq-1', s: 0, icon: 'بِسْمِ', title: ['Bismillah & daily dhikr', 'বিসমিল্লাহ ও প্রতিদিনের যিকির'],
      guide: [
        ['Three little marks', 'যবর, যের, পেশ',
          'Short vowels are small marks. Fatha above the letter says a, kasra below says i, damma above (a tiny و) says u. In the Quran every letter carries its mark, so once you know the marks you can read any word aloud.',
          'আরবির ছোট স্বর হলো ছোট ছোট চিহ্ন। যবর (ـَ) অক্ষরের ওপরে = আ/অ, যের (ـِ) নিচে = ই, পেশ (ـُ) ওপরে = উ। কুরআনে প্রতিটি অক্ষরে চিহ্ন থাকে, তাই চিহ্নগুলো চিনলে যেকোনো শব্দ পড়তে পারবেন।',
          [['بِسْمِ', 'bismi', 'in the name of', 'বিসমি', 'নামে']]],
        ['Sukun and shadda', 'জযম ও তাশদীদ',
          'A small circle (sukun ـْ) means no vowel: the letter just stops. A small w-shape (shadda ـّ) doubles the letter: rab-bi, al-lāh.',
          'ছোট গোল চিহ্ন (জযম ـْ) মানে কোনো স্বর নেই, অক্ষরটি থেমে যায়। ছোট ‘w’ এর মতো চিহ্ন (তাশদীদ ـّ) মানে অক্ষরটি দুবার পড়তে হবে: রাব্‌-বি, আল্‌-লাহ।',
          [['رَبِّ', 'rabbi', 'my Lord', 'রাব্বি', 'আমার রব']]],
        ['Words you already know', 'যে শব্দগুলো আপনি আগেই জানেন',
          'Bangla borrowed many of these words: Allah, salam, dua, rahmat, shukriya. You are already halfway there.',
          'বাংলায় এমন অনেক শব্দ আছে: আল্লাহ, সালাম, দোয়া, রহমত, শুকরিয়া। আপনি অর্ধেক পথ আগেই এগিয়ে আছেন।',
          [['رَحْمَة', 'raḥma', 'mercy', 'রাহমাহ', 'রহমত, দয়া']]]
      ],
      words: [
        ['بِسْمِ اللَّهِ', 'bismillāh', 'in the name of Allah', 'বিসমিল্লাহ', 'আল্লাহর নামে'],
        ['الْحَمْدُ لِلَّهِ', 'al-ḥamdu lillāh', 'all praise is for Allah', 'আলহামদুলিল্লাহ', 'সব প্রশংসা আল্লাহর'],
        ['سُبْحَانَ اللَّهِ', 'subḥān allāh', 'glory be to Allah', 'সুবহানাল্লাহ', 'আল্লাহ পবিত্র'],
        ['اللَّهُ أَكْبَرُ', 'allāhu akbar', 'Allah is the Greatest', 'আল্লাহু আকবার', 'আল্লাহ সবচেয়ে মহান'],
        ['أَسْتَغْفِرُ اللَّهَ', 'astaghfiru llāh', 'I ask Allah for forgiveness', 'আস্তাগফিরুল্লাহ', 'আমি আল্লাহর কাছে ক্ষমা চাই'],
        ['إِنْ شَاءَ اللَّهُ', 'in shāʾa llāh', 'if Allah wills', 'ইনশাআল্লাহ', 'আল্লাহ চাইলে'],
        ['مَا شَاءَ اللَّهُ', 'mā shāʾa llāh', 'as Allah has willed', 'মাশাআল্লাহ', 'আল্লাহ যা চেয়েছেন'],
        ['جَزَاكَ اللَّهُ خَيْرًا', 'jazāka llāhu khayran', 'may Allah reward you with good', 'জাযাকাল্লাহু খাইরান', 'আল্লাহ আপনাকে উত্তম প্রতিদান দিন'],
        ['رَحْمَة', 'raḥma', 'mercy', 'রাহমাহ', 'রহমত, দয়া'],
        ['لَا إِلَٰهَ إِلَّا اللَّهُ', 'lā ilāha illā llāh', 'there is no god but Allah', 'লা ইলাহা ইল্লাল্লাহ', 'আল্লাহ ছাড়া কোনো উপাস্য নেই']
      ],
      sentences: [
        ['بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', 'bismillāhi r-raḥmāni r-raḥīm', 'In the name of Allah, the Most Gracious, the Most Merciful', 'বিসমিল্লাহির রাহমানির রাহীম', 'পরম করুণাময়, অসীম দয়ালু আল্লাহর নামে'],
        ['سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ', 'subḥān allāhi wa l-ḥamdu lillāh', 'Glory be to Allah, and all praise is for Allah', 'সুবহানাল্লাহি ওয়াল হামদুলিল্লাহ', 'আল্লাহ পবিত্র, আর সব প্রশংসা আল্লাহর'],
        ['أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ', 'astaghfiru llāha wa atūbu ilayh', 'I ask Allah for forgiveness and turn back to Him', 'আস্তাগফিরুল্লাহা ওয়া আতুবু ইলাইহি', 'আমি আল্লাহর কাছে ক্ষমা চাই এবং তাঁর দিকেই ফিরে যাই'],
        ['لَا إِلَٰهَ إِلَّا اللَّهُ', 'lā ilāha illā llāh', 'There is no god but Allah', 'লা ইলাহা ইল্লাল্লাহ', 'আল্লাহ ছাড়া কোনো উপাস্য নেই'],
        ['جَزَاكَ اللَّهُ خَيْرًا', 'jazāka llāhu khayran', 'May Allah reward you with good', 'জাযাকাল্লাহু খাইরান', 'আল্লাহ আপনাকে উত্তম প্রতিদান দিন']
      ],
      blanks: [
        ['بِسْمِ اللَّهِ الرَّحْمَٰنِ __', ['الرَّحِيمِ', 'أَكْبَرُ'], 'الرَّحِيمِ', 'In the name of Allah, the Most Gracious, the Most Merciful', 'পরম করুণাময়, অসীম দয়ালু আল্লাহর নামে',
          'Bismillah ends with ar-Raḥīm, the Most Merciful.', 'বিসমিল্লাহ শেষ হয় ‘আর-রাহীম’ (অসীম দয়ালু) দিয়ে।'],
        ['اللَّهُ __', ['أَكْبَرُ', 'لِلَّهِ'], 'أَكْبَرُ', 'Allah is the Greatest', 'আল্লাহ সবচেয়ে মহান',
          'Allāhu akbar: Allah is the Greatest.', 'আল্লাহু আকবার: আল্লাহ সবচেয়ে মহান।'],
        ['الْحَمْدُ __', ['لِلَّهِ', 'اللَّهُ'], 'لِلَّهِ', 'All praise is for Allah', 'সব প্রশংসা আল্লাহর',
          'lillāh = for Allah. The li- in front means “for”.', 'লিল্লাহ = আল্লাহর জন্য। সামনের ‘লি’ মানে ‘জন্য’।']
      ] },

    { id: 'arq-2', s: 0, icon: 'صَلَاة', title: ['Words of the prayer', 'নামাজের ভেতরের কথা'],
      guide: [
        ['Standing and bowing', 'দাঁড়ানো ও রুকু',
          'Every prayer opens with allāhu akbar. In rukūʿ (bowing) you say subḥāna rabbiya l-ʿaẓīm, usually three times.',
          'প্রতিটি নামাজ শুরু হয় ‘আল্লাহু আকবার’ দিয়ে। রুকুতে সাধারণত তিনবার বলেন ‘সুবহানা রাব্বিয়াল আযীম’।',
          [['سُبْحَانَ رَبِّيَ الْعَظِيمِ', 'subḥāna rabbiya l-ʿaẓīm', 'Glory be to my Lord, the Magnificent', 'সুবহানা রাব্বিয়াল আযীম', 'আমার মহান রব পবিত্র']]],
        ['Rising and prostrating', 'ওঠা ও সিজদা',
          'Rising from rukūʿ: samiʿa llāhu liman ḥamidah, then rabbanā wa laka l-ḥamd. In sujūd: subḥāna rabbiya l-aʿlā.',
          'রুকু থেকে উঠে: ‘সামিআল্লাহু লিমান হামিদাহ’, তারপর ‘রাব্বানা ওয়া লাকাল হামদ’। সিজদায়: ‘সুবহানা রাব্বিয়াল আ\'লা’।',
          [['سُبْحَانَ رَبِّيَ الْأَعْلَى', 'subḥāna rabbiya l-aʿlā', 'Glory be to my Lord, the Most High', 'সুবহানা রাব্বিয়াল আ\'লা', 'আমার সর্বোচ্চ রব পবিত্র']]],
        ['Knowing what you say', 'যা বলছেন তা বুঝে বলা',
          'rabb = Lord, rabbī = my Lord, rabbanā = our Lord. Know these few words and the prayer starts to speak to you.',
          'রব = প্রতিপালক, রাব্বি = আমার রব, রাব্বানা = আমাদের রব। এই কয়েকটি শব্দ জানলে নামাজের কথাগুলো মনে ছুঁয়ে যায়।',
          [['رَبَّنَا', 'rabbanā', 'our Lord', 'রাব্বানা', 'হে আমাদের রব']]]
      ],
      words: [
        ['صَلَاة', 'ṣalāh', 'prayer', 'সালাহ', 'নামাজ'],
        ['رَبّ', 'rabb', 'Lord', 'রব', 'রব, প্রতিপালক'],
        ['رَبِّي', 'rabbī', 'my Lord', 'রাব্বি', 'আমার রব'],
        ['رَبَّنَا', 'rabbanā', 'our Lord', 'রাব্বানা', 'হে আমাদের রব'],
        ['عَظِيم', 'ʿaẓīm', 'magnificent', 'আযীম', 'মহান'],
        ['أَعْلَى', 'aʿlā', 'most high', 'আ\'লা', 'সবচেয়ে উঁচু'],
        ['حَمْد', 'ḥamd', 'praise', 'হামদ', 'প্রশংসা'],
        ['رُكُوع', 'rukūʿ', 'bowing', 'রুকূ', 'রুকু'],
        ['سُجُود', 'sujūd', 'prostration', 'সুজূদ', 'সিজদা'],
        ['سَلَام', 'salām', 'peace', 'সালাম', 'শান্তি']
      ],
      sentences: [
        ['سُبْحَانَ رَبِّيَ الْعَظِيمِ', 'subḥāna rabbiya l-ʿaẓīm', 'Glory be to my Lord, the Magnificent', 'সুবহানা রাব্বিয়াল আযীম', 'আমার মহান রব পবিত্র'],
        ['سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ', 'samiʿa llāhu liman ḥamidah', 'Allah hears whoever praises Him', 'সামিআল্লাহু লিমান হামিদাহ', 'যে আল্লাহর প্রশংসা করে, আল্লাহ তার কথা শোনেন'],
        ['رَبَّنَا وَلَكَ الْحَمْدُ', 'rabbanā wa laka l-ḥamd', 'Our Lord, and all praise is Yours', 'রাব্বানা ওয়া লাকাল হামদ', 'হে আমাদের রব, সব প্রশংসা আপনারই'],
        ['سُبْحَانَ رَبِّيَ الْأَعْلَى', 'subḥāna rabbiya l-aʿlā', 'Glory be to my Lord, the Most High', 'সুবহানা রাব্বিয়াল আ\'লা', 'আমার সর্বোচ্চ রব পবিত্র'],
        ['السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ', 'as-salāmu ʿalaykum wa raḥmatu llāh', 'Peace and the mercy of Allah be upon you', 'আসসালামু আলাইকুম ওয়া রাহমাতুল্লাহ', 'আপনাদের ওপর শান্তি ও আল্লাহর রহমত বর্ষিত হোক'],
        ['اللَّهُ أَكْبَرُ', 'allāhu akbar', 'Allah is the Greatest', 'আল্লাহু আকবার', 'আল্লাহ সবচেয়ে মহান']
      ],
      blanks: [
        ['سُبْحَانَ رَبِّيَ __', ['الْعَظِيمِ', 'الْأَعْلَى'], 'الْعَظِيمِ', 'Glory be to my Lord, the Magnificent', 'আমার মহান রব পবিত্র',
          'In rukūʿ: al-ʿaẓīm (the Magnificent). In sujūd: al-aʿlā (the Most High).', 'রুকুতে ‘আল-আযীম’ (মহান), সিজদায় ‘আল-আ\'লা’ (সর্বোচ্চ)।'],
        ['سُبْحَانَ رَبِّيَ __', ['الْأَعْلَى', 'الْعَظِيمِ'], 'الْأَعْلَى', 'Glory be to my Lord, the Most High', 'আমার সর্বোচ্চ রব পবিত্র',
          'In sujūd you are lowest, so you praise the Most High: al-aʿlā.', 'সিজদায় আমরা সবচেয়ে নিচু, তাই সর্বোচ্চ রবের প্রশংসা করি: ‘আল-আ\'লা’।'],
        ['رَبَّنَا وَلَكَ __', ['الْحَمْدُ', 'السَّلَامُ'], 'الْحَمْدُ', 'Our Lord, and all praise is Yours', 'হে আমাদের রব, সব প্রশংসা আপনারই',
          'wa laka l-ḥamd: and all praise is Yours.', '‘ওয়া লাকাল হামদ’ = সব প্রশংসা আপনারই।']
      ] },

    { id: 'arq-3', s: 1, icon: 'الْحَمْدُ', title: ['Al-Fatiha, verses 1–4', 'সূরা আল-ফাতিহা, আয়াত ১–৪'],
      guide: [
        ['The Opening', 'সূচনা',
          'Al-Fātiḥa means “the Opening”. It is recited in every rakʿa of every prayer, at least 17 times a day. Its 7 verses are short. Let’s learn what each one means.',
          'আল-ফাতিহা মানে ‘সূচনা’। প্রতিটি নামাজের প্রতি রাকাতে এটি পড়া হয়, দিনে অন্তত ১৭ বার। এর ৭টি আয়াত ছোট ছোট। চলুন প্রতিটির মানে জেনে নিই।',
          [['الْفَاتِحَة', 'al-fātiḥa', 'the Opening', 'আল-ফাতিহা', 'সূচনা']]],
        ['Two names of mercy', 'দয়ার দুটি নাম',
          'ar-Raḥmān and ar-Raḥīm both come from raḥma, mercy. ar-Raḥmān: mercy that reaches everyone. ar-Raḥīm: mercy that never ends.',
          'আর-রাহমান ও আর-রাহীম দুটোই ‘রহমত’ (দয়া) থেকে এসেছে। রাহমান: যাঁর দয়া সবার কাছে পৌঁছায়। রাহীম: যাঁর দয়া কখনো শেষ হয় না।',
          [['الرَّحْمَٰنِ الرَّحِيمِ', 'ar-raḥmāni r-raḥīm', 'the Most Gracious, the Most Merciful', 'আর-রাহমানির রাহীম', 'পরম করুণাময়, অসীম দয়ালু']]],
        ['When the l goes silent', 'আল্‌ এর ‘ল’ কখন চুপ থাকে',
          'al- (“the”) joins the next word. Before some letters the l goes silent and the next letter doubles: ar-raḥmān, not al-raḥmān. The shadda shows it.',
          '‘আল’ (মানে ‘the’) পরের শব্দের সাথে জুড়ে যায়। কিছু অক্ষরের আগে ‘ল’ চুপ থাকে আর পরের অক্ষর দ্বিগুণ হয়: আর-রাহমান, আল-রাহমান নয়। তাশদীদ চিহ্ন এটাই দেখায়।',
          [['الدِّينِ', 'ad-dīn', 'the Judgement', 'আদ-দীন', 'বিচার']]]
      ],
      words: [
        ['اسْم', 'ism', 'name', 'ইসম', 'নাম'],
        ['الْحَمْد', 'al-ḥamd', 'the praise', 'আল-হামদ', 'প্রশংসা'],
        ['الْعَالَمِينَ', 'al-ʿālamīn', 'the worlds', 'আল-আলামীন', 'সমস্ত জগৎ'],
        ['الرَّحْمَٰن', 'ar-raḥmān', 'the Most Gracious', 'আর-রাহমান', 'পরম করুণাময়'],
        ['الرَّحِيم', 'ar-raḥīm', 'the Most Merciful', 'আর-রাহীম', 'অসীম দয়ালু'],
        ['مَالِك', 'mālik', 'master', 'মালিক', 'মালিক'],
        ['يَوْم', 'yawm', 'day', 'ইয়াওম', 'দিন'],
        ['الدِّين', 'ad-dīn', 'the Judgement', 'আদ-দীন', 'বিচার, প্রতিদান']
      ],
      sentences: [
        ['بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', 'bismillāhi r-raḥmāni r-raḥīm', 'In the name of Allah, the Most Gracious, the Most Merciful', 'বিসমিল্লাহির রাহমানির রাহীম', 'পরম করুণাময়, অসীম দয়ালু আল্লাহর নামে'],
        ['الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', 'al-ḥamdu lillāhi rabbi l-ʿālamīn', 'All praise is for Allah, Lord of all the worlds', 'আলহামদু লিল্লাহি রাব্বিল আলামীন', 'সব প্রশংসা আল্লাহর, যিনি সমস্ত জগতের রব'],
        ['الرَّحْمَٰنِ الرَّحِيمِ', 'ar-raḥmāni r-raḥīm', 'The Most Gracious, the Most Merciful', 'আর-রাহমানির রাহীম', 'পরম করুণাময়, অসীম দয়ালু'],
        ['مَالِكِ يَوْمِ الدِّينِ', 'māliki yawmi d-dīn', 'Master of the Day of Judgement', 'মালিকি ইয়াওমিদ্দীন', 'বিচার দিনের মালিক']
      ],
      blanks: [
        ['الْحَمْدُ لِلَّهِ رَبِّ __', ['الْعَالَمِينَ', 'الدِّينِ'], 'الْعَالَمِينَ', 'All praise is for Allah, Lord of all the worlds', 'সব প্রশংসা আল্লাহর, যিনি সমস্ত জগতের রব',
          'rabbi l-ʿālamīn: Lord of all the worlds.', '‘রাব্বিল আলামীন’ = সমস্ত জগতের রব।'],
        ['مَالِكِ يَوْمِ __', ['الدِّينِ', 'الْعَالَمِينَ'], 'الدِّينِ', 'Master of the Day of Judgement', 'বিচার দিনের মালিক',
          'yawm ad-dīn: the Day of Judgement.', '‘ইয়াওমিদ্দীন’ = বিচার দিন।'],
        ['الرَّحْمَٰنِ __', ['الرَّحِيمِ', 'الْحَمْدُ'], 'الرَّحِيمِ', 'The Most Gracious, the Most Merciful', 'পরম করুণাময়, অসীম দয়ালু',
          'The two names of mercy come together.', 'দয়ার দুটি নাম এখানে একসাথে আসে।']
      ] },

    { id: 'arq-4', s: 1, icon: 'اهْدِنَا', title: ['Al-Fatiha, verses 5–7', 'সূরা আল-ফাতিহা, আয়াত ৫–৭'],
      guide: [
        ['You alone', 'শুধু আপনাকেই',
          'iyyāka = You alone. Putting it first makes it strong: You alone we worship, and You alone we ask for help.',
          'ইয়্যাকা = শুধু আপনাকেই। শব্দটি আগে বসায় অর্থ জোরালো হয়: শুধু আপনারই ইবাদত করি, শুধু আপনার কাছেই সাহায্য চাই।',
          [['إِيَّاكَ نَعْبُدُ', 'iyyāka naʿbudu', 'You alone we worship', 'ইয়্যাকা না\'বুদু', 'শুধু আপনারই ইবাদত করি']]],
        ['“We”, not “I”', '‘আমি’ নয়, ‘আমরা’',
          'naʿbudu, nastaʿīn, ihdinā: they all say “we” and “us”. Even when you pray alone, you pray together with everyone.',
          'না\'বুদু, নাসতাঈন, ইহদিনা: সব জায়গায় ‘আমরা’ আর ‘আমাদের’। একা নামাজ পড়লেও আপনি সবার সাথে মিলে দোয়া করছেন।',
          [['اهْدِنَا', 'ihdinā', 'guide us', 'ইহদিনা', 'আমাদের পথ দেখান']]],
        ['Āmīn', 'আমীন',
          'After the last verse, say āmīn: “O Allah, accept it.” It is not part of the sura, but it is the perfect ending.',
          'শেষ আয়াতের পর বলুন ‘আমীন’: ‘হে আল্লাহ, কবুল করুন।’ এটি সূরার অংশ নয়, তবে সুন্দর সমাপ্তি।',
          [['آمِين', 'āmīn', 'O Allah, accept', 'আমীন', 'হে আল্লাহ, কবুল করুন']]]
      ],
      words: [
        ['إِيَّاكَ', 'iyyāka', 'You alone', 'ইয়্যাকা', 'শুধু আপনাকেই'],
        ['نَعْبُدُ', 'naʿbudu', 'we worship', 'না\'বুদু', 'আমরা ইবাদত করি'],
        ['نَسْتَعِينُ', 'nastaʿīn', 'we ask for help', 'নাসতাঈন', 'আমরা সাহায্য চাই'],
        ['اهْدِنَا', 'ihdinā', 'guide us', 'ইহদিনা', 'আমাদের পথ দেখান'],
        ['الصِّرَاط', 'aṣ-ṣirāṭ', 'the path', 'আস-সিরাত', 'পথ'],
        ['الْمُسْتَقِيم', 'al-mustaqīm', 'the straight', 'আল-মুসতাকীম', 'সরল, সোজা'],
        ['أَنْعَمْتَ', 'anʿamta', 'You have blessed', 'আন\'আমতা', 'আপনি অনুগ্রহ করেছেন'],
        ['الضَّالِّينَ', 'aḍ-ḍāllīn', 'those who went astray', 'আদ-দাল্লীন', 'পথভ্রষ্টরা'],
        ['آمِين', 'āmīn', 'O Allah, accept', 'আমীন', 'হে আল্লাহ, কবুল করুন']
      ],
      sentences: [
        ['إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', 'iyyāka naʿbudu wa iyyāka nastaʿīn', 'You alone we worship, and You alone we ask for help', 'ইয়্যাকা না\'বুদু ওয়া ইয়্যাকা নাসতাঈন', 'আমরা শুধু আপনারই ইবাদত করি, আর শুধু আপনার কাছেই সাহায্য চাই'],
        ['اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', 'ihdinā ṣ-ṣirāṭa l-mustaqīm', 'Guide us to the straight path', 'ইহদিনাস সিরাতাল মুসতাকীম', 'আমাদের সরল পথ দেখান'],
        ['صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ', 'ṣirāṭa lladhīna anʿamta ʿalayhim', 'The path of those You have blessed', 'সিরাতাল্লাযীনা আন\'আমতা আলাইহিম', 'তাদের পথ, যাদের আপনি অনুগ্রহ করেছেন'],
        ['غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ', 'ghayri l-maghḍūbi ʿalayhim wa la ḍ-ḍāllīn', 'Not of those who earned anger, nor of those who went astray', 'গাইরিল মাগদূবি আলাইহিম ওয়ালাদ্দাল্লীন', 'যারা গজবপ্রাপ্ত নয়, আর যারা পথভ্রষ্টও নয়']
      ],
      blanks: [
        ['إِيَّاكَ نَعْبُدُ وَإِيَّاكَ __', ['نَسْتَعِينُ', 'نَعْبُدُ'], 'نَسْتَعِينُ', 'You alone we worship, and You alone we ask for help', 'আমরা শুধু আপনারই ইবাদত করি, আর শুধু আপনার কাছেই সাহায্য চাই',
          'First worship (naʿbudu), then asking for help (nastaʿīn).', 'প্রথমে ইবাদত (না\'বুদু), তারপর সাহায্য চাওয়া (নাসতাঈন)।'],
        ['اهْدِنَا الصِّرَاطَ __', ['الْمُسْتَقِيمَ', 'الضَّالِّينَ'], 'الْمُسْتَقِيمَ', 'Guide us to the straight path', 'আমাদের সরল পথ দেখান',
          'aṣ-ṣirāṭ al-mustaqīm: the straight path.', '‘আস-সিরাতাল মুসতাকীম’ = সরল পথ।'],
        ['__ الصِّرَاطَ الْمُسْتَقِيمَ', ['اهْدِنَا', 'إِيَّاكَ'], 'اهْدِنَا', 'Guide us to the straight path', 'আমাদের সরল পথ দেখান',
          'ihdinā = guide us. It is the heart of the whole sura.', 'ইহদিনা = আমাদের পথ দেখান। পুরো সূরার মূল চাওয়া এটাই।']
      ] },

    { id: 'arq-5', s: 2, icon: 'دُعَاء', title: ['Little duas for every day', 'প্রতিদিনের ছোট দোয়া'],
      guide: [
        ['Dua is talking to Allah', 'দোয়া মানে আল্লাহর সাথে কথা',
          'You can make dua in any language. These short Arabic ones come from the Quran and the Sunnah, and they are easy to keep on your tongue all day.',
          'দোয়া যেকোনো ভাষায় করা যায়। এই ছোট আরবি দোয়াগুলো কুরআন ও সুন্নাহ থেকে নেওয়া, সারাদিন মুখে রাখা সহজ।',
          [['دُعَاء', 'duʿāʾ', 'dua, supplication', 'দু\'আ', 'দোয়া']]],
        ['Allāhumma', 'আল্লাহুম্মা',
          'allāhumma means “O Allah”. rabbanā means “our Lord”. Many duas open with one of them.',
          'আল্লাহুম্মা মানে ‘হে আল্লাহ’। রাব্বানা মানে ‘হে আমাদের রব’। অনেক দোয়া এর একটি দিয়ে শুরু হয়।',
          [['اللَّهُمَّ', 'allāhumma', 'O Allah', 'আল্লাহুম্মা', 'হে আল্লাহ']]],
        ['A dua for learners', 'শিক্ষার্থীর দোয়া',
          'rabbi zidnī ʿilmā is from the Quran (Ṭā-Hā 20:114). Say it before every lesson!',
          '‘রাব্বি যিদনী ইলমা’ কুরআনের দোয়া (সূরা ত্বা-হা ২০:১১৪)। প্রতিটি পাঠের আগে বলুন!',
          [['رَبِّ زِدْنِي عِلْمًا', 'rabbi zidnī ʿilmā', 'My Lord, increase me in knowledge', 'রাব্বি যিদনী ইলমা', 'হে আমার রব, আমার জ্ঞান বাড়িয়ে দিন']]]
      ],
      words: [
        ['اللَّهُمَّ', 'allāhumma', 'O Allah', 'আল্লাহুম্মা', 'হে আল্লাহ'],
        ['عِلْم', 'ʿilm', 'knowledge', 'ইলম', 'জ্ঞান'],
        ['حَسَنَة', 'ḥasana', 'good', 'হাসানাহ', 'কল্যাণ, ভালো'],
        ['الدُّنْيَا', 'ad-dunyā', 'this world', 'আদ-দুনইয়া', 'দুনিয়া'],
        ['الْآخِرَة', 'al-ākhira', 'the hereafter', 'আল-আখিরাহ', 'আখিরাত'],
        ['النَّار', 'an-nār', 'the Fire', 'আন-নার', 'আগুন'],
        ['تَوَكَّلْتُ', 'tawakkaltu', 'I put my trust', 'তাওয়াক্কালতু', 'আমি ভরসা করলাম'],
        ['أَمُوتُ', 'amūtu', 'I die', 'আমূতু', 'আমি মরি'],
        ['أَحْيَا', 'aḥyā', 'I live', 'আহইয়া', 'আমি বাঁচি']
      ],
      sentences: [
        ['رَبِّ زِدْنِي عِلْمًا', 'rabbi zidnī ʿilmā', 'My Lord, increase me in knowledge', 'রাব্বি যিদনী ইলমা', 'হে আমার রব, আমার জ্ঞান বাড়িয়ে দিন'],
        ['بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ', 'bismillāhi tawakkaltu ʿalā llāh', 'In the name of Allah, I put my trust in Allah', 'বিসমিল্লাহি তাওয়াক্কালতু আলাল্লাহ', 'আল্লাহর নামে, আল্লাহর ওপর ভরসা করলাম'],
        ['بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا', 'bismika llāhumma amūtu wa aḥyā', 'In Your name, O Allah, I die and I live', 'বিসমিকা আল্লাহুম্মা আমূতু ওয়া আহইয়া', 'হে আল্লাহ, আপনার নামেই আমি মরি ও বাঁচি'],
        ['رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً', 'rabbanā ātinā fi d-dunyā ḥasanatan', 'Our Lord, give us good in this world', 'রাব্বানা আতিনা ফিদ্দুনইয়া হাসানাতান', 'হে আমাদের রব, আমাদের দুনিয়াতে কল্যাণ দিন'],
        ['وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ', 'wa fi l-ākhirati ḥasanatan wa qinā ʿadhāba n-nār', 'and good in the hereafter, and save us from the punishment of the Fire', 'ওয়া ফিল আখিরাতি হাসানাতাও ওয়া কিনা আযাবান নার', 'আর আখিরাতেও কল্যাণ দিন, আর আগুনের শাস্তি থেকে বাঁচান']
      ],
      blanks: [
        ['رَبِّ زِدْنِي __', ['عِلْمًا', 'حَسَنَةً'], 'عِلْمًا', 'My Lord, increase me in knowledge', 'হে আমার রব, আমার জ্ঞান বাড়িয়ে দিন',
          'zidnī ʿilmā: increase me in knowledge.', '‘যিদনী ইলমা’ = আমার জ্ঞান বাড়িয়ে দিন।'],
        ['بِاسْمِكَ اللَّهُمَّ __ وَأَحْيَا', ['أَمُوتُ', 'أَحْيَا'], 'أَمُوتُ', 'In Your name, O Allah, I die and I live', 'হে আল্লাহ, আপনার নামেই আমি মরি ও বাঁচি',
          'amūtu (I die) and aḥyā (I live): sleep is like a small death, so we say this at bedtime.', 'আমূতু (আমি মরি) আর আহইয়া (আমি বাঁচি): ঘুম যেন ছোট মৃত্যু, তাই ঘুমানোর আগে এটি বলি।'],
        ['تَوَكَّلْتُ عَلَى __', ['اللَّهِ', 'النَّارِ'], 'اللَّهِ', 'I put my trust in Allah', 'আল্লাহর ওপর ভরসা করলাম',
          'tawakkaltu ʿalā llāh: I put my trust in Allah. Said when you leave home.', '‘তাওয়াক্কালতু আলাল্লাহ’ = আল্লাহর ওপর ভরসা করলাম। ঘর থেকে বের হওয়ার সময় বলা হয়।']
      ] },

    { id: 'arq-6', s: 2, icon: 'قُلْ', title: ['Sura al-Ikhlas', 'সূরা আল-ইখলাস'],
      guide: [
        ['A third of the Quran', 'কুরআনের এক-তৃতীয়াংশ',
          'The Prophet ﷺ said this short sura is equal to a third of the Quran. Four verses, all about who Allah is.',
          'নবীজি ﷺ বলেছেন, এই ছোট সূরাটি কুরআনের এক-তৃতীয়াংশের সমান। চারটি আয়াত, সবই আল্লাহ কে, তা নিয়ে।',
          [['قُلْ هُوَ اللَّهُ أَحَدٌ', 'qul huwa llāhu aḥad', 'Say: He is Allah, the One', 'কুল হুওয়াল্লাহু আহাদ', 'বলুন, তিনিই আল্লাহ, এক ও অদ্বিতীয়']]],
        ['lam = did not', 'লাম = নি',
          'lam before a verb means “did not”: lam yalid, He did not beget; lam yūlad, He was not born.',
          'ক্রিয়ার আগে ‘লাম’ মানে ‘নি’: লাম ইয়ালিদ = তিনি জন্ম দেননি; লাম ইউলাদ = তাঁকে জন্ম দেওয়া হয়নি।',
          [['لَمْ يَلِدْ', 'lam yalid', 'He did not beget', 'লাম ইয়ালিদ', 'তিনি জন্ম দেননি']]],
        ['Double marks', 'দুই যবর, দুই পেশ, দুই যের',
          'Doubled marks (ـٌ ـً ـٍ) add an n sound: aḥadun, kufuwan. When you stop at the end of a verse, just say aḥad.',
          'দুটি চিহ্ন (ـٌ ـً ـٍ) একটা ‘ন’ ধ্বনি যোগ করে: আহাদুন, কুফুওয়ান। আয়াতের শেষে থামলে শুধু ‘আহাদ’ বলবেন।',
          [['أَحَدٌ', 'aḥadun', 'one', 'আহাদুন', 'এক']]]
      ],
      words: [
        ['قُلْ', 'qul', 'say', 'কুল', 'বলুন'],
        ['هُوَ', 'huwa', 'he', 'হুওয়া', 'তিনি'],
        ['أَحَد', 'aḥad', 'one', 'আহাদ', 'এক, অদ্বিতীয়'],
        ['الصَّمَد', 'aṣ-ṣamad', 'the Eternal Refuge', 'আস-সামাদ', 'অমুখাপেক্ষী'],
        ['لَمْ', 'lam', 'did not', 'লাম', 'নি'],
        ['يَلِدْ', 'yalid', 'he begets', 'ইয়ালিদ', 'জন্ম দেন'],
        ['يُولَدْ', 'yūlad', 'he is born', 'ইউলাদ', 'জন্ম নেন'],
        ['كُفُوًا', 'kufuwan', 'equal', 'কুফুওয়ান', 'সমতুল্য']
      ],
      sentences: [
        ['قُلْ هُوَ اللَّهُ أَحَدٌ', 'qul huwa llāhu aḥad', 'Say: He is Allah, the One', 'কুল হুওয়াল্লাহু আহাদ', 'বলুন, তিনিই আল্লাহ, এক ও অদ্বিতীয়'],
        ['اللَّهُ الصَّمَدُ', 'allāhu ṣ-ṣamad', 'Allah, the Eternal Refuge', 'আল্লাহুস সামাদ', 'আল্লাহ অমুখাপেক্ষী, সবাই তাঁর মুখাপেক্ষী'],
        ['لَمْ يَلِدْ وَلَمْ يُولَدْ', 'lam yalid wa lam yūlad', 'He did not beget, nor was He born', 'লাম ইয়ালিদ ওয়া লাম ইউলাদ', 'তিনি কাউকে জন্ম দেননি, তাঁকেও কেউ জন্ম দেয়নি'],
        ['وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ', 'wa lam yakun lahū kufuwan aḥad', 'And there is none equal to Him', 'ওয়া লাম ইয়াকুল্লাহু কুফুওয়ান আহাদ', 'আর তাঁর সমতুল্য কেউ নেই']
      ],
      blanks: [
        ['قُلْ هُوَ اللَّهُ __', ['أَحَدٌ', 'الصَّمَدُ'], 'أَحَدٌ', 'Say: He is Allah, the One', 'বলুন, তিনিই আল্লাহ, এক ও অদ্বিতীয়',
          'aḥad = One, without any partner.', 'আহাদ = এক, যাঁর কোনো শরিক নেই।'],
        ['لَمْ يَلِدْ وَلَمْ __', ['يُولَدْ', 'يَلِدْ'], 'يُولَدْ', 'He did not beget, nor was He born', 'তিনি কাউকে জন্ম দেননি, তাঁকেও কেউ জন্ম দেয়নি',
          'yalid: He begets. yūlad: He is born. Neither is true of Allah.', 'ইয়ালিদ = জন্ম দেন, ইউলাদ = জন্ম নেন। আল্লাহর ক্ষেত্রে কোনোটাই নয়।'],
        ['وَلَمْ يَكُنْ لَهُ __ أَحَدٌ', ['كُفُوًا', 'الصَّمَدُ'], 'كُفُوًا', 'And there is none equal to Him', 'আর তাঁর সমতুল্য কেউ নেই',
          'kufuwan = equal. Nothing is like Him.', 'কুফুওয়ান = সমতুল্য। তাঁর মতো কিছুই নেই।']
      ] }
  ];

  window.QURAN_AR = function (bn) {
    const pickT = (en, b) => (bn ? b : en);
    const item = ([t, r, en, rb, b]) => ({ t, r: bn ? rb : r, en: bn ? b : en, en0: en, alt: [] });
    return {
      label: pickT('Quran & prayer', 'কুরআন ও নামাজ'),
      intro: pickT('Understand what you say in salah, word by word. Every Arabic line has full vowel marks. Always free.',
        'নামাজে যা বলেন, শব্দে শব্দে বুঝুন। সব আরবিতে পূর্ণ হরকত। সবসময় বিনামূল্যে।'),
      voiceNote: pickT('The app voice is a computer voice, not a qari. Learn proper recitation (tajweed) from a teacher.',
        'অ্যাপের কণ্ঠ কম্পিউটারের, কোনো ক্বারীর নয়। সঠিক তিলাওয়াত (তাজবীদ) একজন শিক্ষকের কাছে শিখুন।'),
      sections: SECTIONS.map(([t, tb, b, bb]) => ({ title: pickT(t, tb), blurb: pickT(b, bb) })),
      units: UNITS.map(u => ({
        id: u.id, s: u.s, icon: u.icon, title: pickT(u.title[0], u.title[1]),
        guide: u.guide.map(([h, hb, p, pb, ex]) => ({ h: pickT(h, hb), p: pickT(p, pb), ex: ex.map(([t, r, en, rb, b]) => [t, bn ? rb : r, bn ? b : en]) })),
        words: u.words.map(item),
        sentences: u.sentences.map(item),
        blanks: u.blanks.map(([t, options, answer, en, b, why, whyb]) => ({ t, options, answer, en: bn ? b : en, why: bn ? whyb : why }))
      }))
    };
  };
})();
