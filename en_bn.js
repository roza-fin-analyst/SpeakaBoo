/* =====================================================================
   GabBoo · English for Bangla speakers (only offered in the Bangla app).
   Everyday English for a grown-up who knows little English: greetings,
   family, money, food, shopping, the doctor, time, the airport, asking
   for help and the phone, plus an optional A–Z alphabet.
   t = English, r = how it sounds in Bangla letters, en = Bangla meaning
   (the engine calls the learner's own language "en").
   ===================================================================== */
(function () {
  const W = (t, r, en) => ({ t, r, en });
  const S = (t, r, en) => ({ t, r, en, alt: [] });
  const B = (t, en, options, answer, why) => ({ t, en, options, answer, why });
  const G = (h, p, ex) => ({ h, p, ex });
  const L = (g, r, say, t, hint) => ({ g, r, say, t, hint });

  const units = [
    /* ---------- Alphabet (optional track) ---------- */
    { id: 'en-l1', title: 'A থেকে I', icon: 'A',
      guide: [
        G('বড় আর ছোট হাতের অক্ষর', 'প্রতিটি অক্ষরের দুটি রূপ: বড় হাতের (A) আর ছোট হাতের (a)। বাক্যের শুরু আর নামের প্রথম অক্ষর বড় হাতের হয়।', [['Rahima', 'রহিমা', 'নাম শুরু হয় বড় হাতের R দিয়ে']]),
        G('পাঁচটি স্বরবর্ণ', 'A, E, I, O, U হলো স্বরবর্ণ। বাকি সব ব্যঞ্জনবর্ণ।', [['apple', 'অ্যাপল', 'আপেল']]),
        G('নাম আর ধ্বনি আলাদা', 'অক্ষরের নাম আর শব্দে তার ধ্বনি আলাদা হতে পারে: C এর নাম ‘সি’, কিন্তু cat শব্দে ‘ক’।', [['cat', 'ক্যাট', 'বিড়াল']])
      ],
      letters: [
        L('A a', 'এ', 'A', 'v', 'apple শব্দে ‘অ্যা’'), L('B b', 'বি', 'B', 'c', 'book শব্দে ‘ব’'), L('C c', 'সি', 'C', 'c', 'cat শব্দে ‘ক’'),
        L('D d', 'ডি', 'D', 'c', 'dog শব্দে ‘ড’'), L('E e', 'ই', 'E', 'v', 'egg শব্দে ‘এ’'), L('F f', 'এফ', 'F', 'c', 'fish শব্দে ‘ফ’'),
        L('G g', 'জি', 'G', 'c', 'girl শব্দে ‘গ’'), L('H h', 'এইচ', 'H', 'c', 'hand শব্দে ‘হ’'), L('I i', 'আই', 'I', 'v', 'ink শব্দে ‘ই’')
      ],
      words: [W('apple', 'অ্যাপল', 'আপেল'), W('book', 'বুক', 'বই'), W('cat', 'ক্যাট', 'বিড়াল'), W('dog', 'ডগ', 'কুকুর'), W('egg', 'এগ', 'ডিম'), W('fish', 'ফিশ', 'মাছ'), W('girl', 'গার্ল', 'মেয়ে'), W('hand', 'হ্যান্ড', 'হাত'), W('ink', 'ইংক', 'কালি')] },
    { id: 'en-l2', title: 'J থেকে R', icon: 'K',
      guide: [
        G('K আর Q', 'K = ক। Q প্রায় সবসময় u এর সাথে আসে: queen (কুইন)।', [['queen', 'কুইন', 'রানি']]),
        G('O এর অনেক ধ্বনি', 'O কখনো ‘ও’ (orange), কখনো ‘অ’ (dog)। শব্দ শুনে শুনে শিখুন।', [['orange', 'অরেঞ্জ', 'কমলা']]),
        G('J আর R', 'J = জ (juice)। R = র, শব্দের শুরুতে স্পষ্ট শোনা যায়: rain, red।', [['rain', 'রেইন', 'বৃষ্টি']])
      ],
      letters: [
        L('J j', 'জে', 'J', 'c', 'juice শব্দে ‘জ’'), L('K k', 'কে', 'K', 'c', 'key শব্দে ‘ক’'), L('L l', 'এল', 'L', 'c', 'lamp শব্দে ‘ল’'),
        L('M m', 'এম', 'M', 'c', 'milk শব্দে ‘ম’'), L('N n', 'এন', 'N', 'c', 'nose শব্দে ‘ন’'), L('O o', 'ও', 'O', 'v', 'orange শব্দে ‘অ’'),
        L('P p', 'পি', 'P', 'c', 'pen শব্দে ‘প’'), L('Q q', 'কিউ', 'Q', 'c', 'queen শব্দে ‘ক’'), L('R r', 'আর', 'R', 'c', 'rain শব্দে ‘র’')
      ],
      words: [W('juice', 'জুস', 'রস, জুস'), W('key', 'কি', 'চাবি'), W('lamp', 'ল্যাম্প', 'বাতি'), W('milk', 'মিল্ক', 'দুধ'), W('nose', 'নোজ', 'নাক'), W('orange', 'অরেঞ্জ', 'কমলা'), W('pen', 'পেন', 'কলম'), W('queen', 'কুইন', 'রানি'), W('rain', 'রেইন', 'বৃষ্টি')] },
    { id: 'en-l3', title: 'S থেকে Z', icon: 'S',
      guide: [
        G('W আর V', 'W: ঠোঁট গোল করে ‘ওয়’ (water)। V: ওপরের দাঁত নিচের ঠোঁটে ছুঁয়ে ‘ভ’ (van)।', [['water', 'ওয়াটার', 'পানি']]),
        G('Y', 'শব্দের শুরুতে Y = ‘ইয়’ (yes, yellow)। শব্দের শেষে প্রায়ই ‘ই’ (happy: হ্যাপি)।', [['yellow', 'ইয়েলো', 'হলুদ']]),
        G('Z', 'Z = ‘জ’ এর মতো, তবে মৌমাছির গুঞ্জনের মতো ঘষা ধ্বনি: zoo (জু)।', [['zoo', 'জু', 'চিড়িয়াখানা']])
      ],
      letters: [
        L('S s', 'এস', 'S', 'c', 'sun শব্দে ‘স’'), L('T t', 'টি', 'T', 'c', 'tea শব্দে ‘ট’'), L('U u', 'ইউ', 'U', 'v', 'umbrella শব্দে ‘আ’'),
        L('V v', 'ভি', 'V', 'c', 'van শব্দে ‘ভ’'), L('W w', 'ডাবলিউ', 'W', 'c', 'water শব্দে ‘ওয়’'), L('X x', 'এক্স', 'X', 'c', 'box শব্দে ‘ক্স’'),
        L('Y y', 'ওয়াই', 'Y', 'c', 'yes শব্দে ‘ইয়’'), L('Z z', 'জেড', 'Z', 'c', 'zoo শব্দে ‘জ’')
      ],
      words: [W('sun', 'সান', 'সূর্য'), W('tea', 'টি', 'চা'), W('umbrella', 'আমব্রেলা', 'ছাতা'), W('van', 'ভ্যান', 'ভ্যান'), W('water', 'ওয়াটার', 'পানি'), W('box', 'বক্স', 'বাক্স'), W('yellow', 'ইয়েলো', 'হলুদ'), W('zoo', 'জু', 'চিড়িয়াখানা')] },

    /* ---------- Part 1: First steps ---------- */
    { id: 'en-u1', s: 0, title: 'সালাম ও শুভেচ্ছা', icon: 'Hi', dialog: 'en-meet',
      guide: [
        G('Hello সবসময় চলে', 'Hello (হ্যালো) যেকোনো সময় যে কাউকে বলা যায়। সকালে Good morning, দুপুরের পর Good afternoon, সন্ধ্যায় Good evening।', [['Good morning!', 'গুড মর্নিং!', 'সুপ্রভাত!']]),
        G('Thank you আর Please', 'ইংরেজিতে ছোট কাজেও Thank you (ধন্যবাদ) আর Please (দয়া করে) বলা হয়। এতে কথা ভদ্র শোনায়।', [['Thank you very much.', 'থ্যাংক ইউ ভেরি মাচ।', 'অনেক ধন্যবাদ।']]),
        G('How are you?', 'কেউ How are you? (কেমন আছেন?) বললে সাধারণ উত্তর: I’m fine, thank you. And you?', [['I’m fine, thank you.', 'আইম ফাইন, থ্যাংক ইউ।', 'ভালো আছি, ধন্যবাদ।']])
      ],
      words: [W('hello', 'হ্যালো', 'হ্যালো'), W('good morning', 'গুড মর্নিং', 'সুপ্রভাত'), W('good evening', 'গুড ইভনিং', 'শুভ সন্ধ্যা'), W('good night', 'গুড নাইট', 'শুভ রাত্রি'), W('thank you', 'থ্যাংক ইউ', 'ধন্যবাদ'),
        W('please', 'প্লিজ', 'দয়া করে'), W('sorry', 'সরি', 'দুঃখিত'), W('yes', 'ইয়েস', 'হ্যাঁ'), W('no', 'নো', 'না'), W('goodbye', 'গুডবাই', 'বিদায়')],
      sentences: [
        S('Hello! How are you?', 'হ্যালো! হাউ আর ইউ?', 'হ্যালো! কেমন আছেন?'),
        S('I’m fine, thank you.', 'আইম ফাইন, থ্যাংক ইউ।', 'ভালো আছি, ধন্যবাদ।'),
        S('Good morning!', 'গুড মর্নিং!', 'সুপ্রভাত!'),
        S('Thank you very much.', 'থ্যাংক ইউ ভেরি মাচ।', 'অনেক ধন্যবাদ।'),
        S('Yes, please.', 'ইয়েস, প্লিজ।', 'হ্যাঁ, দিন।'),
        S('Goodbye! See you tomorrow.', 'গুডবাই! সি ইউ টুমরো।', 'বিদায়! কাল দেখা হবে।')
      ],
      blanks: [
        B('Good __!', 'সুপ্রভাত!', ['morning', 'night'], 'morning', 'morning = সকাল। Good morning = সুপ্রভাত।'),
        B('Thank you very __.', 'অনেক ধন্যবাদ।', ['much', 'many'], 'much', 'Thank you very much = অনেক ধন্যবাদ। এখানে সবসময় much।'),
        B('How __ you?', 'কেমন আছেন?', ['are', 'is'], 'are', 'you এর সাথে are বসে: you are।')
      ] },
    { id: 'en-u2', s: 0, title: 'নিজের পরিচয়', icon: 'I am', dialog: 'en-meet',
      guide: [
        G('My name is…', 'নিজের নাম বলতে: My name is Rahima. (আমার নাম রহিমা।) ছোট করে: I’m Rahima.', [['My name is Rahima.', 'মাই নেম ইজ রহিমা।', 'আমার নাম রহিমা।']]),
        G('I am, you are, he is', 'I এর সাথে am, you এর সাথে are, he / she এর সাথে is। I am কে ছোট করে বলা হয় I’m।', [['I’m from Bangladesh.', 'আইম ফ্রম বাংলাদেশ।', 'আমি বাংলাদেশ থেকে এসেছি।']]),
        G('a না an?', 'পেশার আগে a বসে: a teacher, a doctor। স্বরধ্বনি দিয়ে শুরু হলে an: an engineer।', [['She is a doctor.', 'শি ইজ আ ডক্টর।', 'তিনি একজন ডাক্তার।']])
      ],
      words: [W('name', 'নেম', 'নাম'), W('I am', 'আই অ্যাম', 'আমি – হই / আছি'), W('you are', 'ইউ আর', 'আপনি – হন / আছেন'), W('he is', 'হি ইজ', 'তিনি – পুরুষ'), W('she is', 'শি ইজ', 'তিনি – নারী'),
        W('from', 'ফ্রম', 'থেকে'), W('teacher', 'টিচার', 'শিক্ষক'), W('doctor', 'ডক্টর', 'ডাক্তার'), W('student', 'স্টুডেন্ট', 'ছাত্র / ছাত্রী'), W('housewife', 'হাউসওয়াইফ', 'গৃহিণী')],
      sentences: [
        S('My name is Rahima.', 'মাই নেম ইজ রহিমা।', 'আমার নাম রহিমা।'),
        S('What is your name?', 'হোয়াট ইজ ইওর নেম?', 'আপনার নাম কী?'),
        S('I’m from Bangladesh.', 'আইম ফ্রম বাংলাদেশ।', 'আমি বাংলাদেশ থেকে এসেছি।'),
        S('Where are you from?', 'হোয়্যার আর ইউ ফ্রম?', 'আপনি কোথা থেকে এসেছেন?'),
        S('I’m a housewife.', 'আইম আ হাউসওয়াইফ।', 'আমি একজন গৃহিণী।'),
        S('She is a doctor.', 'শি ইজ আ ডক্টর।', 'তিনি একজন ডাক্তার।'),
        S('Nice to meet you.', 'নাইস টু মিট ইউ।', 'আপনার সাথে পরিচিত হয়ে ভালো লাগল।')
      ],
      blanks: [
        B('I __ from Bangladesh.', 'আমি বাংলাদেশ থেকে এসেছি।', ['am', 'is', 'are'], 'am', 'I এর সাথে am: I am (I’m)।'),
        B('She __ a doctor.', 'তিনি একজন ডাক্তার।', ['is', 'am'], 'is', 'he, she এর সাথে is।'),
        B('He is __ engineer.', 'তিনি একজন প্রকৌশলী।', ['an', 'a'], 'an', 'engineer স্বরধ্বনি দিয়ে শুরু, তাই an।')
      ] },
    { id: 'en-u3', s: 0, title: 'পরিবার', icon: 'Mum',
      guide: [
        G('পরিবারের শব্দ', 'mother (মা), father (বাবা), son (ছেলে), daughter (মেয়ে)। ঘরে অনেকে মাকে Mum বা Mom ডাকে।', [['This is my mother.', 'দিস ইজ মাই মাদার।', 'ইনি আমার মা।']]),
        G('my, your, his, her', 'my = আমার, your = আপনার, his = তার (পুরুষ), her = তার (নারী)।', [['Her son is a doctor.', 'হার সান ইজ আ ডক্টর।', 'তার ছেলে ডাক্তার।']]),
        G('have = আছে', '‘আমার … আছে’ বলতে ইংরেজিতে I have বলে: I have two sons. (আমার দুই ছেলে আছে।)', [['I have a daughter.', 'আই হ্যাভ আ ডটার।', 'আমার একটি মেয়ে আছে।']])
      ],
      words: [W('mother', 'মাদার', 'মা'), W('father', 'ফাদার', 'বাবা'), W('son', 'সান', 'ছেলে'), W('daughter', 'ডটার', 'মেয়ে'), W('brother', 'ব্রাদার', 'ভাই'),
        W('sister', 'সিস্টার', 'বোন'), W('husband', 'হাজব্যান্ড', 'স্বামী'), W('wife', 'ওয়াইফ', 'স্ত্রী'), W('family', 'ফ্যামিলি', 'পরিবার'), W('grandchild', 'গ্র্যান্ডচাইল্ড', 'নাতি / নাতনি')],
      sentences: [
        S('This is my mother.', 'দিস ইজ মাই মাদার।', 'ইনি আমার মা।'),
        S('I have two sons.', 'আই হ্যাভ টু সান্স।', 'আমার দুই ছেলে আছে।'),
        S('My daughter lives in London.', 'মাই ডটার লিভস ইন লন্ডন।', 'আমার মেয়ে লন্ডনে থাকে।'),
        S('Her husband is a teacher.', 'হার হাজব্যান্ড ইজ আ টিচার।', 'তার স্বামী একজন শিক্ষক।'),
        S('I love my family.', 'আই লাভ মাই ফ্যামিলি।', 'আমি আমার পরিবারকে ভালোবাসি।'),
        S('Do you have children?', 'ডু ইউ হ্যাভ চিলড্রেন?', 'আপনার কি ছেলেমেয়ে আছে?')
      ],
      blanks: [
        B('This is __ mother.', 'ইনি আমার মা।', ['my', 'your'], 'my', 'my = আমার, your = আপনার।'),
        B('I __ two sons.', 'আমার দুই ছেলে আছে।', ['have', 'has'], 'have', 'I এর সাথে have, he / she এর সাথে has।'),
        B('My daughter __ in London.', 'আমার মেয়ে লন্ডনে থাকে।', ['lives', 'live'], 'lives', 'he / she / my daughter এর পরে ক্রিয়ায় -s যোগ হয়: lives।')
      ] },
    { id: 'en-u4', s: 0, title: 'সংখ্যা ও টাকা', icon: '123',
      guide: [
        G('গুনতে শিখি', 'one, two, three, four, five, six, seven, eight, nine, ten। বিশ = twenty, একশো = one hundred।', [['ten', 'টেন', 'দশ']]),
        G('How much?', 'দাম জানতে: How much is this? (এটার দাম কত?) উত্তর: It’s fifty taka. (পঞ্চাশ টাকা।)', [['How much is this?', 'হাউ মাচ ইজ দিস?', 'এটার দাম কত?']]),
        G('এক না অনেক', 'একের বেশি হলে শব্দের শেষে -s: one son, two sons; one egg, six eggs।', [['six eggs', 'সিক্স এগস', 'ছয়টি ডিম']])
      ],
      words: [W('one', 'ওয়ান', 'এক – ১'), W('two', 'টু', 'দুই – ২'), W('three', 'থ্রি', 'তিন – ৩'), W('four', 'ফোর', 'চার – ৪'), W('five', 'ফাইভ', 'পাঁচ – ৫'), W('six', 'সিক্স', 'ছয় – ৬'),
        W('seven', 'সেভেন', 'সাত – ৭'), W('eight', 'এইট', 'আট – ৮'), W('nine', 'নাইন', 'নয় – ৯'), W('ten', 'টেন', 'দশ – ১০'), W('twenty', 'টোয়েন্টি', 'বিশ – ২০'), W('hundred', 'হান্ড্রেড', 'একশো – ১০০')],
      sentences: [
        S('How much is this?', 'হাউ মাচ ইজ দিস?', 'এটার দাম কত?'),
        S('It’s fifty taka.', 'ইটস ফিফটি টাকা।', 'এটার দাম পঞ্চাশ টাকা।'),
        S('I have ten eggs.', 'আই হ্যাভ টেন এগস।', 'আমার দশটি ডিম আছে।'),
        S('Two cups of tea, please.', 'টু কাপস অফ টি, প্লিজ।', 'দুই কাপ চা দিন, প্লিজ।'),
        S('That is too expensive.', 'দ্যাট ইজ টু এক্সপেনসিভ।', 'ওটার দাম অনেক বেশি।')
      ],
      blanks: [
        B('3 = __', 'তিন', ['three', 'thirteen', 'thirty'], 'three', 'three = ৩, thirteen = ১৩, thirty = ৩০।'),
        B('How __ is this?', 'এটার দাম কত?', ['much', 'many'], 'much', 'দাম জানতে How much।'),
        B('Two __ of tea, please.', 'দুই কাপ চা দিন, প্লিজ।', ['cups', 'cup'], 'cups', 'একের বেশি হলে -s: two cups।')
      ] },

    /* ---------- Part 2: Everyday life ---------- */
    { id: 'en-u5', s: 1, title: 'খাবার ও পানীয়', icon: 'Tea', dialog: 'en-shop',
      guide: [
        G('I’d like… = আমাকে… দিন', 'কিছু চাইতে ভদ্রভাবে: I’d like some tea, please. সহজভাবে: Tea, please.', [['I’d like some water, please.', 'আইড লাইক সাম ওয়াটার, প্লিজ।', 'আমাকে একটু পানি দিন, প্লিজ।']]),
        G('I like / I don’t like', 'পছন্দ: I like fish. (আমি মাছ পছন্দ করি।) অপছন্দ: I don’t like milk. (আমি দুধ পছন্দ করি না।)', [['I don’t like milk.', 'আই ডোন্ট লাইক মিল্ক।', 'আমি দুধ পছন্দ করি না।']]),
        G('যে শব্দ আগেই জানেন', 'অনেক ইংরেজি খাবারের নাম বাংলায় আগেই চলে: biscuit, cake, chocolate, juice।', [['biscuit', 'বিস্কিট', 'বিস্কুট']])
      ],
      words: [W('rice', 'রাইস', 'ভাত, চাল'), W('fish', 'ফিশ', 'মাছ'), W('water', 'ওয়াটার', 'পানি'), W('tea', 'টি', 'চা'), W('milk', 'মিল্ক', 'দুধ'),
        W('egg', 'এগ', 'ডিম'), W('bread', 'ব্রেড', 'রুটি'), W('chicken', 'চিকেন', 'মুরগি'), W('vegetables', 'ভেজিটেবলস', 'সবজি'), W('sugar', 'সুগার', 'চিনি')],
      sentences: [
        S('I’d like some tea, please.', 'আইড লাইক সাম টি, প্লিজ।', 'আমাকে একটু চা দিন, প্লিজ।'),
        S('I like rice and fish.', 'আই লাইক রাইস অ্যান্ড ফিশ।', 'আমি ভাত আর মাছ পছন্দ করি।'),
        S('No sugar, please.', 'নো সুগার, প্লিজ।', 'চিনি দেবেন না, প্লিজ।'),
        S('I don’t like milk.', 'আই ডোন্ট লাইক মিল্ক।', 'আমি দুধ পছন্দ করি না।'),
        S('The food is very good.', 'দ্য ফুড ইজ ভেরি গুড।', 'খাবারটা খুব ভালো।'),
        S('Can I have some water?', 'ক্যান আই হ্যাভ সাম ওয়াটার?', 'আমাকে একটু পানি দেবেন?')
      ],
      blanks: [
        B('I __ rice and fish.', 'আমি ভাত আর মাছ পছন্দ করি।', ['like', 'likes'], 'like', 'I এর পরে like, he / she এর পরে likes।'),
        B('I __ like milk.', 'আমি দুধ পছন্দ করি না।', ['don’t', 'not'], 'don’t', '‘না’ বলতে ক্রিয়ার আগে don’t বসে।'),
        B('No __, please.', 'চিনি দেবেন না, প্লিজ।', ['sugar', 'water'], 'sugar', 'sugar = চিনি।')
      ] },
    { id: 'en-u6', s: 1, title: 'দোকানে', icon: 'Shop', dialog: 'en-shop',
      guide: [
        G('Do you have…?', 'দোকানে জিনিস খুঁজতে: Do you have rice? (আপনার কাছে চাল আছে?)', [['Do you have bread?', 'ডু ইউ হ্যাভ ব্রেড?', 'আপনার কাছে রুটি আছে?']]),
        G('this আর that', 'কাছের জিনিস this (এটা), দূরের জিনিস that (ওটা)। I want this one. (আমি এটা নেব।)', [['I want that one.', 'আই ওয়ান্ট দ্যাট ওয়ান।', 'আমি ওটা নেব।']]),
        G('cheap আর expensive', 'cheap = সস্তা, expensive = দামি। দরদাম করতে: Can you make it cheaper? (একটু কম রাখবেন?)', [['It’s very cheap.', 'ইটস ভেরি চিপ।', 'এটা খুব সস্তা।']])
      ],
      words: [W('shop', 'শপ', 'দোকান'), W('buy', 'বাই', 'কেনা'), W('price', 'প্রাইস', 'দাম'), W('cheap', 'চিপ', 'সস্তা'), W('expensive', 'এক্সপেনসিভ', 'দামি'),
        W('money', 'মানি', 'টাকাপয়সা'), W('bag', 'ব্যাগ', 'ব্যাগ'), W('this', 'দিস', 'এটা'), W('that', 'দ্যাট', 'ওটা'), W('kilo', 'কিলো', 'কেজি')],
      sentences: [
        S('Do you have rice?', 'ডু ইউ হ্যাভ রাইস?', 'আপনার কাছে চাল আছে?'),
        S('I want this one.', 'আই ওয়ান্ট দিস ওয়ান।', 'আমি এটা নেব।'),
        S('One kilo of fish, please.', 'ওয়ান কিলো অফ ফিশ, প্লিজ।', 'এক কেজি মাছ দিন, প্লিজ।'),
        S('It’s too expensive.', 'ইটস টু এক্সপেনসিভ।', 'এটার দাম অনেক বেশি।'),
        S('Can you make it cheaper?', 'ক্যান ইউ মেক ইট চিপার?', 'একটু কম রাখবেন?'),
        S('Here is the money.', 'হিয়ার ইজ দ্য মানি।', 'এই নিন টাকা।')
      ],
      blanks: [
        B('Do you __ rice?', 'আপনার কাছে চাল আছে?', ['have', 'has'], 'have', 'you এর সাথে have।'),
        B('I want __ one.', 'আমি এটা নেব।', ['this', 'these'], 'this', 'একটা জিনিস: this, অনেকগুলো: these।'),
        B('One kilo __ fish, please.', 'এক কেজি মাছ দিন, প্লিজ।', ['of', 'in'], 'of', 'a kilo of = এক কেজি (কিছুর)।')
      ] },
    { id: 'en-u7', s: 1, title: 'ডাক্তারের কাছে', icon: '+', dialog: 'en-doctor',
      guide: [
        G('কোথায় ব্যথা?', 'ব্যথা বোঝাতে: My head hurts. (আমার মাথা ব্যথা করছে।) My stomach hurts. (আমার পেট ব্যথা করছে।)', [['My stomach hurts.', 'মাই স্টামাক হার্টস।', 'আমার পেট ব্যথা করছে।']]),
        G('I have a fever', 'অসুখের কথা: I have a fever (জ্বর), a cold (সর্দি), a cough (কাশি)।', [['I have a fever.', 'আই হ্যাভ আ ফিভার।', 'আমার জ্বর হয়েছে।']]),
        G('সাহায্য চাওয়া', 'জরুরি দরকারে: Please help me! (দয়া করে সাহায্য করুন!) Please call a doctor. (দয়া করে ডাক্তার ডাকুন।)', [['Please call a doctor.', 'প্লিজ কল আ ডক্টর।', 'দয়া করে একজন ডাক্তার ডাকুন।']])
      ],
      words: [W('medicine', 'মেডিসিন', 'ওষুধ'), W('hospital', 'হসপিটাল', 'হাসপাতাল'), W('head', 'হেড', 'মাথা'), W('stomach', 'স্টামাক', 'পেট'), W('fever', 'ফিভার', 'জ্বর'),
        W('cough', 'কফ', 'কাশি'), W('pain', 'পেইন', 'ব্যথা'), W('sick', 'সিক', 'অসুস্থ'), W('help', 'হেল্প', 'সাহায্য'), W('tablet', 'ট্যাবলেট', 'বড়ি, ট্যাবলেট')],
      sentences: [
        S('I feel sick.', 'আই ফিল সিক।', 'আমার শরীর খারাপ লাগছে।'),
        S('My head hurts.', 'মাই হেড হার্টস।', 'আমার মাথা ব্যথা করছে।'),
        S('I have a fever.', 'আই হ্যাভ আ ফিভার।', 'আমার জ্বর হয়েছে।'),
        S('Please help me.', 'প্লিজ হেল্প মি।', 'দয়া করে আমাকে সাহায্য করুন।'),
        S('Where is the hospital?', 'হোয়্যার ইজ দ্য হসপিটাল?', 'হাসপাতাল কোথায়?'),
        S('Take one tablet after food.', 'টেক ওয়ান ট্যাবলেট আফটার ফুড।', 'খাবারের পরে একটি ট্যাবলেট খাবেন।')
      ],
      blanks: [
        B('My head __.', 'আমার মাথা ব্যথা করছে।', ['hurts', 'hurt'], 'hurts', 'my head (একটি জিনিস) এর পরে hurts।'),
        B('I have a __.', 'আমার জ্বর হয়েছে।', ['fever', 'doctor'], 'fever', 'fever = জ্বর।'),
        B('Where is the __?', 'হাসপাতাল কোথায়?', ['hospital', 'medicine'], 'hospital', 'hospital = হাসপাতাল, medicine = ওষুধ।')
      ] },
    { id: 'en-u8', s: 1, title: 'সময় ও দিন', icon: '10:00',
      guide: [
        G('আজ, কাল, গতকাল', 'today = আজ, tomorrow = আগামীকাল, yesterday = গতকাল।', [['See you tomorrow.', 'সি ইউ টুমরো।', 'কাল দেখা হবে।']]),
        G('What time is it?', 'সময় জানতে: What time is it? (কয়টা বাজে?) উত্তর: It’s ten o’clock. (দশটা বাজে।)', [['It’s ten o’clock.', 'ইটস টেন ও’ক্লক।', 'দশটা বাজে।']]),
        G('সপ্তাহের দিন', 'Friday (শুক্রবার), Saturday (শনিবার), Sunday (রবিবার), Monday (সোমবার)। দিনের নাম সবসময় বড় হাতের অক্ষরে শুরু হয়, আর আগে on বসে: on Friday।', [['on Friday', 'অন ফ্রাইডে', 'শুক্রবারে']])
      ],
      words: [W('today', 'টুডে', 'আজ'), W('tomorrow', 'টুমরো', 'আগামীকাল'), W('yesterday', 'ইয়েস্টারডে', 'গতকাল'), W('morning', 'মর্নিং', 'সকাল'), W('night', 'নাইট', 'রাত'),
        W('time', 'টাইম', 'সময়'), W('Friday', 'ফ্রাইডে', 'শুক্রবার'), W('Sunday', 'সানডে', 'রবিবার'), W('week', 'উইক', 'সপ্তাহ'), W('now', 'নাউ', 'এখন')],
      sentences: [
        S('What time is it?', 'হোয়াট টাইম ইজ ইট?', 'কয়টা বাজে?'),
        S('It’s ten o’clock.', 'ইটস টেন ও’ক্লক।', 'দশটা বাজে।'),
        S('See you tomorrow.', 'সি ইউ টুমরো।', 'কাল দেখা হবে।'),
        S('I’m busy today.', 'আইম বিজি টুডে।', 'আমি আজ ব্যস্ত।'),
        S('My son is coming on Friday.', 'মাই সান ইজ কামিং অন ফ্রাইডে।', 'আমার ছেলে শুক্রবারে আসছে।')
      ],
      blanks: [
        B('See you __.', 'কাল দেখা হবে।', ['tomorrow', 'yesterday'], 'tomorrow', 'tomorrow = আগামীকাল, yesterday = গতকাল।'),
        B('What __ is it?', 'কয়টা বাজে?', ['time', 'day'], 'time', 'What time is it? = কয়টা বাজে?'),
        B('My son is coming __ Friday.', 'আমার ছেলে শুক্রবারে আসছে।', ['on', 'in'], 'on', 'দিনের নামের আগে on: on Friday।')
      ] },

    /* ---------- Traveller's phrasebook (s 98) ---------- */
    { id: 'en-t1', s: 98, title: 'বিমানবন্দরে', icon: 'Fly',
      guide: [
        G('Passport, please', 'বিমানবন্দরে প্রায়ই শুনবেন: Passport, please. (পাসপোর্ট দিন।) দেওয়ার সময় বলুন: Here you are. (এই নিন।)', [['Here you are.', 'হিয়ার ইউ আর।', 'এই নিন।']]),
        G('Where is…?', 'কিছু খুঁজতে: Where is gate five? Where is the toilet?', [['Where is the toilet?', 'হোয়্যার ইজ দ্য টয়লেট?', 'টয়লেট কোথায়?']]),
        G('কেন এসেছেন?', 'জানতে চাইলে বলুন: I’m visiting my son. (ছেলের কাছে বেড়াতে এসেছি।) কতদিন? For two weeks. (দুই সপ্তাহের জন্য।)', [['For two weeks.', 'ফর টু উইকস।', 'দুই সপ্তাহের জন্য।']])
      ],
      words: [W('airport', 'এয়ারপোর্ট', 'বিমানবন্দর'), W('passport', 'পাসপোর্ট', 'পাসপোর্ট'), W('ticket', 'টিকিট', 'টিকিট'), W('luggage', 'লাগেজ', 'মালপত্র'), W('gate', 'গেট', 'গেট'),
        W('flight', 'ফ্লাইট', 'ফ্লাইট'), W('toilet', 'টয়লেট', 'টয়লেট'), W('where', 'হোয়্যার', 'কোথায়'), W('visit', 'ভিজিট', 'বেড়াতে যাওয়া'), W('plane', 'প্লেন', 'বিমান')],
      sentences: [
        S('Passport, please.', 'পাসপোর্ট, প্লিজ।', 'পাসপোর্ট দিন, প্লিজ।'),
        S('Here you are.', 'হিয়ার ইউ আর।', 'এই নিন।'),
        S('Where is gate five?', 'হোয়্যার ইজ গেট ফাইভ?', 'পাঁচ নম্বর গেট কোথায়?'),
        S('I’m visiting my son.', 'আইম ভিজিটিং মাই সান।', 'আমি ছেলের কাছে বেড়াতে এসেছি।'),
        S('For two weeks.', 'ফর টু উইকস।', 'দুই সপ্তাহের জন্য।'),
        S('This is my luggage.', 'দিস ইজ মাই লাগেজ।', 'এগুলো আমার মালপত্র।')
      ],
      blanks: [
        B('__ is the toilet?', 'টয়লেট কোথায়?', ['Where', 'What'], 'Where', 'Where = কোথায়, What = কী।'),
        B('I’m visiting my __.', 'আমি ছেলের কাছে বেড়াতে এসেছি।', ['son', 'sun'], 'son', 'son (ছেলে) আর sun (সূর্য) একই রকম শোনায়, কিন্তু বানান আলাদা।'),
        B('For two __.', 'দুই সপ্তাহের জন্য।', ['weeks', 'week'], 'weeks', 'দুই বা তার বেশি হলে -s: two weeks।')
      ] },
    { id: 'en-t2', s: 98, title: 'সাহায্য ও পথ খোঁজা', icon: '→',
      guide: [
        G('Excuse me', 'অচেনা কাউকে কিছু জিজ্ঞেস করার আগে বলুন Excuse me (শুনুন / মাফ করবেন)।', [['Excuse me, can you help me?', 'এক্সকিউজ মি, ক্যান ইউ হেল্প মি?', 'শুনুন, আমাকে একটু সাহায্য করবেন?']]),
        G('আস্তে বলুন', 'না বুঝলে লজ্জার কিছু নেই: Sorry, I don’t understand. Please speak slowly. (দয়া করে আস্তে বলুন।)', [['Please speak slowly.', 'প্লিজ স্পিক স্লোলি।', 'দয়া করে আস্তে বলুন।']]),
        G('বাঁয়ে, ডানে, সোজা', 'পথ চিনতে: left = বাঁ দিক, right = ডান দিক, straight = সোজা।', [['Turn left.', 'টার্ন লেফট।', 'বাঁয়ে ঘুরুন।']])
      ],
      words: [W('excuse me', 'এক্সকিউজ মি', 'শুনুন, মাফ করবেন'), W('understand', 'আন্ডারস্ট্যান্ড', 'বোঝা'), W('slowly', 'স্লোলি', 'আস্তে'), W('again', 'অ্যাগেইন', 'আবার'), W('left', 'লেফট', 'বাঁ দিক'),
        W('right', 'রাইট', 'ডান দিক'), W('straight', 'স্ট্রেইট', 'সোজা'), W('near', 'নিয়ার', 'কাছে'), W('far', 'ফার', 'দূরে')],
      sentences: [
        S('Excuse me, can you help me?', 'এক্সকিউজ মি, ক্যান ইউ হেল্প মি?', 'শুনুন, আমাকে একটু সাহায্য করবেন?'),
        S('Sorry, I don’t understand.', 'সরি, আই ডোন্ট আন্ডারস্ট্যান্ড।', 'দুঃখিত, আমি বুঝতে পারছি না।'),
        S('Please speak slowly.', 'প্লিজ স্পিক স্লোলি।', 'দয়া করে আস্তে বলুন।'),
        S('Can you say that again?', 'ক্যান ইউ সে দ্যাট অ্যাগেইন?', 'আরেকবার বলবেন?'),
        S('Is it near?', 'ইজ ইট নিয়ার?', 'এটা কি কাছে?'),
        S('Go straight and turn left.', 'গো স্ট্রেইট অ্যান্ড টার্ন লেফট।', 'সোজা গিয়ে বাঁয়ে ঘুরুন।')
      ],
      blanks: [
        B('Please speak __.', 'দয়া করে আস্তে বলুন।', ['slowly', 'slow'], 'slowly', 'কীভাবে বলবেন বোঝাতে -ly: slowly = আস্তে।'),
        B('Turn __.', 'বাঁয়ে ঘুরুন।', ['left', 'right'], 'left', 'left = বাঁ, right = ডান।'),
        B('Sorry, I don’t __.', 'দুঃখিত, আমি বুঝতে পারছি না।', ['understand', 'help'], 'understand', 'understand = বোঝা।')
      ] },

    /* ---------- Daily essentials (s 99) ---------- */
    { id: 'en-d1', s: 99, title: 'ফোনে কথা', icon: 'Call',
      guide: [
        G('Hello, it’s…', 'ফোনে নিজের পরিচয় দিতে: Hello, it’s Rahima. (হ্যালো, আমি রহিমা বলছি।)', [['Hello, it’s Rahima.', 'হ্যালো, ইটস রহিমা।', 'হ্যালো, আমি রহিমা বলছি।']]),
        G('Can I speak to…?', 'কাউকে চাইতে: Can I speak to Karim, please? (করিমের সাথে কথা বলতে পারি?)', [['Can I speak to Karim?', 'ক্যান আই স্পিক টু করিম?', 'করিমের সাথে কথা বলতে পারি?']]),
        G('Call me back', 'পরে ফোন করতে বলুন: Please call me back. শুনতে না পেলে: I can’t hear you.', [['I can’t hear you.', 'আই কান্ট হিয়ার ইউ।', 'আমি শুনতে পাচ্ছি না।']])
      ],
      words: [W('phone', 'ফোন', 'ফোন'), W('call', 'কল', 'ফোন করা'), W('message', 'মেসেজ', 'বার্তা'), W('number', 'নাম্বার', 'নম্বর'), W('hear', 'হিয়ার', 'শোনা'),
        W('speak', 'স্পিক', 'কথা বলা'), W('later', 'লেটার', 'পরে'), W('busy', 'বিজি', 'ব্যস্ত'), W('video call', 'ভিডিও কল', 'ভিডিও কল')],
      sentences: [
        S('Hello, it’s Rahima.', 'হ্যালো, ইটস রহিমা।', 'হ্যালো, আমি রহিমা বলছি।'),
        S('Can I speak to Karim, please?', 'ক্যান আই স্পিক টু করিম, প্লিজ?', 'করিমের সাথে একটু কথা বলতে পারি?'),
        S('I can’t hear you.', 'আই কান্ট হিয়ার ইউ।', 'আমি শুনতে পাচ্ছি না।'),
        S('Please call me back.', 'প্লিজ কল মি ব্যাক।', 'পরে আমাকে ফোন করবেন।'),
        S('What is your phone number?', 'হোয়াট ইজ ইওর ফোন নাম্বার?', 'আপনার ফোন নম্বর কত?'),
        S('I’ll send you a message.', 'আইল সেন্ড ইউ আ মেসেজ।', 'আমি আপনাকে একটা মেসেজ পাঠাব।')
      ],
      blanks: [
        B('Please call me __.', 'পরে আমাকে ফোন করবেন।', ['back', 'again'], 'back', 'call back = ফিরতি ফোন করা।'),
        B('I can’t __ you.', 'আমি শুনতে পাচ্ছি না।', ['hear', 'see'], 'hear', 'hear = শোনা, see = দেখা।'),
        B('Can I speak __ Karim?', 'করিমের সাথে কথা বলতে পারি?', ['to', 'at'], 'to', 'speak to = কারও সাথে কথা বলা।')
      ] }
  ];

  /* Chat scenes: [say, ok patterns, ok (sound) patterns, chips, words]. ok patterns run on the reply with spaces removed. */
  const P = (t, r, en) => [t, r, en];
  const chat = [
    ['en-meet', 'নতুন কারও সাথে পরিচয়', 'পার্কে এক প্রতিবেশীর সাথে পরিচিত হোন', 'শুরু', [
      [P('Hello! How are you?', 'হ্যালো! হাউ আর ইউ?', 'হ্যালো! কেমন আছেন?'), ['fine', 'good', 'well', 'ok', 'great'], [],
        [P('I’m fine, thank you. And you?', 'আইম ফাইন, থ্যাংক ইউ। অ্যান্ড ইউ?', 'ভালো আছি, ধন্যবাদ। আপনি?'), P('Very well, thanks.', 'ভেরি ওয়েল, থ্যাংকস।', 'খুব ভালো, ধন্যবাদ।')], [P('fine', 'ফাইন', 'ভালো')]],
      [P('I’m good too. My name is Anna. What’s your name?', 'আইম গুড টু। মাই নেম ইজ অ্যানা। হোয়াটস ইওর নেম?', 'আমিও ভালো আছি। আমার নাম অ্যানা। আপনার নাম কী?'), ['name', '^im', '^iam'], [],
        [P('My name is {name}.', 'মাই নেম ইজ {name}।', 'আমার নাম {name}।'), P('I’m {name}.', 'আইম {name}।', 'আমি {name}।')]],
      [P('Nice to meet you! Where are you from?', 'নাইস টু মিট ইউ! হোয়্যার আর ইউ ফ্রম?', 'পরিচিত হয়ে ভালো লাগল! আপনি কোথা থেকে এসেছেন?'), ['from', 'bangladesh', 'dhaka'], [],
        [P('I’m from Bangladesh.', 'আইম ফ্রম বাংলাদেশ।', 'আমি বাংলাদেশ থেকে এসেছি।'), P('I’m from Dhaka.', 'আইম ফ্রম ঢাকা।', 'আমি ঢাকা থেকে এসেছি।')]],
      [P('Lovely! Are you visiting family here?', 'লাভলি! আর ইউ ভিজিটিং ফ্যামিলি হিয়ার?', 'বাহ! আপনি কি এখানে পরিবারের কাছে বেড়াতে এসেছেন?'), ['yes', 'no', 'son', 'daughter', 'visit', 'family'], [],
        [P('Yes, I’m visiting my son.', 'ইয়েস, আইম ভিজিটিং মাই সান।', 'হ্যাঁ, ছেলের কাছে বেড়াতে এসেছি।'), P('Yes, my daughter lives here.', 'ইয়েস, মাই ডটার লিভস হিয়ার।', 'হ্যাঁ, আমার মেয়ে এখানে থাকে।')]],
      [P('How nice! Well, see you tomorrow!', 'হাউ নাইস! ওয়েল, সি ইউ টুমরো!', 'কী সুন্দর! আচ্ছা, কাল দেখা হবে!'), ['see', 'bye', 'thank', 'tomorrow'], [],
        [P('See you tomorrow!', 'সি ইউ টুমরো!', 'কাল দেখা হবে!'), P('Goodbye! Thank you.', 'গুডবাই! থ্যাংক ইউ।', 'বিদায়! ধন্যবাদ।')]]
    ], P('A new friend!', 'আ নিউ ফ্রেন্ড!', 'নতুন বন্ধু!')],
    ['en-shop', 'দোকানে', 'বাজার করুন আর দাম জিজ্ঞেস করুন', 'শুরু', [
      [P('Hello! Can I help you?', 'হ্যালো! ক্যান আই হেল্প ইউ?', 'হ্যালো! কিছু লাগবে?'), ['have', 'want', 'like', 'need', 'rice', 'bread', 'milk', 'please'], [],
        [P('Do you have rice?', 'ডু ইউ হ্যাভ রাইস?', 'আপনার কাছে চাল আছে?'), P('I’d like some bread, please.', 'আইড লাইক সাম ব্রেড, প্লিজ।', 'একটু রুটি দিন, প্লিজ।')]],
      [P('Yes, of course. How much do you want?', 'ইয়েস, অফ কোর্স। হাউ মাচ ডু ইউ ওয়ান্ট?', 'হ্যাঁ, অবশ্যই। কতটুকু লাগবে?'), ['kilo', 'one', 'two', 'three', 'five', 'please'], [],
        [P('One kilo, please.', 'ওয়ান কিলো, প্লিজ।', 'এক কেজি দিন, প্লিজ।'), P('Two kilos, please.', 'টু কিলোজ, প্লিজ।', 'দুই কেজি দিন, প্লিজ।')], [P('kilo', 'কিলো', 'কেজি')]],
      [P('Here you are. Anything else?', 'হিয়ার ইউ আর। এনিথিং এলস?', 'এই নিন। আর কিছু?'), ['no', 'yes', 'thank', 'milk', 'egg', 'howmuch'], [],
        [P('No, thank you. How much is it?', 'নো, থ্যাংক ইউ। হাউ মাচ ইজ ইট?', 'না, ধন্যবাদ। দাম কত?'), P('Yes, some eggs, please.', 'ইয়েস, সাম এগস, প্লিজ।', 'হ্যাঁ, কয়েকটা ডিম দিন।')]],
      [P('That’s five pounds, please.', 'দ্যাটস ফাইভ পাউন্ডস, প্লিজ।', 'পাঁচ পাউন্ড হয়েছে।'), ['here', 'card', 'cash', 'ok', 'thank'], [],
        [P('Here you are.', 'হিয়ার ইউ আর।', 'এই নিন।'), P('Can I pay by card?', 'ক্যান আই পে বাই কার্ড?', 'কার্ডে দিতে পারি?')], [P('pound', 'পাউন্ড', 'ব্রিটিশ মুদ্রা')]],
      [P('Thank you! Have a nice day.', 'থ্যাংক ইউ! হ্যাভ আ নাইস ডে।', 'ধন্যবাদ! দিনটা ভালো কাটুক।'), ['you', 'thank', 'bye', 'too'], [],
        [P('You too. Goodbye!', 'ইউ টু। গুডবাই!', 'আপনারও। বিদায়!')]]
    ], P('Shopping done!', 'শপিং ডান!', 'কেনাকাটা শেষ!')],
    ['en-doctor', 'ডাক্তারের কাছে', 'ডাক্তারকে বলুন কী সমস্যা', 'শুরু+', [
      [P('Good morning. How can I help you?', 'গুড মর্নিং। হাউ ক্যান আই হেল্প ইউ?', 'সুপ্রভাত। আমি কীভাবে সাহায্য করতে পারি?'), ['sick', 'hurt', 'pain', 'fever', 'head', 'stomach', 'cough', 'feel'], [],
        [P('I feel sick.', 'আই ফিল সিক।', 'আমার শরীর খারাপ লাগছে।'), P('My head hurts.', 'মাই হেড হার্টস।', 'আমার মাথা ব্যথা করছে।')]],
      [P('I see. Do you have a fever?', 'আই সি। ডু ইউ হ্যাভ আ ফিভার?', 'বুঝেছি। আপনার কি জ্বর আছে?'), ['yes', 'no', 'little', 'fever'], [],
        [P('Yes, a little.', 'ইয়েস, আ লিটল।', 'হ্যাঁ, একটু।'), P('No, I don’t.', 'নো, আই ডোন্ট।', 'না, নেই।')]],
      [P('Since when?', 'সিন্স হোয়েন?', 'কবে থেকে?'), ['since', 'yesterday', 'today', 'day', 'morning', 'week'], [],
        [P('Since yesterday.', 'সিন্স ইয়েস্টারডে।', 'গতকাল থেকে।'), P('For two days.', 'ফর টু ডেজ।', 'দুই দিন ধরে।')]],
      [P('Take this medicine after food, twice a day.', 'টেক দিস মেডিসিন আফটার ফুড, টোয়াইস আ ডে।', 'এই ওষুধ খাবারের পরে, দিনে দুবার খাবেন।'), ['thank', 'ok', 'yes', 'understand'], [],
        [P('Thank you, doctor.', 'থ্যাংক ইউ, ডক্টর।', 'ধন্যবাদ, ডাক্তার।'), P('OK, I understand.', 'ওকে, আই আন্ডারস্ট্যান্ড।', 'ঠিক আছে, বুঝেছি।')], [P('twice a day', 'টোয়াইস আ ডে', 'দিনে দুবার')]],
      [P('Get well soon!', 'গেট ওয়েল সুন!', 'তাড়াতাড়ি সুস্থ হয়ে উঠুন!'), ['thank', 'bye'], [],
        [P('Thank you. Goodbye!', 'থ্যাংক ইউ। গুডবাই!', 'ধন্যবাদ। বিদায়!')]]
    ], P('Feel better soon!', 'ফিল বেটার সুন!', 'শিগগির ভালো হয়ে যান!')]
  ];

  const NP = (t, r, en, when) => ({ t, r, en, when });
  const moments = {
    morning: [NP('Good morning!', 'গুড মর্নিং!', 'সুপ্রভাত!', 'সকালে প্রথম যার সাথে দেখা হয়।'), NP('Did you sleep well?', 'ডিড ইউ স্লিপ ওয়েল?', 'ঘুম ভালো হয়েছে?', 'সকালে পরিবারের কাউকে।'),
      NP('A cup of tea, please.', 'আ কাপ অফ টি, প্লিজ।', 'এক কাপ চা দিন, প্লিজ।', 'সকালের নাশতায়।'), NP('Have a nice day!', 'হ্যাভ আ নাইস ডে!', 'দিনটা ভালো কাটুক!', 'কেউ কাজে বের হওয়ার সময়।')],
    midday: [NP('Good afternoon!', 'গুড আফটারনুন!', 'শুভ অপরাহ্ন!', 'দুপুরের পর কারও সাথে দেখা হলে।'), NP('I’m hungry.', 'আইম হাংরি।', 'আমার খিদে পেয়েছে।', 'দুপুরের খাবারের আগে।'),
      NP('What’s for lunch?', 'হোয়াটস ফর লাঞ্চ?', 'দুপুরে কী খাবার?', 'রান্নাঘরে উঁকি দিয়ে।'), NP('How much is this?', 'হাউ মাচ ইজ দিস?', 'এটার দাম কত?', 'বাজারে বা দোকানে।')],
    evening: [NP('Good evening!', 'গুড ইভনিং!', 'শুভ সন্ধ্যা!', 'সন্ধ্যায় কারও সাথে দেখা হলে।'), NP('How was your day?', 'হাউ ওয়াজ ইওর ডে?', 'দিন কেমন কাটল?', 'পরিবারের কেউ বাড়ি ফিরলে।'),
      NP('Dinner is ready.', 'ডিনার ইজ রেডি।', 'রাতের খাবার তৈরি।', 'সবাইকে খেতে ডাকার সময়।')],
    night: [NP('Good night!', 'গুড নাইট!', 'শুভ রাত্রি!', 'ঘুমাতে যাওয়ার আগে।'), NP('Sleep well.', 'স্লিপ ওয়েল।', 'ভালো করে ঘুমাও।', 'বাচ্চাদের বা পরিবারের কাউকে।'),
      NP('See you tomorrow.', 'সি ইউ টুমরো।', 'কাল দেখা হবে।', 'দিনের শেষে বিদায় নিতে।')]
  };

  window.COURSE_EN_BN = {
    course: {
      code: 'en', name: 'English', native: 'English', tts: 'en-GB', stt: 'en-GB', dir: 'ltr', flag: 'En', font: 'var(--font-body)', status: 'live',
      level: 'শুরু · A0 → A1', typingTip: 'ইংরেজিতে লিখুন। বড়-ছোট হাতের অক্ষর আর বিরামচিহ্ন না দিলেও চলবে।',
      sections: [{ title: 'প্রথম ধাপ', blurb: 'সালাম, নিজের পরিচয়, পরিবার আর টাকা গোনা।' }, { title: 'প্রতিদিনের জীবন', blurb: 'খাবার, দোকান, ডাক্তার আর সময়।' }],
      letterSections: [{ title: 'ইংরেজি বর্ণমালা', blurb: 'ঐচ্ছিক। A থেকে Z: প্রতিটি অক্ষরের নাম আর ধ্বনি।' }],
      units, chat: { topics: [] },
      /* Sounds for the decoy words in fill-in-the-blank, so every option shows its pronunciation. */
      romExtra: { many: 'মেনি', am: 'অ্যাম', an: 'অ্যান', has: 'হ্যাজ', live: 'লিভ', thirteen: 'থার্টিন', thirty: 'থার্টি', likes: 'লাইকস', not: 'নট', these: 'দিজ', hurt: 'হার্ট', slow: 'স্লো', at: 'অ্যাট',
        'How are you?': 'হাউ আর ইউ?', 'I am from Bangladesh.': 'আই অ্যাম ফ্রম বাংলাদেশ।', 'He is an engineer.': 'হি ইজ অ্যান ইঞ্জিনিয়ার।' }
    },
    chat, moments,
    city: { city: 'London', tz: 'Europe/London' },
    greet: ['Hello!', 'হ্যালো', 'হ্যালো!'],
    open: { t: 'Hi! How was your day?', r: 'হাই! হাউ ওয়াজ ইওর ডে?', en: 'হাই! দিন কেমন কাটল?' }
  };
})();
