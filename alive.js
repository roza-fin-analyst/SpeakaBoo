/* =====================================================================
   GabBoo · alive.js: characters, sound and screens that feel alive.
   The drawings are never changed here, only how they move:
     1. A change of mood blends (a soft squash hides the switch) and nothing
        restarts when the mood is the same.
     2. A feeling has a beginning and an end: Boo cheers, then calms down.
     3. Idle life: breathing, glances, eyes that follow your finger, a
        nod while speaking, and a giggle when you tap a character.
     4. Sound: one small "room" for every note, a real wooden bar tone,
        and a little wordless voice for each character (uh-oh, woo-hoo…).
     5. Screens slide the way you move; lessons open from what you tapped.
   Everything rests when the phone asks for reduced motion.
   ===================================================================== */
const Alive = (() => {
  const calmQ = matchMedia('(prefers-reduced-motion: reduce)'), calm = () => calmQ.matches, R = Math.random;
  const meta = new WeakMap(), _paint = paintMascot;
  const AFTER = { cheer: ['happy', 2400], star: ['happy', 2600], love: ['happy', 2900], laugh: ['happy', 2100], proud: ['happy', 2300], giggle: ['happy', 1700], boo: ['giggle', 1300], shocked: ['oops', 850], oops: ['think', 1900], dizzy: ['happy', 2000], pout: ['think', 1900], cry: ['think', 2400] };
  const SQUASH = [{ transform: 'scale(1,1)' }, { transform: 'scale(1.07,.92)', offset: .28 }, { transform: 'scale(.965,1.05)', offset: .62 }, { transform: 'scale(1,1)' }];

  paintMascot = function (el, kind, mood = 'happy', animate = true) {
    if (!el) return;
    const svg = el.querySelector(':scope > svg:not(.face-out)'), m = meta.get(el), wear = typeof wearOverlay === 'function' ? wearOverlay(kind).length : 0, key = [kind, mood, wear].join('|');   // never measure here: it would make the phone lay out the page for every character
    if (m && svg && m.key === key) {   // same face: never redraw it
      if (animate && !el.classList.contains('m-' + mood)) { [...el.classList].filter(c => c.startsWith('m-')).forEach(c => el.classList.remove(c)); el.classList.add('m-' + mood); }
      return;
    }
    const now = performance.now(), blend = svg && m && m.kind === kind && !calm() && now - m.at > 60 && el.clientWidth >= 40;
    el.querySelectorAll(':scope > .face-out').forEach(x => x.remove());
    _paint(el, kind, mood, animate);
    const mine = { key, kind, mood, at: now }; meta.set(el, mine);
    if (blend) {
      const fresh = el.querySelector(':scope > svg');
      svg.classList.add('face-out'); svg.setAttribute('aria-hidden', 'true'); if (getComputedStyle(el).position === 'static') el.style.position = 'relative'; el.append(svg);
      const f = svg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, easing: 'ease-out', fill: 'forwards' }); f.onfinish = f.oncancel = () => svg.remove();
      [fresh, svg].forEach(x => x && x.animate(SQUASH, { duration: 380, easing: 'ease-out' }));
    }
    const next = animate && AFTER[mood]; if (next) setTimeout(() => { if (el.isConnected && meta.get(el) === mine) settle(el, kind, next[0]); }, next[1]);
  };
  /** The feeling fades: same body, calmer face, no second jump. */
  function settle(el, kind, mood) { paintMascot(el, kind, mood, false); [...el.classList].filter(c => c.startsWith('m-')).forEach(c => el.classList.remove(c)); }

  /* ---------- idle life ---------- */
  const seen = () => [...document.querySelectorAll('.mascot, .sky-boo, .stage-boo')].filter(el => { if (!meta.has(el)) return false; const r = el.getBoundingClientRect(); return r.width >= 54 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth && !el.closest('[hidden]'); });
  const look = (el, x, y, ms) => { el.style.setProperty('--gx', x.toFixed(1) + 'px'); el.style.setProperty('--gy', y.toFixed(1) + 'px'); clearTimeout(el._look); el._look = setTimeout(() => { el.style.removeProperty('--gx'); el.style.removeProperty('--gy'); }, ms); };
  const ACTS = [el => look(el, (R() < .5 ? -1 : 1) * 3, R() * 2 - 1, 900), el => { look(el, -2.6, 0, 1500); setTimeout(() => look(el, 2.6, 0, 700), 620); }, el => act(el, 'tilt'), el => act(el, 'hop'), el => look(el, 1.5, -3, 1100)];
  function act(el, name) { const s = el.querySelector(':scope > svg'); if (!s || calm()) return; const K = { tilt: [[{ rotate: '0deg' }, { rotate: (R() < .5 ? '-' : '') + '6deg', offset: .35 }, { rotate: (R() < .5 ? '-' : '') + '6deg', offset: .7 }, { rotate: '0deg' }], 1300], hop: [[{ translate: '0 0' }, { translate: '0 3%', offset: .2 }, { translate: '0 -9%', offset: .5 }, { translate: '0 1.5%', offset: .8 }, { translate: '0 0' }], 620], poke: [[{ rotate: '0deg' }, { rotate: '-9deg' }, { rotate: '7deg' }, { rotate: '-4deg' }, { rotate: '0deg' }], 520] }[name]; s.animate(K[0], { duration: K[1], easing: 'ease-in-out' }); }
  setInterval(() => { if (document.hidden || calm()) return; const v = seen(); document.querySelectorAll('.alive').forEach(x => { if (!v.includes(x)) x.classList.remove('alive'); }); v.slice(0, 6).forEach(el => el.classList.add('alive')); if (v.length && R() < .62) { const el = v[Math.floor(R() * Math.min(v.length, 6))]; if (!el.classList.contains('talks')) ACTS[Math.floor(R() * ACTS.length)](el); } }, 1500);
  let tapAt = { x: innerWidth / 2, y: innerHeight / 2, t: 0 };
  document.addEventListener('pointerdown', e => {
    tapAt = { x: e.clientX, y: e.clientY, t: Date.now() }; if (calm()) return;
    seen().slice(0, 5).forEach(el => { const r = el.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2, d = Math.hypot(dx, dy) || 1; look(el, dx / d * 3.4, dy / d * 2.8, 1000); });
  }, { passive: true, capture: true });
  document.addEventListener('click', e => {   // tap a character: it wobbles and giggles
    const el = e.target.closest && e.target.closest('.mascot'); if (!el || !meta.has(el) || el.closest('button, a, label, .coach, [data-go], [role="button"]') || el.clientWidth < 54) return;
    const m = meta.get(el); act(el, 'poke'); paintMascot(el, m.kind, 'giggle', true); Voicebox.emote(m.kind, 'giggle', true); Haptic.go([12]);
  });
  /* ---------- a nod while the character speaks ---------- */
  { const _play = Voice.play; let turn = 0; Voice.play = function (text, lang, rate, who, emo) {
      const out = _play.apply(this, arguments), id = typeof who === 'string' ? who : who && who.id; if (!id || !text) return out; const me = ++turn, els = seen().filter(el => meta.get(el).kind === id).slice(0, 2);
      document.querySelectorAll('.talks').forEach(x => x.classList.remove('talks')); els.forEach(el => el.classList.add('talks')); const stop = () => { if (me === turn) document.querySelectorAll('.talks').forEach(x => x.classList.remove('talks')); };
      Promise.resolve(out).then(() => setTimeout(stop, 120), stop); setTimeout(stop, 9000); return out; }; }

  /* ---------- screens ---------- */
  { const _st = showTab; let prev = null; const order = ['now', 'learn', 'letters', 'quran', 'chat', 'practice', 'league', 'quests', 'profile'];
    showTab = function (tab, ...r) { const from = prev, sec = $('#tab-' + tab); prev = tab; if (sec) sec.style.setProperty('--tx', (from && from !== tab ? Math.sign(order.indexOf(tab) - order.indexOf(from)) * 26 : 0) + 'px'); const out = _st.call(this, tab, ...r); if (from === tab && sec) sec.classList.remove('tab-in'); if (from !== tab && tab !== 'learn') toTop(); return out; }; }
  function toTop() { const m = $('#tab-' + UI.tab); if (m) m.scrollTop = 0; }
  /** A full-screen layer grows out of the thing that was tapped. */
  function bloom(el) {
    if (!el || api.hold || calm() || el.hidden || !el.animate) return; const fresh = Date.now() - tapAt.t < 1500, x = fresh ? tapAt.x : innerWidth / 2, y = fresh ? tapAt.y : innerHeight / 2, far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 20;
    el.animate([{ clipPath: `circle(24px at ${x}px ${y}px)`, opacity: .4 }, { opacity: 1, offset: .25 }, { clipPath: `circle(${far}px at ${x}px ${y}px)`, opacity: 1 }], { duration: 460, easing: 'cubic-bezier(.3, .1, .2, 1)' });
  }
  { const _o = Runner.open; Runner.open = function () { const l = $('#lesson'), was = l && !l.hidden, out = _o.apply(this, arguments); if (!was) { l.classList.add('bloomed'); l.classList.toggle('instant', api.hold); bloom(l); } return out; }; }
  if (typeof Games === 'object') { const _g = Games.open; Games.open = function () { const was = !!this.on, out = _g.apply(this, arguments); if (!was && this.on) bloom($('#game')); return out; }; }
  const api = { act, look, bloom, toTop, settle, calm, seen, hold: false, moodOf: el => (meta.get(el) || {}).mood };
  return api;
})();

