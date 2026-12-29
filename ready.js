/* =====================================================================
   GabBoo · ready.js: "Get me ready", Lights Out and the dusk world.
     Goal        a real moment in your life (a trip, Umrah, a job abroad…).
                 It becomes six or seven things you will be able to DO.
     Lights Out  the proof: a conversation with no words on the screen.
                 You listen, understand, answer from memory. Every right
                 answer lights a window. Five of six = "I can do this".
     Ready %     counts only that. It fades a little if you never return,
                 because memory does too. Points and streaks don't move it.
     Dusk        the opening scene (moon, bats, lit houses) as the look of
                 the manor, the haunts and your page.
   Saved per language in LS().goal and LS().ready. Lights Out is always free
   and never costs a heart.
   ===================================================================== */
const Ready = (() => {
  const BN = () => !!(window.I18N && I18N.BN), T = (en, bn) => (BN() ? bn : en), N = x => (BN() ? I18N.num(x) : String(x)), FADE = 14 * DAY;
  /* chapter ids per course for each thing you can do */
  const MAP = {
    ko: { greet: 'u8', intro: 'u9', num: 'u11', cafe: 'u14', time: 'u15', health: 'u20', family: 'm1', work: 'm3', phone: 'd2' },
    ar: { greet: 'u3', intro: 'u4', num: 'u6', cafe: 'u8', time: 'u9', health: 'u14', family: 'u7', work: 'm3', phone: 'd2' },
    es: { greet: 'u1', intro: 'u2', num: 'u4', cafe: 'u7', time: 'u8', health: 'u13', family: 'm1', work: 'm3', phone: 'd2' },
    en: { greet: 'u1', intro: 'u2', num: 'u4', cafe: 'u5', time: 'u8', health: 'u7', family: 'u3', work: 'm3', phone: 'd1', air: 't1', way: 't2', grocery: 'u6', home: 'm1', money: null }
  }, REST = { greet: 'c1', intro: 'c2', num: 'c4', cafe: 'c5', time: 'e1', health: 'm4', family: 'm1', work: null, wifi: 'e4', phone: null };   // no chapter = no claim
  const SHARED = { air: 't1', money: 't2', way: 't3', people: 't4', food: 't5', hotel: 't6', grocery: 'e2', home: 'e3', wifi: 'e4', clothes: 'e5' };
  const CAN = {
    greet: ['I can greet people politely', 'আমি ভদ্রভাবে সালাম ও শুভেচ্ছা দিতে পারি'], intro: ['I can introduce myself', 'আমি নিজের পরিচয় দিতে পারি'], num: ['I can handle numbers and prices', 'আমি সংখ্যা ও দাম বুঝতে পারি'],
    cafe: ['I can order food and drinks', 'আমি খাবার ও পানীয় অর্ডার করতে পারি'], time: ['I can talk about days and times', 'আমি দিন ও সময়ের কথা বলতে পারি'], health: ['I can tell a doctor what’s wrong', 'আমি ডাক্তারকে সমস্যা বলতে পারি'],
    family: ['I can talk about my family', 'আমি পরিবারের কথা বলতে পারি'], work: ['I can talk about my work', 'আমি কাজের কথা বলতে পারি'], phone: ['I can manage a phone call', 'আমি ফোনে কথা চালাতে পারি'], air: ['I can get through the airport', 'আমি বিমানবন্দর পার হতে পারি'],
    money: ['I can change money', 'আমি টাকা বদলাতে পারি'], way: ['I can find my way', 'আমি পথ চিনে নিতে পারি'], people: ['I can start a conversation', 'আমি আলাপ শুরু করতে পারি'], food: ['I can say what I can’t eat', 'আমি কী খেতে পারি না তা বলতে পারি'],
    hotel: ['I can check in and ask for help', 'আমি হোটেলে উঠতে ও সাহায্য চাইতে পারি'], grocery: ['I can shop for food', 'আমি বাজার করতে পারি'], home: ['I can talk about things at home', 'আমি ঘরের জিনিসের কথা বলতে পারি'], wifi: ['I can sort out phone and Wi-Fi', 'আমি ফোন ও ওয়াইফাই ঠিক করতে পারি'], clothes: ['I can buy clothes', 'আমি কাপড় কিনতে পারি']
  };
  const I = {
    trip: '<path d="M8 20h32v18a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3z" fill="#F08A3C"/><path d="M17 20v-6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v6" fill="none" stroke="#7A3A0E" stroke-width="3"/><path d="M15 20v21M33 20v21" stroke="#7A3A0E" stroke-width="2.600"/>',
    umrah: '<path d="M10 16l14-5 14 5v24H10z" fill="#2A2433"/><path d="M10 21l14-4 14 4v5l-14-4-14 4z" fill="#F5B81F"/><path d="M27 40V30h6v10z" fill="#F5B81F"/>',
    work: '<path d="M9 28a15 15 0 0 1 30 0z" fill="#FFCB45" stroke="#8A5B00" stroke-width="2"/><path d="M20 14h8v14h-8z" fill="#F5B81F" stroke="#8A5B00" stroke-width="2"/><path d="M6 28h36v5H6z" fill="#E3A008" stroke="#8A5B00" stroke-width="2" stroke-linejoin="round"/>',
    family: '<path d="M24 40C10 31 8 23 11 17c3-5 10-5 13 1 3-6 10-6 13-1 3 6 1 14-13 23z" fill="#E5587A"/>',
    living: '<path d="M7 24L24 9l17 15v16H7z" fill="#7458B4"/><path d="M20 28h8v12h-8z" fill="#FFE29A"/><path d="M4 26L24 8l20 18" fill="none" stroke="#3B2F6B" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>'
  };
  const GOALS = {
    umrah: { only: 'ar', en: 'Umrah or Hajj', bn: 'উমরাহ বা হজ', list: ['greet', 'air', 'hotel', 'way', 'num', 'health', 'people'] },
    trip: { en: 'A trip', bn: 'ভ্রমণ', list: ['greet', 'air', 'money', 'way', 'cafe', 'hotel', 'clothes'] },
    work: { en: 'A job abroad', bn: 'বিদেশে কাজ', list: ['greet', 'intro', 'num', 'time', 'work', 'phone', 'health'] },
    family: { en: 'Talking with family', bn: 'পরিবারের সাথে কথা', list: ['greet', 'intro', 'family', 'home', 'cafe', 'health'] },
    living: { en: 'Living there', bn: 'সেখানে থাকা', list: ['greet', 'num', 'grocery', 'home', 'way', 'phone', 'health'] }
  };
  const WHY = { faith: 'umrah', travel: 'trip', work: 'work', people: 'family', culture: 'living', fun: 'trip' };
  const goalsFor = (code = course().code) => { const first = WHY[P().why]; return Object.keys(GOALS).filter(k => !GOALS[k].only || GOALS[k].only === code).sort((a, b) => (b === first) - (a === first)); };
  const unitOf = slot => { const c = course(), M = MAP[c.code] || REST, id = slot in M ? M[slot] : SHARED[slot]; return id ? findUnit(c.code + '-' + id) : null; };
  function moments() { const g = LS().goal, seen = new Set(); if (!g || !GOALS[g.id]) return []; return GOALS[g.id].list.concat('wifi', 'num', 'time', 'people', 'health').map(slot => ({ slot, u: unitOf(slot) })).filter(m => m.u && (m.u.sentences || []).length > 2 && !seen.has(m.u.id) && seen.add(m.u.id)).slice(0, GOALS[g.id].list.length).map(m => ({ ...m, ...state(m.u) })); }
  function state(u) { const scenes = Math.min(UNIT_LESSONS, unitProgress(P(), course().code, u.id)), r = (LS().ready || {})[u.id], pass = !!(r && r.ok), faded = pass && Date.now() - r.ok > FADE; return { scenes, pass, faded, val: pass ? (faded ? .8 : 1) : scenes / UNIT_LESSONS * .7 }; }
  const pct = ms => ms.length ? Math.round(ms.reduce((n, m) => n + m.val, 0) / ms.length * 100) : 0;
  const locked = m => m.scenes < UNIT_LESSONS && !m.pass && !Access.allows('season', m.u);
  /** The next step you can take now; a Premium chapter only when nothing else is left, and it says so. */
  function next(ms) { const m = ms.find(x => !x.pass && !locked(x)) || ms.find(x => x.faded) || ms.find(x => !x.pass); if (!m) return null; return { m, dark: m.pass || m.scenes >= UNIT_LESSONS, pay: locked(m) }; }
  const can = slot => T(...CAN[slot]);

  /* ---------- the dusk scene ---------- */
  let uid = 0;
  const HOUSES = [[8, 62, 58, 32, 3], [78, 92, 40, 6, 5], [178, 58, 62, 38, 3], [244, 108, 48, 16, 6]];
  const SLOTS = HOUSES.flatMap(([x, w, top, , cols]) => { const o = [], gap = w / cols; for (let y = top + 6; y < 106; y += 17) for (let k = 0; k < cols; k++) o.push([x + gap * k + gap / 2 - 4, y]); return o; });
  const PICKS = n => { const out = [], step = SLOTS.length / n; for (let i = 0; i < n; i++) out.push(SLOTS[Math.floor(i * step)]); return out; };
  const BAT = '<path d="M4 12Q12 3 20 11Q28 3 36 12" fill="none" stroke="#3B2F6B" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';   // a little bird, far away
  /** The street from the opening: moon, bats, and one window for each thing you have (or have not yet) done. */
  function dusk(lit, total) { const side = () => house(0, 0, 'side'); return `<div class="street" aria-hidden="true">${side()}${side()}${house(lit, total)}${side()}${side()}</div>`; }   // the side streets only show on wide screens
  function house(lit, total, cls = '') {
    const g = 'dk' + (++uid), W = total ? PICKS(Math.min(total, SLOTS.length)) : [];
    return `<svg class="dk ${cls}" viewBox="0 0 360 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A4A9C"/><stop offset="1" stop-color="#43366F"/></linearGradient></defs>${HOUSES.map(([x, w, top, roof]) => `<path d="M${x - 4} ${top}L${x + w / 2} ${roof}L${x + w + 4} ${top}V${top + 4}H${x + w}V121H${x}V${top + 4}H${x - 4}z" fill="url(#${g})" stroke="#3B2F6B" stroke-width="1.500" stroke-linejoin="round"/>`).join('')}${W.map(([x, y], i) => `<rect class="dw ${i < lit ? 'on' : ''}" x="${x}" y="${y}" width="8.500" height="11" rx="2"/>`).join('')}</svg>`;
  }
  const sky = '<i class="dk-moon"></i><i class="dk-stars"></i><svg class="dk-bat a" viewBox="0 0 40 16" aria-hidden="true">' + BAT + '</svg><svg class="dk-bat b" viewBox="0 0 40 16" aria-hidden="true">' + BAT + '</svg>';
  const head = (kicker, title, sub, lit, total, extra = '') => `<header class="dusk"><div class="dusk-sky">${sky}</div><div class="dusk-tx">${kicker ? `<small>${kicker}</small>` : ''}<h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}${extra}</div>${dusk(lit, total)}</header>`;

  /* ---------- Today: the goal card ---------- */
  const lantern = m => { const g = 'ln' + (++uid), f = Math.round(m.val * 100); return `<svg viewBox="0 0 40 54" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="1" x2="0" y2="0"><stop offset="${f}%" stop-color="${m.pass ? '#FFB52E' : '#F6A35C'}"/><stop offset="${f}%" stop-color="#EFE7DA"/></linearGradient></defs>${m.pass && !m.faded ? '<ellipse cx="20" cy="29" rx="19" ry="21" fill="#FFD36B" opacity=".35"/>' : ''}<path d="M20 2v8" stroke="#A08E78" stroke-width="2" stroke-linecap="round"/><path d="M14 10h12v4H14zM14 44h12v4H14z" fill="#8E4A1C"/><path d="M12 14h16q7 7 7 15t-7 15H12q-7-7-7-15t7-15z" fill="url(#${g})" stroke="#A4561F" stroke-width="2"/>${m.pass ? '<path d="M13 29l5 5 9-10" fill="none" stroke="#5E2E00" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/>' : '<path d="M20 14v30M13 15q-4 14 0 28M27 15q4 14 0 28" stroke="#A4561F" stroke-width="1.200" fill="none" opacity=".5"/>'}</svg>`; };
  /** No goal yet: one clear way straight into the next lesson. */
  function startNow() {
    const u = unitList(course(), 'main').find(x => (LS().path[x.id] || 0) < UNIT_LESSONS); if (!u) return '';
    const n = LS().path[u.id] || 0, fresh = !Object.values(LS().path).some(Boolean);
    return `<div class="rd-or"><span>${T('or', 'অথবা')}</span></div><button class="btn primary big" data-go="${u.id}:${n}:lesson">${fresh ? T('Start my first lesson', 'প্রথম পাঠ শুরু করুন') : T('Continue learning', 'শেখা চালিয়ে যান')}</button>`;
  }
  function card() {
    const g = LS().goal, c = course();
    if (!g || !GOALS[g.id]) return `<section class="card rd rd-ask"><h2>${T('What are you getting ready for?', 'আপনি কীসের জন্য তৈরি হচ্ছেন?')}</h2><p>${T('Pick one. Boo will plan the way there.', 'একটি বেছে নিন। বু পথটা সাজিয়ে দেবে।')}</p><div class="rd-goals">${goalsFor().map(k => `<button data-rd-goal="${k}"><svg viewBox="0 0 48 48" aria-hidden="true">${I[k]}</svg><b>${T(GOALS[k].en, GOALS[k].bn)}</b></button>`).join('')}</div>${startNow()}</section>`;
    const G = GOALS[g.id], ms = moments(), p = pct(ms), nx = next(ms), left = ms.reduce((n, m) => n + (m.pass ? (m.faded ? 1 : 0) : UNIT_LESSONS - m.scenes + 1), 0), days = g.date ? Math.ceil((new Date(g.date + 'T00:00').getTime() - Date.now()) / DAY) : null;
    const pace = days == null ? '' : days > 0 ? T(`${days} day${days > 1 ? 's' : ''} to go`, `আর ${N(days)} দিন`) + (left ? T(` · about ${Math.max(1, Math.ceil(left / days))} step${Math.ceil(left / days) > 1 ? 's' : ''} a day`, ` · দিনে প্রায় ${N(Math.max(1, Math.ceil(left / days)))}টি ধাপ`) : '') : T('The day is here. You’ve got this!', 'দিনটি এসে গেছে। আপনি পারবেন!');
    return `<section class="card rd"><div class="rd-top"><svg class="rd-ic" viewBox="0 0 48 48" aria-hidden="true">${I[g.id]}</svg><div><small>${T('Getting ready for', 'যার জন্য তৈরি হচ্ছেন')}</small><h2>${T(G.en, G.bn)}</h2></div><button class="rd-pct" data-rd="edit" aria-label="${T(`${p}% ready. Change goal`, `${N(p)}% তৈরি। লক্ষ্য বদলান`)}"><b>${N(p)}%</b><small>${T('ready', 'তৈরি')}</small></button></div>
      <div class="rd-row" style="--n:${ms.length}">${ms.map(m => `<button data-rd-m="${m.slot}" class="${nx && nx.m.slot === m.slot ? 'next' : ''}" aria-label="${esc(can(m.slot))}">${lantern(m)}</button>`).join('')}</div>
      ${nx ? `<div class="rd-next"><small>${nx.m.faded ? T('Getting rusty', 'একটু ঝালিয়ে নিন') : nx.dark ? T('Last step: Lights Out', 'শেষ ধাপ: বাতি নেভানো') : nx.pay ? T('Next · part of Premium', 'এরপর · প্রিমিয়ামের অংশ') : T(`Next · scene ${nx.m.scenes + 1} of ${UNIT_LESSONS}`, `এরপর · দৃশ্য ${N(nx.m.scenes + 1)}/${N(UNIT_LESSONS)}`)}</small><b>${can(nx.m.slot)}</b></div>${nx.pay ? `<button class="btn primary big" data-plans>${T('See Premium', 'প্রিমিয়াম দেখুন')}</button>` : nx.dark ? `<button class="btn primary big" data-rd-dark="${nx.m.u.id}">${T('Lights Out', 'বাতি নেভান')}</button>` : `<button class="btn primary big" data-go="${nx.m.u.id}:${nx.m.scenes}:lesson">${nx.m.scenes || p ? T('Continue', 'চালিয়ে যান') : T('Start', 'শুরু করুন')}</button>`}` : `<div class="rd-next"><b>${T('You’re ready. Go and use it!', 'আপনি তৈরি। এবার কাজে লাগান!')}</b></div><button class="btn primary big" data-rd="edit">${T('Choose the next goal', 'পরের লক্ষ্য বেছে নিন')}</button>`}
      ${pace ? `<p class="rd-pace">${pace}</p>` : ''}</section>`;
  }
  function edit(pick) {
    const g = LS().goal || {}, cur = pick || g.id || goalsFor()[0], iso = d => new Date(d - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10), now = Date.now();
    openSheet(`<div class="sheet-head"><h2>${T('What are you getting ready for?', 'আপনি কীসের জন্য তৈরি হচ্ছেন?')}</h2><button class="icon-btn" data-close aria-label="${T('Close', 'বন্ধ')}">${ICON.x}</button></div>
      <div class="rd-goals in-sheet" role="radiogroup">${goalsFor().map(k => `<button role="radio" aria-checked="${k === cur}" data-pick="${k}"><svg viewBox="0 0 48 48" aria-hidden="true">${I[k]}</svg><b>${T(GOALS[k].en, GOALS[k].bn)}</b></button>`).join('')}</div>
      <label class="rd-when"><b>${T('When is it?', 'কবে?')}</b><small>${T('Optional', 'না দিলেও চলবে')}</small><input class="input" type="date" id="rd-date" min="${iso(now + DAY)}" value="${esc(g.date || '')}"></label>
      <button class="btn primary big" id="rd-save">${T('Make my plan', 'আমার পরিকল্পনা তৈরি করুন')}</button>`);
    let sel = cur; $$('[data-pick]').forEach(b => b.onclick = () => { sel = b.dataset.pick; Sfx.tap(); $$('[data-pick]').forEach(x => x.setAttribute('aria-checked', x === b)); });
    $('#rd-save').onclick = () => { const d = $('#rd-date').value; LS().goal = { id: sel, date: d && d > iso(now) ? d : '', at: g.id === sel ? g.at : now }; Store.save(); closeSheet(); Sfx.complete(); Haptic.go(Haptic.P.streak); showTab('now'); };
  }
  const slotFor = u => Object.keys(CAN).find(s => unitOf(s) === u);
  const openMoment = slot => { const u = unitOf(slot); if (u) openUnit(u, can(slot)); };
  /** One chapter as a room: learn it, prove it in the dark, or show a line to someone. shut = its door is still locked. */
  function openUnit(u, title, shut) {
    const s = state(u), c = course(), S = (u.sentences || []).slice(0, 6), slot = slotFor(u); title = title || (slot ? can(slot) : esc(u.title));
    openSheet(`<div class="sheet-head"><div><small class="rd-k">${shut ? T('Still locked', 'এখনো বন্ধ') : esc(u.title)}</small><h2>${title}</h2></div><button class="icon-btn" data-close aria-label="${T('Close', 'বন্ধ')}">${ICON.x}</button></div>
      <div class="rd-steps"><div class="${s.scenes >= UNIT_LESSONS || s.pass ? 'ok' : ''}"><i>${s.scenes >= UNIT_LESSONS || s.pass ? ICON.check : N(1)}</i><b>${T('Learn it', 'শিখুন')}</b><small>${T(`${s.scenes} of ${UNIT_LESSONS} scenes`, `${N(s.scenes)}/${N(UNIT_LESSONS)} দৃশ্য`)}</small></div><div class="${s.pass ? 'ok' : ''}"><i>${s.pass ? ICON.check : N(2)}</i><b>${T('Lights Out', 'বাতি নেভানো')}</b><small>${s.pass ? (s.faded ? T('Worth a refresh', 'আবার ঝালিয়ে নিন') : T('You can do this', 'আপনি পারেন')) : T('No words to lean on', 'লেখা ছাড়াই')}</small></div></div>
      ${shut ? `<p class="note">${T('Finish the room before it, or pass Lights Out to open this one now.', 'আগের ঘরটি শেষ করুন, অথবা বাতি নেভানো পাশ করে এটি এখনই খুলুন।')}</p>` : ''}<div class="rd-btns">${shut ? '' : s.scenes < UNIT_LESSONS ? `<button class="btn primary" data-go="${u.id}:${s.scenes}:lesson">${T('Learn', 'শিখুন')}</button>` : `<button class="btn ghost" data-go="${u.id}:${UNIT_LESSONS - 1}:lesson">${T('Learn again', 'আবার শিখুন')}</button>`}<button class="btn ${!shut && s.scenes < UNIT_LESSONS ? 'ghost' : 'primary'}" data-rd-dark="${u.id}">${T('Lights Out', 'বাতি নেভান')}</button></div>
      <h3 class="rd-h3">${T('Show it to someone', 'কাউকে দেখান')}</h3><p class="note">${T('In a real moment, tap a line to fill the screen and play it loud. Works offline.', 'দরকারের সময় একটি লাইনে চাপ দিন: বড় করে দেখাবে ও জোরে বলবে। ইন্টারনেট ছাড়াও চলে।')}</p>
      <div class="rd-lines">${S.map((x, i) => `<button data-rd-show="${u.id}:${i}"><span class="script" ${attrs(c)}>${esc(x.t)}</span><small>${esc(cleanEn(x.en))}</small></button>`).join('')}</div>`);
  }
  function show(uidx) {
    const [id, i] = uidx.split(':'), u = findUnit(id), x = u && u.sentences[+i]; if (!x) return; const c = course(), el = document.createElement('div'); el.className = 'rd-show'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', x.t);
    el.innerHTML = `<button class="icon-btn" aria-label="${T('Close', 'বন্ধ')}">${ICON.x}</button><div><p class="script" ${attrs(c)} style="font-size:${x.t.length > 34 ? 38 : x.t.length > 18 ? 48 : 62}px">${esc(x.t)}</p><small>${esc(cleanEn(x.en))}</small></div><button class="btn primary big">${ICON.speaker}<span>${T('Play it', 'শোনান')}</span></button>`;
    document.body.append(el); Alive.bloom(el); const say = () => Voice.speak(x.t, c.tts, .8, P().mascot); say(); const [a, b] = [el.querySelector('.icon-btn'), el.querySelector('.btn')]; a.onclick = () => { Voice.stop(); el.remove(); }; b.onclick = say; a.focus({ preventScroll: true });
  }

  /* ---------- Lights Out ---------- */
  const Dark = {
    on: null,
    open(id) {
      const u = findUnit(id); if (!u || this.on || (u.sentences || []).length < 3) return; closeSheet(); Voice.stop();
      const S = Recent.shuffle(u.sentences), W = Recent.shuffle((u.words || []).filter(w => cleanEn(w.en).length > 1)), pool = S.concat(W), q = pool.slice(0, 6).map((x, i) => ({ x, kind: i % 2 ? 'say' : 'hear' }));
      const cast = typeof courseCast === 'function' ? courseCast().filter(k => k !== 'mandu') : [], who = cast[0] || P().mascot, c = course(), ear = Studio.on() || Voice.ranked(c.tts).length > 0;   // a phone with no voice for this language shows the words, at no cost
      const el = document.createElement('div'); el.id = 'dark'; el.className = 'dark'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', T('Lights Out', 'বাতি নেভানো')); document.body.append(el);
      this.on = { u, q, pool: u.sentences.concat(u.words || []), i: 0, good: 0, lit: [], who, el, ear, lock: false }; this.frame(); Alive.bloom(el); this.intro();
    },
    frame() { const o = this.on; o.el.innerHTML = `<div class="dusk-sky">${sky}</div><div class="dr-top"><button class="icon-btn" id="dr-x" aria-label="${T('Close', 'বন্ধ')}">${ICON.x}</button><b>${T('Lights Out', 'বাতি নেভানো')}</b><span id="dr-n"></span></div><div class="dr-boo"><div class="mascot" id="dr-boo"></div></div><div class="dr-body" id="dr-body"></div><div class="dr-street">${dusk(0, 6)}</div>`; $('#dr-x').onclick = () => this.close(); paintMascot($('#dr-boo'), o.who, 'happy', false); },
    lights() { const o = this.on; o.el.style.setProperty('--day', (o.good / 6).toFixed(2)); $$('.dw', o.el).forEach((w, i) => w.classList.toggle('on', !!o.lit[i])); },
    intro() { $('#dr-body').innerHTML = `<div class="dr-card"><h2>${T('Can you do it in the dark?', 'অন্ধকারেও পারবেন?')}</h2><p>${T('No words on the screen, just like real life. Listen, then answer. Each right answer lights a window.', 'পর্দায় কোনো লেখা নেই, ঠিক বাস্তবের মতো। শুনুন, তারপর উত্তর দিন। প্রতিটি সঠিক উত্তরে একটি জানালা জ্বলবে।')}</p></div><button class="btn primary big" id="dr-go">${T('Turn off the lights', 'বাতি নেভান')}</button>`; $('#dr-go').onclick = () => { this.on.el.classList.add('night'); Sfx.noise(0, .05, 1600, 2, .2); Sfx.sweep(500, 160, .02, .4, 'sine', .06); Haptic.go([20]); setTimeout(() => this.on && this.ask(), 520); }; },
    three(x, key) { const seen = new Set([key(x)]), out = [x]; const S = this.on.u.sentences, line = S.includes(x); for (const y of shuffle(this.on.pool.filter(y => S.includes(y) === line)).concat(shuffle(this.on.pool.slice()))) { if (out.length >= 3) break; const k = key(y); if (!k || seen.has(k)) continue; seen.add(k); out.push(y); } return shuffle(out); },
    ask() {
      const o = this.on; if (!o) return; if (o.i >= o.q.length) return this.end(); const { x, kind } = o.q[o.i], c = course(), en = y => cleanEn(y.en); o.lock = false; o.seen = false; $('#dr-n').textContent = `${N(o.i + 1)}/${N(o.q.length)}`; paintMascot($('#dr-boo'), o.who, 'happy', false);
      const body = $('#dr-body'), say = r => Voice.speak(x.t, c.tts, r || .9, o.who);
      if (kind === 'hear') {
        body.innerHTML = `<div class="dr-hear"><button class="dr-play" id="dr-play" aria-label="${T('Play again', 'আবার শুনুন')}">${ICON.speaker}<i></i><i></i></button><button class="speaker sm slow" id="dr-slow" aria-label="${T('Play slowly', 'ধীরে শুনুন')}">${ICON.turtle}</button></div><p class="dr-word script" id="dr-word" ${attrs(c)} ${o.ear ? 'hidden' : ''}>${esc(x.t)}</p><h2>${T('What did they mean?', 'কী বললেন?')}</h2><div class="dr-opts">${this.three(x, en).map(y => `<button data-ok="${y === x ? 1 : 0}">${esc(en(y))}</button>`).join('')}</div>${o.ear ? `<button class="dr-link" id="dr-peek">${T('Show me the words', 'লেখা দেখান')}</button>` : ''}`;
        $('#dr-play').onclick = () => say(); $('#dr-slow').onclick = () => say(.55); if ($('#dr-peek')) $('#dr-peek').onclick = e => { o.seen = true; $('#dr-word').hidden = false; e.currentTarget.remove(); }; setTimeout(() => this.on === o && say(), 260);
      } else {
        const mic = Mic.SR && !Mic.blocked && !o.quiet;
        body.innerHTML = `<h2>${T('Say it without help', 'সাহায্য ছাড়া বলুন')}</h2><p class="dr-need">${esc(en(x))}</p>${mic ? `<button class="mic-big" id="dr-mic" aria-label="${T('Say it', 'বলুন')}">${ICON.mic}</button><p class="dr-st" id="dr-st" role="status">${T('Tap and speak', 'চাপ দিয়ে বলুন')}</p><button class="dr-link" id="dr-tap">${T('I can’t talk right now', 'এখন কথা বলতে পারছি না')}</button>` : `<div class="dr-opts">${this.three(x, y => y.t).map(y => `<button class="script" ${attrs(c)} data-ok="${y === x ? 1 : 0}">${esc(y.t)}</button>`).join('')}</div>`}`;
        if (mic) { let tries = 0; $('#dr-tap').onclick = () => { Mic.stop(); o.quiet = true; this.ask(); }; $('#dr-mic').onclick = async () => { if (Mic.active) return Mic.stop(); const b = $('#dr-mic'), st = $('#dr-st'), at = o.i; b.classList.add('on'); st.textContent = T('Listening…', 'শুনছি…'); try { const alts = await listenOnce(c.stt, { target: x.t, onInterim: t => { st.textContent = t + '…'; } }); if (this.on !== o || o.i !== at || o.lock) return; b.classList.remove('on'); const r = pronScore(x.t, alts || []); if (r.ok || r.pct >= 60) return this.mark(true); if (++tries >= 2) return this.mark(false); Sfx.soft(); paintMascot($('#dr-boo'), o.who, 'think', false); st.textContent = T('Almost. One more try.', 'প্রায় হয়েছে। আরেকবার বলুন।'); } catch (code) { if (this.on !== o || o.i !== at) return; b.classList.remove('on'); if (Mic.blocked) { o.quiet = true; return this.ask(); } st.textContent = code === 'no-speech' ? T('I didn’t hear you. Tap and try again.', 'শুনতে পাইনি। আবার চাপ দিয়ে বলুন।') : T('The microphone isn’t working. Tap below to answer without it.', 'মাইক কাজ করছে না। নিচে চাপ দিয়ে উত্তর দিন।'); } }; }
      }
      $$('.dr-opts button', body).forEach(b => b.onclick = () => { if (o.lock) return; const ok = b.dataset.ok === '1'; b.classList.add(ok ? 'yes' : 'no'); $('.dr-opts [data-ok="1"]', body).classList.add('yes'); this.mark(ok); });
    },
    mark(ok) {
      const o = this.on; if (!o || o.lock) return; o.lock = true; const { x, kind } = o.q[o.i], c = course(), lit = ok && !o.seen; o.lit[o.i] = lit; if (lit) o.good++;
      if (lit) { Sfx.lamp(o.good - 1); Haptic.go(Haptic.P.r2); } else { Sfx.soft(); Haptic.go(Haptic.P.soft); } React.play($('#dr-boo'), o.who, lit ? (o.good >= 4 ? 'star' : 'cheer') : ok ? 'happy' : 'oops'); this.lights();
      $('#dr-peek')?.remove(); $('#dr-tap')?.remove(); $('#dr-mic')?.remove(); $('#dr-st')?.remove(); const w = $('#dr-word'); if (w) w.hidden = false;
      $('#dr-body').insertAdjacentHTML('beforeend', `<div class="dr-after" role="status">${kind === 'say' && !$('.dr-opts') ? `<p class="script" ${attrs(c)}>${esc(x.t)}</p>` : ''}<button class="btn primary big" id="dr-next">${T('Next', 'পরেরটি')}</button></div>`); if (kind === 'say') setTimeout(() => this.on === o && Voice.speak(x.t, c.tts, .9, o.who), 500);
      const at = o.i; $('#dr-next').onclick = () => { if (this.on === o && o.i === at) { Voice.stop(); o.i++; this.ask(); } };
    },
    end() {
      const o = this.on, ok = o.good >= 5, R_ = (LS().ready ||= {}), r = (R_[o.u.id] ||= {}), first = ok && !r.ok, slot = Object.keys(CAN).find(s => unitOf(s) === o.u); r.best = Math.max(r.best || 0, o.good); r.at = Date.now(); if (ok) { r.ok = Date.now(); const path = LS().path; if ((path[o.u.id] || 0) < UNIT_LESSONS) path[o.u.id] = UNIT_LESSONS; }   /* proved it: the room is yours */ award(4 + o.good * 2 + (ok ? 6 : 0)); if (first) P().gems += 10; Store.save(); o.done = true;
      $('#dr-n').textContent = ''; if (ok) { o.el.classList.remove('night'); o.el.style.setProperty('--day', 1); $$('.dw', o.el).forEach((w, i) => setTimeout(() => w.classList.add('on'), i * 90)); }
      $('#dr-body').innerHTML = `<div class="dr-card"><small>${T(`${o.good} of 6 windows`, `৬টির মধ্যে ${N(o.good)}টি জানালা`)}</small><h2>${ok ? (slot ? can(slot) : esc(o.u.title)) : T('Nearly there', 'প্রায় হয়ে গেছে')}</h2><p>${ok ? (first ? T('You did it with no help. +10 gems', 'কোনো সাহায্য ছাড়াই পেরেছেন। +১০ রত্ন') : T('Still sharp. Well done.', 'এখনো মনে আছে। দারুণ।')) : T('Light five windows to pass. Try again whenever you like.', 'পাঁচটি জানালা জ্বললেই হবে। যখন খুশি আবার চেষ্টা করুন।')}</p></div><div class="dr-end"><button class="btn primary big" id="dr-ok">${ok ? T('Continue', 'এগিয়ে যান') : T('Try again', 'আবার চেষ্টা')}</button>${ok ? '' : `<button class="btn ghost big" id="dr-later">${T('Later', 'পরে')}</button>`}</div>`;
      React.play($('#dr-boo'), o.who, ok ? 'love' : 'proud'); if (ok) { Sfx.level(); Haptic.go(Haptic.P.win); confetti(); } else Sfx.pop();
      $('#dr-ok').onclick = () => { const id = o.u.id; this.close(); if (!ok) this.open(id); }; if ($('#dr-later')) $('#dr-later').onclick = () => this.close();
    },
    close() { const o = this.on; if (!o) return; this.on = null; o.el.style.pointerEvents = 'none'; Voice.stop(); Mic.stop();   /* fading out: no more taps */ const f = Alive.calm() ? null : o.el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' }); if (f) f.onfinish = () => o.el.remove(); else o.el.remove(); renderChrome(); showTab(UI.tab); }
  };

  document.addEventListener('click', e => {
    const q = s => e.target.closest && e.target.closest(s), g = q('[data-rd-goal]'), m = q('[data-rd-m]'), d = q('[data-rd-dark]'), s = q('[data-rd-show]');
    if (g) { Sfx.tap(); edit(g.dataset.rdGoal); } else if (q('[data-rd="edit"]')) edit(); else if (m) { Sfx.tap(); openMoment(m.dataset.rdM); } else if (d) Dark.open(d.dataset.rdDark); else if (s) show(s.dataset.rdShow);
  });
  document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; const s = $('.rd-show'); if (s) { Voice.stop(); s.remove(); } else if (Dark.on) Dark.close(); });
  return { T, N, card, edit, openMoment, openUnit, moments, pct, next, state, can, unitOf, dusk, head, sky, Dark, GOALS, CAN, MAP };
})();

