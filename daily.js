/* =====================================================================
   GabBoo · daily.js: everyday conversations, the same eleven in every language.
   M  = who you talk to, and what every line means (English | Bangla).
        One row per turn: they say | you say | another answer (optional)
   L  = the lines themselves: they say | sound | you say | sound | other | sound
   Loaded before app.js, which turns them into scenes.
   ===================================================================== */
window.DAILY = (() => {
  const M = {
    rescue: { who: 'tokki', t: ['When you don’t understand', 'কথা না বুঝলে'], s: ['Ask people to repeat or slow down', 'আবার বা ধীরে বলতে বলুন'], end: ['Never be shy to ask!', 'জিজ্ঞেস করতে লজ্জা নেই!'], x: [
      ['Excuse me, what time does the shop close?|শুনুন, দোকান কয়টায় বন্ধ হয়?', 'Sorry, I didn’t understand.|দুঃখিত, বুঝতে পারিনি।', 'Sorry, what did you say?|দুঃখিত, কী বললেন?'],
      ['The shop. What time does it close?|দোকানটা। কয়টায় বন্ধ হয়?', 'Can you say it again slowly, please?|একটু ধীরে আবার বলবেন, প্লিজ?'],
      ['When… does the shop… close?|দোকান… কখন… বন্ধ হয়?', 'Ah, now I understand. At nine.|ও, এবার বুঝেছি। নয়টায়।'],
      ['Then hurry, there’s a sale today!|তাহলে তাড়াতাড়ি যান, আজ মূল্যছাড় চলছে!', 'What does “sale” mean?|“মূল্যছাড়” শব্দটার মানে কী?'],
      ['It means everything is cheaper.|মানে সবকিছুর দাম কম।', 'Thank you! I learned a new word.|ধন্যবাদ! একটা নতুন শব্দ শিখলাম।']] },
    neighbour: { who: 'ori', t: ['Chatting with a neighbour', 'প্রতিবেশীর সাথে গল্প'], s: ['Small talk on the way out', 'বের হওয়ার পথে দুটো কথা'], end: ['What a nice neighbour!', 'কী ভালো প্রতিবেশী!'], x: [
      ['Good morning! How are you today?|সুপ্রভাত! আজ কেমন আছেন?', 'I’m well, thank you. And you?|ভালো আছি, ধন্যবাদ। আপনি?', 'Very well, thanks.|খুব ভালো আছি, ধন্যবাদ।'],
      ['I’m fine. It’s so hot today!|আমি ভালো। আজ খুব গরম!', 'Yes, it’s really hot.|হ্যাঁ, সত্যিই খুব গরম।'],
      ['Where are you going?|কোথায় যাচ্ছেন?', 'I’m going to the market.|বাজারে যাচ্ছি।', 'I’m going to work.|কাজে যাচ্ছি।'],
      ['Have you lived here long?|এখানে কি অনেক দিন আছেন?', 'No, only three months.|না, মাত্র তিন মাস।', 'Yes, five years.|হ্যাঁ, পাঁচ বছর।'],
      ['Come for tea one day!|একদিন চা খেতে আসবেন!', 'Thank you, I’d love to.|ধন্যবাদ, অবশ্যই আসব।']] },
    free: { who: 'horangi', t: ['Getting to know someone', 'একজনকে চেনা'], s: ['Free time, food and family', 'অবসর, খাবার আর পরিবার'], end: ['You made a friend!', 'একজন বন্ধু হলো!'], x: [
      ['What do you do in your free time?|অবসরে কী করেন?', 'I like cooking. And you?|রান্না করতে ভালোবাসি। আপনি?', 'I like reading. And you?|পড়তে ভালোবাসি। আপনি?'],
      ['I like walking. What food do you like?|আমি হাঁটতে ভালোবাসি। কী খাবার পছন্দ করেন?', 'I like spicy food.|ঝাল খাবার পছন্দ করি।'],
      ['Me too! Do you have brothers or sisters?|আমিও! আপনার ভাইবোন আছে?', 'Yes, a brother and a sister.|হ্যাঁ, এক ভাই আর এক বোন।', 'No, I don’t have any.|না, নেই।'],
      ['Do you work or study?|আপনি কাজ করেন, না পড়াশোনা?', 'I work in an office.|অফিসে কাজ করি।', 'I study at university.|বিশ্ববিদ্যালয়ে পড়ি।'],
      ['Shall we have lunch together one day?|একদিন একসাথে দুপুরে খাই?', 'Good idea! What’s your number?|ভালো বুদ্ধি! আপনার নম্বর কত?']] },
    phone: { who: 'byte', t: ['On the phone', 'ফোনে কথা'], s: ['Call, say who you are, call back', 'ফোন করা, পরিচয় দেওয়া, পরে কথা বলা'], end: ['A perfect phone call!', 'দারুণ ফোনালাপ!'], x: [
      ['Hello?|হ্যালো?', 'Hello, this is {name}.|হ্যালো, আমি {name} বলছি।'],
      ['Oh, hello! How are you?|ও, হ্যালো! কেমন আছেন?', 'I’m well. Can you talk now?|ভালো আছি। এখন কথা বলতে পারবেন?'],
      ['Sorry, I’m busy now.|দুঃখিত, এখন ব্যস্ত আছি।', 'No problem. I’ll call you later.|সমস্যা নেই। পরে ফোন করব।'],
      ['Can you call me this evening?|সন্ধ্যায় ফোন করতে পারবেন?', 'Yes. Is seven o’clock OK?|হ্যাঁ। সাতটায় হবে?'],
      ['Perfect. Talk to you later!|দারুণ। পরে কথা হবে!', 'OK, goodbye!|ঠিক আছে, বিদায়!']] },
    guest: { who: 'nabi', t: ['Visiting someone’s home', 'কারও বাসায় বেড়াতে'], s: ['Be a lovely guest', 'সুন্দর অতিথি হোন'], end: ['The nicest guest ever!', 'সবচেয়ে ভালো অতিথি!'], x: [
      ['Welcome! Please come in.|স্বাগতম! ভেতরে আসুন।', 'Thank you. Your home is beautiful.|ধন্যবাদ। আপনার বাসা খুব সুন্দর।'],
      ['Please sit down. Tea or coffee?|বসুন। চা না কফি?', 'Tea, please.|চা দিন, প্লিজ।', 'Just water, please.|শুধু পানি দিন, প্লিজ।'],
      ['Please eat. I cooked this myself.|নিন, খান। এটা আমি নিজে রান্না করেছি।', 'It’s delicious! What’s in it?|খুব মজা! এতে কী আছে?'],
      ['Rice and chicken. A little more?|ভাত আর মুরগি। আরেকটু দেব?', 'No, thank you. I’m full.|না, ধন্যবাদ। পেট ভরে গেছে।', 'Yes, a little, please.|হ্যাঁ, একটু দিন।'],
      ['Thank you for coming!|আসার জন্য ধন্যবাদ!', 'Thank you for everything. Next time, come to us!|সবকিছুর জন্য ধন্যবাদ। পরের বার আমাদের বাসায় আসবেন!']] },
    day: { who: 'gom', t: ['How was your day?', 'দিন কেমন কাটল?'], s: ['Talk about today and tomorrow', 'আজ আর কালকের কথা'], end: ['A good day, well told!', 'সুন্দর দিনের সুন্দর গল্প!'], x: [
      ['How was your day?|দিন কেমন কাটল?', 'It was good, but I’m a little tired.|ভালো, তবে একটু ক্লান্ত।', 'It was a long day.|লম্বা একটা দিন ছিল।'],
      ['What did you do?|কী করলেন?', 'I went to the market, then I cooked.|বাজারে গেলাম, তারপর রান্না করলাম।', 'I worked all day.|সারা দিন কাজ করলাম।'],
      ['And what did you eat?|আর কী খেলেন?', 'I ate rice and fish.|ভাত আর মাছ খেলাম।'],
      ['Lovely! What will you do tomorrow?|বাহ! কাল কী করবেন?', 'Tomorrow I’ll rest at home.|কাল বাসায় বিশ্রাম নেব।', 'Tomorrow I’ll visit my sister.|কাল বোনের কাছে যাব।'],
      ['Good idea. Good night!|ভালো কথা। শুভ রাত্রি!', 'Good night to you too!|আপনাকেও শুভ রাত্রি!']] },
    plans: { who: 'horangi', t: ['Making plans', 'দেখা করার পরিকল্পনা'], s: ['Agree on a time and a place', 'সময় আর জায়গা ঠিক করুন'], end: ['It’s a date in the diary!', 'সব ঠিক হয়ে গেল!'], x: [
      ['Are you free tomorrow?|কাল কি সময় আছে?', 'Yes, I am. Why?|হ্যাঁ, আছে। কেন?'],
      ['Let’s have dinner together.|চলুন, একসাথে রাতে খাই।', 'Good idea! What time?|ভালো বুদ্ধি! কয়টায়?'],
      ['Is six o’clock OK?|ছয়টায় হবে?', 'That’s a bit early. How about seven?|একটু তাড়াতাড়ি হয়ে যায়। সাতটায় হলে কেমন হয়?', 'Yes, that’s fine.|হ্যাঁ, হবে।'],
      ['OK. Where shall we meet?|ঠিক আছে। কোথায় দেখা করব?', 'In front of the station.|স্টেশনের সামনে।', 'At the restaurant.|রেস্তোরাঁয়।'],
      ['Great. See you tomorrow!|দারুণ। কাল দেখা হবে!', 'Yes, until tomorrow!|হ্যাঁ, কাল পর্যন্ত!']] },
    way: { who: 'tokki', t: ['Asking the way', 'পথ জিজ্ঞেস করা'], s: ['Find the bus stop on foot', 'হেঁটে বাস স্টপ খুঁজুন'], end: ['You found it!', 'পেয়ে গেছেন!'], x: [
      ['Hello! Do you need help?|হ্যালো! সাহায্য লাগবে?', 'Yes, please. Where is the bus stop?|হ্যাঁ, প্লিজ। বাস স্টপ কোথায়?', 'Yes. Where is the station?|হ্যাঁ। স্টেশন কোথায়?'],
      ['Go straight, then turn left.|সোজা যান, তারপর বাঁয়ে।', 'Is it far from here?|এখান থেকে কি দূরে?'],
      ['No, five minutes on foot.|না, হেঁটে পাঁচ মিনিট।', 'Left at the traffic lights?|ট্রাফিক লাইটে বাঁয়ে?'],
      ['Yes, next to the bank.|হ্যাঁ, ব্যাংকের পাশে।', 'Next to the bank. Thank you so much!|ব্যাংকের পাশে। অনেক ধন্যবাদ!'],
      ['You’re welcome. Have a good day!|কোনো ব্যাপার না। দিনটা ভালো কাটুক!', 'You too!|আপনারও!']] },
    doctor: { who: 'gom', t: ['At the doctor’s', 'ডাক্তারের কাছে'], s: ['Say what hurts and since when', 'কোথায় ব্যথা, কবে থেকে'], end: ['Get well soon!', 'তাড়াতাড়ি সুস্থ হোন!'], x: [
      ['What’s the matter?|কী সমস্যা?', 'My head hurts.|আমার মাথা ব্যথা করছে।', 'My stomach hurts.|আমার পেট ব্যথা করছে।'],
      ['Since when?|কবে থেকে?', 'Since yesterday evening.|গতকাল সন্ধ্যা থেকে।'],
      ['Do you have a fever?|জ্বর আছে?', 'Yes, a little.|হ্যাঁ, একটু।', 'No, I don’t.|না, নেই।'],
      ['Take this medicine twice a day.|এই ওষুধ দিনে দুবার খাবেন।', 'Before or after food?|খাবারের আগে না পরে?'],
      ['After food. And drink a lot of water.|খাবারের পরে। আর বেশি করে পানি খাবেন।', 'I understand. Thank you, doctor.|বুঝেছি। ধন্যবাদ, ডাক্তার।']] },
    news: { who: 'nabi', t: ['Good news, bad news', 'ভালো খবর, খারাপ খবর'], s: ['Congratulate and comfort someone', 'অভিনন্দন আর সান্ত্বনা দিন'], end: ['A true friend!', 'সত্যিকারের বন্ধু!'], x: [
      ['I have good news!|একটা ভালো খবর আছে!', 'Really? Tell me!|সত্যি? বলুন!'],
      ['My daughter passed her exam!|আমার মেয়ে পরীক্ষায় পাস করেছে!', 'Congratulations! I’m so happy for you.|অভিনন্দন! শুনে খুব খুশি হলাম।'],
      ['Thank you. But my mother is ill.|ধন্যবাদ। কিন্তু আমার মা অসুস্থ।', 'I’m sorry to hear that. How is she now?|শুনে খারাপ লাগল। এখন কেমন আছেন?'],
      ['She’s a little better today.|আজ একটু ভালো।', 'I hope she gets well soon.|আশা করি তাড়াতাড়ি সুস্থ হবেন।'],
      ['You’re very kind.|আপনি খুব ভালো মানুষ।', 'If you need anything, call me.|কিছু লাগলে আমাকে ফোন করবেন।']] },
    fix: { who: 'byte', t: ['Something is broken', 'কিছু নষ্ট হয়েছে'], s: ['Get a repair person to come', 'মিস্ত্রিকে আসতে বলুন'], end: ['Fixed in no time!', 'সমাধান হয়ে গেল!'], x: [
      ['Hello, what’s the problem?|হ্যালো, কী সমস্যা?', 'The washing machine doesn’t work.|ওয়াশিং মেশিন চলছে না।', 'There’s no hot water.|গরম পানি আসছে না।'],
      ['When did it start?|কবে থেকে?', 'This morning.|আজ সকাল থেকে।', 'Two days ago.|দুই দিন আগে থেকে।'],
      ['I can come tomorrow.|আমি কাল আসতে পারব।', 'Can you come today, please?|আজ আসতে পারবেন, প্লিজ?'],
      ['OK, I’ll come at four.|ঠিক আছে, চারটায় আসব।', 'Thank you. How much will it cost?|ধন্যবাদ। কত খরচ হবে?'],
      ['I’ll look first, then I’ll tell you.|আগে দেখি, তারপর বলব।', 'All right. See you at four.|ঠিক আছে। চারটায় দেখা হবে।']] }
  };
  const L = {
    ar: {
      rescue: `لو سمحت، متى يغلق المحل؟|law samaḥt, matā yughliqu l-maḥall?|عفوا، لم أفهم.|ʿafwan, lam afham.|عفوا، ماذا قلت؟|ʿafwan, mādhā qult?
المحل. في أي ساعة يغلق؟|al-maḥall. fī ayy sāʿa yughliq?|هل يمكن أن تعيد ببطء، من فضلك؟|hal yumkin an tuʿīd bi-buṭʾ, min faḍlak?
متى… يغلق… المحل؟|matā… yughliqu… l-maḥall?|الآن فهمت. في الساعة التاسعة.|al-ān fahimt. fī s-sāʿa t-tāsiʿa.
إذن أسرع، اليوم توجد تخفيضات!|idhan asriʿ, al-yawm tūjad takhfīḍāt!|ما معنى تخفيضات؟|mā maʿnā takhfīḍāt?
يعني أن كل شيء أرخص.|yaʿnī anna kulla shayʾ arkhaṣ.|شكرا! تعلمت كلمة جديدة.|shukran! taʿallamtu kalima jadīda.`,
      neighbour: `صباح الخير! كيف حالك اليوم؟|ṣabāḥ al-khayr! kayfa ḥāluk al-yawm?|بخير، الحمد لله. وأنت؟|bi-khayr, al-ḥamdu lillāh. wa-anta?|في أحسن حال، شكرا.|fī aḥsan ḥāl, shukran.
بخير. الجو حار جدا اليوم!|bi-khayr. al-jaww ḥārr jiddan al-yawm!|نعم، الجو حار فعلا.|naʿam, al-jaww ḥārr fiʿlan.
إلى أين تذهب؟|ilā ayna tadhhab?|أذهب إلى السوق.|adhhabu ilā s-sūq.|أذهب إلى العمل.|adhhabu ilā l-ʿamal.
هل تسكن هنا منذ زمن طويل؟|hal taskunu hunā mundhu zaman ṭawīl?|لا، منذ ثلاثة أشهر فقط.|lā, mundhu thalāthat ashhur faqaṭ.|نعم، منذ خمس سنوات.|naʿam, mundhu khams sanawāt.
تعال لشرب الشاي عندنا يوما ما!|taʿāl li-shurb ash-shāy ʿindanā yawman mā!|شكرا، بكل سرور.|shukran, bi-kulli surūr.`,
      free: `ماذا تفعل في وقت الفراغ؟|mādhā tafʿal fī waqt al-farāgh?|أحب الطبخ. وأنت؟|uḥibbu ṭ-ṭabkh. wa-anta?|أحب القراءة. وأنت؟|uḥibbu l-qirāʾa. wa-anta?
أنا أحب المشي. أي طعام تحب؟|anā uḥibbu l-mashy. ayy ṭaʿām tuḥibb?|أحب الطعام الحار.|uḥibbu ṭ-ṭaʿām al-ḥārr.
وأنا أيضا! هل عندك إخوة؟|wa-anā ayḍan! hal ʿindak ikhwa?|نعم، عندي أخ وأخت.|naʿam, ʿindī akh wa-ukht.|لا، ليس عندي إخوة.|lā, laysa ʿindī ikhwa.
هل تعمل أم تدرس؟|hal taʿmal am tadrus?|أعمل في مكتب.|aʿmalu fī maktab.|أدرس في الجامعة.|adrusu fī l-jāmiʿa.
ما رأيك أن نتغدى معا يوما ما؟|mā raʾyuk an nataghaddā maʿan yawman mā?|فكرة جيدة! ما رقم هاتفك؟|fikra jayyida! mā raqm hātifik?`,
      phone: `ألو؟|alū?|ألو، معك {name}.|alū, maʿak {name}.
أهلا! كيف حالك؟|ahlan! kayfa ḥāluk?|بخير. هل يمكنك أن تتكلم الآن؟|bi-khayr. hal yumkinuk an tatakallam al-ān?
آسف، أنا مشغول الآن.|āsif, anā mashghūl al-ān.|لا مشكلة. سأتصل بك لاحقا.|lā mushkila. sa-attaṣilu bik lāḥiqan.
هل يمكنك أن تتصل بي مساء؟|hal yumkinuk an tattaṣila bī masāʾan?|نعم. هل الساعة السابعة مناسبة؟|naʿam. hal as-sāʿa s-sābiʿa munāsiba?
ممتاز. نتكلم لاحقا!|mumtāz. natakallam lāḥiqan!|حسنا، مع السلامة!|ḥasanan, maʿa s-salāma!`,
      guest: `أهلا وسهلا! تفضل.|ahlan wa-sahlan! tafaḍḍal.|شكرا. بيتك جميل.|shukran. baytuk jamīl.
اجلس من فضلك. شاي أم قهوة؟|ijlis min faḍlak. shāy am qahwa?|شاي، من فضلك.|shāy, min faḍlak.|ماء فقط، من فضلك.|māʾ faqaṭ, min faḍlak.
تفضل، كل. أنا طبخت هذا.|tafaḍḍal, kul. anā ṭabakhtu hādhā.|لذيذ جدا! ماذا يوجد فيه؟|ladhīdh jiddan! mādhā yūjad fīh?
أرز ودجاج. هل تريد المزيد؟|aruzz wa-dajāj. hal turīd al-mazīd?|لا، شكرا. شبعت.|lā, shukran. shabiʿt.|نعم، قليلا من فضلك.|naʿam, qalīlan min faḍlak.
شكرا على الزيارة!|shukran ʿalā z-ziyāra!|شكرا على كل شيء. المرة القادمة عندنا!|shukran ʿalā kulli shayʾ. al-marra l-qādima ʿindanā!`,
      day: `كيف كان يومك؟|kayfa kāna yawmuk?|كان جيدا، لكنني تعبت قليلا.|kāna jayyidan, lākinnanī taʿibtu qalīlan.|كان يوما طويلا.|kāna yawman ṭawīlan.
ماذا فعلت؟|mādhā faʿalt?|ذهبت إلى السوق ثم طبخت.|dhahabtu ilā s-sūq thumma ṭabakht.|عملت طوال اليوم.|ʿamiltu ṭawāl al-yawm.
وماذا أكلت؟|wa-mādhā akalt?|أكلت الأرز والسمك.|akaltu l-aruzz wa-s-samak.
جميل! ماذا ستفعل غدا؟|jamīl! mādhā sa-tafʿal ghadan?|غدا سأرتاح في البيت.|ghadan sa-artāḥ fī l-bayt.|غدا سأزور أختي.|ghadan sa-azūru ukhtī.
فكرة جيدة. تصبح على خير!|fikra jayyida. tuṣbiḥ ʿalā khayr!|وأنت من أهل الخير!|wa-anta min ahl al-khayr!`,
      plans: `هل أنت متفرغ غدا؟|hal anta mutafarrigh ghadan?|نعم. لماذا؟|naʿam. limādhā?
هيا نتعشى معا.|hayyā nataʿashshā maʿan.|فكرة جيدة! في أي ساعة؟|fikra jayyida! fī ayy sāʿa?
هل الساعة السادسة مناسبة؟|hal as-sāʿa s-sādisa munāsiba?|هذا مبكر قليلا. ما رأيك في السابعة؟|hādhā mubakkir qalīlan. mā raʾyuk fī s-sābiʿa?|نعم، مناسبة.|naʿam, munāsiba.
حسنا. أين نلتقي؟|ḥasanan. ayna naltaqī?|أمام المحطة.|amāma l-maḥaṭṭa.|في المطعم.|fī l-maṭʿam.
رائع. أراك غدا!|rāʾiʿ. arāk ghadan!|نعم، إلى الغد!|naʿam, ilā l-ghad!`,
      way: `مرحبا! هل تحتاج إلى مساعدة؟|marḥaban! hal taḥtāj ilā musāʿada?|نعم، من فضلك. أين موقف الحافلة؟|naʿam, min faḍlak. ayna mawqif al-ḥāfila?|نعم. أين المحطة؟|naʿam. ayna l-maḥaṭṭa?
اذهب مباشرة، ثم إلى اليسار.|idhhab mubāsharatan, thumma ilā l-yasār.|هل المكان بعيد من هنا؟|hal al-makān baʿīd min hunā?
لا، خمس دقائق مشيا.|lā, khams daqāʾiq mashyan.|إلى اليسار عند الإشارة؟|ilā l-yasār ʿinda l-ishāra?
نعم، بجانب البنك.|naʿam, bi-jānib al-bank.|بجانب البنك. شكرا جزيلا!|bi-jānib al-bank. shukran jazīlan!
عفوا. يوما سعيدا!|ʿafwan. yawman saʿīdan!|ولك أيضا!|wa-lak ayḍan!`,
      doctor: `ما المشكلة؟|mā l-mushkila?|رأسي يؤلمني.|raʾsī yuʾlimunī.|بطني يؤلمني.|baṭnī yuʾlimunī.
منذ متى؟|mundhu matā?|منذ مساء أمس.|mundhu masāʾ ams.
هل عندك حمى؟|hal ʿindak ḥummā?|نعم، قليلا.|naʿam, qalīlan.|لا، ليس عندي حمى.|lā, laysa ʿindī ḥummā.
خذ هذا الدواء مرتين في اليوم.|khudh hādhā d-dawāʾ marratayn fī l-yawm.|قبل الأكل أم بعده؟|qabla l-akl am baʿdah?
بعد الأكل. واشرب ماء كثيرا.|baʿda l-akl. wa-shrab māʾan kathīran.|فهمت. شكرا يا دكتور.|fahimt. shukran yā duktūr.`,
      news: `عندي خبر سعيد!|ʿindī khabar saʿīd!|حقا؟ أخبرني!|ḥaqqan? akhbirnī!
نجحت ابنتي في الامتحان!|najaḥat ibnatī fī l-imtiḥān!|مبروك! فرحت لك كثيرا.|mabrūk! fariḥtu lak kathīran.
شكرا. لكن أمي مريضة.|shukran. lākin ummī marīḍa.|سلامتها! كيف حالها الآن؟|salāmatuhā! kayfa ḥāluhā l-ān?
هي أفضل قليلا اليوم.|hiya afḍal qalīlan al-yawm.|أتمنى لها الشفاء العاجل.|atamannā lahā sh-shifāʾ al-ʿājil.
أنت لطيف جدا.|anta laṭīf jiddan.|إذا احتجت إلى شيء، اتصل بي.|idhā iḥtajta ilā shayʾ, ittaṣil bī.`,
      fix: `مرحبا، ما المشكلة؟|marḥaban, mā l-mushkila?|الغسالة لا تعمل.|al-ghassāla lā taʿmal.|لا يوجد ماء ساخن.|lā yūjad māʾ sākhin.
متى بدأت المشكلة؟|matā badaʾat al-mushkila?|هذا الصباح.|hādhā ṣ-ṣabāḥ.|قبل يومين.|qabla yawmayn.
أستطيع أن آتي غدا.|astaṭīʿu an ātī ghadan.|هل يمكنك أن تأتي اليوم، من فضلك؟|hal yumkinuk an taʾtī l-yawm, min faḍlak?
حسنا، سآتي في الرابعة.|ḥasanan, sa-ātī fī r-rābiʿa.|شكرا. كم سيكلف؟|shukran. kam sa-yukallif?
سأرى أولا، ثم أخبرك.|sa-arā awwalan, thumma ukhbiruk.|حسنا. أراك في الرابعة.|ḥasanan. arāk fī r-rābiʿa.`
    },
    en: {
      rescue: `Excuse me, what time does the shop close?|এক্সকিউজ মি, হোয়াট টাইম ডাজ দ্য শপ ক্লোজ?|Sorry, I didn’t understand.|সরি, আই ডিডন্ট আন্ডারস্ট্যান্ড।|Sorry, what did you say?|সরি, হোয়াট ডিড ইউ সে?
The shop. What time does it close?|দ্য শপ। হোয়াট টাইম ডাজ ইট ক্লোজ?|Can you say it again slowly, please?|ক্যান ইউ সে ইট এগেইন স্লোলি, প্লিজ?
When… does the shop… close?|হোয়েন… ডাজ দ্য শপ… ক্লোজ?|Ah, now I understand. At nine.|আ, নাউ আই আন্ডারস্ট্যান্ড। অ্যাট নাইন।
Then hurry, there’s a sale today!|দেন হারি, দেয়ারস আ সেল টুডে!|What does “sale” mean?|হোয়াট ডাজ সেল মিন?
It means everything is cheaper.|ইট মিনস এভরিথিং ইজ চিপার।|Thank you! I learned a new word.|থ্যাংক ইউ! আই লার্নড আ নিউ ওয়ার্ড।`,
      neighbour: `Good morning! How are you today?|গুড মর্নিং! হাউ আর ইউ টুডে?|I’m well, thank you. And you?|আইম ওয়েল, থ্যাংক ইউ। অ্যান্ড ইউ?|Very well, thanks.|ভেরি ওয়েল, থ্যাংকস।
I’m fine. It’s so hot today!|আইম ফাইন। ইটস সো হট টুডে!|Yes, it’s really hot.|ইয়েস, ইটস রিয়েলি হট।
Where are you going?|হোয়্যার আর ইউ গোয়িং?|I’m going to the market.|আইম গোয়িং টু দ্য মার্কেট।|I’m going to work.|আইম গোয়িং টু ওয়ার্ক।
Have you lived here long?|হ্যাভ ইউ লিভড হিয়ার লং?|No, only three months.|নো, ওনলি থ্রি মান্থস।|Yes, five years.|ইয়েস, ফাইভ ইয়ার্স।
Come for tea one day!|কাম ফর টি ওয়ান ডে!|Thank you, I’d love to.|থ্যাংক ইউ, আইড লাভ টু।`,
      free: `What do you do in your free time?|হোয়াট ডু ইউ ডু ইন ইওর ফ্রি টাইম?|I like cooking. And you?|আই লাইক কুকিং। অ্যান্ড ইউ?|I like reading. And you?|আই লাইক রিডিং। অ্যান্ড ইউ?
I like walking. What food do you like?|আই লাইক ওয়াকিং। হোয়াট ফুড ডু ইউ লাইক?|I like spicy food.|আই লাইক স্পাইসি ফুড।
Me too! Do you have brothers or sisters?|মি টু! ডু ইউ হ্যাভ ব্রাদার্স অর সিস্টার্স?|Yes, a brother and a sister.|ইয়েস, আ ব্রাদার অ্যান্ড আ সিস্টার।|No, I don’t have any.|নো, আই ডোন্ট হ্যাভ এনি।
Do you work or study?|ডু ইউ ওয়ার্ক অর স্টাডি?|I work in an office.|আই ওয়ার্ক ইন অ্যান অফিস।|I study at university.|আই স্টাডি অ্যাট ইউনিভার্সিটি।
Shall we have lunch together one day?|শ্যাল উই হ্যাভ লাঞ্চ টুগেদার ওয়ান ডে?|Good idea! What’s your number?|গুড আইডিয়া! হোয়াটস ইওর নাম্বার?`,
      phone: `Hello?|হ্যালো?|Hello, this is {name}.|হ্যালো, দিস ইজ {name}।
Oh, hello! How are you?|ওহ, হ্যালো! হাউ আর ইউ?|I’m well. Can you talk now?|আইম ওয়েল। ক্যান ইউ টক নাউ?
Sorry, I’m busy now.|সরি, আইম বিজি নাউ।|No problem. I’ll call you later.|নো প্রবলেম। আইল কল ইউ লেটার।
Can you call me this evening?|ক্যান ইউ কল মি দিস ইভনিং?|Yes. Is seven o’clock OK?|ইয়েস। ইজ সেভেন ও’ক্লক ওকে?
Perfect. Talk to you later!|পারফেক্ট। টক টু ইউ লেটার!|OK, goodbye!|ওকে, গুডবাই!`,
      guest: `Welcome! Please come in.|ওয়েলকাম! প্লিজ কাম ইন।|Thank you. Your home is beautiful.|থ্যাংক ইউ। ইওর হোম ইজ বিউটিফুল।
Please sit down. Tea or coffee?|প্লিজ সিট ডাউন। টি অর কফি?|Tea, please.|টি, প্লিজ।|Just water, please.|জাস্ট ওয়াটার, প্লিজ।
Please eat. I cooked this myself.|প্লিজ ইট। আই কুকড দিস মাইসেলফ।|It’s delicious! What’s in it?|ইটস ডেলিশাস! হোয়াটস ইন ইট?
Rice and chicken. A little more?|রাইস অ্যান্ড চিকেন। আ লিটল মোর?|No, thank you. I’m full.|নো, থ্যাংক ইউ। আইম ফুল।|Yes, a little, please.|ইয়েস, আ লিটল, প্লিজ।
Thank you for coming!|থ্যাংক ইউ ফর কামিং!|Thank you for everything. Next time, come to us!|থ্যাংক ইউ ফর এভরিথিং। নেক্সট টাইম, কাম টু আস!`,
      day: `How was your day?|হাউ ওয়াজ ইওর ডে?|It was good, but I’m a little tired.|ইট ওয়াজ গুড, বাট আইম আ লিটল টায়ার্ড।|It was a long day.|ইট ওয়াজ আ লং ডে।
What did you do?|হোয়াট ডিড ইউ ডু?|I went to the market, then I cooked.|আই ওয়েন্ট টু দ্য মার্কেট, দেন আই কুকড।|I worked all day.|আই ওয়ার্কড অল ডে।
And what did you eat?|অ্যান্ড হোয়াট ডিড ইউ ইট?|I ate rice and fish.|আই এইট রাইস অ্যান্ড ফিশ।
Lovely! What will you do tomorrow?|লাভলি! হোয়াট উইল ইউ ডু টুমরো?|Tomorrow I’ll rest at home.|টুমরো আইল রেস্ট অ্যাট হোম।|Tomorrow I’ll visit my sister.|টুমরো আইল ভিজিট মাই সিস্টার।
Good idea. Good night!|গুড আইডিয়া। গুড নাইট!|Good night to you too!|গুড নাইট টু ইউ টু!`,
      plans: `Are you free tomorrow?|আর ইউ ফ্রি টুমরো?|Yes, I am. Why?|ইয়েস, আই অ্যাম। হোয়াই?
Let’s have dinner together.|লেটস হ্যাভ ডিনার টুগেদার।|Good idea! What time?|গুড আইডিয়া! হোয়াট টাইম?
Is six o’clock OK?|ইজ সিক্স ও’ক্লক ওকে?|That’s a bit early. How about seven?|দ্যাটস আ বিট আর্লি। হাউ অ্যাবাউট সেভেন?|Yes, that’s fine.|ইয়েস, দ্যাটস ফাইন।
OK. Where shall we meet?|ওকে। হোয়্যার শ্যাল উই মিট?|In front of the station.|ইন ফ্রন্ট অফ দ্য স্টেশন।|At the restaurant.|অ্যাট দ্য রেস্টুরেন্ট।
Great. See you tomorrow!|গ্রেট। সি ইউ টুমরো!|Yes, until tomorrow!|ইয়েস, আনটিল টুমরো!`,
      way: `Hello! Do you need help?|হ্যালো! ডু ইউ নিড হেল্প?|Yes, please. Where is the bus stop?|ইয়েস, প্লিজ। হোয়্যার ইজ দ্য বাস স্টপ?|Yes. Where is the station?|ইয়েস। হোয়্যার ইজ দ্য স্টেশন?
Go straight, then turn left.|গো স্ট্রেইট, দেন টার্ন লেফট।|Is it far from here?|ইজ ইট ফার ফ্রম হিয়ার?
No, five minutes on foot.|নো, ফাইভ মিনিটস অন ফুট।|Left at the traffic lights?|লেফট অ্যাট দ্য ট্রাফিক লাইটস?
Yes, next to the bank.|ইয়েস, নেক্সট টু দ্য ব্যাংক।|Next to the bank. Thank you so much!|নেক্সট টু দ্য ব্যাংক। থ্যাংক ইউ সো মাচ!
You’re welcome. Have a good day!|ইউর ওয়েলকাম। হ্যাভ আ গুড ডে!|You too!|ইউ টু!`,
      news: `I have good news!|আই হ্যাভ গুড নিউজ!|Really? Tell me!|রিয়েলি? টেল মি!
My daughter passed her exam!|মাই ডটার পাসড হার এক্সাম!|Congratulations! I’m so happy for you.|কংগ্র্যাচুলেশনস! আইম সো হ্যাপি ফর ইউ।
Thank you. But my mother is ill.|থ্যাংক ইউ। বাট মাই মাদার ইজ ইল।|I’m sorry to hear that. How is she now?|আইম সরি টু হিয়ার দ্যাট। হাউ ইজ শি নাউ?
She’s a little better today.|শিজ আ লিটল বেটার টুডে।|I hope she gets well soon.|আই হোপ শি গেটস ওয়েল সুন।
You’re very kind.|ইউর ভেরি কাইন্ড।|If you need anything, call me.|ইফ ইউ নিড এনিথিং, কল মি।`,
      fix: `Hello, what’s the problem?|হ্যালো, হোয়াটস দ্য প্রবলেম?|The washing machine doesn’t work.|দ্য ওয়াশিং মেশিন ডাজন্ট ওয়ার্ক।|There’s no hot water.|দেয়ারস নো হট ওয়াটার।
When did it start?|হোয়েন ডিড ইট স্টার্ট?|This morning.|দিস মর্নিং।|Two days ago.|টু ডেজ আগো।
I can come tomorrow.|আই ক্যান কাম টুমরো।|Can you come today, please?|ক্যান ইউ কাম টুডে, প্লিজ?
OK, I’ll come at four.|ওকে, আইল কাম অ্যাট ফোর।|Thank you. How much will it cost?|থ্যাংক ইউ। হাউ মাচ উইল ইট কস্ট?
I’ll look first, then I’ll tell you.|আইল লুক ফার্স্ট, দেন আইল টেল ইউ।|All right. See you at four.|অল রাইট। সি ইউ অ্যাট ফোর।`
    },
    ko: {
      rescue: `저기요, 가게 몇 시에 닫아요?|jeogiyo, gage myeot sie dadayo?|죄송해요, 잘 못 알아들었어요.|joesonghaeyo, jal mot aradeureosseoyo.|죄송해요, 뭐라고 하셨어요?|joesonghaeyo, mworago hasyeosseoyo?
가게요. 몇 시에 문을 닫아요?|gageyo. myeot sie muneul dadayo?|천천히 다시 말해 주세요.|cheoncheonhi dasi malhae juseyo.
가게가… 몇 시에… 닫아요?|gagega… myeot sie… dadayo?|아, 이제 알겠어요. 아홉 시요.|a, ije algesseoyo. ahop siyo.
그럼 서두르세요, 오늘 세일이에요!|geureom seodureuseyo, oneul seirieyo!|“세일”이 무슨 뜻이에요?|seiri museun tteusieyo?
다 더 싸다는 뜻이에요.|da deo ssadaneun tteusieyo.|감사합니다! 새 단어를 배웠어요.|gamsahamnida! sae daneoreul baewosseoyo.`,
      neighbour: `안녕하세요! 오늘 어떠세요?|annyeonghaseyo! oneul eotteoseyo?|네, 잘 지내요. 잘 지내세요?|ne, jal jinaeyo. jal jinaeseyo?|아주 좋아요, 감사합니다.|aju joayo, gamsahamnida.
저도 잘 지내요. 오늘 정말 덥네요!|jeodo jal jinaeyo. oneul jeongmal deomneyo!|네, 정말 더워요.|ne, jeongmal deowoyo.
어디 가세요?|eodi gaseyo?|시장에 가요.|sijange gayo.|일하러 가요.|ilhareo gayo.
여기 오래 사셨어요?|yeogi orae sasyeosseoyo?|아니요, 세 달밖에 안 됐어요.|aniyo, se dalbakke an dwaesseoyo.|네, 오 년 됐어요.|ne, o nyeon dwaesseoyo.
언제 차 마시러 오세요!|eonje cha masireo oseyo!|감사합니다, 꼭 갈게요.|gamsahamnida, kkok galgeyo.`,
      free: `시간 있을 때 뭐 하세요?|sigan isseul ttae mwo haseyo?|요리를 좋아해요. 그쪽은요?|yorireul joahaeyo. geujjogeunyo?|책 읽는 걸 좋아해요. 그쪽은요?|chaek ingneun geol joahaeyo. geujjogeunyo?
저는 걷는 걸 좋아해요. 무슨 음식을 좋아하세요?|jeoneun geonneun geol joahaeyo. museun eumsigeul joahaseyo?|매운 음식을 좋아해요.|maeun eumsigeul joahaeyo.
저도요! 형제가 있으세요?|jeodoyo! hyeongjega isseuseyo?|네, 남동생하고 여동생이 있어요.|ne, namdongsaenghago yeodongsaengi isseoyo.|아니요, 없어요.|aniyo, eopseoyo.
일하세요, 공부하세요?|ilhaseyo, gongbuhaseyo?|사무실에서 일해요.|samusireseo ilhaeyo.|대학교에 다녀요.|daehakgyoe danyeoyo.
언제 같이 점심 먹을까요?|eonje gachi jeomsim meogeulkkayo?|좋은 생각이에요! 번호가 어떻게 되세요?|joeun saenggagieyo! beonhoga eotteoke doeseyo?`,
      phone: `여보세요?|yeoboseyo?|안녕하세요, {name}입니다.|annyeonghaseyo, {name}imnida.
아, 안녕하세요! 잘 지내세요?|a, annyeonghaseyo! jal jinaeseyo?|네, 잘 지내요. 지금 통화 괜찮으세요?|ne, jal jinaeyo. jigeum tonghwa gwaenchaneuseyo?
죄송해요, 지금 좀 바빠요.|joesonghaeyo, jigeum jom bappayo.|괜찮아요. 나중에 전화할게요.|gwaenchanayo. najunge jeonhwahalgeyo.
저녁에 전화해 주실래요?|jeonyeoge jeonhwahae jusillaeyo?|네. 일곱 시 괜찮으세요?|ne. ilgop si gwaenchaneuseyo?
좋아요. 나중에 얘기해요!|joayo. najunge yaegihaeyo!|네, 안녕히 계세요!|ne, annyeonghi gyeseyo!`,
      guest: `어서 오세요! 들어오세요.|eoseo oseyo! deureooseyo.|감사합니다. 집이 정말 예뻐요.|gamsahamnida. jibi jeongmal yeppeoyo.
앉으세요. 차 드릴까요, 커피 드릴까요?|anjeuseyo. cha deurilkkayo, keopi deurilkkayo?|차 주세요.|cha juseyo.|그냥 물 주세요.|geunyang mul juseyo.
많이 드세요. 제가 직접 만들었어요.|mani deuseyo. jega jikjeop mandeureosseoyo.|정말 맛있어요! 뭐가 들어갔어요?|jeongmal masisseoyo! mwoga deureogasseoyo?
밥하고 닭고기요. 더 드릴까요?|bapago dakgogiyo. deo deurilkkayo?|아니요, 괜찮아요. 배불러요.|aniyo, gwaenchanayo. baebulleoyo.|네, 조금만 주세요.|ne, jogeumman juseyo.
와 주셔서 감사합니다!|wa jusyeoseo gamsahamnida!|저도 감사합니다. 다음에는 저희 집에 오세요!|jeodo gamsahamnida. daeumeneun jeohui jibe oseyo!`,
      day: `오늘 하루 어땠어요?|oneul haru eottaesseoyo?|좋았어요. 그런데 좀 피곤해요.|joasseoyo. geureonde jom pigonhaeyo.|긴 하루였어요.|gin haruyeosseoyo.
뭐 했어요?|mwo haesseoyo?|시장에 갔다가 요리했어요.|sijange gatdaga yorihaesseoyo.|하루 종일 일했어요.|haru jongil ilhaesseoyo.
그리고 뭐 먹었어요?|geurigo mwo meogeosseoyo?|밥하고 생선을 먹었어요.|bapago saengseoneul meogeosseoyo.
좋네요! 내일은 뭐 할 거예요?|jonneyo! naeireun mwo hal geoyeyo?|내일은 집에서 쉴 거예요.|naeireun jibeseo swil geoyeyo.|내일은 여동생을 만날 거예요.|naeireun yeodongsaengeul mannal geoyeyo.
좋은 생각이에요. 안녕히 주무세요!|joeun saenggagieyo. annyeonghi jumuseyo!|네, 안녕히 주무세요!|ne, annyeonghi jumuseyo!`,
      news: `좋은 소식이 있어요!|joeun sosigi isseoyo!|정말요? 말해 주세요!|jeongmaryo? malhae juseyo!
우리 딸이 시험에 합격했어요!|uri ttari siheome hapgyeokaesseoyo!|축하해요! 저도 정말 기뻐요.|chukahaeyo! jeodo jeongmal gippeoyo.
고마워요. 그런데 어머니가 아프세요.|gomawoyo. geureonde eomeoniga apeuseyo.|걱정되시겠어요. 지금은 어떠세요?|geokjeongdoesigesseoyo. jigeumeun eotteoseyo?
오늘은 조금 나아지셨어요.|oneureun jogeum naajisyeosseoyo.|빨리 나으시면 좋겠어요.|ppalli naeusimyeon jokesseoyo.
정말 친절하시네요.|jeongmal chinjeolhasineyo.|필요한 게 있으면 전화하세요.|piryohan ge isseumyeon jeonhwahaseyo.`,
      fix: `안녕하세요, 무슨 문제예요?|annyeonghaseyo, museun munjeyeyo?|세탁기가 안 돼요.|setakgiga an dwaeyo.|뜨거운 물이 안 나와요.|tteugeoun muri an nawayo.
언제부터 그랬어요?|eonjebuteo geuraesseoyo?|오늘 아침부터요.|oneul achimbuteoyo.|이틀 전부터요.|iteul jeonbuteoyo.
내일 갈 수 있어요.|naeil gal su isseoyo.|오늘 와 주실 수 있어요?|oneul wa jusil su isseoyo?
네, 네 시에 갈게요.|ne, ne sie galgeyo.|감사합니다. 비용이 얼마나 들까요?|gamsahamnida. biyongi eolmana deulkkayo?
먼저 보고 말씀드릴게요.|meonjeo bogo malsseumdeurilgeyo.|알겠어요. 네 시에 봬요.|algesseoyo. ne sie bwaeyo.`
    },
    es: {
      rescue: `Disculpe, ¿a qué hora cierra la tienda?|dees-KOOL-peh, ah keh OH-rah SYEH-rrah lah TYEHN-dah?|Perdón, no entendí.|pehr-DOHN, noh ehn-tehn-DEE.|Perdón, ¿qué dijo?|pehr-DOHN, keh DEE-hoh?
La tienda. ¿A qué hora cierra?|lah TYEHN-dah. ah keh OH-rah SYEH-rrah?|¿Puede repetirlo más despacio, por favor?|PWEH-deh rreh-peh-TEER-loh mahs dehs-PAH-syoh, pohr fah-BOHR?
¿A qué hora… cierra… la tienda?|ah keh OH-rah… SYEH-rrah… lah TYEHN-dah?|Ah, ahora entiendo. A las nueve.|ah, ah-OH-rah ehn-TYEHN-doh. ah lahs NWEH-beh.
¡Entonces rápido, hoy hay rebajas!|ehn-TOHN-sehs RRAH-pee-doh, oy ay rreh-BAH-hahs!|¿Qué significa “rebajas”?|keh seeg-nee-FEE-kah rreh-BAH-hahs?
Significa que todo es más barato.|seeg-nee-FEE-kah keh TOH-doh ehs mahs bah-RAH-toh.|¡Gracias! Aprendí una palabra nueva.|GRAH-syahs! ah-prehn-DEE OO-nah pah-LAH-brah NWEH-bah.`,
      neighbour: `¡Buenos días! ¿Cómo está hoy?|BWEH-nohs DEE-ahs! KOH-moh ehs-TAH oy?|Estoy bien, gracias. ¿Y usted?|ehs-TOY byehn, GRAH-syahs. ee oos-TEHD?|Muy bien, gracias.|mwee byehn, GRAH-syahs.
Bien. ¡Qué calor hace hoy!|byehn. keh kah-LOHR AH-seh oy!|Sí, hace mucho calor.|see, AH-seh MOO-choh kah-LOHR.
¿Adónde va?|ah-DOHN-deh bah?|Voy al mercado.|boy ahl mehr-KAH-doh.|Voy al trabajo.|boy ahl trah-BAH-hoh.
¿Hace mucho que vive aquí?|AH-seh MOO-choh keh BEE-beh ah-KEE?|No, solo tres meses.|noh, SOH-loh trehs MEH-sehs.|Sí, cinco años.|see, SEEN-koh AH-nyohs.
¡Venga un día a tomar un té!|BEHN-gah oon DEE-ah ah toh-MAHR oon teh!|Gracias, me encantaría.|GRAH-syahs, meh ehn-kahn-tah-REE-ah.`,
      free: `¿Qué hace en su tiempo libre?|keh AH-seh ehn soo TYEHM-poh LEE-breh?|Me gusta cocinar. ¿Y a usted?|meh GOOS-tah koh-see-NAHR. ee ah oos-TEHD?|Me gusta leer. ¿Y a usted?|meh GOOS-tah leh-EHR. ee ah oos-TEHD?
Me gusta caminar. ¿Qué comida le gusta?|meh GOOS-tah kah-mee-NAHR. keh koh-MEE-dah leh GOOS-tah?|Me gusta la comida picante.|meh GOOS-tah lah koh-MEE-dah pee-KAHN-teh.
¡A mí también! ¿Tiene hermanos?|ah mee tahm-BYEHN! TYEH-neh ehr-MAH-nohs?|Sí, un hermano y una hermana.|see, oon ehr-MAH-noh ee OO-nah ehr-MAH-nah.|No, no tengo.|noh, noh TEHN-goh.
¿Trabaja o estudia?|trah-BAH-hah oh ehs-TOO-dyah?|Trabajo en una oficina.|trah-BAH-hoh ehn OO-nah oh-fee-SEE-nah.|Estudio en la universidad.|ehs-TOO-dyoh ehn lah oo-nee-behr-see-DAHD.
¿Comemos juntos un día?|koh-MEH-mohs HOON-tohs oon DEE-ah?|¡Buena idea! ¿Cuál es su número?|BWEH-nah ee-DEH-ah! kwahl ehs soo NOO-meh-roh?`,
      phone: `¿Hola?|OH-lah?|Hola, soy {name}.|OH-lah, soy {name}.
¡Ah, hola! ¿Cómo está?|ah, OH-lah! KOH-moh ehs-TAH?|Bien. ¿Puede hablar ahora?|byehn. PWEH-deh ah-BLAHR ah-OH-rah?
Lo siento, ahora no puedo.|loh SYEHN-toh, ah-OH-rah noh PWEH-doh.|No hay problema. Le llamo más tarde.|noh ay proh-BLEH-mah. leh YAH-moh mahs TAHR-deh.
¿Puede llamarme esta noche?|PWEH-deh yah-MAHR-meh EHS-tah NOH-cheh?|Sí. ¿Está bien a las siete?|see. ehs-TAH byehn ah lahs SYEH-teh?
Perfecto. ¡Hablamos luego!|pehr-FEHK-toh. ah-BLAH-mohs LWEH-goh!|Vale, ¡adiós!|BAH-leh, ah-DYOHS!`,
      guest: `¡Adelante! Pase, por favor.|ah-deh-LAHN-teh! PAH-seh, pohr fah-BOHR.|Gracias. Su casa es muy bonita.|GRAH-syahs. soo KAH-sah ehs mwee boh-NEE-tah.
Siéntese. ¿Té o café?|SYEHN-teh-seh. teh oh kah-FEH?|Té, por favor.|teh, pohr fah-BOHR.|Solo agua, por favor.|SOH-loh AH-gwah, pohr fah-BOHR.
Coma, por favor. Lo cociné yo.|KOH-mah, pohr fah-BOHR. loh koh-see-NEH yoh.|¡Está delicioso! ¿Qué lleva?|ehs-TAH deh-lee-SYOH-soh! keh YEH-bah?
Arroz y pollo. ¿Un poco más?|ah-RROHS ee POH-yoh. oon POH-koh mahs?|No, gracias. Ya comí mucho.|noh, GRAH-syahs. yah koh-MEE MOO-choh.|Sí, un poco, por favor.|see, oon POH-koh, pohr fah-BOHR.
¡Gracias por venir!|GRAH-syahs pohr beh-NEER!|Gracias por todo. ¡La próxima vez, en nuestra casa!|GRAH-syahs pohr TOH-doh. lah PROHK-see-mah behs, ehn NWEHS-trah KAH-sah!`,
      day: `¿Qué tal su día?|keh tahl soo DEE-ah?|Fue bueno, pero un poco cansado.|fweh BWEH-noh, PEH-roh oon POH-koh kahn-SAH-doh.|Fue un día largo.|fweh oon DEE-ah LAHR-goh.
¿Qué hizo?|keh EE-soh?|Fui al mercado y después cociné.|fwee ahl mehr-KAH-doh ee dehs-PWEHS koh-see-NEH.|Trabajé todo el día.|trah-bah-HEH TOH-doh ehl DEE-ah.
¿Y qué comió?|ee keh koh-MYOH?|Comí arroz y pescado.|koh-MEE ah-RROHS ee pehs-KAH-doh.
¡Qué rico! ¿Qué va a hacer mañana?|keh RREE-koh! keh bah ah ah-SEHR mah-NYAH-nah?|Mañana voy a descansar en casa.|mah-NYAH-nah boy ah dehs-kahn-SAHR ehn KAH-sah.|Mañana voy a visitar a mi hermana.|mah-NYAH-nah boy ah bee-see-TAHR ah mee ehr-MAH-nah.
Buena idea. ¡Buenas noches!|BWEH-nah ee-DEH-ah. BWEH-nahs NOH-chehs!|¡Buenas noches a usted también!|BWEH-nahs NOH-chehs ah oos-TEHD tahm-BYEHN!`,
      way: `¡Hola! ¿Necesita ayuda?|OH-lah! neh-seh-SEE-tah ah-YOO-dah?|Sí, por favor. ¿Dónde está la parada de autobús?|see, pohr fah-BOHR. DOHN-deh ehs-TAH lah pah-RAH-dah deh ow-toh-BOOS?|Sí. ¿Dónde está la estación?|see. DOHN-deh ehs-TAH lah ehs-tah-SYOHN?
Siga recto y gire a la izquierda.|SEE-gah RREHK-toh ee HEE-reh ah lah ees-KYEHR-dah.|¿Está lejos de aquí?|ehs-TAH LEH-hohs deh ah-KEE?
No, cinco minutos a pie.|noh, SEEN-koh mee-NOO-tohs ah pyeh.|¿A la izquierda en el semáforo?|ah lah ees-KYEHR-dah ehn ehl seh-MAH-foh-roh?
Sí, al lado del banco.|see, ahl LAH-doh dehl BAHN-koh.|Al lado del banco. ¡Muchas gracias!|ahl LAH-doh dehl BAHN-koh. MOO-chahs GRAH-syahs!
De nada. ¡Que tenga un buen día!|deh NAH-dah. keh TEHN-gah oon bwehn DEE-ah!|¡Igualmente!|ee-gwahl-MEHN-teh!`,
      doctor: `¿Qué le pasa?|keh leh PAH-sah?|Me duele la cabeza.|meh DWEH-leh lah kah-BEH-sah.|Me duele el estómago.|meh DWEH-leh ehl ehs-TOH-mah-goh.
¿Desde cuándo?|DEHS-deh KWAHN-doh?|Desde ayer por la tarde.|DEHS-deh ah-YEHR pohr lah TAHR-deh.
¿Tiene fiebre?|TYEH-neh FYEH-breh?|Sí, un poco.|see, oon POH-koh.|No, no tengo.|noh, noh TEHN-goh.
Tome esta medicina dos veces al día.|TOH-meh EHS-tah meh-dee-SEE-nah dohs BEH-sehs ahl DEE-ah.|¿Antes o después de comer?|AHN-tehs oh dehs-PWEHS deh koh-MEHR?
Después de comer. Y beba mucha agua.|dehs-PWEHS deh koh-MEHR. ee BEH-bah MOO-chah AH-gwah.|Entiendo. Gracias, doctor.|ehn-TYEHN-doh. GRAH-syahs, dohk-TOHR.`,
      news: `¡Tengo buenas noticias!|TEHN-goh BWEH-nahs noh-TEE-syahs!|¿De verdad? ¡Cuénteme!|deh behr-DAHD? KWEHN-teh-meh!
¡Mi hija aprobó el examen!|mee EE-hah ah-proh-BOH ehl ehk-SAH-mehn!|¡Felicidades! Me alegro mucho.|feh-lee-see-DAH-dehs! meh ah-LEH-groh MOO-choh.
Gracias. Pero mi madre está enferma.|GRAH-syahs. PEH-roh mee MAH-dreh ehs-TAH ehn-FEHR-mah.|Lo siento mucho. ¿Cómo está ahora?|loh SYEHN-toh MOO-choh. KOH-moh ehs-TAH ah-OH-rah?
Hoy está un poco mejor.|oy ehs-TAH oon POH-koh meh-HOHR.|Espero que se mejore pronto.|ehs-PEH-roh keh seh meh-HOH-reh PROHN-toh.
Es usted muy amable.|ehs oos-TEHD mwee ah-MAH-bleh.|Si necesita algo, llámeme.|see neh-seh-SEE-tah AHL-goh, YAH-meh-meh.`,
      fix: `Hola, ¿cuál es el problema?|OH-lah, kwahl ehs ehl proh-BLEH-mah?|La lavadora no funciona.|lah lah-bah-DOH-rah noh foon-SYOH-nah.|No hay agua caliente.|noh ay AH-gwah kah-LYEHN-teh.
¿Cuándo empezó?|KWAHN-doh ehm-peh-SOH?|Esta mañana.|EHS-tah mah-NYAH-nah.|Hace dos días.|AH-seh dohs DEE-ahs.
Puedo ir mañana.|PWEH-doh eer mah-NYAH-nah.|¿Puede venir hoy, por favor?|PWEH-deh beh-NEER oy, pohr fah-BOHR?
Está bien, voy a las cuatro.|ehs-TAH byehn, boy ah lahs KWAH-troh.|Gracias. ¿Cuánto va a costar?|GRAH-syahs. KWAHN-toh bah ah kohs-TAHR?
Primero lo miro y luego le digo.|pree-MEH-roh loh MEE-roh ee LWEH-goh leh DEE-goh.|De acuerdo. Nos vemos a las cuatro.|deh ah-KWEHR-doh. nohs BEH-mohs ah lahs KWAH-troh.`
    },
    fr: {
      rescue: `Excusez-moi, à quelle heure ferme le magasin ?|ex-kew-zay-MWAH, ah kel UR fairm luh mah-gah-ZAN?|Pardon, je n’ai pas compris.|par-DOHN, zhuh nay pah kohn-PREE.|Pardon, qu’avez-vous dit ?|par-DOHN, kah-vay-voo DEE?
Le magasin. Il ferme à quelle heure ?|luh mah-gah-ZAN. eel fairm ah kel UR?|Pouvez-vous répéter lentement, s’il vous plaît ?|poo-vay-VOO ray-pay-TAY lohnt-MOHN, seel voo PLEH?
Le magasin… ferme… à quelle heure ?|luh mah-gah-ZAN… fairm… ah kel UR?|Ah, maintenant je comprends. À neuf heures.|ah, mant-NOHN zhuh kohn-PROHN. ah nuh-VUR.
Alors vite, il y a des soldes aujourd’hui !|ah-LOR veet, eel yah day SOLD oh-zhoor-DWEE!|Que veut dire « soldes » ?|kuh vuh deer SOLD?
Ça veut dire que tout est moins cher.|sah vuh DEER kuh too tay mwan SHAIR.|Merci ! J’ai appris un nouveau mot.|mehr-SEE! zhay ah-PREE uhn noo-voh MOH.`,
      neighbour: `Bonjour ! Comment allez-vous aujourd’hui ?|bon-ZHOOR! koh-mohn tah-lay-VOO oh-zhoor-DWEE?|Je vais bien, merci. Et vous ?|zhuh vay BYEHN, mehr-SEE. ay VOO?|Très bien, merci.|treh BYEHN, mehr-SEE.
Ça va. Il fait si chaud aujourd’hui !|sah VAH. eel feh see SHOH oh-zhoor-DWEE!|Oui, il fait vraiment chaud.|wee, eel feh vray-mohn SHOH.
Où allez-vous ?|oo ah-lay-VOO?|Je vais au marché.|zhuh vay oh mar-SHAY.|Je vais au travail.|zhuh vay oh trah-VY.
Vous habitez ici depuis longtemps ?|voo zah-bee-TAY ee-SEE duh-pwee lohn-TOHN?|Non, seulement trois mois.|nohn, suhl-mohn trwah MWAH.|Oui, depuis cinq ans.|wee, duh-pwee sank OHN.
Venez prendre le thé un jour !|vuh-nay prohn-druh luh TAY uhn ZHOOR!|Merci, avec plaisir.|mehr-SEE, ah-vek pleh-ZEER.`,
      free: `Que faites-vous pendant votre temps libre ?|kuh fet-VOO pohn-dohn vot-ruh tohn LEE-bruh?|J’aime cuisiner. Et vous ?|zhem kwee-zee-NAY. ay VOO?|J’aime lire. Et vous ?|zhem LEER. ay VOO?
J’aime marcher. Qu’est-ce que vous aimez manger ?|zhem mar-SHAY. kes-kuh voo zay-MAY mohn-ZHAY?|J’aime la cuisine épicée.|zhem lah kwee-ZEEN ay-pee-SAY.
Moi aussi ! Vous avez des frères et sœurs ?|mwah oh-SEE! voo zah-vay day frair ay SUR?|Oui, un frère et une sœur.|wee, uhn FRAIR ay ewn SUR.|Non, je n’en ai pas.|nohn, zhuh nohn nay PAH.
Vous travaillez ou vous étudiez ?|voo trah-vy-YAY oo voo zay-tew-DYAY?|Je travaille dans un bureau.|zhuh trah-VY dohn zuhn bew-ROH.|J’étudie à l’université.|zhay-tew-DEE ah lew-nee-vair-see-TAY.
On déjeune ensemble un jour ?|ohn day-ZHUN ohn-SOHM-bluh uhn ZHOOR?|Bonne idée ! Quel est votre numéro ?|bun ee-DAY! kel ay vot-ruh new-may-ROH?`,
      phone: `Allô ?|ah-LOH?|Allô, c’est {name}.|ah-LOH, seh {name}.
Ah, bonjour ! Comment ça va ?|ah, bon-ZHOOR! koh-mohn sah VAH?|Ça va bien. Vous pouvez parler maintenant ?|sah vah BYEHN. voo poo-vay par-LAY mant-NOHN?
Désolé, je suis occupé.|day-zoh-LAY, zhuh swee zoh-kew-PAY.|Pas de problème. Je vous rappelle plus tard.|pah duh proh-BLEM. zhuh voo rah-PEL plew TAR.
Vous pouvez m’appeler ce soir ?|voo poo-vay mah-PLAY suh SWAHR?|Oui. À sept heures, ça va ?|wee. ah set UR, sah VAH?
Parfait. À plus tard !|par-FEH. ah plew TAR!|D’accord, au revoir !|dah-KOR, oh ruh-VWAHR!`,
      guest: `Bienvenue ! Entrez, je vous en prie.|byehn-vuh-NEW! ohn-TRAY, zhuh voo zohn PREE.|Merci. Votre maison est très belle.|mehr-SEE. vot-ruh may-ZOHN ay treh BEL.
Asseyez-vous. Thé ou café ?|ah-say-yay-VOO. tay oo kah-FAY?|Du thé, s’il vous plaît.|dew TAY, seel voo PLEH.|Juste de l’eau, s’il vous plaît.|zhewst duh LOH, seel voo PLEH.
Servez-vous. C’est moi qui ai cuisiné.|sair-vay-VOO. seh mwah kee ay kwee-zee-NAY.|C’est délicieux ! Qu’est-ce qu’il y a dedans ?|seh day-lee-SYUH! kes-keel yah duh-DOHN?
Du riz et du poulet. Encore un peu ?|dew REE ay dew poo-LEH. ohn-KOR uhn PUH?|Non merci. J’ai bien mangé.|nohn mehr-SEE. zhay byehn mohn-ZHAY.|Oui, un peu, s’il vous plaît.|wee, uhn PUH, seel voo PLEH.
Merci de votre visite !|mehr-SEE duh vot-ruh vee-ZEET!|Merci pour tout. La prochaine fois, chez nous !|mehr-SEE poor TOO. lah proh-shen FWAH, shay NOO!`,
      day: `Comment s’est passée votre journée ?|koh-mohn seh pah-SAY vot-ruh zhoor-NAY?|Bien, mais je suis un peu fatigué.|byehn, meh zhuh swee zuhn puh fah-tee-GAY.|La journée a été longue.|lah zhoor-NAY ah ay-tay LOHNG.
Qu’est-ce que vous avez fait ?|kes-kuh voo zah-vay FEH?|J’ai fait le marché, puis j’ai cuisiné.|zhay feh luh mar-SHAY, pwee zhay kwee-zee-NAY.|J’ai travaillé toute la journée.|zhay trah-vy-YAY toot lah zhoor-NAY.
Et qu’est-ce que vous avez mangé ?|ay kes-kuh voo zah-vay mohn-ZHAY?|J’ai mangé du riz et du poisson.|zhay mohn-ZHAY dew REE ay dew pwah-SOHN.
Super ! Que faites-vous demain ?|sew-PAIR! kuh fet-VOO duh-MAN?|Demain, je me repose à la maison.|duh-MAN, zhuh muh ruh-POHZ ah lah may-ZOHN.|Demain, je vais chez ma sœur.|duh-MAN, zhuh vay shay mah SUR.
Bonne idée. Bonne nuit !|bun ee-DAY. bun NWEE!|Bonne nuit à vous aussi !|bun NWEE ah voo oh-SEE!`,
      plans: `Vous êtes libre demain ?|voo zet LEE-bruh duh-MAN?|Oui. Pourquoi ?|wee. poor-KWAH?
Dînons ensemble.|dee-NOHN ohn-SOHM-bluh.|Bonne idée ! À quelle heure ?|bun ee-DAY! ah kel UR?
Six heures, ça vous va ?|seez UR, sah voo VAH?|C’est un peu tôt. Plutôt sept heures ?|seh tuhn puh TOH. plew-toh set UR?|Oui, c’est bon.|wee, seh BOHN.
D’accord. On se retrouve où ?|dah-KOR. ohn suh ruh-TROOV OO?|Devant la gare.|duh-VOHN lah GAR.|Au restaurant.|oh res-toh-ROHN.
Super. À demain !|sew-PAIR. ah duh-MAN!|Oui, à demain !|wee, ah duh-MAN!`,
      way: `Bonjour ! Vous avez besoin d’aide ?|bon-ZHOOR! voo zah-vay buh-zwan DED?|Oui, s’il vous plaît. Où est l’arrêt de bus ?|wee, seel voo PLEH. oo ay lah-reh duh BEWS?|Oui. Où est la gare ?|wee. oo ay lah GAR?
Allez tout droit, puis à gauche.|ah-lay too DRWAH, pwee ah GOHSH.|C’est loin d’ici ?|seh lwan dee-SEE?
Non, cinq minutes à pied.|nohn, sank mee-NEWT ah PYAY.|À gauche au feu ?|ah GOHSH oh FUH?
Oui, à côté de la banque.|wee, ah koh-tay duh lah BOHNK.|À côté de la banque. Merci beaucoup !|ah koh-tay duh lah BOHNK. mehr-SEE boh-KOO!
Je vous en prie. Bonne journée !|zhuh voo zohn PREE. bun zhoor-NAY!|À vous aussi !|ah voo oh-SEE!`,
      doctor: `Qu’est-ce qui ne va pas ?|kes-kee nuh vah PAH?|J’ai mal à la tête.|zhay mal ah lah TET.|J’ai mal au ventre.|zhay mal oh VOHN-truh.
Depuis quand ?|duh-pwee KOHN?|Depuis hier soir.|duh-pwee yair SWAHR.
Vous avez de la fièvre ?|voo zah-vay duh lah FYEV-ruh?|Oui, un peu.|wee, uhn PUH.|Non, je n’en ai pas.|nohn, zhuh nohn nay PAH.
Prenez ce médicament deux fois par jour.|pruh-nay suh may-dee-kah-MOHN duh fwah par ZHOOR.|Avant ou après le repas ?|ah-VOHN oo ah-PREH luh ruh-PAH?
Après le repas. Et buvez beaucoup d’eau.|ah-PREH luh ruh-PAH. ay bew-VAY boh-koo DOH.|Je comprends. Merci, docteur.|zhuh kohn-PROHN. mehr-SEE, dok-TUR.`,
      news: `J’ai une bonne nouvelle !|zhay ewn bun noo-VEL!|C’est vrai ? Racontez-moi !|seh VRAY? rah-kohn-tay-MWAH!
Ma fille a réussi son examen !|mah FEE-yuh ah ray-ew-SEE sohn neg-zah-MAN!|Félicitations ! Ça me fait très plaisir.|fay-lee-see-tah-SYOHN! sah muh feh treh pleh-ZEER.
Merci. Mais ma mère est malade.|mehr-SEE. meh mah MAIR ay mah-LAD.|Je suis désolé. Comment va-t-elle maintenant ?|zhuh swee day-zoh-LAY. koh-mohn vah-TEL mant-NOHN?
Elle va un peu mieux aujourd’hui.|el vah uhn puh MYUH oh-zhoor-DWEE.|J’espère qu’elle ira vite mieux.|zhes-PAIR kel ee-rah veet MYUH.
C’est très gentil.|seh treh zhohn-TEE.|Si vous avez besoin de quelque chose, appelez-moi.|see voo zah-vay buh-ZWAN duh kel-kuh SHOHZ, ah-play-MWAH.`,
      fix: `Bonjour, quel est le problème ?|bon-ZHOOR, kel ay luh proh-BLEM?|La machine à laver ne marche pas.|lah mah-SHEEN ah lah-VAY nuh marsh PAH.|Il n’y a pas d’eau chaude.|eel nyah pah doh SHOHD.
Ça a commencé quand ?|sah ah koh-mohn-SAY KOHN?|Ce matin.|suh mah-TAN.|Il y a deux jours.|eel yah duh ZHOOR.
Je peux venir demain.|zhuh puh vuh-NEER duh-MAN.|Vous pouvez venir aujourd’hui, s’il vous plaît ?|voo poo-vay vuh-NEER oh-zhoor-DWEE, seel voo PLEH?
D’accord, je viens à quatre heures.|dah-KOR, zhuh vyehn ah kat-RUR.|Merci. Combien ça va coûter ?|mehr-SEE. kohn-BYEHN sah vah koo-TAY?
Je regarde d’abord, puis je vous dis.|zhuh ruh-GARD dah-BOR, pwee zhuh voo DEE.|Très bien. À quatre heures.|treh BYEHN. ah kat-RUR.`
    },
    de: {
      rescue: `Entschuldigung, wann schließt der Laden?|ent-SHOOL-dee-goong, vahn shleest dair LAH-den?|Entschuldigung, das habe ich nicht verstanden.|ent-SHOOL-dee-goong, dahs HAH-buh ikh nikht fair-SHTAHN-den.|Entschuldigung, was haben Sie gesagt?|ent-SHOOL-dee-goong, vahs HAH-ben zee guh-ZAHKT?
Der Laden. Um wie viel Uhr schließt er?|dair LAH-den. oom vee feel OOR shleest air?|Können Sie das bitte langsam wiederholen?|KUR-nen zee dahs BIT-tuh LAHNG-zahm vee-der-HOH-len?
Wann… schließt… der Laden?|vahn… shleest… dair LAH-den?|Ah, jetzt verstehe ich. Um neun.|ah, yetst fair-SHTAY-uh ikh. oom NOYN.
Dann schnell, heute ist Ausverkauf!|dahn SHNEL, HOY-tuh ist OWS-fair-kowf!|Was bedeutet „Ausverkauf“?|vahs buh-DOY-tet OWS-fair-kowf?
Das heißt, alles ist billiger.|dahs HYST, AH-les ist BIL-ih-ger.|Danke! Ich habe ein neues Wort gelernt.|DAHN-kuh! ikh HAH-buh yn NOY-es VORT guh-LAIRNT.`,
      neighbour: `Guten Morgen! Wie geht es Ihnen heute?|GOO-ten MOR-gen! vee GAYT es EE-nen HOY-tuh?|Gut, danke. Und Ihnen?|GOOT, DAHN-kuh. oont EE-nen?|Sehr gut, danke.|zair GOOT, DAHN-kuh.
Gut. Es ist so heiß heute!|GOOT. es ist zoh HYS HOY-tuh!|Ja, es ist wirklich heiß.|yah, es ist VEERK-likh HYS.
Wohin gehen Sie?|voh-HIN GAY-en zee?|Ich gehe zum Markt.|ikh GAY-uh tsoom MARKT.|Ich gehe zur Arbeit.|ikh GAY-uh tsoor AR-byt.
Wohnen Sie schon lange hier?|VOH-nen zee shohn LAHNG-uh heer?|Nein, erst drei Monate.|nyn, airst DRY MOH-nah-tuh.|Ja, seit fünf Jahren.|yah, zyt FEWNF YAH-ren.
Kommen Sie mal zum Tee!|KOM-men zee mahl tsoom TAY!|Danke, sehr gern.|DAHN-kuh, zair GAIRN.`,
      free: `Was machen Sie in Ihrer Freizeit?|vahs MAH-khen zee in EE-rer FRY-tsyt?|Ich koche gern. Und Sie?|ikh KOH-khuh GAIRN. oont ZEE?|Ich lese gern. Und Sie?|ikh LAY-zuh GAIRN. oont ZEE?
Ich gehe gern spazieren. Was essen Sie gern?|ikh GAY-uh gairn shpah-TSEE-ren. vahs ES-sen zee GAIRN?|Ich esse gern scharf.|ikh ES-suh gairn SHARF.
Ich auch! Haben Sie Geschwister?|ikh OWKH! HAH-ben zee guh-SHVIS-ter?|Ja, einen Bruder und eine Schwester.|yah, Y-nen BROO-der oont Y-nuh SHVES-ter.|Nein, ich habe keine.|nyn, ikh HAH-buh KY-nuh.
Arbeiten Sie oder studieren Sie?|AR-by-ten zee OH-der shtoo-DEE-ren zee?|Ich arbeite in einem Büro.|ikh AR-by-tuh in Y-nem bew-ROH.|Ich studiere an der Universität.|ikh shtoo-DEE-ruh ahn dair oo-nee-vair-zee-TAYT.
Wollen wir mal zusammen Mittag essen?|VOL-len veer mahl tsoo-ZAH-men MIT-tahk ES-sen?|Gute Idee! Wie ist Ihre Nummer?|GOO-tuh ee-DAY! vee ist EE-ruh NOOM-mer?`,
      phone: `Hallo?|HAH-loh?|Hallo, hier ist {name}.|HAH-loh, heer ist {name}.
Oh, hallo! Wie geht es Ihnen?|oh, HAH-loh! vee GAYT es EE-nen?|Gut. Können Sie gerade sprechen?|GOOT. KUR-nen zee guh-RAH-duh SHPREH-khen?
Tut mir leid, ich habe gerade zu tun.|toot meer LYT, ikh HAH-buh guh-RAH-duh tsoo TOON.|Kein Problem. Ich rufe Sie später an.|kyn proh-BLAYM. ikh ROO-fuh zee SHPAY-ter AHN.
Können Sie mich heute Abend anrufen?|KUR-nen zee mikh HOY-tuh AH-bent AHN-roo-fen?|Ja. Passt sieben Uhr?|yah. pahst ZEE-ben OOR?
Perfekt. Bis später!|pair-FEKT. bis SHPAY-ter!|Gut, auf Wiederhören!|GOOT, owf VEE-der-hur-en!`,
      guest: `Willkommen! Kommen Sie herein.|vil-KOM-men! KOM-men zee hair-YN.|Danke. Ihr Zuhause ist sehr schön.|DAHN-kuh. eer tsoo-HOW-zuh ist zair SHURN.
Setzen Sie sich. Tee oder Kaffee?|ZET-sen zee zikh. TAY OH-der KAH-fay?|Tee, bitte.|TAY, BIT-tuh.|Nur Wasser, bitte.|noor VAH-ser, BIT-tuh.
Bitte, essen Sie. Das habe ich selbst gekocht.|BIT-tuh, ES-sen zee. dahs HAH-buh ikh zelpst guh-KOKHT.|Das ist lecker! Was ist da drin?|dahs ist LEK-ker! vahs ist dah DRIN?
Reis und Hähnchen. Noch ein bisschen?|RYS oont HAYN-khen. nokh yn BIS-khen?|Nein, danke. Ich bin satt.|nyn, DAHN-kuh. ikh bin ZAHT.|Ja, ein bisschen, bitte.|yah, yn BIS-khen, BIT-tuh.
Danke für Ihren Besuch!|DAHN-kuh fewr EE-ren buh-ZOOKH!|Danke für alles. Nächstes Mal bei uns!|DAHN-kuh fewr AH-les. NAYKS-tes mahl by OONS!`,
      day: `Wie war Ihr Tag?|vee vahr eer TAHK?|Gut, aber ich bin ein bisschen müde.|GOOT, AH-ber ikh bin yn BIS-khen MEW-duh.|Es war ein langer Tag.|es vahr yn LAHNG-er TAHK.
Was haben Sie gemacht?|vahs HAH-ben zee guh-MAHKHT?|Ich war auf dem Markt, dann habe ich gekocht.|ikh vahr owf daym MARKT, dahn HAH-buh ikh guh-KOKHT.|Ich habe den ganzen Tag gearbeitet.|ikh HAH-buh dayn GAHN-tsen TAHK guh-AR-by-tet.
Und was haben Sie gegessen?|oont vahs HAH-ben zee guh-GES-sen?|Ich habe Reis und Fisch gegessen.|ikh HAH-buh RYS oont FISH guh-GES-sen.
Schön! Was machen Sie morgen?|SHURN! vahs MAH-khen zee MOR-gen?|Morgen ruhe ich mich zu Hause aus.|MOR-gen ROO-uh ikh mikh tsoo HOW-zuh OWS.|Morgen besuche ich meine Schwester.|MOR-gen buh-ZOO-khuh ikh MY-nuh SHVES-ter.
Gute Idee. Gute Nacht!|GOO-tuh ee-DAY. GOO-tuh NAHKHT!|Ihnen auch eine gute Nacht!|EE-nen owkh Y-nuh GOO-tuh NAHKHT!`,
      plans: `Haben Sie morgen Zeit?|HAH-ben zee MOR-gen TSYT?|Ja. Warum?|yah. vah-ROOM?
Gehen wir zusammen essen!|GAY-en veer tsoo-ZAH-men ES-sen!|Gute Idee! Um wie viel Uhr?|GOO-tuh ee-DAY! oom vee feel OOR?
Passt sechs Uhr?|pahst ZEKS OOR?|Das ist etwas früh. Wie wäre es mit sieben?|dahs ist ET-vahs FREW. vee VAIR-uh es mit ZEE-ben?|Ja, das passt.|yah, dahs PAHST.
Gut. Wo treffen wir uns?|GOOT. voh TREF-fen veer oons?|Vor dem Bahnhof.|for daym BAHN-hohf.|Im Restaurant.|im res-toh-RAHNG.
Super. Bis morgen!|ZOO-per. bis MOR-gen!|Ja, bis morgen!|yah, bis MOR-gen!`,
      way: `Hallo! Brauchen Sie Hilfe?|HAH-loh! BROW-khen zee HIL-fuh?|Ja, bitte. Wo ist die Bushaltestelle?|yah, BIT-tuh. voh ist dee BOOS-hahl-tuh-shtel-luh?|Ja. Wo ist der Bahnhof?|yah. voh ist dair BAHN-hohf?
Gehen Sie geradeaus, dann links.|GAY-en zee guh-rah-duh-OWS, dahn LINKS.|Ist es weit von hier?|ist es VYT fon HEER?
Nein, fünf Minuten zu Fuß.|nyn, FEWNF mee-NOO-ten tsoo FOOS.|An der Ampel links?|ahn dair AHM-pel LINKS?
Ja, neben der Bank.|yah, NAY-ben dair BAHNK.|Neben der Bank. Vielen Dank!|NAY-ben dair BAHNK. FEE-len DAHNK!
Gern geschehen. Schönen Tag!|GAIRN guh-SHAY-en. SHUR-nen TAHK!|Ihnen auch!|EE-nen OWKH!`,
      doctor: `Was fehlt Ihnen?|vahs FAYLT EE-nen?|Mein Kopf tut weh.|myn KOPF toot VAY.|Mein Bauch tut weh.|myn BOWKH toot VAY.
Seit wann?|zyt VAHN?|Seit gestern Abend.|zyt GES-tern AH-bent.
Haben Sie Fieber?|HAH-ben zee FEE-ber?|Ja, ein bisschen.|yah, yn BIS-khen.|Nein, habe ich nicht.|nyn, HAH-buh ikh NIKHT.
Nehmen Sie dieses Medikament zweimal am Tag.|NAY-men zee DEE-zes may-dee-kah-MENT TSVY-mahl ahm TAHK.|Vor oder nach dem Essen?|FOR OH-der NAHKH daym ES-sen?
Nach dem Essen. Und trinken Sie viel Wasser.|NAHKH daym ES-sen. oont TRINK-en zee FEEL VAH-ser.|Ich verstehe. Danke, Herr Doktor.|ikh fair-SHTAY-uh. DAHN-kuh, hair DOK-tor.`,
      news: `Ich habe gute Nachrichten!|ikh HAH-buh GOO-tuh NAHKH-rikh-ten!|Wirklich? Erzählen Sie!|VEERK-likh? air-TSAY-len zee!
Meine Tochter hat die Prüfung bestanden!|MY-nuh TOKH-ter haht dee PREW-foong buh-SHTAHN-den!|Herzlichen Glückwunsch! Das freut mich sehr.|HAIRTS-likh-en GLEWK-voonsh! dahs FROYT mikh zair.
Danke. Aber meine Mutter ist krank.|DAHN-kuh. AH-ber MY-nuh MOOT-ter ist KRAHNK.|Das tut mir leid. Wie geht es ihr jetzt?|dahs toot meer LYT. vee GAYT es eer YETST?
Heute geht es ihr etwas besser.|HOY-tuh gayt es eer ET-vahs BES-ser.|Ich hoffe, sie wird bald gesund.|ikh HOF-fuh, zee veert bahlt guh-ZOONT.
Sie sind sehr nett.|zee zint zair NET.|Wenn Sie etwas brauchen, rufen Sie mich an.|ven zee ET-vahs BROW-khen, ROO-fen zee mikh AHN.`,
      fix: `Hallo, was ist das Problem?|HAH-loh, vahs ist dahs proh-BLAYM?|Die Waschmaschine funktioniert nicht.|dee VAHSH-mah-shee-nuh foonk-tsyoh-NEERT NIKHT.|Es gibt kein warmes Wasser.|es gipt kyn VAR-mes VAH-ser.
Seit wann ist das so?|zyt VAHN ist dahs zoh?|Seit heute Morgen.|zyt HOY-tuh MOR-gen.|Seit zwei Tagen.|zyt TSVY TAH-gen.
Ich kann morgen kommen.|ikh kahn MOR-gen KOM-men.|Können Sie bitte heute kommen?|KUR-nen zee BIT-tuh HOY-tuh KOM-men?
Gut, ich komme um vier.|GOOT, ikh KOM-muh oom FEER.|Danke. Wie viel wird das kosten?|DAHN-kuh. vee FEEL veert dahs KOS-ten?
Ich schaue erst, dann sage ich es Ihnen.|ikh SHOW-uh AIRST, dahn ZAH-guh ikh es EE-nen.|In Ordnung. Bis vier Uhr.|in ORD-noong. bis FEER OOR.`
    },
    ja: {
      rescue: `すみません、お店は何時に閉まりますか？|sumimasen, omise wa nanji ni shimarimasu ka?|すみません、わかりませんでした。|sumimasen, wakarimasen deshita.|すみません、何と言いましたか？|sumimasen, nan to iimashita ka?
お店です。何時に閉まりますか？|omise desu. nanji ni shimarimasu ka?|もう一度、ゆっくり言ってください。|mō ichido, yukkuri itte kudasai.
お店は… 何時に… 閉まりますか？|omise wa… nanji ni… shimarimasu ka?|あ、わかりました。九時です。|a, wakarimashita. kuji desu.
じゃあ急いで、今日はセールですよ！|jā isoide, kyō wa sēru desu yo!|「セール」はどういう意味ですか？|sēru wa dō iu imi desu ka?
全部安いという意味です。|zenbu yasui to iu imi desu.|ありがとうございます！新しい言葉を覚えました。|arigatō gozaimasu! atarashii kotoba o oboemashita.`,
      neighbour: `おはようございます！お元気ですか？|ohayō gozaimasu! ogenki desu ka?|はい、元気です。お元気ですか？|hai, genki desu. ogenki desu ka?|とても元気です、ありがとうございます。|totemo genki desu, arigatō gozaimasu.
元気です。今日は本当に暑いですね！|genki desu. kyō wa hontō ni atsui desu ne!|はい、本当に暑いですね。|hai, hontō ni atsui desu ne.
どこに行きますか？|doko ni ikimasu ka?|市場に行きます。|ichiba ni ikimasu.|仕事に行きます。|shigoto ni ikimasu.
ここに長く住んでいますか？|koko ni nagaku sunde imasu ka?|いいえ、まだ三か月です。|iie, mada sankagetsu desu.|はい、五年です。|hai, gonen desu.
今度お茶を飲みに来てください！|kondo ocha o nomi ni kite kudasai!|ありがとうございます、ぜひ。|arigatō gozaimasu, zehi.`,
      free: `ひまな時、何をしますか？|hima na toki, nani o shimasu ka?|料理が好きです。あなたは？|ryōri ga suki desu. anata wa?|本を読むのが好きです。あなたは？|hon o yomu no ga suki desu. anata wa?
散歩が好きです。どんな食べ物が好きですか？|sanpo ga suki desu. donna tabemono ga suki desu ka?|辛い食べ物が好きです。|karai tabemono ga suki desu.
私もです！兄弟はいますか？|watashi mo desu! kyōdai wa imasu ka?|はい、弟と妹がいます。|hai, otōto to imōto ga imasu.|いいえ、いません。|iie, imasen.
お仕事ですか、学生ですか？|oshigoto desu ka, gakusei desu ka?|会社で働いています。|kaisha de hataraite imasu.|大学で勉強しています。|daigaku de benkyō shite imasu.
今度一緒に昼ご飯を食べませんか？|kondo issho ni hirugohan o tabemasen ka?|いいですね！電話番号は何番ですか？|ii desu ne! denwa bangō wa nanban desu ka?`,
      phone: `もしもし？|moshi moshi?|もしもし、{name}です。|moshi moshi, {name} desu.
あ、こんにちは！お元気ですか？|a, konnichiwa! ogenki desu ka?|元気です。今、話せますか？|genki desu. ima, hanasemasu ka?
すみません、今忙しいです。|sumimasen, ima isogashii desu.|大丈夫です。後で電話します。|daijōbu desu. ato de denwa shimasu.
今晩、電話してくれますか？|konban, denwa shite kuremasu ka?|はい。七時は大丈夫ですか？|hai. shichiji wa daijōbu desu ka?
いいですよ。また後で！|ii desu yo. mata ato de!|はい、失礼します。|hai, shitsurei shimasu.`,
      guest: `いらっしゃい！どうぞ入ってください。|irasshai! dōzo haitte kudasai.|ありがとうございます。素敵なお家ですね。|arigatō gozaimasu. suteki na ouchi desu ne.
座ってください。お茶ですか、コーヒーですか？|suwatte kudasai. ocha desu ka, kōhī desu ka?|お茶をお願いします。|ocha o onegai shimasu.|お水だけお願いします。|omizu dake onegai shimasu.
どうぞ食べてください。私が作りました。|dōzo tabete kudasai. watashi ga tsukurimashita.|おいしいです！何が入っていますか？|oishii desu! nani ga haitte imasu ka?
ご飯と鶏肉です。もう少しどうですか？|gohan to toriniku desu. mō sukoshi dō desu ka?|いいえ、もうお腹いっぱいです。|iie, mō onaka ippai desu.|はい、少しお願いします。|hai, sukoshi onegai shimasu.
来てくれてありがとう！|kite kurete arigatō!|ありがとうございました。次はうちに来てください！|arigatō gozaimashita. tsugi wa uchi ni kite kudasai!`,
      day: `今日はどうでしたか？|kyō wa dō deshita ka?|よかったです。でも少し疲れました。|yokatta desu. demo sukoshi tsukaremashita.|長い一日でした。|nagai ichinichi deshita.
何をしましたか？|nani o shimashita ka?|市場に行って、料理をしました。|ichiba ni itte, ryōri o shimashita.|一日中働きました。|ichinichijū hatarakimashita.
それで、何を食べましたか？|sorede, nani o tabemashita ka?|ご飯と魚を食べました。|gohan to sakana o tabemashita.
いいですね！明日は何をしますか？|ii desu ne! ashita wa nani o shimasu ka?|明日は家で休みます。|ashita wa ie de yasumimasu.|明日は妹に会います。|ashita wa imōto ni aimasu.
いいですね。おやすみなさい！|ii desu ne. oyasuminasai!|はい、おやすみなさい！|hai, oyasuminasai!`,
      plans: `明日、時間がありますか？|ashita, jikan ga arimasu ka?|はい、あります。どうしてですか？|hai, arimasu. dōshite desu ka?
一緒に晩ご飯を食べましょう。|issho ni bangohan o tabemashō.|いいですね！何時ですか？|ii desu ne! nanji desu ka?
六時はどうですか？|rokuji wa dō desu ka?|ちょっと早いです。七時はどうですか？|chotto hayai desu. shichiji wa dō desu ka?|はい、大丈夫です。|hai, daijōbu desu.
わかりました。どこで会いますか？|wakarimashita. doko de aimasu ka?|駅の前で会いましょう。|eki no mae de aimashō.|レストランで会いましょう。|resutoran de aimashō.
いいですね。また明日！|ii desu ne. mata ashita!|はい、また明日！|hai, mata ashita!`,
      way: `こんにちは！何かお困りですか？|konnichiwa! nanika okomari desu ka?|はい。バス停はどこですか？|hai. basutei wa doko desu ka?|はい。駅はどこですか？|hai. eki wa doko desu ka?
まっすぐ行って、左に曲がってください。|massugu itte, hidari ni magatte kudasai.|ここから遠いですか？|koko kara tōi desu ka?
いいえ、歩いて五分です。|iie, aruite gofun desu.|信号を左ですか？|shingō o hidari desu ka?
はい、銀行の隣です。|hai, ginkō no tonari desu.|銀行の隣ですね。ありがとうございます！|ginkō no tonari desu ne. arigatō gozaimasu!
どういたしまして。よい一日を！|dō itashimashite. yoi ichinichi o!|よい一日を！|yoi ichinichi o!`,
      doctor: `どうしましたか？|dō shimashita ka?|頭が痛いです。|atama ga itai desu.|お腹が痛いです。|onaka ga itai desu.
いつからですか？|itsu kara desu ka?|昨日の夜からです。|kinō no yoru kara desu.
熱はありますか？|netsu wa arimasu ka?|はい、少しあります。|hai, sukoshi arimasu.|いいえ、ありません。|iie, arimasen.
この薬を一日二回飲んでください。|kono kusuri o ichinichi nikai nonde kudasai.|食事の前ですか、後ですか？|shokuji no mae desu ka, ato desu ka?
食後です。水をたくさん飲んでください。|shokugo desu. mizu o takusan nonde kudasai.|わかりました。先生、ありがとうございます。|wakarimashita. sensei, arigatō gozaimasu.`,
      news: `いいニュースがあります！|ii nyūsu ga arimasu!|本当ですか？教えてください！|hontō desu ka? oshiete kudasai!
娘が試験に合格しました！|musume ga shiken ni gōkaku shimashita!|おめでとうございます！私もうれしいです。|omedetō gozaimasu! watashi mo ureshii desu.
ありがとう。でも、母が病気です。|arigatō. demo, haha ga byōki desu.|それは心配ですね。今はどうですか？|sore wa shinpai desu ne. ima wa dō desu ka?
今日は少しよくなりました。|kyō wa sukoshi yoku narimashita.|早くよくなるといいですね。|hayaku yoku naru to ii desu ne.
優しいですね。|yasashii desu ne.|何かあったら、電話してください。|nanika attara, denwa shite kudasai.`,
      fix: `こんにちは、どうしましたか？|konnichiwa, dō shimashita ka?|洗濯機が動きません。|sentakuki ga ugokimasen.|お湯が出ません。|oyu ga demasen.
いつからですか？|itsu kara desu ka?|今朝からです。|kesa kara desu.|二日前からです。|futsuka mae kara desu.
明日行けます。|ashita ikemasu.|今日来てもらえますか？|kyō kite moraemasu ka?
わかりました、四時に行きます。|wakarimashita, yoji ni ikimasu.|ありがとうございます。いくらかかりますか？|arigatō gozaimasu. ikura kakarimasu ka?
まず見てから、お伝えします。|mazu mite kara, otsutae shimasu.|わかりました。四時にお願いします。|wakarimashita. yoji ni onegai shimasu.`
    },
    zh: {
      rescue: `请问，商店几点关门？|qǐngwèn, shāngdiàn jǐ diǎn guānmén?|对不起，我没听懂。|duìbuqǐ, wǒ méi tīngdǒng.|对不起，您说什么？|duìbuqǐ, nín shuō shénme?
商店。几点关门？|shāngdiàn. jǐ diǎn guānmén?|请您慢慢再说一遍，好吗？|qǐng nín mànmàn zài shuō yí biàn, hǎo ma?
商店……几点……关门？|shāngdiàn… jǐ diǎn… guānmén?|啊，我现在明白了。九点。|ā, wǒ xiànzài míngbai le. jiǔ diǎn.
那快去吧，今天打折！|nà kuài qù ba, jīntiān dǎzhé!|“打折”是什么意思？|dǎzhé shì shénme yìsi?
意思是东西都便宜了。|yìsi shì dōngxi dōu piányi le.|谢谢！我学了一个新词。|xièxie! wǒ xué le yí ge xīn cí.`,
      neighbour: `早上好！您今天怎么样？|zǎoshang hǎo! nín jīntiān zěnmeyàng?|我很好，谢谢。您呢？|wǒ hěn hǎo, xièxie. nín ne?|非常好，谢谢。|fēicháng hǎo, xièxie.
我也很好。今天真热！|wǒ yě hěn hǎo. jīntiān zhēn rè!|是啊，真的很热。|shì a, zhēn de hěn rè.
您去哪儿？|nín qù nǎr?|我去市场。|wǒ qù shìchǎng.|我去上班。|wǒ qù shàngbān.
您在这儿住了很久吗？|nín zài zhèr zhù le hěn jiǔ ma?|没有，才三个月。|méiyǒu, cái sān ge yuè.|对，五年了。|duì, wǔ nián le.
有空来喝茶吧！|yǒu kòng lái hē chá ba!|谢谢，我一定来。|xièxie, wǒ yídìng lái.`,
      free: `您有空的时候做什么？|nín yǒu kòng de shíhou zuò shénme?|我喜欢做饭。您呢？|wǒ xǐhuan zuòfàn. nín ne?|我喜欢看书。您呢？|wǒ xǐhuan kàn shū. nín ne?
我喜欢散步。您喜欢吃什么？|wǒ xǐhuan sànbù. nín xǐhuan chī shénme?|我喜欢吃辣的。|wǒ xǐhuan chī là de.
我也是！您有兄弟姐妹吗？|wǒ yě shì! nín yǒu xiōngdì jiěmèi ma?|有，一个弟弟和一个妹妹。|yǒu, yí ge dìdi hé yí ge mèimei.|没有。|méiyǒu.
您工作还是上学？|nín gōngzuò háishi shàngxué?|我在办公室工作。|wǒ zài bàngōngshì gōngzuò.|我在大学学习。|wǒ zài dàxué xuéxí.
哪天一起吃午饭吧？|nǎ tiān yìqǐ chī wǔfàn ba?|好主意！您的号码是多少？|hǎo zhǔyi! nín de hàomǎ shì duōshao?`,
      phone: `喂？|wéi?|喂，您好，我是{name}。|wéi, nín hǎo, wǒ shì {name}.
啊，您好！您好吗？|ā, nín hǎo! nín hǎo ma?|我很好。您现在方便说话吗？|wǒ hěn hǎo. nín xiànzài fāngbiàn shuōhuà ma?
对不起，我现在很忙。|duìbuqǐ, wǒ xiànzài hěn máng.|没关系。我晚一点再打给您。|méi guānxi. wǒ wǎn yìdiǎn zài dǎ gěi nín.
今天晚上打给我，好吗？|jīntiān wǎnshang dǎ gěi wǒ, hǎo ma?|好的。七点可以吗？|hǎo de. qī diǎn kěyǐ ma?
可以。晚点聊！|kěyǐ. wǎn diǎn liáo!|好的，再见！|hǎo de, zàijiàn!`,
      guest: `欢迎！请进。|huānyíng! qǐng jìn.|谢谢。您的家真漂亮。|xièxie. nín de jiā zhēn piàoliang.
请坐。喝茶还是咖啡？|qǐng zuò. hē chá háishi kāfēi?|茶，谢谢。|chá, xièxie.|水就可以，谢谢。|shuǐ jiù kěyǐ, xièxie.
请吃吧。这是我自己做的。|qǐng chī ba. zhè shì wǒ zìjǐ zuò de.|真好吃！里面有什么？|zhēn hǎochī! lǐmiàn yǒu shénme?
米饭和鸡肉。再来一点儿？|mǐfàn hé jīròu. zài lái yìdiǎnr?|不用了，谢谢。我吃饱了。|búyòng le, xièxie. wǒ chībǎo le.|好的，一点儿就行。|hǎo de, yìdiǎnr jiù xíng.
谢谢您来！|xièxie nín lái!|谢谢您的招待。下次来我们家！|xièxie nín de zhāodài. xià cì lái wǒmen jiā!`,
      day: `您今天过得怎么样？|nín jīntiān guò de zěnmeyàng?|很好，就是有点儿累。|hěn hǎo, jiùshì yǒudiǎnr lèi.|这一天真长。|zhè yì tiān zhēn cháng.
您做了什么？|nín zuò le shénme?|我去了市场，然后做了饭。|wǒ qù le shìchǎng, ránhòu zuò le fàn.|我工作了一整天。|wǒ gōngzuò le yì zhěng tiān.
那您吃了什么？|nà nín chī le shénme?|我吃了米饭和鱼。|wǒ chī le mǐfàn hé yú.
真好！明天做什么？|zhēn hǎo! míngtiān zuò shénme?|明天我在家休息。|míngtiān wǒ zài jiā xiūxi.|明天我去看我妹妹。|míngtiān wǒ qù kàn wǒ mèimei.
好主意。晚安！|hǎo zhǔyi. wǎn'ān!|您也晚安！|nín yě wǎn'ān!`,
      plans: `您明天有空吗？|nín míngtiān yǒu kòng ma?|有空。怎么了？|yǒu kòng. zěnme le?
我们一起吃晚饭吧。|wǒmen yìqǐ chī wǎnfàn ba.|好主意！几点？|hǎo zhǔyi! jǐ diǎn?
六点可以吗？|liù diǎn kěyǐ ma?|有点儿早。七点怎么样？|yǒudiǎnr zǎo. qī diǎn zěnmeyàng?|可以，没问题。|kěyǐ, méi wèntí.
好的。在哪儿见面？|hǎo de. zài nǎr jiànmiàn?|在车站前面。|zài chēzhàn qiánmiàn.|在饭馆。|zài fànguǎn.
太好了。明天见！|tài hǎo le. míngtiān jiàn!|好，明天见！|hǎo, míngtiān jiàn!`,
      way: `您好！需要帮忙吗？|nín hǎo! xūyào bāngmáng ma?|是的。请问公共汽车站在哪儿？|shì de. qǐngwèn gōnggòng qìchēzhàn zài nǎr?|是的。请问火车站在哪儿？|shì de. qǐngwèn huǒchēzhàn zài nǎr?
一直走，然后左转。|yìzhí zǒu, ránhòu zuǒ zhuǎn.|离这儿远吗？|lí zhèr yuǎn ma?
不远，走路五分钟。|bù yuǎn, zǒulù wǔ fēnzhōng.|在红绿灯左转吗？|zài hónglǜdēng zuǒ zhuǎn ma?
对，在银行旁边。|duì, zài yínháng pángbiān.|在银行旁边。太谢谢您了！|zài yínháng pángbiān. tài xièxie nín le!
不客气。祝您愉快！|bú kèqi. zhù nín yúkuài!|您也是！|nín yě shì!`,
      doctor: `您哪里不舒服？|nín nǎlǐ bù shūfu?|我头疼。|wǒ tóuténg.|我肚子疼。|wǒ dùzi téng.
从什么时候开始的？|cóng shénme shíhou kāishǐ de?|从昨天晚上开始的。|cóng zuótiān wǎnshang kāishǐ de.
发烧吗？|fāshāo ma?|有一点儿。|yǒu yìdiǎnr.|不发烧。|bù fāshāo.
这个药一天吃两次。|zhège yào yì tiān chī liǎng cì.|饭前还是饭后吃？|fàn qián háishi fàn hòu chī?
饭后。多喝水。|fàn hòu. duō hē shuǐ.|明白了。谢谢医生。|míngbai le. xièxie yīshēng.`,
      news: `我有好消息！|wǒ yǒu hǎo xiāoxi!|真的吗？快告诉我！|zhēn de ma? kuài gàosu wǒ!
我女儿考试通过了！|wǒ nǚ'ér kǎoshì tōngguò le!|恭喜！我真为您高兴。|gōngxǐ! wǒ zhēn wèi nín gāoxìng.
谢谢。可是我妈妈病了。|xièxie. kěshì wǒ māma bìng le.|听到这个我很难过。她现在怎么样？|tīngdào zhège wǒ hěn nánguò. tā xiànzài zěnmeyàng?
今天好一点儿了。|jīntiān hǎo yìdiǎnr le.|希望她早日康复。|xīwàng tā zǎorì kāngfù.
您真好。|nín zhēn hǎo.|需要什么就给我打电话。|xūyào shénme jiù gěi wǒ dǎ diànhuà.`,
      fix: `您好，有什么问题？|nín hǎo, yǒu shénme wèntí?|洗衣机坏了。|xǐyījī huài le.|没有热水。|méiyǒu rè shuǐ.
什么时候开始的？|shénme shíhou kāishǐ de?|今天早上。|jīntiān zǎoshang.|两天前。|liǎng tiān qián.
我明天可以来。|wǒ míngtiān kěyǐ lái.|您今天能来吗？|nín jīntiān néng lái ma?
好的，我四点来。|hǎo de, wǒ sì diǎn lái.|谢谢。大概多少钱？|xièxie. dàgài duōshao qián?
我先看看，再告诉您。|wǒ xiān kànkan, zài gàosu nín.|好的。四点见。|hǎo de. sì diǎn jiàn.`
    }
  };
  /** The scenes of one language, with every meaning in the language of the app. */
  const scenes = (code, bn) => Object.entries(L[code] || {}).map(([id, text]) => {
    const m = M[id], i = bn ? 1 : 0, mean = s => s.split('|')[i];
    const steps = text.trim().split('\n').map((line, n) => {
      const a = line.split('|'), x = m.x[n], two = (t, r, en) => ({ t, r: r === t ? '' : r, en: mean(en) });
      const chips = [two(a[2], a[3], x[1])]; if (a[4] && x[2]) chips.push(two(a[4], a[5], x[2]));
      return { say: two(a[0], a[1], x[0]), ok: [], okRom: [], model: chips[0], chips, words: [] };
    });
    return { id: `${code}-d-${id}`, key: id, everyday: true, who: m.who, title: m.t[i], en: m.s[i], level: '', steps, outro: { t: '', r: '', en: m.end[i] } };
  });
  return { M, L, scenes };
})();