/* ---------- Sound: one room, wooden bars, and small voices ---------- */
const Voicebox = (() => {
  let ctx = null, inp = null, vbus = null, lastEmote = 0, boost = 1;
  function room(c) {
    if (ctx === c && inp) return inp; ctx = c;
    const lim = c.createDynamicsCompressor(); lim.threshold.value = -9; lim.ratio.value = 8; lim.attack.value = .004; lim.release.value = .16; lim.connect(c.destination);
    inp = c.createGain(); inp.connect(lim); vbus = c.createGain(); vbus.connect(inp);
    const len = Math.floor(c.sampleRate * .85), ir = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); let lp = 0; for (let i = 0; i < len; i++) { const k = i / len; lp += ((Math.random() * 2 - 1) - lp) * (.55 - .4 * k); d[i] = lp * Math.pow(1 - k, 3.2); } }
    const wet = c.createGain(), cv = c.createConvolver(); cv.buffer = ir; wet.gain.value = .2; inp.connect(cv).connect(wet).connect(lim); return inp;
  }
  const live = () => { if (!Sound.on()) return null; try { if (!Sound.ready() && !(Sfx.ctx && Sfx.ctx.length)) { /* still waking up: schedule anyway */ } return Sfx.ctx; } catch (e) { return null; } };
  const near = f => f * Math.pow(2, (Math.random() * 8 - 4) / 1200);   // nobody plays the same note twice exactly
  Object.assign(Sfx, {
    tone(f, t0, dur, type = 'sine', g = .14) { const c = live(); if (!c) return; try { const o = c.createOscillator(), v = c.createGain(), t = c.currentTime + t0; o.type = type; o.frequency.setValueAtTime(near(f), t); v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(g * boost, t + .012); v.gain.exponentialRampToValueAtTime(.0001, t + Math.max(.03, dur)); o.connect(v).connect(room(c)); o.start(t); o.stop(t + dur + .04); } catch (e) { /* audio unavailable */ } },
    sweep(f0, f1, t0, dur, type = 'sine', g = .1) { const c = live(); if (!c) return; try { const o = c.createOscillator(), v = c.createGain(), t = c.currentTime + t0; o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur); v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(g * boost, t + .03); v.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(v).connect(room(c)); o.start(t); o.stop(t + dur + .04); } catch (e) { /* ignore */ } },
    noise(t0, dur, freq, q = 1, g = .12, type = 'bandpass', sweepTo) { const c = live(); if (!c) return; try { const n = Math.ceil(c.sampleRate * dur), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n); const s = c.createBufferSource(), f = c.createBiquadFilter(), v = c.createGain(), t = c.currentTime + t0; s.buffer = buf; f.type = type; f.frequency.setValueAtTime(freq, t); if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + dur); f.Q.value = q; v.gain.setValueAtTime(g * boost, t); v.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(f).connect(v).connect(room(c)); s.start(t); s.stop(t + dur + .02); } catch (e) { /* ignore */ } },
    /** A marimba bar: warm body, a quick high partial, and the soft knock of the mallet. */
    bar(f, t0, dur = .45, g = .16) { this.tone(f, t0, dur * 1.25, 'sine', g); this.tone(f * 3.93, t0, dur * .2, 'sine', g * .2); this.tone(f * 9.6, t0, .05, 'sine', g * .06); this.noise(t0, .018, Math.min(3200, f * 3), 1.2, g * .55); },
    /** A window lights up. */
    lamp(i = 0) { const f = 523.25 * Math.pow(2, [0, 2, 4, 7, 9, 12, 14][Math.min(6, i)] / 12); this.noise(0, .03, 2400, 2, .1); this.bar(f, .03, .7, .13); this.bar(f * 1.5, .12, .9, .06); }
  });
  /* A small wordless voice: a soft reed through two moving mouth shapes. */
  const VOW = { a: [820, 1350], o: [480, 900], u: [330, 760], e: [520, 1900], i: [320, 2300], m: [260, 1000] };
  function syl(c, base, t0, dur, notes, v0, v1, g) {
    const t = c.currentTime + t0, o = c.createOscillator(), o2 = c.createOscillator(), vib = c.createOscillator(), vg = c.createGain(), mix = c.createGain(), out = c.createGain(); o.type = 'triangle'; o2.type = 'sawtooth'; const g2 = c.createGain(); g2.gain.value = .35;
    [o, o2].forEach(x => notes.forEach((n, i) => { const f = base * n, at = t + dur * (notes.length > 1 ? i / (notes.length - 1) : 0); i ? x.frequency.exponentialRampToValueAtTime(f, at) : x.frequency.setValueAtTime(f, at); }));
    vib.frequency.value = 6.2; vg.gain.value = base * .012; vib.connect(vg); vg.connect(o.frequency); vg.connect(o2.frequency); o.connect(mix); o2.connect(g2).connect(mix);
    [0, 1].forEach(k => { const b = c.createBiquadFilter(), bg = c.createGain(); b.type = 'bandpass'; b.Q.value = k ? 7 : 4; b.frequency.setValueAtTime(VOW[v0][k], t); b.frequency.exponentialRampToValueAtTime(VOW[v1][k], t + dur * .8); bg.gain.value = k ? .55 : 1.1; mix.connect(b).connect(bg).connect(out); }); const body = c.createGain(); body.gain.value = .3; mix.connect(body).connect(out);
    out.gain.setValueAtTime(.0001, t); out.gain.exponentialRampToValueAtTime(g, t + Math.min(.05, dur * .3)); out.gain.setValueAtTime(g, t + dur * .6); out.gain.exponentialRampToValueAtTime(.0001, t + dur); room(c); out.connect(vbus); [o, o2, vib].forEach(x => { x.start(t); x.stop(t + dur + .03); });
  }
  const SAY = {
    cheer: (s) => { s(0, .16, [1.1, 1.35], 'u', 'u'); s(.2, .36, [1.45, 1.8, 1.4], 'u', 'o'); },            // woo-hoo!
    star: (s) => s(0, .5, [1.1, 1.3, 1.75], 'o', 'a'), love: (s) => s(0, .62, [1.35, 1.42, 1.05], 'a', 'o'),       // ooh! / aww
    proud: (s) => { s(0, .14, [1.05, 1.1], 'm', 'm'); s(.18, .28, [1.3, 1.22], 'm', 'e'); }, happy: (s) => s(0, .2, [1.15, 1.3], 'm', 'a'),
    laugh: (s) => [1.5, 1.42, 1.34, 1.27, 1.2].forEach((n, i) => s(i * .115, .085, [n, n * .94], 'e', 'a')), giggle: (s) => [1.6, 1.72, 1.6, 1.8].forEach((n, i) => s(i * .1, .07, [n, n * .95], 'i', 'e')),
    oops: (s) => { s(0, .15, [1.3, 1.26], 'a', 'a'); s(.21, .3, [1, .9], 'o', 'o'); }, shocked: (s) => s(0, .17, [1.4, 1.95], 'a', 'a'),   // uh-oh / ah!
    think: (s) => s(0, .42, [.98, .92, 1.18], 'm', 'm'), pout: (s) => s(0, .38, [1.05, .84], 'm', 'o'), cry: (s) => { s(0, .3, [1.2, 1.02], 'o', 'u'); s(.34, .34, [1.05, .84], 'o', 'u'); }, dizzy: (s) => s(0, .6, [1, 1.25, .95, 1.15], 'o', 'a'),
    boo: (s) => s(0, .5, [1.35, 1.5, 1.02], 'u', 'u')
  };
  const LEVEL = /*LEVEL*/{ cheer: 3.61, star: 1.57, love: 1.24, proud: 2.84, happy: 1.98, laugh: 2.73, giggle: 7.38, oops: 2.92, shocked: 2.88, think: 5.83, pout: 2.38, cry: 2.05, dizzy: 1.54, boo: 4.13 }/*END*/;   // measured so every feeling is equally loud
  function emote(kind, mood, sure = false, g = .085) {
    const c = live(); if (!c || !SAY[mood]) return; const now = Date.now(); if (!sure && (now - lastEmote < 1300 || (window.speechSynthesis && speechSynthesis.speaking))) return; lastEmote = now; room(c); try { vbus.gain.cancelScheduledValues(c.currentTime); vbus.gain.setValueAtTime(1, c.currentTime); } catch (e) { /* ignore */ }
    const base = 340 * Math.max(.72, Math.min(1.4, (typeof VOICES === 'object' && VOICES[kind] || [1.1])[0])) * (.97 + Math.random() * .06);
    try { SAY[mood]((t0, dur, notes, a, b) => syl(c, base, t0 + .02, dur, notes, a, b, g * (LEVEL[mood] || 1))); } catch (e) { /* audio unavailable */ }
  }
  /* When characters speak up: always for a mistake or a big moment, now and then for a normal right answer. */
  { const _p = React.play; React.play = function (el, kind, mood) { const out = _p.apply(this, arguments); const often = { cheer: .4, proud: .35, laugh: .5 }[mood] ?? 1; if (el && Math.random() < often) setTimeout(() => emote(kind, mood), /oops|shocked|cry|pout|dizzy/.test(mood) ? 330 : 420); return out; }; }
  Object.assign(Sfx, { giggle() { emote('mandu', 'giggle', true); }, boo() { emote('mandu', 'boo', true, .13); this.noise(0, .25, 700, .8, .05, 'bandpass', 1800); } });
  /* ---------- heard on a small phone speaker ----------
     Phones play almost nothing below 450 Hz, so quiet or low sounds vanish. The low ones
     are re-voiced on wooden bars, and every sound is set to a measured loudness. */
  Object.assign(Sfx, {
    wrong() { this.bar(659, 0, .24, .12); this.bar(523, .15, .42, .12); },                                 // two soft wooden steps down: not quite
    soft() { this.bar(587, 0, .3, .1); },
    pop() { this.bar(784, 0, .12, .1); this.bar(1175, .05, .16, .08); },
    creak() { this.noise(0, .34, 900, 9, .3, 'bandpass', 1700); this.sweep(560, 760, .02, .3, 'triangle', .035); this.bar(1047, .3, .7, .06); },   // a door swings open
    rattle() { [0, .07, .15].forEach(t => this.noise(t, .035, 1500, 3, .35)); this.bar(440, 0, .12, .07); },                                       // still locked
    unlock() { this.noise(0, .03, 3200, 4, .4); this.noise(.11, .05, 1900, 3, .5); this.bar(1319, .14, .4, .08); }
  });
  const LOUD = /*LOUD*/{ tap: 11.17, correct: 2.44, wrong: 2.29, complete: 2.41, level: 2.22, pop: 2.81, whoosh: 1, chime: 2.77, page: 4.24, soft: 3.44, streakEnd: 4.16, fanfare: 2.84, lamp: 2.35, creak: 2.69, rattle: 10.46, unlock: 3.49 }/*END*/;
  Object.keys(LOUD).forEach(k => { const f = Sfx[k]; if (typeof f === 'function') Sfx[k] = function () { const was = boost; boost = was === 1 ? LOUD[k] : was; try { return f.apply(this, arguments); } finally { boost = was; } }; });
  /* The learner's sentence always wins: a character's little voice fades as soon as real speech starts. */
  { const _pl = Voice.play; Voice.play = function (text) { if (text && vbus && ctx) try { vbus.gain.cancelScheduledValues(ctx.currentTime); vbus.gain.setTargetAtTime(.0001, ctx.currentTime, .04); } catch (e) { /* ignore */ } return _pl.apply(this, arguments); }; }
  /* Phones put sound to sleep after a call, a lock or a tab change. Any touch wakes it again. */
  Sound.ready = function () { try { const AC = window.AudioContext || window.webkitAudioContext; if (!Sfx.ctx || Sfx.ctx.state === 'closed') Sfx.ctx = new AC(); const c = Sfx.ctx; if (c.state !== 'running' && c.resume) { const r = c.resume(); if (r && r.catch) r.catch(() => {}); } return c.state === 'running'; } catch (e) { return false; } };
  ['pointerdown', 'pointerup', 'keydown'].forEach(ev => document.addEventListener(ev, () => { if (Sound.on() && (!Sfx.ctx || Sfx.ctx.state !== 'running')) Sound.ready(); }, { passive: true, capture: true }));
  ['sad', 'whisper', 'calm'].forEach(k => { if (EMO_TTS[k]) EMO_TTS[k].v = Math.max(EMO_TTS[k].v, k === 'whisper' ? .8 : 1); });   // a sad line must still be heard
  return { emote, room, SAY, LOUD, LEVEL };
})();