/* ---------- where it shows ---------- */
{
  const { T, N } = Ready;
  const _now = renderNow; renderNow = function () { const out = _now.apply(this, arguments), t = $('#tab-now'), s = t && $('.sky', t); if (!s || !P()) return out; $$('.journey-card:not(.quran-card)', t).forEach(x => x.remove()); s.insertAdjacentHTML('afterend', Ready.card() + talkCard()); const m = $('[data-dt-m]', t); if (m) paintMascot(m, m.dataset.dtM, 'happy', true); return out; };
  /* Today's talk: one short conversation a day, a new one or one that is ready to come back. */
  function talkCard() {
    const S = Talk.scenes(); if (!S.length) return ''; const x = Talk.today(), done = LS().talkDay === dayKey() && !(x && x.back), held = Talk.held(), n = x && x.t.steps.length;
    return `<section class="card dt"><div class="dt-top"><div class="mascot" data-dt-m="${x ? Talk.who(x.t) : 'mandu'}"></div><div><small>${done ? T('Today’s talk is done', 'আজকের কথা শেষ') : x && x.back ? T('Today’s talk · from memory', 'আজকের কথা · মন থেকে') : T(`Today’s talk · ${n} lines`, `আজকের কথা · ${N(n)}টি লাইন`)}</small><h2>${done ? T('See you tomorrow!', 'কাল আবার দেখা হবে!') : esc(x ? x.t.title : T('You know them all!', 'সব কথাই পারেন!'))}</h2></div></div>
      <div class="dt-bar" role="img" aria-label="${T(`${held} of ${S.length} conversations from memory`, `${N(S.length)}টির মধ্যে ${N(held)}টি কথোপকথন মন থেকে`)}"><i style="width:${Math.round(held / S.length * 100)}%"></i></div><p>${T(`${held} of ${S.length} conversations from memory`, `${N(S.length)}টির মধ্যে ${N(held)}টি কথোপকথন মন থেকে পারেন`)}</p>
      ${x ? `<button class="btn ${done ? 'ghost' : 'primary'} big" data-dt="${x.t.id}">${done ? T('One more', 'আরেকটি') : T('Start talking', 'কথা শুরু করুন')}</button>` : ''}</section>`;
  }
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-dt]'); if (b) { Sfx.tap(); showTab('chat'); Talk.open(b.dataset.dt); } });
  const _learn = renderLearn; renderLearn = function () { const out = _learn.apply(this, arguments), h = $('#tab-learn .journey-head'); if (!h || !P()) return out; const c = course(), us = unitList(c, 'main'), done = us.filter(u => unitProgress(P(), c.code, u.id) >= UNIT_LESSONS).length; h.outerHTML = Ready.head('', T('The Manor', 'বু-এর বাড়ি'), T(`${done} of ${us.length} rooms lit. Finish one to light the next.`, `${N(us.length)}টির মধ্যে ${N(done)}টি ঘরে আলো জ্বলছে। একটি শেষ করলেই পরেরটি জ্বলবে।`), done, us.length); return out; };
  /* Haunts: a street where every scene you finish keeps its light on. */
  { const _nx = Talk.next; Talk.next = function () { const t = this.cur && this.cur.t, out = _nx.apply(this, arguments); if (t && this.cur && this.cur.done) { (LS().scenes ||= {})[t.id] = Date.now(); Store.save(); } return out; }; }
  const LAMP = on => `<svg class="tk-lamp" viewBox="0 0 34 38" aria-hidden="true"><path d="M3 17L17 4l14 13v18H3z" fill="${on ? '#5A4A9C' : '#D9D1E6'}"/><path d="M1 18L17 3l16 15" fill="none" stroke="${on ? '#3B2F6B' : '#B9AFCB'}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="11.500" y="18" width="11" height="12" rx="2.500" fill="${on ? '#FFD66B' : '#F4F0FA'}"/></svg>`;
  const _rt = renderTalk; renderTalk = function () {
    const out = _rt.apply(this, arguments), root = $('#tab-chat'), h = root && $('.tk > .tk-h', root); if (!h || Talk.cur) return out; const S = Talk.scenes(), did = LS().scenes || {}, n = S.filter(t => did[t.id]).length;
    h.nextElementSibling?.remove(); h.outerHTML = Ready.head('', T('Haunts', 'কথোপকথন'), T('Real situations. Boo plays the other person.', 'বাস্তব পরিস্থিতি। বু অন্য মানুষটি সাজবে।'), n, S.length);
    $$('[data-tk-open]', root).forEach(b => { const g = $('.tk-go', b); if (g) g.innerHTML = LAMP(!!did[b.dataset.tkOpen]); }); return out;
  };
  renderChat = renderTalk;
  /* Me: the dusk behind your Boo, and the only list that matters. */
  const _me = renderProfile; renderProfile = function () {
    const out = _me.apply(this, arguments), h = $('#tab-profile .me-hero'); if (!h) return out; const r = LS().ready || {}, slots = Object.keys(Ready.CAN).filter((s, i, a) => { const u = Ready.unitOf(s); return u && r[u.id] && r[u.id].ok && a.findIndex(x => Ready.unitOf(x) === u) === i; });
    h.classList.add('dusky'); h.insertAdjacentHTML('afterbegin', `<div class="dusk-sky">${Ready.sky}</div>`); h.insertAdjacentHTML('beforeend', Ready.dusk(slots.length, 14));
    const next = Ready.next(Ready.moments());
    h.insertAdjacentHTML('afterend', `<section class="me-sec cando"><h2>${T('What I can really do', 'আমি সত্যিই যা পারি')}</h2>${slots.length ? `<ul>${slots.map(s => { const u = Ready.unitOf(s), old = Ready.state(u).faded; return `<li class="${old ? 'old' : ''}"><i>${ICON.check}</i><span><b>${Ready.can(s)}</b><small>${old ? T('Worth a refresh', 'আবার ঝালিয়ে নিন') : new Date(r[u.id].ok).toLocaleDateString(T('en-GB', 'bn-BD'), { day: 'numeric', month: 'long' })}</small></span><button class="btn ghost sm" data-rd-dark="${u.id}">${T('Again', 'আবার')}</button></li>`; }).join('')}</ul>` : `<p class="note">${T('Pass Lights Out and it’s written here, in plain words. No points, just proof.', 'বাতি নেভানো পাশ করলে এখানে সহজ কথায় লেখা থাকবে। পয়েন্ট নয়, প্রমাণ।')}</p>${next && !next.pay ? `<button class="btn primary" data-rd-dark="${next.m.u.id}">${T('Try Lights Out', 'বাতি নেভানো চেষ্টা করুন')}</button>` : ''}`}</section>`); return out;
  };
}
renderChrome();
