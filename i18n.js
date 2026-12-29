/* =====================================================================
   GabBoo interface language: English or বাংলা (Bangla).
   Loaded before app.js. In Bangla mode it:
   - swaps course meanings to Bangla (Arabic course first, see bn-courses.js),
   - writes Arabic pronunciation in Bangla letters instead of Latin,
   - translates interface text as it appears on screen,
   - asks once, on first launch, which language the app should speak.
   ===================================================================== */
(function () {
  'use strict';
  let ui = '';
  try { ui = localStorage.getItem('gabboo.ui') || ''; } catch (e) { /* storage blocked */ }
  const chosen = !!ui;
  if (!ui) ui = /^bn\b/i.test(navigator.language || '') ? 'bn' : 'en';
  const BN = ui === 'bn';
  const DIG = '০১২৩৪৫৬৭৮৯';
  const num = s => String(s).replace(/\d/g, d => DIG[d]);

  /* ---------- Arabic transliteration (Latin) → Bangla letters ----------
     ক্ব for q, ত্ব for ṭ, দ্ব for ḍ, ' for ʿ (ayn) and ʾ (hamza), as Bangla
     Quran teachers write it. Spaces are kept so word-by-word hints still line up. */
  const CONS = { b: 'ব', t: 'ত', th: 'ছ', j: 'জ', 'ḥ': 'হ', kh: 'খ', d: 'দ', dh: 'য', r: 'র', z: 'য', s: 'স', sh: 'শ', 'ṣ': 'স',
    'ḍ': 'দ্ব', 'ṭ': 'ত্ব', 'ẓ': 'য', gh: 'গ', f: 'ফ', q: 'ক্ব', k: 'ক', l: 'ল', m: 'ম', n: 'ন', h: 'হ', g: 'গ', v: 'ভ', p: 'প', c: 'ক', x: 'ক্স' };
  const DOUBLE_BASE = { 'ḍ': 'দ', 'ṭ': 'ত', q: 'ক', x: 'ক' };
  const VSIGN = { a: 'া', 'ā': 'া', i: 'ি', 'ī': 'ী', u: 'ু', 'ū': 'ূ', e: 'ে', o: 'ো', 'ō': 'ো' };
  const VFULL = { a: 'আ', 'ā': 'আ', i: 'ই', 'ī': 'ঈ', u: 'উ', 'ū': 'ঊ', e: 'এ', o: 'ও', 'ō': 'ও' };
  const isV = ch => !!ch && ch in VSIGN;
  const isGlottal = ch => !!ch && 'ʿʾ’\''.includes(ch);
  function bnWord(w) {
    const out = []; let i = 0, start = true, prevV = false;
    const diph = v => {                         // ay → াই, aw → াও (when no vowel follows)
      const n = w[i], n2 = w[i + 1];
      if ((v === 'a' || v === 'ā') && (n === 'y' || n === 'w') && !isV(n2) && n2 !== n) { out.push(n === 'y' ? 'ই' : 'ও'); i++; }
    };
    while (i < w.length) {
      const c = w[i];
      if (c === '-') { out.push('-'); i++; start = true; prevV = false; if (isGlottal(w[i])) i++; continue; }
      if (isGlottal(c)) { if (!start) out.push('\''); i++; start = true; prevV = false; continue; }
      if (isV(c)) { out.push(start ? VFULL[c] : VSIGN[c]); i++; start = false; prevV = true; diph(c); continue; }
      if (c === 'y' || c === 'w') {
        const n = w[i + 1];
        if (n === c) {                            // doubled: ʿarabiyya → আরাবিয়্যা
          out.push(c === 'y' ? 'য়্য' : 'ও'); i += 2; start = false; prevV = false;
          if (isV(w[i])) { out.push(VSIGN[w[i]]); i++; prevV = true; }
          continue;
        }
        if (isV(n)) {
          if (c === 'y') { out.push(prevV ? 'য়' : 'ইয়', VSIGN[n]); }
          else if ('iīuū'.includes(n)) out.push({ i: 'উই', 'ī': 'উঈ', u: 'উ', 'ū': 'ঊ' }[n]);
          else out.push('ওয়', VSIGN[n]);
          i += 2; start = false; prevV = true; diph(n); continue;
        }
        out.push(c === 'y' ? 'ই' : (prevV ? 'ও' : 'উ')); i++; start = false; prevV = true; continue;
      }
      if (w.slice(i, i + 3) === 'ngh') { out.push('ং'); i += 3; start = false; prevV = false; continue; }
      const two = w.slice(i, i + 2), key = /^(th|kh|dh|sh|gh)$/.test(two) ? two : c;
      if (CONS[key]) {
        const len = key.length;
        if (w.slice(i + len, i + 2 * len) === key) { const b = DOUBLE_BASE[key] || CONS[key]; out.push(b + '্' + b); i += 2 * len; }
        else { out.push(CONS[key]); i += len; }
        start = false; prevV = false; continue;
      }
      out.push(c === '.' ? '।' : c); i++;
      if (!/\d/.test(c)) start = true; prevV = false;
    }
    return out.join('');
  }
  function arRom2bn(src) {
    let s = String(src || '').normalize('NFC').toLowerCase()
      .replace(/aa/g, 'ā').replace(/ee/g, 'ī').replace(/oo/g, 'ū')
      .replace(/-([bdfhjklmnqrstwyzḍḥṣṭẓ])-/g, '$1-')                  // bi-s-sukkar → bis-sukkar
      .replace(/(\S)\s+([bdfhjklmnqrstwyzḍḥṣṭẓ])-(?=\S)/g, '$1$2 ');   // maʿa s-salāma → maʿas salāma
    return s.replace(/\{[^}]*\}|[^\s{}]+/g, w => w[0] === '{' ? w : bnWord(w));
  }
  /* Rough reverse, so typed Bangla-letter answers (শুকরান) match Latin ones (shukran). */
  const B2L = { 'ক্ব': 'q', 'ত্ব': 't', 'দ্ব': 'd', 'ক্স': 'x', 'ক': 'k', 'খ': 'kh', 'গ': 'g', 'ঘ': 'gh', 'ঙ': 'ng', 'চ': 'ch', 'ছ': 'th', 'জ': 'j', 'ঝ': 'jh', 'ঞ': 'n',
    'ট': 't', 'ঠ': 'th', 'ড': 'd', 'ড়': 'r', 'ঢ': 'dh', 'ঢ়': 'r', 'ণ': 'n', 'ত': 't', 'থ': 'th', 'দ': 'd', 'ধ': 'dh', 'ন': 'n', 'প': 'p', 'ফ': 'f', 'ব': 'b', 'ভ': 'bh',
    'ম': 'm', 'য': 'z', 'য়': 'y', 'র': 'r', 'ল': 'l', 'শ': 'sh', 'ষ': 'sh', 'স': 's', 'হ': 'h', 'ৎ': 't', 'ং': 'ng', 'ঃ': 'h', 'ঁ': '',
    'অ': 'a', 'আ': 'a', 'ই': 'i', 'ঈ': 'i', 'উ': 'u', 'ঊ': 'u', 'এ': 'e', 'ঐ': 'oi', 'ও': 'o', 'ঔ': 'ou', 'া': 'a', 'ি': 'i', 'ী': 'i', 'ু': 'u', 'ূ': 'u',
    'ে': 'e', 'ৈ': 'oi', 'ো': 'o', 'ৌ': 'ou', '্': '' };
  const latinize = s => String(s || '').normalize('NFC').replace(/ক্ব|ত্ব|দ্ব|ক্স|য়|ড়|ঢ়|[\u0980-\u09FF]/g, ch => B2L[ch] ?? ch);

  /* Arabic letters: Bangla sound + the name Bangla Quran classes use. */
  const AR_LETTER = { 'ا': 'আ (আলিফ)', 'ب': 'ব (বা)', 'ت': 'ত (তা)', 'ث': 'ছ (ছা)', 'ج': 'জ (জীম)', 'ح': 'হ (বড় হা)', 'خ': 'খ (খা)', 'د': 'দ (দাল)', 'ذ': 'য (যাল)',
    'ر': 'র (রা)', 'ز': 'য (যা)', 'س': 'স (সীন)', 'ش': 'শ (শীন)', 'ص': 'স (সোয়াদ)', 'ض': 'দ্ব (দোয়াদ)', 'ط': 'ত্ব (ত্বোয়া)', 'ظ': 'য (যোয়া)', 'ع': '\' (আইন)',
    'غ': 'গ (গাইন)', 'ف': 'ফ (ফা)', 'ق': 'ক্ব (ক্বাফ)', 'ك': 'ক (কাফ)', 'ل': 'ল (লাম)', 'م': 'ম (মীম)', 'ن': 'ন (নূন)', 'ه': 'হ (ছোট হা)', 'و': 'ওয়া / ঊ (ওয়াও)', 'ي': 'ইয়া / ঈ (ইয়া)' };

  const LANG_BN = { Arabic: 'আরবি', Korean: 'কোরিয়ান', Spanish: 'স্প্যানিশ', French: 'ফরাসি', German: 'জার্মান', Japanese: 'জাপানি', Chinese: 'চীনা', English: 'ইংরেজি', Bangla: 'বাংলা' };
  const CITY_BN = { Seoul: 'সিউল', 'Mexico City': 'মেক্সিকো সিটি', Paris: 'প্যারিস', Berlin: 'বার্লিন', Tokyo: 'টোকিও', Shanghai: 'সাংহাই', Cairo: 'কায়রো', London: 'লন্ডন', Madrid: 'মাদ্রিদ', Dhaka: 'ঢাকা' };
  const L = x => LANG_BN[x] || x;

  const I18N = window.I18N = { ui, BN, chosen, num, arRom2bn, latinize, t: s => s, AR_LETTER };
  I18N.set = code => { try { localStorage.setItem('gabboo.ui', code); } catch (e) { /* ignore */ } location.reload(); };

  /* ---------- Course data: meanings and pronunciation in Bangla ---------- */
  I18N.prepCourses = function (C) {
    if (!BN || !C || !C.ar || C.ar._bn) return;
    const c = C.ar, D = window.BN_AR || {}; c._bn = true;
    const tr = s => (typeof s === 'string' && D[s]) || s;
    const rom = s => (typeof s === 'string' ? arRom2bn(s) : s);
    const item = o => {
      if (!o || typeof o !== 'object') return;
      if (typeof o.en === 'string' && !('en0' in o)) { o.en0 = o.en; o.en = tr(o.en); if (o.en !== o.en0 && Array.isArray(o.alt)) o.alt = []; }
      if (typeof o.r === 'string' && !('r0' in o)) { o.r0 = o.r; o.r = rom(o.r); }
    };
    [...(c.sections || []), ...(c.letterSections || [])].forEach(s => { s.title = tr(s.title); s.blurb = tr(s.blurb); });
    const units = [...(c.units || []), ...(c.letterUnits || [])], seen = new Set();
    units.forEach(u => {
      if (seen.has(u)) return; seen.add(u);
      u.title = tr(u.title);
      (u.words || []).forEach(item); (u.sentences || []).forEach(item); (u.blanks || []).forEach(b => { item(b); if (b && b.why) b.why = tr(b.why); });
      (u.letters || u.items || []).forEach(l => { if (l && l.g && !('r0' in l)) { l.r0 = l.r; l.r = AR_LETTER[l.g] || rom(l.r); l.hint = tr(l.hint); } });
      (u.guide || []).forEach(g => { g.h = tr(g.h); g.p = tr(g.p); (g.ex || []).forEach(e => { if (e._bn) return; e._bn = 1; e[1] = rom(e[1]); e[2] = tr(e[2]); }); });
      if (Array.isArray(u.culture)) u.culture = u.culture.map(tr);
      if (u.story && !u.story._bn) {
        const st = u.story; st._bn = 1; st.title = tr(st.title);
        st.lines.forEach(l => { l[2] = rom(l[2]); l[3] = tr(l[3]); });
        st.qs.forEach(q => { q[0] = tr(q[0]); q[1] = q[1].map(tr); q[2] = tr(q[2]); });
      }
    });
    ((c.chat && c.chat.topics) || []).forEach(t => {
      t.title = tr(t.title); t.en = tr(t.en); t.level = tr(t.level); item(t.outro);
      (t.steps || []).forEach(s => { item(s.say); item(s.model); (s.chips || []).forEach(item); (s.words || []).forEach(item); });
    });
    c.typingTip = tr(c.typingTip);
  };
  /* Later data (defined after the courses in app.js). */
  I18N.prepLate = function (refs) {
    if (!BN) return;
    try {
      const ctx = refs && refs.SCENE_CTX && refs.SCENE_CTX.ar;
      if (ctx) for (const k in ctx) { const v = ctx[k]; if (v && v[2]) v[2] = SCENE_BN[v[2]] || v[2]; }
      /* The feelings question: how the lines sound, in Bangla letters. */
      if (refs.TONES && refs.TONES.ar) {
        const R = { 'bi-GAD': 'বিগাদ', 'ya sa-LAAM': 'ইয়া সালাম', 'kha-LAAS': 'খালাস', 'MAA-shi': 'মাশি', 'EH': 'এহ', 'EH da': 'এহ দা', 'il-HAM-du lil-LAAH': 'আলহামদুলিল্লাহ', 'ya KHA-bar': 'ইয়া খবার' };
        refs.TONES.ar.forEach(it => it.vars.forEach(v => { const m = /^(.*?)([.!?…]*)$/.exec(v.r); if (R[m[1]]) v.r = R[m[1]] + m[2].replace('.', '।'); }));
      }
      /* "Your next few hours": standard Arabic (not Egyptian), with harakat and Bangla. */
      if (refs.MOMENTS && refs.MOMENTS.ar) {
        const NP = (t, r, en, when) => ({ t, r, en, when });
        refs.MOMENTS.ar = {
          morning: [NP('صَبَاحُ الْخَيْرِ!', 'সাবাহুল খাইর!', 'শুভ সকাল!', 'আজ প্রথম যার সাথে দেখা হবে।'),
            NP('صَبَاحُ النُّورِ!', 'সাবাহুন নূর!', 'শুভ সকাল! (উত্তরে)', 'কেউ صباح الخير বললে।'),
            NP('هَلْ نِمْتَ جَيِّدًا؟', 'হাল নিমতা জাইয়িদান?', 'ভালো ঘুম হয়েছে?', 'নাশতার সময় পরিবারকে।'),
            NP('بِسْمِ اللّٰهِ', 'বিসমিল্লাহ', 'আল্লাহর নামে শুরু করছি', 'খাওয়া বা যেকোনো কাজ শুরুর আগে।'),
            NP('قَهْوَةٌ مِنْ فَضْلِكَ.', 'ক্বাহওয়াতুন মিন ফাদ্বলিক।', 'একটা কফি, দয়া করে।', 'ক্যাফেতে।')],
          midday: [NP('هَلْ تَغَدَّيْتَ؟', 'হাল তাগাদ্দাইতা?', 'দুপুরের খাবার খেয়েছেন?', 'দুপুর দুটোর দিকে খোঁজ নিতে।'),
            NP('مَاذَا نَأْكُلُ؟', 'মাযা না\'কুল?', 'কী খাব?', 'দুপুরের খাবারের চিরকালের প্রশ্ন।'),
            NP('أُرِيدُ هٰذَا.', 'উরীদু হাযা।', 'আমি এটা চাই।', 'মেনুতে আঙুল দিয়ে দেখিয়ে।'),
            NP('بِالْهَنَاءِ وَالشِّفَاءِ!', 'বিলহানা-ই ওয়াশশিফা!', 'তৃপ্তি করে খান!', 'খাবার এলে, যে খাচ্ছে তাকে।'),
            NP('الْحِسَابُ مِنْ فَضْلِكَ.', 'আল-হিসাবু মিন ফাদ্বলিক।', 'বিলটা দিন, দয়া করে।', 'খাওয়া শেষ, যাওয়ার আগে।')],
          evening: [NP('مَسَاءُ الْخَيْرِ!', 'মাসাউল খাইর!', 'শুভ সন্ধ্যা!', 'সন্ধ্যার পরে দোকানে বা বাসায় ঢুকে।'),
            NP('كَيْفَ كَانَ يَوْمُكَ؟', 'কাইফা কানা ইয়াওমুক?', 'আপনার দিন কেমন কাটল?', 'রাতের খাবারে পরিবারের সাথে।'),
            NP('أَنَا مُتْعَبٌ.', 'আনা মুত\'আব।', 'আমি ক্লান্ত।', 'নারী বলবেন: أَنَا مُتْعَبَةٌ (মুত\'আবাহ)।'),
            NP('الْحَمْدُ لِلّٰهِ', 'আলহামদুলিল্লাহ', 'সব প্রশংসা আল্লাহর', 'খাওয়ার পরে বা ভালো খবরে।'),
            NP('أَنَا ذَاهِبٌ إِلَى الْبَيْتِ.', 'আনা যাহিবুন ইলাল বাইত।', 'আমি বাসায় যাচ্ছি।', 'নারী বলবেন: ذَاهِبَةٌ (যাহিবাহ)।')],
          night: [NP('تُصْبِحُ عَلَى خَيْرٍ!', 'তুসবিহু আলা খাইর!', 'শুভ রাত্রি!', 'পুরুষকে। নারীকে: تُصْبِحِينَ عَلَى خَيْرٍ।'),
            NP('وَأَنْتَ مِنْ أَهْلِهِ.', 'ওয়া আনতা মিন আহলিহ।', 'আপনারও শুভ রাত্রি। (উত্তরে)', 'কেউ শুভ রাত্রি বললে।'),
            NP('أَرَاكَ غَدًا.', 'আরাকা গাদান।', 'কাল দেখা হবে।', 'রাতের আলাপ শেষে।'),
            NP('جَزَاكَ اللّٰهُ خَيْرًا', 'জাযাকাল্লাহু খাইরান', 'আল্লাহ আপনাকে উত্তম প্রতিদান দিন', 'কেউ উপকার করলে ধন্যবাদ জানাতে।'),
            NP('أَنَا جَائِعٌ.', 'আনা জা\'ইউন।', 'আমার খিদে পেয়েছে।', 'রাতে হালকা কিছু খাওয়ার সময়।')]
        };
      }
    } catch (e) { /* ignore */ }
  };
  const SCENE_BN = {
    'You run into Otto on the street.': 'রাস্তায় অটোর সাথে দেখা হলো।',
    'You walk into Grandpa Sheldon’s shop.': 'আপনি দাদা শেলডনের দোকানে ঢুকলেন।',
    'Sara hands you your tea.': 'সারা আপনার চা এগিয়ে দিলেন।',
    '“Sugar?” Yes, please.': '“চিনি দেব?” হ্যাঁ, দিন।',
    '“Do you need a bag?” You don’t.': '“ব্যাগ লাগবে?” আপনার লাগবে না।',
    '“How are you?” asks Otto.': 'অটো জিজ্ঞেস করল, “কেমন আছেন?”',
    'First day of class. Introduce yourself.': 'ক্লাসের প্রথম দিন। নিজের পরিচয় দিন।',
    'You’re leaving the shop.': 'আপনি দোকান থেকে বের হচ্ছেন।',
    'The teacher asks who’s new.': 'শিক্ষক জানতে চাইলেন কে নতুন।',
    'You meet your friend’s grandpa.': 'বন্ধুর দাদার সাথে দেখা হলো।',
    'You point at the book in front of you.': 'সামনের বইটার দিকে আঙুল দেখালেন।',
    'Otto shows you something very strange.': 'অটো আপনাকে খুব অদ্ভুত একটা জিনিস দেখাল।',
    'Ordering at the counter.': 'কাউন্টারে অর্ডার দিচ্ছেন।',
    'You hold up a lantern. No price tag.': 'আপনি একটা লণ্ঠন তুলে ধরলেন। দাম লেখা নেই।',
    '“500 pounds!” Way too much.': '“৫০০ পাউন্ড!” অনেক বেশি।',
    '“Only 10 pounds!” What a deal.': '“মাত্র ১০ পাউন্ড!” দারুণ সস্তা।',
    'Otto thanks you for the coffee.': 'অটো কফির জন্য আপনাকে ধন্যবাদ দিল।',
    'You’ve finished eating.': 'আপনার খাওয়া শেষ।',
    'You taste Grandpa Sheldon’s cooking.': 'দাদা শেলডনের রান্না চেখে দেখলেন।',
    '“Do you have a brother?”': '“আপনার কি ভাই আছে?”'
  };

  if (!BN) { I18N.firstRun = !chosen; return finishSetup(); }
  document.documentElement.lang = 'bn';

  /* ---------- Interface text ---------- */
  const UI = window.BN_UI || {};
  const cache = new Map();
  const T = s => translate(s);
  const P = [
    [/^Did you mean (.+)\? Tap again to keep your spelling\.$/, m => `আপনি কি ${m[1]} লিখতে চেয়েছিলেন? আপনার বানানই রাখতে আবার চাপ দিন।`],
    [/^You can do this one from memory! It comes back in (\d+) days\.$/, m => `এটা এখন মন থেকেই পারেন! ${num(m[1])} দিন পর আবার আসবে।`],
    [/^Hearing: (.*?)…?$/, m => `শুনছি: ${m[1]}`],
    [/^(.+) (\d+)%\. Tap the mic to try again\.$/, m => `${T(m[1])} ${num(m[2])}%। মাইকে চাপ দিয়ে আবার বলুন।`],
    [/^I (?:think I )?heard “(.*?)”(?:, dear)?\. (?:Try|Let’s try|We say|Let’s say) “(.*)”(?: \((.*)\))?\.?$/, m => `শুনলাম “${m[1]}”। বলুন “${m[2]}”${m[3] ? ` (${m[3]})` : ''}।`],
    [/^I heard “(.*?)” \((\d+)%\)\. Try (\d+)(?: of |\/)(\d+)$/, m => `শুনলাম “${m[1]}” (${num(m[2])}%)। চেষ্টা ${num(m[3])}/${num(m[4])}`],
    [/^I heard “(.*?)”\. Try once more!$/, m => `শুনলাম “${m[1]}”। আরেকবার বলুন!`],
    [/^(\d+)%\. Red parts need love\. Try (\d+)\/(\d+)$/, m => `${num(m[1])}%। লাল অংশগুলো আবার বলুন। চেষ্টা ${num(m[2])}/${num(m[3])}`],
    [/^(\d+)%\. Practise the red parts\.$/, m => `${num(m[1])}%। লাল অংশগুলো অনুশীলন করুন।`],
    [/^(\d+)%\. Listen and say it again tomorrow\.$/, m => `${num(m[1])}%। শুনুন, কাল আবার বলুন।`],
    [/^(\d+)% match$/, m => `${num(m[1])}% মিলেছে`],
    [/^(\d+)% match\. (.+)$/, m => `${num(m[1])}% মিলেছে। দারুণ!`],
    [/^(\d+)% after 3 tries\..*$/, m => `৩ বারে ${num(m[1])}%। ধীরে শুনে কাল আবার বলুন।`],
    [/^Send it again \((\d+)\)$/, m => `আবার পাঠান (${num(m[1])})`],
    [/^Reminder on at (.+)$/, m => `মনে করাব ${num(m[1])} টায়`],
    [/^Streak saved! (\d+) streak freezes? used\.$/, m => `ধারা বেঁচে গেছে! ${num(m[1])}টি রক্ষাকারী খরচ হলো।`],
    [/^Your (\d+)-day free trial has started!$/, m => `${num(m[1])} দিনের বিনামূল্যের ব্যবহার শুরু!`],
    [/^Translations will appear in (.+)\.$/, m => `অনুবাদ দেখাবে ${T(m[1])} ভাষায়।`],
    [/^(.+) added$/, m => `${m[1]} যোগ হয়েছে`],
    [/^(.+) is now your friend$/, m => `${m[1]} এখন আপনার বন্ধু`],
    [/^(\d+) of (\d+) · (\d+) right$/, m => `${num(m[2])}টির মধ্যে ${num(m[1])} · ${num(m[3])}টি ঠিক`],
    [/^(Start|Start test|Retake test|Start practice|Practice) \+(\d+) XP$/, m => `${m[1] === 'Start test' ? 'পরীক্ষা শুরু' : m[1] === 'Retake test' ? 'আবার পরীক্ষা' : m[1] === 'Start' ? 'শুরু করুন' : 'অনুশীলন'} +${num(m[2])} পয়েন্ট`],
    [/^Hi (.+)! Still waiting on this one:$/, m => `${m[1]}, এটার উত্তর এখনও বাকি:`],
    [/^Scene: (.+)\. Answer in (.+)\.$/, m => `${T(m[1])}। ${T(m[2])} ভাষায় উত্তর দিন।`],
    [/^Pick a scene to practise, like “(.+)”\.$/, m => `অনুশীলনের জন্য একটা বেছে নিন, যেমন “${T(m[1])}”।`],
    [/^(\d+)\/(\d+)$/, m => `${num(m[1])}/${num(m[2])}`],
    [/^(\d+)\/(\d+) in (\d+)s\. .*$/, m => `${num(m[3])} সেকেন্ডে ${num(m[1])}/${num(m[2])}`],
    [/^(\d+) in a row!?$/, m => `টানা ${num(m[1])}টি সঠিক!`],
    [/^(\d+) in a row! (.+)$/, m => `টানা ${num(m[1])}টি সঠিক! ${T(m[2])}`],
    [/^(\d+) in a row\? Suspicious\.$/, m => `টানা ${num(m[1])}টি সঠিক! শাবাশ!`],
    [/^(\d+) STRAIGHT! Unstoppable!$/, m => `টানা ${num(m[1])}টি! চালিয়ে যান!`],
    [/^(\d+) STRAIGHT!.*$/, m => `টানা ${num(m[1])}টি!`],
    [/^(\d+) straight[.!] ?(.*)$/, m => `টানা ${num(m[1])}টি সঠিক!${m[2] ? ' ' + T(m[2]) : ''}`],
    [/^(\d+) correct in sequence\..*$/, m => `টানা ${num(m[1])}টি সঠিক। চমৎকার!`],
    [/^Streak: (\d+)\..*$/, m => `টানা ${num(m[1])}টি সঠিক। খুব ভালো!`],
    [/^(\d+) right in 60 seconds!$/, m => `৬০ সেকেন্ডে ${num(m[1])}টি সঠিক!`],
    [/^Wow… (\d+)\. .*$/, m => `বাহ… টানা ${num(m[1])}টি!`],
    [/^Your (\d+)-in-a-row streak ended\. Start a new one!(.*)$/, m => `টানা ${num(m[1])}টি ঠিক উত্তরের পর ভুল হলো। আবার শুরু করুন!${m[2] ? ' ' + T(m[2].trim()) : ''}`],
    [/^(.+?) No heart lost this time\.$/, m => `${T(m[1])} এবার কোনো প্রাণ কমেনি।`],
    [/^Level (\d+) · ([\d,]+) XP$/, m => `লেভেল ${num(m[1])} · ${num(m[2])} পয়েন্ট`],
    [/^Level (\d+) · (\d+)-day streak$/, m => `লেভেল ${num(m[1])} · ${num(m[2])} দিন টানা`],
    [/^Level (\d+)!?$/, m => `লেভেল ${num(m[1])}`],
    [/^(\d+) \/ (\d+) XP$/, m => `${num(m[1])} / ${num(m[2])} পয়েন্ট`],
    [/^(\d+) of (\d+) XP today$/, m => `আজ ${num(m[1])}/${num(m[2])} পয়েন্ট`],
    [/^Nice work! \+(\d+) XP$/, m => `শাবাশ! +${num(m[1])} পয়েন্ট`],
    [/^\+?(\d+) XP$/, m => `${num(m[1])} পয়েন্ট`],
    [/^Earn (\d+) XP$/, m => `${num(m[1])} পয়েন্ট অর্জন করুন`],
    [/^Start · \+(\d+) XP$/, m => `শুরু করুন · +${num(m[1])} পয়েন্ট`],
    [/^(\d+) words? · (\d+) said out loud$/, m => `${num(m[1])}টি শব্দ · ${num(m[2])}টি মুখে বলা`],
    [/^(\d+) gems$/, m => `${num(m[1])} রত্ন`],
    [/^(\d+)-day streak!?$/, m => `${num(m[1])} দিন টানা`],
    [/^(\d+) day streak!?$/, m => `${num(m[1])} দিন টানা`],
    [/^(\d+)-day streak\. Keep it going!$/, m => `${num(m[1])} দিন টানা। চালিয়ে যান!`],
    [/^(\d+) hearts?$/, m => `${num(m[1])}টি প্রাণ`],
    [/^(\d+) of (\d+) hearts$/, m => `${num(m[2])}টির মধ্যে ${num(m[1])}টি প্রাণ`],
    [/^Refill(?: hearts)? · (\d+) gems(?: \(you have (\d+)\))?$/, m => `প্রাণ ভরুন · ${num(m[1])} রত্ন${m[2] ? ` (আপনার আছে ${num(m[2])})` : ''}`],
    [/^Buy a freeze · (\d+) gems$/, m => `একটি ছুটি-রক্ষা কিনুন · ${num(m[1])} রত্ন`],
    [/^Chapter (\d+)$/, m => `অধ্যায় ${num(m[1])}`],
    [/^Part (\d+)$/, m => `পর্ব ${num(m[1])}`],
    [/^Section (\d+)$/, m => `ভাগ ${num(m[1])}`],
    [/^Chapter (\d+): (.+) \((locked|current)\)$/, m => `অধ্যায় ${num(m[1])}: ${T(m[2])} (${m[3] === 'locked' ? 'বন্ধ' : 'চলছে'})`],
    [/^Chapter (\d+): (.+) · room unlocked$/, m => `অধ্যায় ${num(m[1])}: ${T(m[2])} · খুলে গেছে`],
    [/^(\d+) of (\d+) chapters$/, m => `${num(m[2])}টির মধ্যে ${num(m[1])}টি অধ্যায়`],
    [/^Your journey · Chapter (\d+)$/, m => `আপনার যাত্রা · অধ্যায় ${num(m[1])}`],
    [/^Your journey · Part (\d+), chapter (\d+)$/, m => `আপনার যাত্রা · পর্ব ${num(m[1])}, অধ্যায় ${num(m[2])}`],
    [/^How do you say “(.+)”\?$/, m => `“${T(m[1])}” কীভাবে বলবেন?`],
    [/^means “(.+)”$/, m => `মানে “${T(m[1])}”`],
    [/^Repeat after (.+)$/, m => `${T(m[1])} এর পরে বলুন`],
    [/^How does (.+) feel\?$/, m => `${T(m[1])} কেমন বোধ করছে?`],
    [/^What does (.+) mean\?$/, m => `${T(m[1])} আসলে কী বলতে চাইছে?`],
    [/^Write this in (.+)$/, m => `${L(m[1])} ভাষায় সাজান`],
    [/^Say this in (.+)$/, m => `${L(m[1])} ভাষায় বলুন`],
    [/^Here’s what people say in (.+) around now\.$/, m => `এই সময়ে ${L(m[1])} ভাষায় মানুষ যা বলে।`],
    [/^Escape the manor · (.+)$/, m => `${L(m[1])} শেখার পথ`],
    [/^Beginner · A0 → A1(?: \(Modern Standard Arabic\))? · (\d+) units( \+ letters)?$/, m => `শুরু থেকে · ${num(m[1])}টি অধ্যায়${m[2] ? ' + বর্ণমালা' : ''}`],
    [/^Quest complete: (.+) · \+(\d+) gems$/, m => `লক্ষ্য পূরণ: ${T(m[1])} · +${num(m[2])} রত্ন`],
    [/^Achievement: (.+)$/, m => `অর্জন: ${T(m[1])}`],
    [/^Level (\d+) reached$/, m => `লেভেল ${num(m[1])}-এ পৌঁছে গেছেন`],
    [/^Level (\d+)!$/, m => `লেভেল ${num(m[1])}!`],
    [/^Reply to (\S+)$/, m => `${T(m[1])}-কে উত্তর দিন`],
    [/^Get (\d+) in a row, (\d+) times$/, m => `${num(m[2])} বার টানা ${num(m[1])}টি সঠিক`],
    [/^Complete (\d+) lessons$/, m => `${num(m[1])}টি পাঠ শেষ করুন`],
    [/^Pass (\d+) speaking checks$/, m => `মুখে বলে ${num(m[1])}বার পাস করুন`],
    [/^Get (\d+) answers right$/, m => `${num(m[1])}টি সঠিক উত্তর দিন`],
    [/^Save (\d+) phrases to your Phrasebook$/, m => `ফ্রেজবুকে ${num(m[1])}টি বাক্য রাখুন`],
    [/^Reply to your tutor (\d+) times$/, m => `শিক্ষককে ${num(m[1])} বার উত্তর দিন`],
    [/^Scene (\d+) of (\d+)$/, m => `দৃশ্য ${num(m[1])}/${num(m[2])}`],
    [/^Line (\d+) of (\d+)…$/, m => `লাইন ${num(m[1])}/${num(m[2])}…`],
    [/^Next: (.+) at level (\d+)$/, m => `পরের পুরস্কার: লেভেল ${num(m[2])} এ ${T(m[1])}`],
    [/^Wearing the (.+)$/, m => `পরে আছে: ${T(m[1][0].toUpperCase() + m[1].slice(1))}`],
    [/^You just spoke (.+)!$/, m => `আপনি ${T(m[1])} বলে ফেললেন!`],
    [/^Grandpa Sheldon circles (.+) in this word\. It sounds like “(.*)”\. Which other word hides .+\?$/, m => `দাদা শেলডন এই শব্দের ${m[1]} অক্ষরে গোল দাগ দিলেন। এর উচ্চারণ “${m[2]}”। আর কোন শব্দে ${m[1]} আছে?`],
    [/^Good morning, (.+)\.$/, m => `শুভ সকাল, ${m[1]}।`],
    [/^Good afternoon, (.+)\.$/, m => `শুভ দুপুর, ${m[1]}।`],
    [/^Good evening, (.+)\.$/, m => `শুভ সন্ধ্যা, ${m[1]}।`],
    [/^Still up, (.+)\.$/, m => `এখনো জেগে আছেন, ${m[1]}?`],
    [/^Hi (.+)! Tap a phrase to hear it\.$/, m => `আসসালামু আলাইকুম, ${m[1]}! শুনতে যেকোনো বাক্যে চাপ দিন।`],
    [/^(.+) \(you\)$/, m => `${m[1]} (আপনি)`],
    [/^Close\. It’s “(.+)”\.$/, m => `প্রায় হয়েছে। সঠিক হলো “${m[1]}”।`],
    [/^Aww, it was “(.+)”\.$/, m => `সঠিক উত্তর ছিল “${m[1]}”।`],
    [/^Hmm\. The answer is “(.*)”\.$/, m => `সঠিক উত্তর: “${m[1]}”।`],
    [/^It should mean: “(.+)”$/, m => `এর মানে হওয়া উচিত: “${T(m[1])}”`],
    [/^Why are you learning (.+)\?$/, m => `আপনি কেন ${L(m[1])} শিখছেন?`],
    [/^Do you already know some (.+)\?$/, m => `আপনি কি আগে থেকে কিছু ${L(m[1])} জানেন?`],
    [/^Let’s go to (.+)$/, m => `চলুন ${CITY_BN[m[1]] || m[1]} যাই`],
    [/^(Arabic|Korean|Spanish|French|German|Japanese|Chinese|English) ·$/, m => `${L(m[1])} ·`],
    [/^(\d+) of (\d+) lines said · \+(\d+) XP$/, m => `${num(m[2])}টির মধ্যে ${num(m[1])}টি লাইন বলেছেন · +${num(m[3])} পয়েন্ট`],
    [/^Finish a unit to earn its stamp and unlock a culture card\. (\d+)\/(\d+) stamps across all languages\.$/, m => `একটি অধ্যায় শেষ করলে তার সিল পাবেন, সাথে একটি সংস্কৃতি কার্ড। সব ভাষা মিলিয়ে ${num(m[2])}টির মধ্যে ${num(m[1])}টি সিল।`],
    [/^Resets in (\d+)h (\d+)m$/, m => `${num(m[1])} ঘণ্টা ${num(m[2])} মিনিট পরে নতুন হবে`],
    [/^Protects your streak for one missed day\. You have (\d+) of 2\.$/, m => `একদিন না এলেও টানা শেখা ভাঙবে না। আপনার আছে ২টির মধ্যে ${num(m[1])}টি।`],
    [/^You have (\d+) of (\d+)\.$/, m => `আপনার আছে ${num(m[2])}টির মধ্যে ${num(m[1])}টি।`],
    [/^(\w+), (happy|think|cheer|star|love|oops|cry|peek|pout|laugh|giggle|proud|shocked|dizzy)$/, m => `${T(m[1])}, ${({ happy: 'খুশি', think: 'ভাবছে', cheer: 'উল্লাস', star: 'তারকা', love: 'ভালোবাসা', oops: 'ওহো', cry: 'কান্না', peek: 'উঁকি', pout: 'অভিমান', laugh: 'হাসি', giggle: 'খিলখিল', proud: 'গর্বিত', shocked: 'অবাক', dizzy: 'মাথা ঘোরা' })[m[2]]}`],
    [/^Not quite\. Try “(.*)”\.$/, m => `পুরোপুরি হয়নি। বলুন: “${m[1]}”।`],
    [/^(?:It’s okay\. I get nervous too\.|Not yet\. Let’s say|Nearly\. We say|One stitch is loose\. Try|Almost! Try|Try again\. It’s|Slowly…) ?(?:It’s )?“(.*)”\.$/, m => `সঠিক উত্তর: “${m[1]}”।`],
    [/^(?:Never mind, dear|Nearly|No|So close|Not yet|Not quite|Slowly…|No rush…|Again)[.!]? ?[Ii]t’s “(.*)”\.$/, m => `সঠিক উত্তর: “${m[1]}”।`],
    [/^Aw, pop! It’s “(.*)”\.$/, m => `সঠিক উত্তর: “${m[1]}”।`],
    [/^Argh! It was “(.*)”\.$/, m => `হলো না! সঠিক উত্তর: “${m[1]}”।`],
    [/^Wrong\. But brave\. It’s “(.*)”\.$/, m => `হয়নি, তবে ভালো চেষ্টা। সঠিক উত্তর: “${m[1]}”।`],
    [/^Mmm… it was “(.*)”\.$/, m => `হুম… সঠিক উত্তর: “${m[1]}”।`],
    [/^Eek! Not quite\. It’s “(.*)”\.$/, m => `পুরোপুরি হয়নি। সঠিক উত্তর: “${m[1]}”।`],
    [/^(\d+) in a row… I’m awake!$/, m => `টানা ${num(m[1])}টি… ঘুম ভেঙে গেল!`],
    [/^Chapter (\d+) · Mastered$/, m => `অধ্যায় ${num(m[1])} · আয়ত্ত হয়েছে`],
    [/^Catch (.+) out!$/, m => `${T(m[1])}-এর ভুল ধরুন!`],
    [/^Unit “(.+)” complete! New Passport stamp(?:: “(.+)”)?\. The next unit and the trophy test are unlocked\.$/, m => `“${m[1]}” অধ্যায় শেষ! নতুন পাসপোর্ট সিল${m[2] ? `: “${T(m[2])}”` : ''}। পরের অধ্যায় আর ট্রফি পরীক্ষা খুলে গেছে।`],
    [/^Meet the (.+) crew: (.+)$/, m => `${L(m[1])} দলের সাথে পরিচিত হোন: ${m[2].split(', ').map(T).join(', ')}`],
    [/^(.+) hides somewhere new in (\d+)h\.$/, m => `${m[1]} ${num(m[2])} ঘণ্টা পরে নতুন শব্দ নিয়ে আসবে।`],
    [/^New word: (.+) · (.+)$/, m => `নতুন শব্দ: ${m[1]} · ${T(m[2])}`],
    [/^I’m learning (.+) on GabBoo: (\d+)-day streak, level (\d+), (\d+) words\. Join me! (\S+)$/, m => `আমি GabBoo তে ${L(m[1])} শিখছি: ${num(m[2])} দিন টানা, লেভেল ${num(m[3])}, ${num(m[4])}টি শব্দ। আপনিও যোগ দিন! ${m[5]}`],
    [/^You’ve extended your streak today\. See you tomorrow! Best streak: (\d+) days?\.$/, m => `আজকের শেখা হয়ে গেছে। কাল আবার আসবেন! সবচেয়ে বেশি টানা: ${num(m[1])} দিন।`],
    [/^(\d+)s$/, m => `${num(m[1])} সে.`],
    [/^(\d+) min$/, m => `${num(m[1])} মিনিট`],
    [/^(\d\d):(\d\d) · (.+)$/, m => `${num(m[1])}:${num(m[2])} · ${T(m[3])}`],
    [/^(.+) (\d\d):(\d\d) · (morning|afternoon|evening|night) there$/, m => `${CITY_BN[m[1]] || m[1]} ${num(m[2])}:${num(m[3])} · সেখানে ${({ morning: 'সকাল', afternoon: 'দুপুর', evening: 'সন্ধ্যা', night: 'রাত' })[m[4]]}`],
    [/^Skip to Section (\d+)\?$/, m => `ভাগ ${num(m[1])} এ চলে যাবেন?`],
    [/^Section (\d+) unlocked$/, m => `ভাগ ${num(m[1])} খুলে গেছে`],
    [/^(\d+) days?$/, m => `${num(m[1])} দিন`],
    [/^per year · save (\d+)%$/, m => `প্রতি বছর · ${num(m[1])}% সাশ্রয়`],
    [/^(\d+) a day$/, m => `দিনে ${num(m[1])} বার`],
    [/^Talking to (.+)$/, m => `${m[1]} এর সাথে কথা`],
    [/^(.+): (\d+)% match$/, m => `${T(m[1])}: ${num(m[2])}% মিলেছে`],
    [/^(\d+)% match$/, m => `${num(m[1])}% মিলেছে`]
  ];
  function translate(s) {
    const key = String(s).replace(/\s+/g, ' ').trim();
    if (!key || !/[A-Za-z]/.test(key)) return s;
    let out = cache.get(key);
    if (out === undefined) {
      out = UI[key];
      if (out === undefined) { out = null; for (const [re, f] of P) { const m = key.match(re); if (m) { out = f(m); break; } } }
      cache.set(key, out);
    }
    if (out == null) return s;
    const lead = String(s).match(/^\s*/)[0], trail = String(s).match(/\s*$/)[0];
    return lead + out + trail;
  }
  I18N.t = translate;

  const SKIP_TAG = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'CODE', 'NOSCRIPT']);
  const foreign = el => { const l = el.getAttribute && el.getAttribute('lang'); return !!(l && !/^(en|bn)$/i.test(l)); };
  const skipEl = el => SKIP_TAG.has(el.tagName) || foreign(el) || (el.classList && el.classList.contains('script')) || el.hasAttribute('data-noi18n');
  const insideSkip = node => { for (let e = node.nodeType === 1 ? node : node.parentElement; e; e = e.parentElement) if (skipEl(e)) return true; return false; };
  const ATTRS = ['placeholder', 'aria-label', 'title'];
  function doText(n) { const v = n.nodeValue; if (!v || !/[A-Za-z]/.test(v)) return; const t = translate(v); if (t !== v) n.nodeValue = t; }
  function doAttrs(el) { for (const a of ATTRS) { const v = el.getAttribute(a); if (v && /[A-Za-z]/.test(v)) { const t = translate(v); if (t !== v) el.setAttribute(a, t); } } }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { if (!insideSkip(root)) doText(root); return; }
    if (root.nodeType !== 1 || insideSkip(root)) return;
    doAttrs(root);
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
      { acceptNode: n => n.nodeType === 1 && skipEl(n) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    let n; while ((n = tw.nextNode())) { if (n.nodeType === 3) doText(n); else doAttrs(n); }
  }
  I18N.apply = walk;
  const mo = new MutationObserver(list => {
    for (const m of list) {
      if (m.type === 'characterData') { if (!insideSkip(m.target)) doText(m.target); }
      else if (m.type === 'attributes') { if (!insideSkip(m.target)) doAttrs(m.target); }
      else m.addedNodes.forEach(walk);
    }
  });
  const start = () => { walk(document.body); mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS }); };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  let titleBusy = false;
  const fixTitle = () => { if (titleBusy) return; titleBusy = true; const t = translate(document.title); if (t !== document.title) document.title = t; titleBusy = false; };
  new MutationObserver(fixTitle).observe(document.querySelector('title') || document.head, { childList: true, characterData: true, subtree: true });

  I18N.firstRun = !chosen;
  finishSetup();

  /* ---------- First launch: which language should the app speak? ---------- */
  function finishSetup() {
    if (chosen) return;
    const show = () => {
      if (document.getElementById('ui-pick')) return;
      const d = document.createElement('div'); d.id = 'ui-pick'; d.setAttribute('data-noi18n', '');
      d.innerHTML = `<div class="uip-boo" aria-hidden="true"></div><div class="uip-card" role="dialog" aria-modal="true" aria-labelledby="uip-h">
        <h1 id="uip-h">অ্যাপটি কোন ভাষায় দেখবেন?<small>Which language should the app use?</small></h1>
        <button class="uip-btn" data-ui="bn"><b>বাংলা</b><small>সব নির্দেশনা বাংলায়</small></button>
        <button class="uip-btn" data-ui="en"><b>English</b><small>Instructions in English</small></button>
        <p class="uip-note">পরে "আমার পাতা" থেকে বদলাতে পারবেন · You can change this later in Me.</p></div>`;
      d.addEventListener('click', e => {
        const b = e.target.closest('[data-ui]'); if (!b) return;
        const code = b.dataset.ui;
        if (code === ui) { try { localStorage.setItem('gabboo.ui', code); } catch (x) { /* ignore */ } d.classList.add('out'); dispatchEvent(new Event('gabboo:language')); setTimeout(() => d.remove(), 320); }
        else { try { sessionStorage.removeItem('gabboo.alive'); } catch (x) { /* ignore */ } I18N.set(code); }   // a fresh start, so the opening plays in the new language too
      });
      document.body.appendChild(d);
      const pre = d.querySelector(`[data-ui="${ui}"]`); if (pre) pre.classList.add('pre');
    };
    if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
  }
})();
