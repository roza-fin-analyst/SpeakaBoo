/* =====================================================================
   GabBoo · manor.js: the house you light up, room by room.
     Floor   one Part. It stays dark until you reach it; then its lights
             come on, for good.
     Room    one chapter, behind one door. Learning swings the door open
             and shows what is inside (a café, an airport, a kitchen…).
     Star    the room's Lights Out is passed: you can really do it.
   Tap your door        walk through its light into the lesson
   Tap a finished room  learn it again, take Lights Out, or show a line
   Tap a dark room      see what is inside, or pass Lights Out to open it now
   Coming back with a new room open plays one short scene: the lock drops,
   the light comes on and Boo hops to the next door.
   Only transform and opacity move here, so old phones stay smooth.
   ===================================================================== */
const Manor = (() => {
  const T = (en, bn) => Ready.T(en, bn), N = x => Ready.N(x), wait = ms => new Promise(r => setTimeout(r, ms));
  /* ---------- what is inside each room ---------- */
  const SAME = { t1: '✈️', t2: 'money', t3: 'map', t4: 'handshake', t5: 'meal', t6: 'bed', e1: 'calendar', e2: 'apple', e3: 'home', e4: 'phone', e5: 'shirt', d1: 'tag', d2: 'phone', d3: 'speak', d4: 'book', m1: 'family', m2: 'cat', m3: 'work' };
  const EAST = { c1: 'wave', c2: 'namebadge', c3: 'bag', c4: 'coin', c5: 'coffee', m2: 'sun', m3: 'sunrise', m4: 'doctor' };
  const INSIDE = {
    ko: { u8: 'wave', u9: 'namebadge', u10: 'bag', u11: 'coin', u12: 'gift', u13: 'walk', u14: 'coffee', u15: 'clock', u16: 'bus', u17: 'sun', u18: 'mic', u19: 'sunrise', u20: 'doctor' },
    ar: { u3: 'wave', u4: 'namebadge', u5: 'bag', u6: 'coin', u7: 'family', u8: 'coffee', u9: 'clock', u10: 'bus', u11: 'sun', u12: 'mic', u13: 'sunrise', u14: 'doctor', m1: 'soup' },
    es: { u1: 'wave', u2: 'namebadge', u3: 'bag', u4: 'coin', u5: 'gift', u6: 'walk', u7: 'coffee', u8: 'clock', u9: 'bus', u10: 'sun', u11: 'mic', u12: 'sunrise', u13: 'doctor' },
    en: { u1: 'wave', u2: 'namebadge', u3: 'family', u4: 'coin', t2: 'map', d1: 'phone', u5: 'tea', u6: 'bag', u7: 'doctor', u8: 'clock', m1: 'soup', m2: 'sun', m3: 'work' }, fr: EAST, de: EAST, ja: EAST, zh: EAST
  };
  const inside = (u, track) => { if (track !== 'main') return ''; const [c, id] = u.id.split('-'); let k = (INSIDE[c] || {})[id] || SAME[id] || 'book'; if (!ART[k] && typeof emojiArt === 'function') k = emojiArt(k); return ART[k] ? artSVG(k, 'rm-art') : ''; };
  const LOCK = '<svg class="rm-lock" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.500 11V8.500a4.500 4.500 0 0 1 9 0V11" fill="none" stroke="#E8DDC8" stroke-width="2.600" stroke-linecap="round"/><rect x="4.500" y="10.500" width="15" height="11" rx="3.500" fill="#F2C14E" stroke="#7A5410" stroke-width="1.200"/><circle cx="12" cy="16" r="1.900" fill="#5E3E08"/></svg>';
  const STAR = '<svg class="rm-badge star" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#FFF7E3"/><path d="M12 4.200l2.400 4.900 5.400.8-3.900 3.800.9 5.400-4.800-2.600-4.800 2.600.9-5.400-3.900-3.800 5.400-.8z" fill="#F5A623" stroke="#9A5B00" stroke-width="1" stroke-linejoin="round"/></svg>';
  const TICK = '<svg class="rm-badge" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1F7A4D" stroke="#fff" stroke-width="2"/><path d="M7 12.500l3.400 3.400L17 9.200" fill="none" stroke="#fff" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  /* furniture for the gaps, so a floor never looks unfinished */
  const DECOR = [
    '<svg viewBox="0 0 78 112" aria-hidden="true"><rect x="13" y="14" width="52" height="62" rx="26" fill="#D9CEBA"/><rect x="18" y="19" width="42" height="52" rx="21" fill="#4B3C85"/><circle cx="46" cy="36" r="7" fill="#FFF3C9"/><path d="M18 60q12-12 22-3t20-4v-3 1 0q0 20-21 20T18 60z" fill="#2F2559"/><path d="M39 19v52M18 46h42" stroke="#D9CEBA" stroke-width="3"/><rect x="9" y="74" width="60" height="6" rx="2" fill="#BFB299"/></svg>',
    '<svg viewBox="0 0 78 112" aria-hidden="true"><path d="M24 24q15-16 30 0v86H24z" fill="#8A5630" stroke="#5A351A" stroke-width="2"/><circle cx="39" cy="35" r="11" fill="#FFF7E3" stroke="#5A351A" stroke-width="2"/><path d="M39 35v-7M39 35l5 3" stroke="#3B2314" stroke-width="2" stroke-linecap="round"/><rect x="30" y="54" width="18" height="44" rx="3" fill="#3B2314"/><g class="rm-pend"><path d="M39 54v28" stroke="#E0A92E" stroke-width="2"/><circle cx="39" cy="86" r="6" fill="#F2C14E"/></g><rect x="20" y="104" width="38" height="7" rx="2" fill="#5A351A"/></svg>',
    '<svg viewBox="0 0 78 112" aria-hidden="true"><path d="M39 74C30 60 18 60 13 46c14-1 23 6 26 18C40 46 38 34 45 20c10 12 9 26 1 42 5-9 13-13 22-12-3 14-15 14-22 25z" fill="#3F8F63"/><path d="M39 74c-4-12-12-20-20-24M46 62c0-14 1-26 0-36" fill="none" stroke="#2C6B48" stroke-width="1.600"/><path d="M24 76h32l-5 34H29z" fill="#D9793B"/><path d="M21 72h38v9H21z" fill="#E88D4E"/></svg>'
  ];
  const ROOF = '<svg class="mn-roof" viewBox="0 -16 360 90" aria-hidden="true"><path d="M256 -6h26v46h-26z" fill="#6A4A7E"/><path d="M256 2h26M256 10h26M265 -6v8M274 2v8" stroke="#55396A" stroke-width="1.500"/><path d="M252 -13h34v8h-34z" fill="#8A6A9C" stroke="#3B2F6B" stroke-width="1.500"/><path d="M4 74L58 22q6-6 15-6h214q9 0 15 6l54 52z" fill="#5A4A9C"/><path d="M4 74l10-9.500h332L356 74z" fill="#3B2F6B"/><path d="M40 40h280M24 55h312" stroke="#4C3E88" stroke-width="2"/><path d="M145 66V40q0-22 35-30 35 8 35 30v26z" fill="#6A5AAA" stroke="#3B2F6B" stroke-width="2"/><circle cx="180" cy="42" r="14" fill="#FFDF8C" stroke="#D9CEBA" stroke-width="4"/><path d="M180 29v26M167 42h26" stroke="#D9CEBA" stroke-width="2.500"/></svg>';
  const WALLS = ['#FFE9D2', '#E4F1E4', '#E5EDFA', '#F1E8FB', '#FFF0C9', '#FBE4E6'];

  const badge = (u, prog, track) => track === 'main' && (LS().ready || {})[u.id] && LS().ready[u.id].ok ? STAR : prog >= UNIT_LESSONS ? TICK : '';
  function roomHTML(u, num, st, prog, track, c) {
    const next = Math.min(prog, UNIT_LESSONS - 1), word = esc(u.icon || num), art = inside(u, track);
    return `<button class="rm r-${st}" data-rm="${u.id}" ${st === 'locked' ? '' : `data-go="${u.id}:${next}:lesson"`} aria-label="Chapter ${num}: ${esc(u.title)} (${st})"><span class="rm-bay"><span class="rm-door"><span class="rm-in">${art || `<b class="script" ${attrs(c)}>${word}</b>`}</span><span class="rm-leaf"><b class="script" ${attrs(c)}>${st === 'done' ? '' : st === 'locked' ? (art || word) : word}</b>${st === 'locked' ? '' : '<i></i>'}</span>${st === 'locked' ? LOCK : ''}</span>${badge(u, prog, track)}${st === 'now' && track !== 'quran' ? `<span class="rm-boo">${booBookSVG('happy')}</span>` : ''}</span><span class="rm-n">${esc(u.title)}</span>${st === 'locked' ? '' : `<span class="rm-dots">${Array.from({ length: UNIT_LESSONS }, (_, i) => `<i class="${prog > i ? 'on' : ''}"></i>`).join('')}</span>`}</button>`;
  }
  mansionHTML = function (units, sections, cur, p, c) {
    if (!units.length) return ''; const track = units[0].track || 'main', floors = []; let tester = '';
    units.forEach(u => { let f = floors[floors.length - 1]; if (!f || f.s !== u.s) floors.push(f = { s: u.s, items: [] }); f.items.push(u); });
    const html = floors.map((f, fi) => {
      if (Tester.on() && track === 'main' && sections[f.s + 1] && !sectionDone(p, c.code, f.s) && !tester) tester = `<div class="skip-card tester"><div><b>Tester: jump ahead</b><small>Only you see this. Mark Part ${f.s + 1} done and open Part ${f.s + 2}: ${esc(sections[f.s + 1].title)}.</small></div><button class="btn sm" data-skip-section="${f.s}">Skip</button></div>`;
      let done = 0, any = track === 'quran';
      const rooms = f.items.map((u, k) => { const prog = unitProgress(p, c.code, u.id), fin = prog >= UNIT_LESSONS, st = cur && cur.u === u ? 'now' : fin ? 'done' : prog > 0 || unitUnlocked(u) ? 'open' : 'locked'; done += fin; any = any || st !== 'locked'; return roomHTML(u, k + 1, st, prog, track, c); });
      const gap = (3 - rooms.length % 3) % 3, extra = Array.from({ length: gap }, (_, i) => `<span class="rm decor" aria-hidden="true"><span class="rm-bay">${DECOR[(fi + i) % 3]}</span></span>`);
      return `<section class="fl ${any ? 'on' : 'off'}${rooms.some(x => x.includes('r-now')) ? ' here' : ''}" data-fl="${f.s}" style="--wall:${WALLS[fi % WALLS.length]}"><header class="fl-h"><span class="season-tag">Part ${f.s + 1}</span><b>${esc(sections[f.s].title)}</b><em data-noi18n aria-label="${T(`${done} of ${f.items.length} rooms done`, `${N(f.items.length)}টির মধ্যে ${N(done)}টি ঘর শেষ`)}">${N(done)}/${N(f.items.length)}</em></header><div class="hall">${rooms.concat(extra).join('')}</div></section>`;
    }).join('');
    return `${tester}<div class="house">${ROOF}<div class="house-in">${html}</div><div class="house-base"></div></div>`;
  };

  /* ---------- walking through a door ---------- */
  let busy = false;
  function enter(room, then) {
    const door = room.querySelector('.rm-door'), leaf = room.querySelector('.rm-leaf'); if (busy) return; if (!door || Alive.calm()) return then();
    busy = true; const r = door.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height * .6, far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 40, el = document.createElement('i');
    el.className = 'thru'; el.style.left = x + 'px'; el.style.top = y + 'px'; document.body.append(el); Sfx.creak(); Haptic.go([10, 60, 16]);
    if (leaf) leaf.animate([{ transform: getComputedStyle(leaf).transform }, { transform: 'rotateY(-96deg)' }], { duration: 330, easing: 'cubic-bezier(.4, 0, .3, 1)', fill: 'forwards' });
    const grow = el.animate([{ transform: 'translate(-50%,-50%) scale(.2)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(.6)', opacity: 1, offset: .35 }, { transform: `translate(-50%,-50%) scale(${far / 50})`, opacity: 1 }], { duration: 470, easing: 'cubic-bezier(.55, .05, .55, 1)', fill: 'forwards' });
    let went = false; const go = () => { if (went) return; went = true; Alive.hold = true; try { then(); } finally { Alive.hold = false; } requestAnimationFrame(() => requestAnimationFrame(() => { const f = el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: 'ease-out', fill: 'forwards' }); const end = () => { el.remove(); busy = false; if (leaf) leaf.getAnimations().forEach(a => a.cancel()); }; f.onfinish = end; setTimeout(end, 700); })); };
    grow.onfinish = () => requestAnimationFrame(go); setTimeout(go, 900);   // build the lesson only while the light covers everything
  }
  const rattle = room => { const d = room.querySelector('.rm-door'); Sfx.rattle(); Haptic.go([14, 40, 14]); if (d && !Alive.calm()) d.animate([0, -3, 3, -2, 2, 0].map(v => ({ transform: `translateX(${v}px)` })), { duration: 300, easing: 'ease-out' }); };
  document.addEventListener('click', e => {
    const room = e.target.closest && e.target.closest('.rm[data-rm]'); if (!room) return; e.stopImmediatePropagation(); e.preventDefault(); if (busy) return;
    const u = findUnit(room.dataset.rm); if (!u) return; const main = !u.track || u.track === 'main', full = main && (u.sentences || []).length > 2;
    if (room.classList.contains('r-locked')) { rattle(room); if (full) setTimeout(() => Ready.openUnit(u, u.title, true), 240); else toast(T('Finish the room before it first', 'আগের ঘরটি আগে শেষ করুন')); return; }
    if (room.classList.contains('r-done') && full) { Sfx.tap(); return Ready.openUnit(u); }
    const [id, i, mode] = room.dataset.go.split(':'), go = () => startLesson(id, +i, mode); if (!Access.allows('season', u) || Hearts.left() <= 0) return go(); enter(room, go);
  }, true);

  /* ---------- a new room opens ---------- */
  const sees = (tab, el) => { const r = el.getBoundingClientRect(), t = tab.getBoundingClientRect(); return r.top >= t.top + 6 && r.bottom <= t.bottom - 6; };
  function aim(tab, el) { if (!el) return; const f = el.closest('.fl') || el, r = f.getBoundingClientRect(), t = tab.getBoundingClientRect(), e = el.getBoundingClientRect(), top = r.top - t.top - 14; tab.scrollTop += e.bottom - r.top + 30 > t.height ? e.top - t.top - t.height * .4 : top; }
  async function ceremony(tab, a, b, wasDark) {
    const boo = b.querySelector('.rm-boo'), leaf = b.querySelector('.rm-leaf'), door = b.querySelector('.rm-door'), fl = b.closest('.fl'), ra = a.querySelector('.rm-door').getBoundingClientRect(), rb = door.getBoundingClientRect(), dx = ra.left + ra.width / 2 - rb.left - rb.width / 2, dy = ra.top - rb.top, E = { fill: 'both' };
    door.insertAdjacentHTML('beforeend', LOCK); const lock = door.querySelector('.rm-lock'); let night = null; if (wasDark) { night = document.createElement('i'); night.className = 'fl-night'; fl.append(night); fl.classList.add('waking'); }
    const shut = leaf.animate([{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(0deg)' }], { duration: 10, ...E }), leafA = a.querySelector('.rm-leaf'); if (leafA) leafA.animate([{ transform: 'rotateY(-30deg)' }, { transform: 'rotateY(-80deg)' }], { duration: 700, easing: 'cubic-bezier(.3, 1.2, .5, 1)' });
    const star = a.querySelector('.rm-badge'); if (star) star.animate([{ transform: 'scale(0) rotate(-40deg)' }, { transform: 'scale(1.35) rotate(8deg)', offset: .6 }, { transform: 'scale(1)' }], { duration: 520, delay: 250, easing: 'ease-out', fill: 'backwards' });
    const hop = boo && boo.animate([0, .25, .5, .75, 1].map(k => ({ transform: `translate(${dx * (1 - k)}px, ${dy * (1 - k) - Math.sin(k * Math.PI) * 54}px) rotate(${Math.sin(k * Math.PI * 2) * 7}deg)`, offset: k })), { duration: 1000, delay: 420, easing: 'cubic-bezier(.45, .05, .35, 1)', fill: 'backwards' });
    if (hop) await Promise.race([hop.finished.catch(() => 0), wait(1700)]); else await wait(900); if (!b.isConnected) return;
    Sfx.unlock(); Haptic.go([18, 50, 30]); const drop = lock.animate([{ transform: 'translate(-50%,-50%) rotate(0)' }, { transform: 'translate(-50%,-50%) rotate(-16deg)', offset: .15 }, { transform: 'translate(-50%,-50%) rotate(14deg)', offset: .3 }, { transform: 'translate(-50%,-62%) rotate(0)', offset: .45, opacity: 1 }, { transform: 'translate(-50%,120%) rotate(50deg)', opacity: 0 }], { duration: 620, easing: 'ease-in', fill: 'forwards' }); drop.onfinish = () => lock.remove(); setTimeout(() => lock.remove(), 900);
    await wait(420); if (night) { const n = night.animate([{ opacity: .8 }, { opacity: .2, offset: .2 }, { opacity: .65, offset: .32 }, { opacity: 0 }], { duration: 620, easing: 'linear', fill: 'forwards' }); const lit = () => { night.remove(); fl.classList.remove('waking'); }; n.onfinish = lit; setTimeout(lit, 900); }
    Sfx.lamp(4); shut.cancel(); leaf.animate([{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-38deg)', offset: .6 }, { transform: 'rotateY(-28deg)' }], { duration: 680, easing: 'ease-out' }); if (React.burst) React.burst(door, 'stars', 8);
  }
  function after(track, opening) {
    const tab = $(track === 'letters' ? '#tab-letters' : track === 'quran' ? '#tab-quran' : '#tab-learn'), now = tab && $('.rm.r-now', tab); if (!tab || !now || tab.hidden || !tab.clientHeight) return;
    const S = (LS().room ||= {}), id = now.dataset.rm, was = S[track], shown = !$('#lesson') || $('#lesson').hidden; if (!shown) return; if (was !== id) { S[track] = id; Store.save(); }
    const old = was && was !== id && $(`.rm[data-rm="${was}"].r-done`, tab);
    if (old && !Alive.calm() && track !== 'quran') { aim(tab, now); const others = [...now.closest('.fl').querySelectorAll('.rm.r-done, .rm.r-open')].length; return ceremony(tab, old, now, !others); }
    if (opening && !sees(tab, now)) aim(tab, now);
  }
  { let from = null; const _st = showTab; showTab = function (tab) { const open = from !== tab; from = tab; const out = _st.apply(this, arguments); if (tab === 'learn' || tab === 'letters' || tab === 'quran') after(tab === 'learn' ? 'main' : tab, open); return out; }; }
  return { enter, rattle, after, inside };
})();
{ const _rp = renderPath; renderPath = function (track) { const t = $(track === 'letters' ? '#tab-letters' : track === 'quran' ? '#tab-quran' : '#tab-learn'), y = t ? t.scrollTop : 0, out = _rp.apply(this, arguments), e = t && $('.unit-end', t); if (t && y) t.scrollTop = y; if (e && track === 'main') e.outerHTML = `<p class="unit-end" data-noi18n>${Ready.T('Past the last room is the front door, and the real world.', 'শেষ ঘরের পরেই সদর দরজা, আর তার বাইরে আসল পৃথিবী।')}</p>`; return out; }; }
/* ---------- "I can't hear anything": two sounds, a few answers, one clear fix ---------- */
const SoundCheck = {
  open() {
    const T = Ready.T, c = course(); Sound.set(true); Sound.ready(); const me = $('#me-sound'); if (me) me.checked = true;
    openSheet(`<div class="sheet-head"><h2>${T('Sound check', 'শব্দ পরীক্ষা')}</h2><button class="icon-btn" data-close aria-label="${T('Close', 'বন্ধ')}">${ICON.x}</button></div><div class="sndck" data-noi18n><p>${T('Turn your volume up, then tap. You should hear bells, then a voice.', 'ভলিউম বাড়িয়ে চাপ দিন। প্রথমে ঘণ্টা, তারপর একটি কণ্ঠ শুনবেন।')}</p><button class="btn primary big" data-sc="play">${ICON.speaker}<span>${T('Play the test', 'শুনে দেখুন')}</span></button><div class="sc-ask" hidden><h3>${T('What did you hear?', 'কী শুনলেন?')}</h3><button class="btn ghost" data-sc="both">${T('Bells and voice', 'ঘণ্টা ও কণ্ঠ')}</button><button class="btn ghost" data-sc="bells">${T('Only bells', 'শুধু ঘণ্টা')}</button><button class="btn ghost" data-sc="voice">${T('Only the voice', 'শুধু কণ্ঠ')}</button><button class="btn ghost" data-sc="none">${T('Nothing', 'কিছুই না')}</button></div><p class="sc-fix" role="status"></p></div>`);
    const line = ((unitList(c, 'main')[0] || {}).words || [{ t: 'Hello' }])[0].t, ask = $('.sc-ask'), fix = $('.sc-fix');
    const FIX = {
      both: T('Great, your sound works.', 'দারুণ, সব শব্দ ঠিক আছে।'),
      bells: T(`Your phone may not have a ${c.name} voice yet. On Android: open Settings, search “Text-to-speech”, open the Google voice settings, choose Install voice data, and pick the language. On iPhone: Settings, Accessibility, Spoken Content, Voices.`, 'আপনার ফোনে হয়তো এই ভাষার কণ্ঠ নেই। অ্যান্ড্রয়েডে: সেটিংসে “Text-to-speech” খুঁজুন, Google-এর সেটিংস খুলে Install voice data থেকে ভাষাটি বেছে নিন। আইফোনে: Settings, Accessibility, Spoken Content, Voices।'),
      voice: T('On iPhone, silent mode can mute the bells. Turn silent mode off and play the test again.', 'আইফোনে সাইলেন্ট মোড ঘণ্টার শব্দ বন্ধ করে দিতে পারে। সাইলেন্ট মোড বন্ধ করে আবার পরীক্ষা করুন।'),
      none: T('Press the volume-up button while the test is playing. Then check silent mode and any Bluetooth earphones.', 'পরীক্ষা চলার সময় ভলিউম বাড়ানোর বোতাম চাপুন। তারপর সাইলেন্ট মোড ও ব্লুটুথ ইয়ারফোন দেখে নিন।')
    };
    $$('[data-sc]').forEach(b => b.onclick = () => {
      const k = b.dataset.sc;
      if (k === 'play') { Sfx.complete(); fix.textContent = ''; setTimeout(() => Voice.play(line, c.tts, .85, P().mascot), 1100); setTimeout(() => { ask.hidden = false; }, 1600); return; }
      fix.textContent = FIX[k]; $$('.sc-ask .btn').forEach(x => x.setAttribute('aria-pressed', x === b)); if (k === 'both') Sfx.chime(); fix.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  }
};
{
  const _rp = renderProfile; renderProfile = function () {
    const out = _rp.apply(this, arguments), s = $('#me-sound'), row = s && s.closest('.set-row, label'); if (!row || $('[data-soundcheck]')) return out;
    row.insertAdjacentHTML('afterend', `<div class="set-row" data-noi18n>${Ready.T('Can’t hear GabBoo?', 'শব্দ শুনতে পাচ্ছেন না?')}<button class="btn ghost sm" data-soundcheck>${Ready.T('Sound check', 'শব্দ পরীক্ষা')}</button></div>`);
    $('[data-soundcheck]').onclick = () => SoundCheck.open(); return out;
  };
}
/* The sky, the tabs and the house are one picture. */
{ const _rl = renderLearn; renderLearn = function () { const out = _rl.apply(this, arguments), t = $('#tab-learn'), d = t && $('.dusk', t), seg = t && $('.track-seg', t), h = t && $('.house', t); if (!d || !h) return out; $('.street', d)?.remove(); d.classList.add('over-house'); if (seg) d.append(seg); return out; }; }
renderChrome();