/* =====================================================================
   The phone's back button. It closes whatever is on top, asks before
   leaving a lesson, goes back to Today, and only then leaves the app.
   ===================================================================== */
(() => {
  let armed = !!(history.state && history.state.gb);
  const arm = () => { if (armed) return; try { history.pushState({ gb: 1 }, ''); armed = true; } catch (e) { /* no history here */ } };
  const shown = s => [...document.querySelectorAll(s)].filter(e => !e.hidden && e.getClientRects().length).pop();
  const press = e => { if (e) e.click(); return true; };
  /** Close the top window. False when there is nothing left to close. */
  function back() {
    if (shown('#splash')) return true;
    let w;
    if (shown('.rd-show, .dark')) { document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); return true; }
    if ((w = shown('.lg-fx, #cele'))) return press(w.querySelector('button'));
    if (shown('#sheet')) { closeSheet(); return true; }
    if ((w = shown('#modal'))) return press(w.querySelector('#q-stay'));   // "out of hearts" waits for a choice
    if ((w = shown('.pw-x'))) return press(w);
    if (shown('#paywall, #auth, #ob')) return false;
    if ((w = shown('.rt'))) return press(w.querySelector('.rt-top button'));
    if ((w = shown('#call-end'))) return press(w);
    if (shown('#lesson')) { Runner.askQuit(); return true; }
    if ((w = shown('#tk-back'))) return press(w);
    if (P() && UI.tab !== 'now' && shown('#app')) { showTab('now'); return true; }
    return false;
  }
  window.addEventListener('popstate', () => {
    armed = !!(history.state && history.state.gb); if (armed) return;
    if (back()) arm(); else toast('Press back again to leave');
  });
  document.addEventListener('click', arm, true);
})();
