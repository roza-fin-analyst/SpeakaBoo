/* =====================================================================
   GabBoo · the League tab: weekly leagues, seasons and the Boo Cup.
     League  12 racers, Monday to Sunday (UTC). Points are the XP you earn
             anywhere in the app. Top 4 move up, bottom 3 move down.
     Season  the six seasons of Bangladesh, about two months each. Ten
             levels of rewards and a medal to keep.
     Cup     three knockout races a week (race.js) and a trophy.
   Who you race: with cloud accounts on, and only after you tap Join, real
   learners share a group through Firestore. Empty places are taken by Boo's
   friends, always labelled "Boo crew", so nobody is ever a fake person.
   Everything is kept in P().league and travels with the account.
   ===================================================================== */
const League = (() => {
  const BN = () => !!(window.I18N && I18N.BN), T = (en, bn) => (BN() ? bn : en), N = x => (BN() ? I18N.num(x) : String(x)), nameOf = k => { const n = (MASCOTS[k] || {}).name || k; return BN() ? I18N.t(n) : n; };
  const WEEK = 7 * DAY, W0 = 4 * DAY, SIZE = 12, UP = 4, DOWN = 3;
  const weekOf = (t = Date.now()) => Math.floor((t - W0) / WEEK), endOf = w => W0 + (w + 1) * WEEK;
  const ord = n => BN() ? N(n) + ({ 1: 'ম', 2: 'য়', 3: 'য়', 4: 'র্থ', 5: 'ম', 6: 'ষ্ঠ', 7: 'ম', 8: 'ম', 9: 'ম', 10: 'ম' }[n] || 'তম') : n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');
  const left = ms => { const h = Math.max(0, Math.floor(ms / 36e5)), d = Math.floor(h / 24); return d > 7 ? T(`${d} days`, `${N(d)} দিন`) : d ? T(`${d} day${d > 1 ? 's' : ''} ${h % 24} h`, `${N(d)} দিন ${N(h % 24)} ঘণ্টা`) : h ? T(`${h} hour${h > 1 ? 's' : ''}`, `${N(h)} ঘণ্টা`) : T(`${Math.max(1, Math.ceil(ms / 6e4))} min`, `${N(Math.max(1, Math.ceil(ms / 6e4)))} মিনিট`); };

  /* ---------- the six leagues ---------- */
  const TIERS = [
    { id: 'candle', en: 'Candle', bn: 'মোমবাতি', a: '#FFC98A', b: '#C9702B', d: '#8A4513', top: 240, ic: '<path d="M27 34h10v17H27z" fill="#FFF6E3" stroke="#8A4513" stroke-width="2"/><path d="M32 13c5 6 7 9 7 13a7 7 0 0 1-14 0c0-4 2-7 7-13z" fill="#FFE27A" stroke="#C24C07" stroke-width="2"/>' },
    { id: 'lantern', en: 'Lantern', bn: 'লণ্ঠন', a: '#FF9E8A', b: '#D3413A', d: '#8E1F24', top: 360, ic: '<path d="M26 17h12l5 6v16l-5 6H26l-5-6V23z" fill="#FFD36B" stroke="#8E1F24" stroke-width="2.200" stroke-linejoin="round"/><path d="M32 17v28M26.500 17.500v27M37.500 17.500v27" stroke="#C9622B" stroke-width="1.600"/><path d="M28 13h8v4h-8zM28 45h8v4h-8z" fill="#8E1F24"/>' },
    { id: 'moon', en: 'Moon', bn: 'চাঁদ', a: '#DCE6F5', b: '#8398BF', d: '#46587E', top: 520, ic: '<path d="M39 15a17 17 0 1 0 8 25A15 15 0 0 1 39 15z" fill="#FFF8DC" stroke="#46587E" stroke-width="2.200" stroke-linejoin="round"/><circle cx="27" cy="34" r="2.200" fill="#E3D9B0"/><circle cx="33" cy="41" r="1.600" fill="#E3D9B0"/>' },
    { id: 'comet', en: 'Comet', bn: 'ধূমকেতু', a: '#9BE8E0', b: '#2A9D94', d: '#125E5A', top: 720, ic: '<path d="M14 18q14 3 21 11l-5 6Q22 26 14 18zM19 14q13 5 19 13" fill="#E9FFFB" stroke="#125E5A" stroke-width="1.800" stroke-linejoin="round"/><circle cx="39" cy="37" r="9.500" fill="#FFE27A" stroke="#125E5A" stroke-width="2.200"/>' },
    { id: 'star', en: 'Star', bn: 'তারা', a: '#FFE89A', b: '#E3A008', d: '#8A5B00', top: 950, ic: '<path d="M32 12l6 12.500 13.500 1.800-9.900 9.400 2.500 13.500L32 42.700l-12.100 6.500 2.500-13.500-9.900-9.400L26 24.500z" fill="#FFFBEA" stroke="#8A5B00" stroke-width="2.200" stroke-linejoin="round"/>' },
    { id: 'aurora', en: 'Aurora', bn: 'অরোরা', a: '#C9A7FF', b: '#6C46D2', d: '#3B2288', top: 1250, ic: '<path d="M13 42q3-24 9-25t6 14 7-17 7 16 9-9v21z" fill="#8FF3C4" opacity=".95"/><path d="M13 46q5-16 11-16t7 7 8-10 12 9v10z" fill="#F7B6FF" opacity=".9"/><path d="M12 47q20-6 40 0" stroke="#fff" stroke-width="2.400" fill="none" stroke-linecap="round"/>' }
  ];
  let uid = 0;
  const badge = (t, lock) => { const x = TIERS[t], g = 'lg' + (++uid); return `<svg viewBox="0 0 64 68" aria-hidden="true"><defs><linearGradient id="${g}" x1=".2" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="${lock ? '#EDE7DC' : x.a}"/><stop offset="1" stop-color="${lock ? '#D5CCBD' : x.b}"/></linearGradient></defs><path d="M32 3C40 8 50 9.500 59 9v23c0 16-11 27-27 33C16 59 5 48 5 32V9c9 .5 19-1 27-6z" fill="url(#${g})" stroke="${lock ? '#B9AE9C' : x.d}" stroke-width="3" stroke-linejoin="round"/><path d="M32 8.500c7 4 15 5.500 22.500 5.300" stroke="#fff" stroke-width="2.200" fill="none" opacity=".55" stroke-linecap="round"/>${lock ? '<path d="M25 32v-5a7 7 0 0 1 14 0v5" fill="none" stroke="#9A8E7B" stroke-width="3.200"/><rect x="21" y="31" width="22" height="16" rx="4" fill="#9A8E7B"/>' : x.ic}</svg>`; };
  const CUP = (off) => { const g = 'cu' + (++uid); return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" x2="1"><stop offset="0" stop-color="${off ? '#EDE7DC' : '#FFE79A'}"/><stop offset=".55" stop-color="${off ? '#DDD4C5' : '#F5B81F'}"/><stop offset="1" stop-color="${off ? '#C9BEAC' : '#C98500'}"/></linearGradient></defs><path d="M17 14H7c0 12 5 18 13 19M47 14h10c0 12-5 18-13 19" fill="none" stroke="${off ? '#C9BEAC' : '#C98500'}" stroke-width="4" stroke-linecap="round"/><path d="M15 8h34v13c0 13-7 21-17 21S15 34 15 21z" fill="url(#${g})" stroke="${off ? '#B9AE9C' : '#8A5B00'}" stroke-width="2.400" stroke-linejoin="round"/><path d="M29 42h6v7h-6z" fill="${off ? '#C9BEAC' : '#C98500'}"/><path d="M20 49h24v7H20z" fill="${off ? '#B9AE9C' : '#7A4E1E'}"/><path d="M21 13v9c0 6 2 10 4 12" stroke="#fff" stroke-width="3" opacity=".6" fill="none" stroke-linecap="round"/><path d="M32 15l2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900-4.300-4.100 5.900-.8z" fill="#fff" opacity=".85"/></svg>`; };

  /* ---------- the six seasons (dates follow the Bangla calendar used in Bangladesh) ---------- */
  const S_ = [
    { id: 'spring', en: 'Spring', bn: 'বসন্ত', m: 1, d: 14, sky: ['#FFD9C2', '#FFF1E2'], a: '#E5484D', art: '<path d="M0 118q90-22 180-8t180-6v36H0z" fill="#9CC871"/><path d="M262 118q4-34-2-54M260 84q-20-8-30-22M261 74q16-8 30-20" stroke="#7A4A2B" stroke-width="7" fill="none" stroke-linecap="round"/><g fill="#E5383B"><circle cx="228" cy="52" r="17"/><circle cx="250" cy="40" r="20"/><circle cx="276" cy="38" r="19"/><circle cx="298" cy="50" r="16"/><circle cx="262" cy="56" r="17"/></g><g fill="#FF7B54"><circle cx="240" cy="44" r="7"/><circle cx="270" cy="30" r="8"/><circle cx="292" cy="44" r="6"/><circle cx="256" cy="58" r="6"/></g><g fill="#E5383B"><ellipse cx="226" cy="116" rx="5" ry="2.500"/><ellipse cx="288" cy="120" rx="5" ry="2.500"/><ellipse cx="248" cy="126" rx="5" ry="2.500"/><ellipse cx="206" cy="92" rx="4" ry="3"/><ellipse cx="312" cy="86" rx="4" ry="3"/></g>' },
    { id: 'summer', en: 'Summer', bn: 'গ্রীষ্ম', m: 3, d: 14, sky: ['#FFC766', '#FFF0C2'], a: '#C24C07', art: '<circle cx="234" cy="38" r="22" fill="#FFF4C4"/><circle cx="234" cy="38" r="32" fill="#FFF4C4" opacity=".4"/><path d="M0 116q100-18 200-6t160-4v34H0z" fill="#B9C765"/><path d="M290 122q3-26 0-46" stroke="#7A4A2B" stroke-width="9" stroke-linecap="round"/><g fill="#4C8C46"><circle cx="262" cy="60" r="20"/><circle cx="290" cy="44" r="26"/><circle cx="318" cy="60" r="20"/><circle cx="290" cy="66" r="22"/></g><g fill="#6BAA58"><circle cx="280" cy="38" r="10"/><circle cx="256" cy="54" r="8"/></g><g fill="#FFB32E" stroke="#D97A0B" stroke-width="1.500"><ellipse cx="268" cy="80" rx="6" ry="8.500"/><ellipse cx="296" cy="88" rx="6" ry="8.500"/><ellipse cx="318" cy="78" rx="6" ry="8.500"/></g>' },
    { id: 'monsoon', en: 'Monsoon', bn: 'বর্ষা', m: 5, d: 15, sky: ['#8FB3CC', '#D6E8EE'], a: '#2E6F95', art: '<g fill="#fff" opacity=".8"><path d="M206 40a13 13 0 0 1 3-25 20 20 0 0 1 38-4 15 15 0 0 1 20 29z"/><path d="M300 46a9 9 0 0 1 2-18 15 15 0 0 1 28-2 11 11 0 0 1 14 20z" opacity=".8"/></g><g stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".75"><path d="M214 52l-5 14M236 50l-5 14M258 52l-5 14M226 72l-5 14M250 74l-5 14M308 56l-5 14M328 54l-5 14M318 76l-5 14M340 74l-5 14M200 80l-5 14M284 60l-5 14"/></g><path d="M0 100q180-8 360 0v40H0z" fill="#5E9FBF"/><path d="M0 100q180-8 360 0v5q-180-8-360 0z" fill="#5C9A5B"/><path d="M226 112q34 14 74-4-8 20-36 20-26 0-38-16z" fill="#7A4A2B"/><path d="M246 116q14-22 34-4z" fill="#D9A85B"/><path d="M190 126h26M308 124h30M214 134h40" stroke="#CFE8F2" stroke-width="2.400" stroke-linecap="round"/>' },
    { id: 'autumn', en: 'Early autumn', bn: 'শরৎ', m: 7, d: 16, sky: ['#7FC1EE', '#E3F3FC'], a: '#2C78B7', art: '<g fill="#fff"><path d="M196 44a13 13 0 0 1 3-25 20 20 0 0 1 38-4 15 15 0 0 1 20 29z"/><path d="M290 34a8 8 0 0 1 2-16 13 13 0 0 1 25-2 10 10 0 0 1 12 18z"/></g><path d="M0 112q90-14 180-4t180-6v38H0z" fill="#8DBE78"/><g stroke="#7E9C5A" stroke-width="2" fill="none"><path d="M216 130q2-26 10-44M236 130q0-30 8-54M258 130q2-26 12-42M280 130q0-32 8-56M302 130q2-26 12-44M324 130q0-28 8-50"/></g><g fill="#fff" stroke="#E4E9EC" stroke-width="1"><path d="M224 90q-3-16 8-26 6 14-8 26zM242 80q-3-18 9-28 6 16-9 28zM268 92q-2-16 10-25 4 15-10 25zM286 78q-3-18 9-28 6 16-9 28zM312 90q-2-16 10-25 4 15-10 25zM330 84q-3-17 8-27 6 15-8 27z"/></g>' },
    { id: 'late', en: 'Late autumn', bn: 'হেমন্ত', m: 9, d: 17, sky: ['#FFD08A', '#FFF3DB'], a: '#A8650A', art: '<circle cx="326" cy="42" r="18" fill="#FFF0BF"/><path d="M0 96q90-10 180-2t180-4v50H0z" fill="#E9B44C"/><path d="M0 112q90-8 180 0t180-4v32H0z" fill="#D99A2B"/><g stroke="#B97A16" stroke-width="2" stroke-linecap="round"><path d="M196 118v-14M208 122v-14M330 116v-14M344 120v-14M316 124v-14"/></g><g><path d="M254 118q-3-30 18-40 21 10 18 40z" fill="#F3C969" stroke="#B97A16" stroke-width="2"/><path d="M258 96q14 6 28 0" stroke="#A8650A" stroke-width="3.500" fill="none"/><path d="M272 78l-6-10M272 78l1-12M272 78l8-9" stroke="#B97A16" stroke-width="2.200" stroke-linecap="round"/></g><path d="M296 122q-2-18 11-24 13 6 11 24z" fill="#F3C969" stroke="#B97A16" stroke-width="2"/>' },
    { id: 'winter', en: 'Winter', bn: 'শীত', m: 11, d: 16, sky: ['#C9D8EA', '#F5F1EA'], a: '#4A6A94', art: '<circle cx="336" cy="34" r="16" fill="#FFF3D1"/><path d="M0 92q90-12 180-3t180-5v56H0z" fill="#BFCFA6"/><path d="M0 110q90-10 180-1t180-5v36H0z" fill="#E8C53A"/><g fill="#FFE46B"><circle cx="196" cy="116" r="3"/><circle cx="214" cy="122" r="3"/><circle cx="232" cy="114" r="3"/><circle cx="250" cy="124" r="3"/><circle cx="322" cy="118" r="3"/><circle cx="340" cy="112" r="3"/><circle cx="306" cy="126" r="3"/></g><path d="M284 124q4-40 0-72" stroke="#7D5534" stroke-width="8" stroke-linecap="round"/><g stroke="#5D8A4F" stroke-width="4.500" fill="none" stroke-linecap="round"><path d="M284 52q-18-14-34-4M284 52q-10-20-28-22M284 52q2-20-4-32M284 52q12-20 30-20M284 52q18-12 34-2"/></g><path d="M289 66h12v3q3 3 3 8 0 7-9 7t-9-7q0-5 3-8z" fill="#C9703A" stroke="#7D3E1B" stroke-width="1.800"/><path d="M0 84h360v14H0z" fill="#fff" opacity=".45"/>' }
  ];
  const seasonAt = (t = Date.now()) => { const y = new Date(t).getFullYear(), all = []; for (const yy of [y - 1, y, y + 1]) for (const s of S_) all.push({ ...s, key: yy + '-' + s.id, start: new Date(yy, s.m, s.d).getTime() }); all.sort((a, b) => a.start - b.start); const i = all.findIndex((s, k) => s.start <= t && (!all[k + 1] || all[k + 1].start > t)); return { ...all[i], end: all[i + 1].start }; };
  const LV = [50, 150, 300, 500, 750, 1050, 1400, 1800, 2300, 3000];
  const RW = [['gems', 20], ['gems', 30], ['freeze', 1], ['gems', 40], ['hearts', 5], ['gems', 50], ['freeze', 1], ['gems', 60], ['gems', 100], ['medal', 1]];
  const lvOf = xp => LV.filter(x => xp >= x).length;
  const medal = (id, off) => { const s = S_.find(x => x.id === id) || S_[0]; return `<svg viewBox="0 0 60 70" aria-hidden="true"><path d="M17 38l-6 28 10-5 7 8 4-26zM43 38l6 28-10-5-7 8-4-26z" fill="${off ? '#CFC5B4' : s.a}"/><circle cx="30" cy="26" r="23" fill="${off ? '#E4DCCF' : '#F5B81F'}" stroke="${off ? '#BDB2A0' : '#8A5B00'}" stroke-width="2.400"/><circle cx="30" cy="26" r="16.500" fill="${off ? '#F1EBE0' : s.sky[0]}" stroke="${off ? '#CFC5B4' : '#FFF1B8'}" stroke-width="2"/><path d="M30 15l3.300 6.900 7.500 1-5.500 5.200 1.400 7.500L30 32l-6.700 3.600 1.400-7.500-5.500-5.200 7.500-1z" fill="${off ? '#CFC5B4' : '#fff'}"/></svg>`; };

  /* ---------- saved state ---------- */
  function st() {
    const p = P(); if (!p) return null; const w = weekOf(), sn = seasonAt();
    const L = p.league ||= { week: w, tier: 0, xp: 0, on: false, group: null, mine: [], wins: 0, best: 0 };
    L.season ||= { key: sn.key, xp: 0, got: [] }; L.past ||= []; L.mine ||= []; L.cups ||= 0;
    if (L.week !== w) {   // a new week: park last week's race until its result is worked out
      if (L.xp > 0 && L.week < w) L.pending = { week: L.week, tier: L.tier, xp: L.xp, group: L.group, at: Date.now() };
      L.week = w; L.xp = 0; L.group = null; live = null; stopLive(); Store.save();
    }
    if (L.season.key !== sn.key) {   // a new season: keep the medal, and hand over any reward left unopened
      const old = L.season, lv = lvOf(old.xp); if (old.xp > 0) L.past.unshift({ key: old.key, lv, xp: old.xp });
      for (let i = 0; i < lv; i++) if (!old.got.includes(i)) give(RW[i]);
      L.season = { key: sn.key, xp: 0, got: [] }; Store.save();
    }
    if (!L.cup || L.cup.week !== w) L.cup = { week: w, round: 0, rivals: cupRivals(w) };
    return L;
  }
  function give([kind, n]) { const p = P(); if (kind === 'gems') p.gems += n; else if (kind === 'freeze') { if (p.freezes < 2) p.freezes++; else p.gems += 50; } else if (kind === 'hearts') Hearts.gain(MAX_HEARTS); }

  /* ---------- the board ---------- */
  const rng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const mix = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /** Boo's friends for a week. Their points follow a fixed plan for that week, so they never react to what you do. */
  function crew(week, tier, group, at) {
    const r = rng(week * 131 + tier * 17 + (group || 0) * 7919 + 5), ids = mix(r, Object.keys(BOO_LOOK).filter(k => k !== 'mandu' && MASCOTS[k])).slice(0, SIZE - 1), f = Math.max(0, Math.min(1, (at - (W0 + week * WEEK)) / WEEK));
    const spots = mix(r, ids.map((_, i) => i));
    return ids.map((k, i) => { const goal = TIERS[tier].top * (1 - spots[i] / ids.length * .94) * (.88 + r() * .2), n = 6 + Math.floor(r() * 9); let done = 0, all = 0; for (let j = 0; j < n; j++) { const when = r(), size = .5 + r(); all += size; if (when <= f) done += size; } return { k, n: nameOf(k), m: k, w: '', x: Math.round(goal * done / all / 5) * 5, crew: 1 }; });
  }
  function board(L, members, at = Date.now()) {
    const p = P(), others = (members || []).filter(m => !m.me).slice(0, SIZE - 1), me = { n: p.name, m: p.mascot, w: p.wear || '', x: L.xp, me: 1 };
    return [me, ...others, ...crew(L.week, L.tier, L.group, Math.min(at, endOf(L.week) - 1)).slice(0, SIZE - 1 - others.length)].sort((a, b) => b.x - a.x || (b.me || 0) - (a.me || 0) || String(a.n).localeCompare(b.n));
  }
  const rankOf = b => b.findIndex(x => x.me) + 1;

  /* ---------- real learners (Firestore) ---------- */
  let live = null, unsub = null, pushT = 0, busy = false;
  const online = () => Acct.cloud() && Account.user && Account.db && Account.pulled && !needsVerify(Account.user);
  const tierRef = (w, t) => Account.db.collection('leagues').doc(String(w)).collection('tiers').doc(String(t));
  const groupRef = o => tierRef(o.week, o.tier).collection('groups').doc(String(o.group)).collection('members');
  const read = snap => snap.docs.map(d => { const v = d.data(); return { n: String(v.n || '').slice(0, 20), m: MASCOTS[v.m] ? v.m : 'mandu', w: String(v.w || ''), x: +v.x || 0, me: d.id === Account.user.uid ? 1 : 0 }; });
  const myDoc = L => ({ n: String(P().name).slice(0, 20), m: P().mascot, w: P().wear || '', x: L.xp, at: firebase.firestore.FieldValue.serverTimestamp() });
  async function enter(L) {   // take a place in this week's open group of 12
    const w = L.week, t = L.tier, ref = tierRef(w, t);
    const g = await Account.db.runTransaction(async tx => { const s = await tx.get(ref), v = s.exists ? s.data() : null; const n = !v ? { g: 0, c: 1 } : v.c >= SIZE ? { g: v.g + 1, c: 1 } : { g: v.g, c: v.c + 1 }; tx.set(ref, n); return n.g; });
    if (L.week !== w) return; L.group = g; L.mine = [[w, t, g], ...L.mine].slice(0, 4); Store.save();
  }
  function push(ms = 3000) {
    clearTimeout(pushT); const L = st(); if (!L || !L.on || !online() || L.pending) return;
    pushT = setTimeout(async () => {
      if (busy) return push(1500); busy = true;
      try { if (L.group == null) await enter(L); if (L.group != null) await groupRef(L).doc(Account.user.uid).set(myDoc(L)); listen(); } catch (e) { /* offline: the next points try again */ }
      busy = false;
    }, ms);
  }
  function stopLive() { if (unsub) { try { unsub(); } catch (e) { /* ignore */ } unsub = null; } }
  function listen() {
    const L = P() && P().league; if (!L || L.group == null || !L.on || !online() || unsub) return;
    unsub = groupRef(L).orderBy('x', 'desc').limit(SIZE).onSnapshot(s => { live = read(s); if (UI.tab === 'league' && view === 'league') draw(); }, () => { unsub = null; });
  }
  async function wipe(list) { for (const [week, tier, group] of list) { try { await groupRef({ week, tier, group }).doc(Account.user.uid).delete(); } catch (e) { /* already gone */ } } }
  async function leave() { const L = st(); L.on = false; stopLive(); live = null; const m = L.mine; L.mine = []; L.group = null; Store.save(); draw(); if (online()) await wipe(m); }

  /* ---------- results ---------- */
  async function settle() {
    const L = st(), o = L && L.pending; if (!o || settle.on) return; settle.on = true;
    let members = [];
    if (o.group != null && L.on) { if (online()) { try { members = read(await groupRef(o).get()); } catch (e) { if (Date.now() - o.at < 2 * DAY) { settle.on = false; return; } } } else if (Date.now() - o.at < 2 * DAY) { settle.on = false; return; } }
    const b = board(o, members, endOf(o.week) - 1), rank = rankOf(b), to = rank <= UP ? Math.min(TIERS.length - 1, o.tier + 1) : rank > SIZE - DOWN ? Math.max(0, o.tier - 1) : o.tier, gems = [50, 30, 20][rank - 1] || (rank <= UP ? 10 : 0);
    delete L.pending; L.tier = to; L.best = Math.max(L.best || 0, to); if (rank === 1) L.wins++; P().gems += gems; L.result = { rank, from: o.tier, to, xp: o.xp, gems }; Store.save(); settle.on = false; push(500); renderChrome();
    if (UI.tab === 'league') { draw(); showResult(); } else setTimeout(showResult, 1500);
  }
  const quiet = () => !$('#app').hidden && $('#lesson').hidden && $('#modal').hidden && $('#sheet').hidden && !Games.on && !$('#ob') && !$('.rt,.adv,#lg-fx');
  function showResult() {
    const L = P() && P().league, r = L && L.result; if (!r || !quiet()) return; delete L.result; Store.save();
    const up = r.to > r.from, dn = r.to < r.from, el = document.createElement('div'); el.id = 'lg-fx'; el.className = 'lg-fx' + (up ? ' up' : ''); el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', T('League result', 'লিগের ফল'));
    const nm = t => T(TIERS[t].en + ' league', TIERS[t].bn + ' লিগ');
    el.innerHTML = `<div class="lg-res"><p>${T('Last week you finished', 'গত সপ্তাহে আপনার স্থান')}</p><h1>${ord(r.rank)}</h1><div class="lg-swap">${up ? `<span class="old">${badge(r.from)}</span>` : ''}<span class="new">${badge(r.to)}</span></div><h2>${up ? T('Up to the ' + nm(r.to) + '!', nm(r.to) + 'ে উঠেছেন!') : dn ? T('Now in the ' + nm(r.to), 'এখন ' + nm(r.to) + 'ে') : T('You stay in the ' + nm(r.to), nm(r.to) + 'েই আছেন')}</h2><p>${T(`You earned ${r.xp} points.`, `আপনি ${N(r.xp)} পয়েন্ট পেয়েছেন।`)}${dn ? ' ' + T('A new week, a new chance.', 'নতুন সপ্তাহ, নতুন সুযোগ।') : ''}</p>${r.gems ? `<span class="lg-gem">${ICON.gem}+${N(r.gems)}</span>` : ''}<button class="btn primary">${T('Continue', 'এগিয়ে যান')}</button></div>`;
    document.body.append(el); void el.offsetWidth; el.classList.add('in'); if (up) { setTimeout(() => { Sfx.level(); confetti(); Haptic.go(Haptic.P.win); }, 700); } else Sfx.pop();
    $('button', el).onclick = () => { el.classList.remove('in'); setTimeout(() => el.remove(), 260); renderChrome(); showTab('league'); };
  }

  /* ---------- points come in ---------- */
  let told = 0;
  function add(n) {
    const L = st(); if (!L || !(n > 0)) return; const was = rankOf(board(L, live)), lv = lvOf(L.season.xp); L.xp += n; L.season.xp += n; Store.save();
    const now = rankOf(board(L, live)); if (now < was && Date.now() - told > 45e3) { told = Date.now(); setTimeout(() => toast(T(`You’re ${ord(now)} in the ${TIERS[L.tier].en} league`, `${TIERS[L.tier].bn} লিগে আপনি এখন ${ord(now)}`), '▲'), 1200); }
    if (lvOf(L.season.xp) > lv) setTimeout(() => toast(T(`Season level ${lvOf(L.season.xp)}! A reward is waiting.`, `মৌসুমের ধাপ ${N(lvOf(L.season.xp))}! উপহার অপেক্ষা করছে।`), '★'), 2200);
    push();
  }
  const ready = L => { const k = lvOf(L.season.xp); return RW.map((_, i) => i).filter(i => i < k && !L.season.got.includes(i)); };
  const dot = () => { const L = st(); return !!L && (!!L.result || ready(L).length > 0); };

  /* ---------- the cup ---------- */
  function cupRivals(w) {
    const rgb = k => (MASCOT_ART[k]?.d || '#000000').match(/\w\w/g).map(h => parseInt(h, 16)), own = rgb(P().mascot), ok = k => k !== P().mascot && k !== 'mandu' && MASCOTS[k] && rgb(k).reduce((n, v, i) => n + Math.abs(v - own[i]), 0) > 150;
    return mix(rng(w * 977 + 3), Object.keys(BOO_LOOK).filter(ok)).slice(0, 3);
  }
  const ROUND = () => [T('Quarter-final', 'কোয়ার্টার ফাইনাল'), T('Semi-final', 'সেমিফাইনাল'), T('Final', 'ফাইনাল')];
  function playCup() {
    const L = st(), c = L.cup, i = c.round; if (i > 2) return; let won = false;
    Games.open('race', { cup: true, title: ROUND()[i], rival: c.rivals[i], pace: [5900, 5000, 4300][i] * (1 - L.tier * .03),
      onEnd(w) { won = w; if (!w) return; c.round = i + 1; if (i === 2) { L.cups++; P().gems += 60; } Store.save(); },
      onClose() { if (UI.tab === 'league') draw(); if (won && i === 2) { setTimeout(() => Alive.toTop(), 80); confetti(); toast(T('The Boo Cup is yours! +60 gems', 'বু কাপ আপনার! +৬০ রত্ন'), '★'); } } });
  }

  /* ---------- the page ---------- */
  let view = 'league';
  const icFor = k => k === 'gems' ? ICON.gem : k === 'freeze' ? ICON.snow : k === 'hearts' ? ICON.heart : '';
  const rwName = ([k, n]) => k === 'gems' ? T(`${n} gems`, `${N(n)} রত্ন`) : k === 'freeze' ? T('Streak freeze', 'ধারা রক্ষা') : k === 'hearts' ? T('Full hearts', 'সব হৃদয়') : T('Season medal', 'মৌসুমের পদক');
  const V = {
    league(L) {
      const t = TIERS[L.tier], b = board(L, live), real = !!(live && live.length > 1), canJoin = Acct.cloud() && !L.on;
      const row = (x, i) => { const r = i + 1; return `${r === UP + 1 && L.tier < TIERS.length - 1 ? `<div class="lg-zone up">${T('Above this line you move up', 'এই রেখার উপরে থাকলে উপরের লিগে যাবেন')}</div>` : ''}${r === SIZE - DOWN + 1 && L.tier > 0 ? `<div class="lg-zone dn">${T('Below this line you move down', 'এই রেখার নিচে থাকলে নিচের লিগে যাবেন')}</div>` : ''}<div class="lg-row ${x.me ? 'me' : ''}" ${x.me ? 'aria-current="true"' : ''}><b class="lg-rk r${r}">${N(r)}</b><span class="lg-av">${ghostAvatar(x.m, WARDROBE.some(w => w.id === x.w) ? x.w : '')}</span><span class="lg-nm"><b ${x.crew ? '' : 'translate="no"'}>${esc(x.n)}</b>${x.me ? `<small>${T('You', 'আপনি')}</small>` : x.crew ? `<small>${T('Boo crew', 'বু-এর বন্ধু')}</small>` : ''}</span><span class="lg-xp">${N(x.x)} <small>${T('pts', 'পয়েন্ট')}</small></span></div>`; };
      return `<div class="lg-head" style="--a:${t.a};--b:${t.b}"><div class="lg-tiers">${TIERS.map((x, i) => `<span class="${i === L.tier ? 'on' : i > L.tier ? 'off' : ''}" title="${esc(T(x.en, x.bn))}">${badge(i, i > L.tier)}</span>`).join('')}</div><h1>${T(t.en + ' league', t.bn + ' লিগ')}</h1><p>${L.tier < TIERS.length - 1 ? T(`Top ${UP} move up`, `সেরা ${N(UP)} জন উপরে যাবেন`) : T('The highest league', 'সবচেয়ে উঁচু লিগ')} · <b>${left(endOf(L.week) - Date.now())}</b> ${T('left', 'বাকি')}</p></div>
        ${canJoin ? `<div class="card lg-join"><div><b>${T('Race real learners', 'সত্যিকারের শিক্ষার্থীদের সাথে লড়ুন')}</b><p>${T('Others see your name, your Boo and your points. Never your email.', 'অন্যরা শুধু আপনার নাম, বু আর পয়েন্ট দেখবেন। ইমেইল কখনো নয়।')}</p></div><button class="btn primary sm" data-lg="join">${T('Join', 'যোগ দিন')}</button></div>` : ''}
        ${L.xp ? '' : `<p class="lg-tip">${T('Finish any lesson or game to earn your first points this week.', 'এ সপ্তাহের প্রথম পয়েন্ট পেতে যেকোনো পাঠ বা খেলা শেষ করুন।')}</p>`}
        <div class="card lg-board">${b.map(row).join('')}</div>
        <p class="lg-note">${real ? T('Learners from around the world, with Boo’s friends in the empty places.', 'সারা বিশ্বের শিক্ষার্থী, আর খালি জায়গায় বু-এর বন্ধুরা।') : L.on ? T('You’re in. Learners join your group as the week goes on.', 'আপনি আছেন। সপ্তাহ জুড়ে আরও শিক্ষার্থী যোগ দেবেন।') : T('This week you’re racing Boo’s friends.', 'এ সপ্তাহে আপনি বু-এর বন্ধুদের সাথে লড়ছেন।')}${L.on ? ` <button class="link" data-lg="leave">${T('Leave', 'বেরিয়ে যান')}</button>` : ''}</p>`;
    },
    season(L) {
      const s = seasonAt(), xp = L.season.xp, lv = lvOf(xp), nxt = LV[lv], prev = lv ? LV[lv - 1] : 0;
      return `<div class="sn-hero" style="--c1:${s.sky[0]};--c2:${s.sky[1]};--sa:${s.a}"><svg viewBox="0 0 360 140" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">${s.art}</svg><div><h1>${T(s.en, s.bn)}</h1><p>${T('Season', 'মৌসুম')} · <b>${left(s.end - Date.now())}</b> ${T('left', 'বাকি')}</p></div></div>
        <div class="card sn-now"><div class="sn-lv"><b>${N(lv)}</b><small>${T('level', 'ধাপ')}</small></div><div class="sn-bar"><p><b>${N(xp)}</b> ${nxt ? T(`of ${nxt} points`, `/ ${N(nxt)} পয়েন্ট`) : T('points. Season complete!', 'পয়েন্ট। মৌসুম সম্পূর্ণ!')}</p><i><u style="width:${nxt ? Math.round((xp - prev) / (nxt - prev) * 100) : 100}%"></u></i></div></div>
        <div class="card sn-track">${RW.map((r, i) => { const open = i < lv, got = L.season.got.includes(i); return `<div class="sn-step ${got ? 'got' : open ? 'open' : ''}"><i class="sn-dot">${got ? ICON.check : N(i + 1)}</i><span class="sn-ic ${r[0]}">${r[0] === 'medal' ? medal(s.id, !open) : icFor(r[0])}</span><span class="sn-tx"><b>${rwName(r)}</b><small>${N(LV[i])} ${T('points', 'পয়েন্ট')}</small></span>${got ? `<em>${T('Yours', 'পেয়েছেন')}</em>` : open ? `<button class="btn primary sm" data-lg-claim="${i}">${T('Open', 'খুলুন')}</button>` : ''}</div>`; }).join('')}</div>
        <p class="lg-note">${T('GabBoo follows the six seasons of Bangladesh. Next: ', 'গ্যাববু চলে বাংলাদেশের ছয় ঋতুর সাথে। এরপর: ')}${(n => T(n.en, n.bn))(seasonAt(s.end + DAY))}${T('.', '।')}</p>`;
    },
    cup(L) {
      const c = L.cup, R = ROUND(), win = c.round > 2;
      return `<div class="cp-hero"><span class="cp-cup">${CUP()}</span><div><h1>${T('Boo Cup', 'বু কাপ')}</h1><p>${win ? T('You won this week’s cup!', 'এ সপ্তাহের কাপ আপনার!') : T('Win three races to lift the cup', 'তিনটি দৌড় জিতলেই কাপ আপনার')}</p><p><b>${left(endOf(L.week) - Date.now())}</b> ${win ? T('until the next cup', 'পরে নতুন কাপ') : T('left', 'বাকি')}</p></div></div>
        <div class="cp-list">${c.rivals.map((k, i) => { const ok = i < c.round, now = i === c.round; return `<div class="card cp-r ${ok ? 'ok' : now ? 'cur' : 'wait'}"><small class="cp-t">${R[i]}</small><div class="cp-vs"><span>${ghostAvatar(P().mascot, P().wear || '')}<b translate="no">${esc(P().name)}</b></span><i>${ok ? ICON.check : T('vs', 'বনাম')}</i><span>${ghostAvatar(k, '')}<b>${esc(nameOf(k))}</b></span></div>${ok ? `<em>${T('Won', 'জিতেছেন')}</em>` : now ? `<button class="btn primary" data-lg="cup">${T('Race', 'দৌড় শুরু')}</button>` : `<em>${T('Win the race before this one', 'আগে আগের দৌড়টি জিতুন')}</em>`}</div>`; }).join('')}</div>
        <p class="lg-note">${L.cups ? T(`Cups won: ${L.cups}`, `জেতা কাপ: ${N(L.cups)}`) : T('Lose a race and you can simply try it again.', 'হেরে গেলেও আবার চেষ্টা করতে পারবেন।')}</p>`;
    }
  };
  function draw() {
    const el = $('#tab-league'), L = st(); if (!el || !L) return; const y = el.scrollTop;
    el.innerHTML = `<div class="pad lg"><div class="lg-seg" role="tablist">${[['league', T('League', 'লিগ')], ['season', T('Season', 'মৌসুম')], ['cup', T('Boo Cup', 'বু কাপ')]].map(([k, n]) => `<button role="tab" aria-selected="${k === view}" data-lg-view="${k}">${n}${k === 'season' && ready(L).length ? '<i class="ndot"></i>' : ''}</button>`).join('')}</div>${V[view](L)}</div>`;
    el.scrollTop = y;
  }
  document.addEventListener('click', e => {
    const q = s => e.target.closest && e.target.closest(s), v = q('[data-lg-view]'), a = q('[data-lg]'), c = q('[data-lg-claim]');
    if (v) { view = v.dataset.lgView; Sfx.tap(); draw(); Alive.toTop(); }
    else if (c) { const L = st(), i = +c.dataset.lgClaim; if (!ready(L).includes(i)) return; L.season.got.push(i); give(RW[i]); Store.save(); Sfx.complete(); Haptic.go(Haptic.P.streak); React.burst && React.burst(c.closest('.sn-step'), 'stars', 10); toast(RW[i][0] === 'medal' ? T('Season medal earned!', 'মৌসুমের পদক পেয়েছেন!') : '+ ' + rwName(RW[i]), '★'); if (RW[i][0] === 'medal') confetti(); renderChrome(); setTimeout(draw, 350); }
    else if (a) { const k = a.dataset.lg; if (k === 'cup') playCup(); else if (k === 'leave') leave(); else if (k === 'join') { const L = st(); L.on = true; Store.save(); push(0); draw(); toast(T('You’re in the league', 'আপনি লিগে যোগ দিয়েছেন'), '✓'); } }
  });
  setInterval(() => { if (P() && UI.tab === 'league' && !document.hidden && !Games.on) draw(); }, 60000);
  return { TIERS, st, add, board, rankOf, settle, showResult, draw, dot, listen, wipe, badge, CUP, medal, seasonAt, weekOf, endOf, lvOf, ord, T, N, set view(v) { view = v; }, get live() { return live; }, stop() { stopLive(); live = null; } };
})();

renderLeague = function () { League.settle(); League.draw(); League.listen(); League.showResult(); };
{ const _aw = award; award = function (n) { const ev = _aw(n); League.add(n); return ev; }; }
{ const _ea = enterApp; enterApp = function (...a) { League.stop(); const r = _ea.apply(this, a); setTimeout(() => { League.settle(); League.listen(); League.showResult(); renderChrome(); }, 1800); return r; }; }
/* Trophies on the Me page. */
{
  const _rp = renderProfile; renderProfile = function () {
    const out = _rp.apply(this, arguments), L = League.st(), h = $('#tab-profile .me-hero'); if (!L || !h) return out; const { T, N } = League, t = League.TIERS[L.tier];
    h.insertAdjacentHTML('afterend', `<section class="me-sec"><h2>${T('Trophies', 'ট্রফি')}</h2><div class="tro"><span>${League.badge(L.tier)}<b>${T(t.en, t.bn)}</b><small>${T('league', 'লিগ')}</small></span><span>${League.CUP(!L.cups)}<b>${N(L.cups)}</b><small>${T('Boo Cups', 'বু কাপ')}</small></span>${(L.past.length ? L.past.slice(0, 2) : [{ key: L.season.key, lv: League.lvOf(L.season.xp), now: 1 }]).map(s => `<span>${League.medal(s.key.split('-')[1], s.lv < 10)}<b>${T('Level ' + s.lv, 'ধাপ ' + N(s.lv))}</b><small>${s.now ? T('this season', 'এই মৌসুম') : esc(s.key.split('-')[0])}</small></span>`).join('')}</div></section>`); return out;
  };
}
/* Deleting the account also removes your name from every league board. */
{ const _del = Account.deleteAccount; Account.deleteAccount = async function () { const L = P() && P().league; League.stop(); if (L && L.mine && L.mine.length && this.db && this.user) await League.wipe(L.mine); return _del.apply(this, arguments); }; }
{ const _so = Account.signOut; Account.signOut = async function () { League.stop(); return _so.apply(this, arguments); }; }
renderChrome();
