/* =====================================================================
   GabBoo · the Practice tab: today's trail and four real games.
   Loaded after app.js and built on its helpers (course, vocabPool, Voice…).
     Lantern Catch  a word is asked for, lanterns fall, tap the right one
     Memory Doors   open two doors, find the word and its meaning
     Spell It       hear a word, build it letter by letter
     Race Day       every right answer moves you; the rival never stops
   Nothing here costs hearts. Each game keeps 1 to 3 stars per language.
   ===================================================================== */
const gNum = x => (window.I18N && I18N.BN ? I18N.num(x) : String(x));   // Bangla digits in the Bangla app
const Games = {
  LIST: {
    catch3: ['Lantern Catch', 'Tap the word before it lands'],
    memory: ['Memory Doors', 'Find the matching pairs'],
    spell: ['Spell It', 'Hear it, then build it'],
    race: ['Race Day', 'Answer fast, reach the flag']
  },
  on: null,

  /* ---------- words to play with: what you learned first, then the chapters you opened ---------- */
  key: w => cleanEn(w.en).toLowerCase(),
  words(n) {
    const c = course(), p = P(), seenT = new Set(), seenE = new Set();
    const started = c.units.filter(u => (u.words || []).length && unitProgress(p, c.code, u.id) > 0), base = started.length ? started : c.units.filter(u => (u.words || []).length).slice(0, 2);
    const weak = SRS.weak(p).map(id => VOCAB_INDEX[id]).filter(w => w && w.lang === c.code);
    const ok = w => { const k = this.key(w); if (!w.t || !k || k.length > 26 || [...w.t].length > 18 || seenT.has(w.t) || seenE.has(k)) return false; seenT.add(w.t); seenE.add(k); return true; };
    let out = [...shuffle(weak).slice(0, n), ...shuffle(base.flatMap(u => u.words))].filter(ok);
    if (out.length < n) out = out.concat(shuffle(c.units.filter(u => (u.words || []).length).slice(0, 6).flatMap(u => u.words)).filter(ok));
    return out.slice(0, n);
  },
  say(w) { try { Voice.speak(w.t); } catch (e) { /* no voice */ } },
  word(w, small = true) { return `<span class="script gword" ${attrs(course())}>${esc(w.t)}</span>${small && w.r && w.r !== w.t ? `<small class="gr">${esc(w.r)}</small>` : ''}`; },
  mark(w, ok) { if (w.id) { try { SRS.update(w.id, ok); } catch (e) { /* not tracked */ } } },
  stars(id) { const g = (LS().games ||= {}); return g[id] || { stars: 0, best: 0 }; },

  /* ---------- the frame every game shares ---------- */
  open(id) {
    if (this.on || !this.LIST[id] || !P()) return;
    if (!Access.need('game', 'g-' + id)) return;
    if (this.words(8).length < 6) return toast('Finish a lesson first, then practice it here.');
    Access.countGame('g-' + id); closeSheet();
    const el = document.createElement('div'); el.id = 'game'; el.className = 'rt game g-' + id; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', this.LIST[id][0]);
    el.innerHTML = `<div class="rt-top"><button class="icon-btn" id="g-x" aria-label="Close">${ICON.x}</button><div class="g-title"><b>${this.LIST[id][0]}</b></div><span class="g-hud num" id="g-hud"></span></div><div class="g-body" id="g-body"></div>`;
    document.body.append(el); void el.offsetWidth; el.classList.add('in');
    this.on = { id, el, timers: new Set(), raf: 0, right: 0, wrong: 0, over: false, missed: [] };
    $('#g-x').onclick = () => this.close();
    this[id](this.on, $('#g-body'));
  },
  /** A timer that dies with the game, so nothing fires after you leave. */
  later(g, fn, ms) { const t = setTimeout(() => { g.timers.delete(t); if (this.on === g) fn(); }, ms); g.timers.add(t); return t; },
  hud(html) { const h = $('#g-hud'); if (h) h.innerHTML = html; },
  close() {
    const g = this.on; if (!g) return; this.on = null;
    g.timers.forEach(clearTimeout); cancelAnimationFrame(g.raf); try { Voice.stop(); } catch (e) { /* ignore */ }
    g.el.classList.remove('in'); setTimeout(() => g.el.remove(), 260);
    renderChrome(); if (UI.tab === 'practice') renderPractice();
  },
  good(g, w) { g.right++; g.run = (g.run || 0) + 1; Sfx.bar(660 * Math.pow(1.0595, Math.min(g.run, 12) * 2), 0, .35, .15); Haptic.go(g.run % 4 === 0 ? Haptic.P.combo : Haptic.P.right); if (w) this.mark(w, true); P().stats.correct++; Quests.bump('correct'); },
  bad(g, w) { g.wrong++; g.run = 0; Sfx.wrong(); Haptic.go(Haptic.P.wrong); if (w) { this.mark(w, false); if (!g.missed.some(x => x.t === w.t)) g.missed.push(w); } },

  /** The result: stars, points, your record, and the words worth another look. */
  finish(g, stars, score, line) {
    if (g.over || this.on !== g) return; g.over = true; cancelAnimationFrame(g.raf); g.timers.forEach(clearTimeout);
    const p = P(), old = this.stars(g.id), best = score > old.best, xp = 4 + stars * 3;
    LS().games[g.id] = { stars: Math.max(old.stars, stars), best: Math.max(old.best, score) };
    Hearts.gain(1); Quests.bump('practice'); Trail.done('game'); award(xp); checkAchievements(); Store.save();
    this.hud('');
    $('#g-body').innerHTML = `<div class="g-end"><div class="mascot" id="g-m"></div>
      <div class="g-stars" role="img" aria-label="${stars} of 3 stars">${[1, 2, 3].map(i => `<i class="${i <= stars ? 'on' : ''}" style="animation-delay:${i * 180}ms">${ICON.star}</i>`).join('')}</div>
      <h2>${stars === 3 ? 'Brilliant!' : stars === 2 ? 'Well played!' : 'Good practice!'}</h2><p class="g-line">${line}</p>
      <div class="g-chips"><span>+${xp} XP</span>${best && old.best ? '<span class="new">New record!</span>' : ''}</div>
      ${g.missed.length ? `<div class="g-miss"><b>Look again</b>${g.missed.slice(0, 3).map((w, i) => `<button data-gm="${i}">${ICON.speaker}<span>${this.word(w, false)}</span><em>${esc(cleanEn(w.en))}</em></button>`).join('')}</div>` : ''}
      <div class="g-btns"><button class="btn primary" id="g-again">Play again</button><button class="btn ghost" id="g-done">Done</button></div></div>`;
    paintMascot($('#g-m'), p.mascot, stars >= 2 ? 'cheer' : 'happy');
    $$('[data-gm]', g.el).forEach(b => b.onclick = () => this.say(g.missed[+b.dataset.gm]));
    $('#g-done').onclick = () => this.close();
    $('#g-again').onclick = () => { const id = g.id; this.on = null; g.el.remove(); this.open(id); if (!this.on) { renderChrome(); showTab('practice'); } };
    if (stars === 3) { Sfx.fanfare ? Sfx.fanfare(8) : Sfx.complete(); confetti(); } else Sfx.complete();
    Haptic.go(Haptic.P.win);
  },

  /* ---------- 1. Lantern Catch ---------- */
  catch3(g, body) {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, pool = this.words(16), TOTAL = 12; let i = 0, lives = 3;
    const deck = Array.from({ length: TOTAL }, (_, k) => pool[k % pool.length]);
    body.innerHTML = `<div class="gc-ask" id="gc-ask"></div><div class="gc-sky" id="gc-sky"><div class="gc-roofs">${skylineSVG(course().code, 'night')}</div></div>`;
    const sky = $('#gc-sky');
    const hud = () => this.hud(`<span class="g-lives" role="img" aria-label="${lives} lives">${[1, 2, 3].map(k => `<i class="${k <= lives ? '' : 'off'}">${ICON.heart}</i>`).join('')}</span><span>${gNum(Math.min(i + 1, TOTAL) + '/' + TOTAL)}</span>`);
    const end = () => { const s = g.right; this.finish(g, s >= 11 ? 3 : s >= 7 ? 2 : 1, s, `<b>${gNum(s)}</b> <span>lanterns caught</span>`); };
    const next = () => {
      if (i >= TOTAL || lives <= 0) return end();
      hud(); const w = deck[i], by = i % 2 === 1;   // every second one is by ear
      const opts = shuffle([w, ...shuffle(pool.filter(x => x.t !== w.t)).slice(0, 2)]);
      $('#gc-ask').innerHTML = by ? `<button class="gc-hear" id="gc-hear">${ICON.speaker}<b>Listen and catch</b></button>` : `<small>Catch the word for</small><b>${esc(cleanEn(w.en))}</b>`;
      if (by) { this.say(w); $('#gc-hear').onclick = () => this.say(w); }
      sky.querySelectorAll('.lan').forEach(x => x.remove());
      const lan = opts.map((o, k) => { const b = document.createElement('button'); b.className = 'lan'; b.style.left = `${2 + k * 33}%`; b.innerHTML = `<span class="lan-in">${this.word(o, !by)}</span>`; b._w = o; b._y = -90 - [0, 46, 22][(k + i) % 3]; sky.append(b); return b; });
      const H = sky.clientHeight, speed = (H + 40) / (Math.max(5.2, 9 - i * .3) * 1000) * (calm ? .7 : 1); let last = performance.now(), done = false;
      const out = (right, tapped) => {
        if (done) return; done = true; cancelAnimationFrame(g.raf);
        if (right) this.good(g, w); else { this.bad(g, w); lives--; }
        lan.forEach(b => { b.disabled = true; b.classList.add(b._w === w ? 'yes' : b === tapped ? 'no' : 'fade'); });
        if (!by || !right) this.say(w);
        i++; hud(); this.later(g, next, right ? 750 : 1500);
      };
      lan.forEach(b => b.onpointerdown = e => { e.preventDefault(); out(b._w === w, b); });
      lan.forEach(b => b.onclick = () => out(b._w === w, b));   // keyboard and screen readers
      const step = t => { if (this.on !== g || done) return; const dt = Math.min(60, t - last); last = t; let low = -999;
        lan.forEach(b => { b._y += speed * dt; b.style.transform = `translateY(${b._y}px)`; if (b._w === w) low = b._y; });
        if (low > H - 86) return out(false); g.raf = requestAnimationFrame(step); };
      lan.forEach(b => b.style.transform = `translateY(${b._y}px)`); g.raf = requestAnimationFrame(step);
    };
    next();
  },

  /* ---------- 2. Memory Doors ---------- */
  memory(g, body) {
    const ws = this.words(6), cards = shuffle(ws.flatMap(w => [{ w, side: 'a' }, { w, side: 'b' }])); let open = [], left = ws.length, turns = 0, busy = false;
    body.innerHTML = `<div class="gm-grid">${cards.map((c, i) => `<button class="gm" data-i="${i}" aria-label="Door ${i + 1}"><span class="gm-in"><span class="gm-back"><i></i></span><span class="gm-face">${c.side === 'a' ? this.word(c.w) : `${c.w.pic && ART[c.w.pic] ? artSVG(c.w.pic, 'gm-pic') : ''}<b>${esc(cleanEn(c.w.en))}</b>`}</span></span></button>`).join('')}</div>`;
    const hud = () => this.hud(`<span>${gNum(ws.length - left + '/' + ws.length)}</span>`); hud();
    $$('.gm', body).forEach(b => b.onclick = () => {
      const c = cards[+b.dataset.i]; if (busy || g.over || b.classList.contains('up')) { if (c.side === 'a' && b.classList.contains('up')) this.say(c.w); return; }
      b.classList.add('up'); Sfx.page(); if (c.side === 'a') this.say(c.w); open.push([b, c]);
      if (open.length < 2) return;
      turns++; const [[b1, c1], [b2, c2]] = open; open = [];
      if (c1.w === c2.w) { this.good(g, c1.w); [b1, b2].forEach(x => x.classList.add('won')); left--; hud(); if (c.side === 'b') this.say(c1.w);
        if (!left) this.later(g, () => this.finish(g, turns <= 10 ? 3 : turns <= 15 ? 2 : 1, Math.max(1, 40 - turns), `<span>All pairs found. Turns:</span> <b>${gNum(turns)}</b>`), 900); }
      else { g.run = 0; busy = true; Haptic.go(12); this.later(g, () => { [b1, b2].forEach(x => x.classList.remove('up')); busy = false; }, 950); }
    });
  },

  /* ---------- 3. Spell It ---------- */
  bits(w) {
    let t = w.t.replace(/[\s.,!?¿¡。、？！؟،]+$/g, '').replace(/^[¿¡]/, '');
    t = /^(ja|zh)$/.test(course().code) ? t.replace(/\s/g, '') : t.replace(/^(el|la|los|las|le|les|un|une|una|der|die|das|the)\s+/i, '').replace(/^l[’']/i, '');
    if (/\s/.test(t)) return null;
    const s = window.Intl && Intl.Segmenter ? [...new Intl.Segmenter(course().code, { granularity: 'grapheme' }).segment(t)].map(x => x.segment) : [...t];
    return s.length >= 2 && s.length <= 8 ? s : null;
  },
  spell(g, body) {
    const c = course(), ws = this.words(60).filter(w => this.bits(w)).slice(0, 6), all = [...new Set(this.words(60).flatMap(w => this.bits(w) || []))]; let i = 0, slips = 0;
    if (ws.length < 3) { this.close(); return toast('Finish a lesson first, then practice it here.'); }
    const next = () => {
      if (i >= ws.length) return this.finish(g, slips <= 1 ? 3 : slips <= 5 ? 2 : 1, g.right, `<b>${gNum(g.right)}</b> <span>words spelled without a slip</span>`);
      const w = ws[i], bits = this.bits(w); let at = 0, clean = true;
      const extra = shuffle(all.filter(x => !bits.includes(x) && x.toLowerCase() === x.toLowerCase())).slice(0, bits.length > 5 ? 2 : 3), tiles = shuffle([...bits, ...extra]);
      this.hud(`<span>${gNum(i + 1 + '/' + ws.length)}</span>`);
      body.innerHTML = `<div class="gs"><div class="gs-card">${w.pic && ART[w.pic] ? artSVG(w.pic, 'gs-pic') : ''}<b>${esc(cleanEn(w.en))}</b><button class="gs-hear" id="gs-hear" aria-label="Play">${ICON.speaker}</button></div>
        <div class="gs-slots script" ${attrs(c)} id="gs-slots">${bits.map(() => '<i></i>').join('')}</div>
        <p class="gs-whole script" ${attrs(c)} id="gs-whole"></p>
        <div class="gs-tiles script" ${attrs(c)}>${tiles.map(t => `<button data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>
        <button class="btn ghost sm gs-hint" id="gs-hint">Show the next letter</button></div>`;
      this.say(w); $('#gs-hear').onclick = () => this.say(w);
      const place = b => {
        const s = $('#gs-slots').children[at]; s.textContent = b.dataset.t; s.className = 'in'; b.disabled = true; b.classList.add('used'); at++; Sfx.bar(520 + at * 60, 0, .2, .1); Haptic.go(10);
        if (at < bits.length) return;
        if (clean) this.good(g, w); else this.mark(w, false);
        $('#gs-whole').innerHTML = `${esc(w.t)}${w.r ? ` <small>${esc(w.r)}</small>` : ''}`; $('#gs-slots').classList.add('won'); $('#gs-hint').style.visibility = 'hidden'; $$('.gs-tiles button', body).forEach(x => x.disabled = true);
        this.say(w); i++; this.later(g, next, 1700);
      };
      $$('.gs-tiles button', body).forEach(b => b.onclick = () => {
        if (at >= bits.length) return;
        if (b.dataset.t === bits[at]) return place(b);
        slips++; if (clean) { clean = false; this.bad(g, w); } else { Sfx.wrong(); Haptic.go(Haptic.P.wrong); }
        b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
      });
      $('#gs-hint').onclick = () => { if (at >= bits.length) return; const b = $$('.gs-tiles button', body).find(x => !x.disabled && x.dataset.t === bits[at]); if (clean) { clean = false; slips++; if (!g.missed.some(x => x.t === w.t)) g.missed.push(w); } g.run = 0; if (b) place(b); };
    };
    next();
  },

  /* ---------- 4. Race Day ---------- */
  race(g, body) {
    const p = P(), pool = this.words(20), GOAL = 10, wins = this.stars('race').stars, pace = [6600, 5600, 4700, 4200][wins] || 5600; let me = 0, him = 0, k = 0, lock = false;
    const rgb = k => (MASCOT_ART[k]?.d || '#000000').match(/\w\w/g).map(h => parseInt(h, 16)), own = rgb(p.mascot), far = k => rgb(k).reduce((n, v, i) => n + Math.abs(v - own[i]), 0) > 150;
    const rival = shuffle([...new Set([...courseCast(), 'horangi', 'ori', 'nabi'])].filter(x => x !== p.mascot && far(x)))[0] || 'horangi';   // never the same colour as you
    body.innerHTML = `<div class="gr-track"><div class="gr-lane"><span class="gr-run mascot" id="gr-me"></span><i class="gr-flag"></i></div><div class="gr-lane two"><span class="gr-run mascot" id="gr-him"></span><i class="gr-flag"></i></div></div><div class="gr-q" id="gr-q"></div>`;
    paintMascot($('#gr-me'), p.mascot, 'happy'); paintMascot($('#gr-him'), rival, 'happy');
    const draw = () => { $('#gr-me').style.left = `calc(${Math.min(me, GOAL) / GOAL} * (100% - 64px))`; $('#gr-him').style.left = `calc(${Math.min(him, GOAL) / GOAL} * (100% - 64px))`; };
    const end = won => { const s = !won ? 1 : g.wrong === 0 || GOAL - him >= 4 ? 3 : 2; this.finish(g, s, won ? GOAL + Math.round(GOAL - him) : me, won ? '<span>You reached the flag first!</span>' : '<span>So close. One more race?</span>'); };
    let last = performance.now(), start = last + 1200;
    const tick = t => { if (this.on !== g || g.over) return; const dt = Math.min(200, t - last); last = t; if (t > start) { him += dt / pace; draw(); } if (him >= GOAL) return end(false); g.raf = requestAnimationFrame(tick); };
    const ask = () => {
      if (g.over) return; lock = false; const w = pool[k++ % pool.length], rev = k % 2 === 0, opts = shuffle([w, ...shuffle(pool.filter(x => x.t !== w.t)).slice(0, 2)]);
      this.hud(g.run >= 2 ? `<span class="g-run">${FLAME_SVG}${gNum(g.run)}</span>` : '');
      $('#gr-q').innerHTML = `<div class="gr-ask">${rev ? `<b>${esc(cleanEn(w.en))}</b>` : this.word(w)}</div><div class="gr-opts">${opts.map((o, n) => `<button data-n="${n}">${rev ? this.word(o) : `<b>${esc(cleanEn(o.en))}</b>`}</button>`).join('')}</div>`;
      if (!rev) this.say(w);
      $$('.gr-opts button', body).forEach(b => b.onclick = () => {
        if (lock || g.over) return; lock = true; const ok = opts[+b.dataset.n] === w; b.classList.add(ok ? 'yes' : 'no');
        if (ok) { this.good(g, w); me += g.run && g.run % 3 === 0 ? 2 : 1; const m = $('#gr-me'); m.classList.remove('hop'); void m.offsetWidth; m.classList.add('hop'); draw(); if (rev) this.say(w); if (me >= GOAL) return this.later(g, () => end(true), 650); this.later(g, ask, 420); }
        else { this.bad(g, w); $$('.gr-opts button', body).find((x, n) => opts[n] === w).classList.add('yes'); this.later(g, ask, 1300); }
      });
    };
    draw(); ask(); g.raf = requestAnimationFrame(tick);
  }
};

/* ---------- Today's trail: warm up, play, speak, then the chest. New every day. ---------- */
const Trail = {
  KEYS: ['warm', 'game', 'speak'],
  get() { const p = P(), k = course().code + dayKey(); if (!p.trail || p.trail.k !== k) p.trail = { k, done: {}, got: false }; return p.trail; },
  /** Which game and which speaking drill today: they rotate so no two days feel the same. */
  pick() { const d = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / DAY), G = Object.keys(Games.LIST); return { game: G[d % G.length], speak: ['echo', 'saypic', 'speaksent'][d % 3] }; },
  done(step) { const t = this.get(); if (t.done[step]) return; t.done[step] = 1; Store.save(); },
  next() { const t = this.get(); return this.KEYS.find(k => !t.done[k]); },
  go() {
    const s = this.next(), k = this.pick();
    if (!s) return this.chest();
    if (s === 'game') return Games.open(k.game);
    if (s === 'warm') return startPractice('mix');
    startPractice(buildPractice(k.speak).length ? k.speak : 'speak');
  },
  chest() { const t = this.get(); if (t.got || this.next()) return; t.got = true; P().gems += 15; Store.save(); Sfx.level(); Haptic.go(Haptic.P.streak); confetti(); toast('Chest opened: +15 gems', '★'); renderChrome(); renderPractice(); },
  html() {
    const t = this.get(), n = this.next(), k = this.pick(), info = { warm: ['Warm up', 'A quick mix'], game: ['Play', Games.LIST[k.game][0]], speak: ['Speak', 'Out loud'] }, ic = { warm: ICON.bolt, game: ICON.target, speak: ICON.mic };
    return `<div class="card trail-card"><div class="tc-top"><div class="mascot" data-pr-m></div><div><h2>Today’s trail</h2><p>${t.got ? 'All done. See you tomorrow!' : n ? 'Three small steps, then a chest.' : 'The chest is yours. Open it!'}</p></div></div>
      <div class="tc-path">${this.KEYS.map(s => `<div class="tc-stop ${t.done[s] ? 'ok' : s === n ? 'now' : ''}"><i>${t.done[s] ? ICON.check || '✓' : ic[s]}</i><b>${info[s][0]}</b><small>${info[s][1]}</small></div>`).join('')}
        <div class="tc-stop chest ${t.got ? 'ok' : n ? '' : 'now'}"><i><svg viewBox="0 0 40 40"><path d="M6 19q0-10 9-10h10q9 0 9 10z" fill="#C4703A"/><path d="M6 19h28v13q0 2-2 2H8q-2 0-2-2z" fill="#A9552A"/><path d="M6 18h28v3.4H6z" fill="#F2BE4A"/><path d="M11 9.6v24M29 9.6v24" stroke="#F2BE4A" stroke-width="2.6"/><rect x="16.5" y="16.5" width="7" height="8.5" rx="1.8" fill="#FFE08A" stroke="#A9552A" stroke-width="1.2"/></svg></i><b>Chest</b><small>+15 gems</small></div></div>
      ${t.got ? '' : `<button class="btn primary" data-trail>${n ? (n === 'warm' ? 'Start' : 'Next step') : 'Open the chest'}</button>`}</div>`;
  }
};
{
  const _c = Runner.complete;
  Runner.complete = function () {
    const before = this.finished, out = _c.apply(this, arguments);
    if (!before && this.finished && this.meta?.mode === 'practice') Trail.done(/^(speak|speaksent|echo|saypic|chatty|soundlab|phrases)$/.test(this.meta.kind) ? 'speak' : 'warm');
    return out;
  };
}
document.addEventListener('click', e => {
  const g = e.target.closest('[data-game]'); if (g) return Games.open(g.dataset.game);
  if (e.target.closest('[data-trail]')) Trail.go();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && Games.on) Games.close(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { try { if (Games.on) Voice.stop(); } catch (e) { /* ignore */ } } });

/* ---------- the Practice tab: trail on top, then the games, then the drills ---------- */
const GAME_ART = {
  catch3: `<svg viewBox="0 0 120 70"><rect width="120" height="70" fill="#2B2463"/><circle cx="98" cy="15" r="7" fill="#FFE9A8"/><path d="M0 70V54h14v-8h12v10h16v-7h12v9h18V46h14v10h14v-6h20v20z" fill="#191445"/>${[[30, 10, 1], [60, 24, 1.15], [90, 34, .85]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cy="9" r="15" fill="#FFB24D" opacity=".25"/><path d="M-8 2q8-6 16 0v14q-8 6-16 0z" fill="#FF7A3D"/><path d="M-3 0q3-2 6 0v18q-3 2-6 0z" fill="#FFC15E"/><path d="M-5-1h10M-5 19h10" stroke="#8A3A12" stroke-width="2"/></g>`).join('')}</svg>`,
  memory: `<svg viewBox="0 0 120 70"><rect width="120" height="70" fill="#F6E3C6"/>${[[12, 0], [47, 1], [82, 0]].map(([x, o]) => `<path d="M${x - 3} 62V26q0-16 14.500-16t14.500 16v36z" fill="#CDBFA8"/><path d="M${x} 62V27q0-13 11.500-13t11.500 13v35z" fill="${o ? '#FFE3A0' : '#B0602C'}"/>${o ? `<path d="M${x + 5} 32h13M${x + 5} 39h13M${x + 5} 46h8" stroke="#C24C07" stroke-width="3" stroke-linecap="round"/>` : `<path d="M${x + 7.500} 18v44M${x + 15.500} 18v44" stroke="#8A4619" stroke-width="1.200"/><circle cx="${x + 18.500}" cy="42" r="2" fill="#F2BE4A"/>`}`).join('')}<rect y="62" width="120" height="8" fill="#D9BE93"/></svg>`,
  spell: `<svg viewBox="0 0 120 70"><rect width="120" height="70" fill="#DDF0E4"/>${[[16, 34, -6, '#fff'], [43, 28, 4, '#fff'], [70, 33, -3, '#fff'], [93, 12, 12, '#FFB24D']].map(([x, y, r, f], i) => `<g transform="rotate(${r} ${x + 10} ${y + 11})"><rect x="${x}" y="${y + 3}" width="22" height="23" rx="5" fill="#1E6B47" opacity=".35"/><rect x="${x}" y="${y}" width="22" height="23" rx="5" fill="${f}"/><path d="${['M7 17l4-11 4 11M8.500 13h5', 'M8 6v11h4q4 0 4-3t-4-3h-4h3q4 0 4-2.500T11 6z', 'M15.500 8q-7-4-8 3.500t8 4', 'M8 6v11M8 6h7M8 11h5M8 17h7'][i]}" transform="translate(${x} ${y})" fill="none" stroke="#C24C07" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('')}</svg>`,
  race: `<svg viewBox="0 0 120 70"><rect width="120" height="70" fill="#CBE6F7"/><path d="M0 34q30-16 60-4t60-6v46H0z" fill="#8CC58A"/><path d="M0 70l34-30h30l56 30z" fill="#E9C79A"/><path d="M58 70L48 42" stroke="#fff" stroke-width="2.500" stroke-dasharray="6 5"/><path d="M88 52V14" stroke="#6B4A2A" stroke-width="2.500"/><path d="M88 14h22v16H88z" fill="#fff"/><path d="M88 14h5.500v4H88zM99 14h5.500v4H99zM93.500 18H99v4h-5.500zM104.500 18h5.500v4h-5.500zM88 22h5.500v4H88zM99 22h5.500v4H99zM93.500 26H99v4h-5.500zM104.500 26h5.500v4h-5.500z" fill="#2A2433"/></svg>`
};
{
  const _rp = renderPractice;
  renderPractice = function () {
    const out = _rp.apply(this, arguments), t = $('#tab-practice'); if (!t || !P()) return out;
    const hero = $('.practice-hero', t); if (!hero) return out;
    const due = SRS.due().length;
    hero.outerHTML = `${Trail.html()}<h3 class="tgroup">Games</h3><div class="gt">${Object.entries(Games.LIST).map(([id, [name, sub]]) => { const s = Games.stars(id).stars; return `<button class="gt-card" data-game="${id}"><span class="gt-art">${GAME_ART[id]}</span><span class="gt-tx"><b>${name}</b><small>${sub}</small><span class="gt-stars" role="img" aria-label="${s} of 3 stars">${[1, 2, 3].map(i => `<i class="${i <= s ? 'on' : ''}">${ICON.star}</i>`).join('')}</span></span></button>`; }).join('')}</div>`;
    /* Memory Doors replaces the old matching drill, and reviewing due words gets its own tile. */
    const m = $('[data-practice="matching"]', t); if (m) m.outerHTML = `<button class="tr-tile" data-practice="catch"><span class="ic">${ICON.target}</span><b>Spot the mistake</b><small>One word is wrong</small></button>`;
    $$('.tgroup', t).forEach(h => { if (h.textContent === 'Quick games') h.textContent = 'Quick drills'; });
    if (due) { const f = $('[data-practice="mistakes"]', t); if (f) f.insertAdjacentHTML('beforebegin', `<button class="tr-tile" data-practice="water"><span class="ic">${ICON.book}</span><b>Review</b><small>Words you may forget soon</small></button>`); }
    paintMascot($('[data-pr-m]', t), P().mascot, Trail.next() ? 'happy' : 'cheer', false);
    return out;
  };
  if (typeof UI !== 'undefined' && UI.tab === 'practice' && P()) renderPractice();
}
