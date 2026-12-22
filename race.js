/* =====================================================================
   GabBoo · Race Day.
   A side-on race through the city of the language you are learning.
   Your answers drive your Boo; the rival answers at its own pace.
     count  3, 2, 1, Go
     run    scenery scrolls past in five depths, both runners hop along,
            a right answer gives a push, three in a row gives a boost
     end    the finish arch rolls in and the winner breaks the ribbon
   Also used by the Boo Cup (league.js) through Games.open('race', opts):
     { cup, title, rival, pace, onEnd(won), onClose() }
   ===================================================================== */
{
  const T = (en, bn) => (window.I18N && I18N.BN ? bn : en);
  const tile = (w, h, body) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`)}")`;
  const tree = (x, s, a, b) => `<g transform="translate(${x} 60) scale(${s})"><path d="M-2.500 0L-1.500-20h3L2.500 0z" fill="#8A5B36"/><circle cy="-29" r="14" fill="${b}"/><circle cx="-8" cy="-22" r="9" fill="${b}"/><circle cx="9" cy="-21" r="9" fill="${b}"/><circle cx="-4" cy="-32" r="8" fill="${a}"/></g>`;
  const flags = ['#C24C07', '#FFC23D', '#7157D9', '#2F9E6B', '#E5484D', '#3E8FD0'];
  const ART = {
    clouds: [320, tile(320, 70, '<g fill="#fff" opacity=".85"><path d="M30 40a10 10 0 0 1 3-19 15 15 0 0 1 28-3 11 11 0 0 1 14 22z"/><path d="M190 58a7 7 0 0 1 2-14 11 11 0 0 1 21-2 8 8 0 0 1 10 16z" opacity=".75"/></g>')],
    trees: [260, tile(260, 62, tree(24, .95, '#8FCB7A', '#64AB5C') + tree(78, .7, '#A3D58B', '#78B96A') + tree(142, 1.05, '#86C476', '#5A9F55') + tree(206, .8, '#A3D58B', '#6DB163') + '<path d="M0 62v-7q30-9 60-2t70-1 70 0 60 3v7z" fill="#6FB267"/>')],
    fence: [150, tile(150, 40, `<path d="M0 7Q37.500 21 75 7T150 7" fill="none" stroke="#7A5A3C" stroke-width="1.500"/>${[8, 24, 40, 56, 83, 99, 115, 131].map((x, i) => { const u = (x % 75) / 75, y = 7 + 28 * u * (1 - u); return `<path d="M${x} ${y.toFixed(1)}h11l-5.500 11z" fill="${flags[i % 6]}"/>`; }).join('')}<path d="M0 27h150M0 35h150" stroke="#fff" stroke-width="3"/><path d="M1.500 5v35M76.500 5v35" stroke="#F1E6D6" stroke-width="4" stroke-linecap="round"/><path d="M38.500 24v16M113.500 24v16" stroke="#fff" stroke-width="3"/>`)],
    road: [120, tile(120, 100, '<path d="M0 0h120v100H0z" fill="#D98B5F"/><path d="M0 0h120v5H0z" fill="#B96C43"/><path d="M0 46h120" stroke="#fff" stroke-width="3" opacity=".85"/><path d="M0 97h120" stroke="#fff" stroke-width="5" opacity=".9"/><g fill="#C87A50"><path d="M14 18h16v3H14zM70 30h22v3H70zM40 62h20v3H40zM96 76h14v3H96zM6 84h18v3H6z"/></g><g fill="#E6A07A"><path d="M44 12h14v2.500H44zM100 20h12v2.500h-12zM16 56h14v2.500H16zM72 68h16v2.500H72zM52 88h12v2.500H52z"/></g>')]
  };
  const SPEED = { clouds: .06, trees: .34, fence: .72, road: 1 };
  const CHECK = 'conic-gradient(#2A2433 25%, #fff 0 50%, #2A2433 0 75%, #fff 0) 0 0 / 12px 12px';

  Games.race = function (g, body) {
    const p = P(), o = g.opts || {}, pool = this.words(20), GOAL = 10, wins = this.stars('race').stars, pace = o.pace || [6600, 5600, 4700, 4200][wins] || 5600;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    /* The rival is never the same colour as you. */
    const rgb = k => (MASCOT_ART[k]?.d || '#000000').match(/\w\w/g).map(h => parseInt(h, 16)), own = rgb(p.mascot), far = k => rgb(k).reduce((n, v, i) => n + Math.abs(v - own[i]), 0) > 150;
    const rival = o.rival || shuffle([...new Set([...courseCast(), 'horangi', 'ori', 'nabi'])].filter(x => x !== p.mascot && far(x)))[0] || 'horangi', rName = (MASCOTS[rival] || {}).name || 'Zap';

    body.innerHTML = `<div class="rc">
        <div class="rc-map" aria-hidden="true"><i class="rc-line"></i><i class="rc-fill" id="rc-fill"></i><span class="rc-pin him mascot" id="rc-ph"></span><span class="rc-pin me mascot" id="rc-pm"></span><i class="rc-goal"></i></div>
        <div class="rc-scene" id="rc-scene">
          <i class="rc-lay clouds"></i><div class="rc-city" id="rc-city">${window.citySceneSVG(course().code, 'day')}</div><i class="rc-lay trees"></i><i class="rc-lay fence"></i><i class="rc-lay road"></i>
          <div class="rc-arch back" id="rc-ab"><b>${T('FINISH', 'শেষ')}</b><i></i></div>
          <div class="rc-run him" id="rc-him"><i class="rc-sh"></i><div class="mascot rc-bd" id="gr-him"></div><small>${esc(rName)}</small></div>
          <div class="rc-tape" id="rc-tape"></div>
          <div class="rc-run me" id="rc-me"><i class="rc-sh"></i><div class="mascot rc-bd" id="gr-me"></div><small>${T('You', 'আপনি')}</small></div>
          <div class="rc-arch front" id="rc-af"></div>
          <canvas id="rc-fx"></canvas><b class="rc-pos" id="rc-pos"></b><b class="rc-say" id="rc-say" role="status"></b><b class="rc-count" id="rc-count"></b>
        </div></div><div class="gr-q" id="gr-q"></div>`;
    const scene = $('#rc-scene'), lay = Object.keys(ART).map(k => { const el = $('.rc-lay.' + k, scene); el.style.backgroundImage = ART[k][1]; return [el, ART[k][0], SPEED[k]]; });
    const M = { el: $('#rc-me'), bd: $('#gr-me'), sh: $('#rc-me .rc-sh'), kind: p.mascot, to: 0, at: 0, v: 0, ph: 0, push: 0, trip: 0 }, H = { el: $('#rc-him'), bd: $('#gr-him'), sh: $('#rc-him .rc-sh'), kind: rival, to: 0, at: 0, v: 0, ph: .5, push: 0, trip: 0 };
    const face = (r, m, back) => { if (r.mood === m) return; r.mood = m; paintMascot(r.bd, r.kind, m, false); clearTimeout(r.ft); if (back) r.ft = this.later(g, () => { if (phase !== 'end') face(r, 'happy'); }, back); };
    let phase = 'count', lock = true, k = 0, W = scene.clientWidth, SH = scene.clientHeight, dist = 0, speed = 0, lead = 0, arch = null, winner = null, broke = 0, last = performance.now(), nextStep = 0;
    face(M, 'happy'); face(H, 'happy'); paintMascot($('#rc-pm'), p.mascot, 'happy', false); paintMascot($('#rc-ph'), rival, 'happy', false);

    /* ---- small things that fly: dust, speed lines, ribbon and confetti ---- */
    const cv = $('#rc-fx'), cx = cv.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1), bits = [];
    cv.width = W * dpr; cv.height = SH * dpr; cx.scale(dpr, dpr);
    const puff = (x, y, n, big) => { if (calm) return; for (let i = 0; i < n && bits.length < 160; i++) bits.push({ t: 'dust', x: x + Math.random() * 10 - 5, y: y - Math.random() * 3, vx: -40 - Math.random() * 60, vy: -14 - Math.random() * 26, r: (big ? 5 : 3) + Math.random() * 3, life: .5 + Math.random() * .25, age: 0 }); };
    const lines = n => { if (calm) return; for (let i = 0; i < n; i++) bits.push({ t: 'line', x: W + Math.random() * 90, y: SH * (.1 + Math.random() * .85), vx: -900 - Math.random() * 500, vy: 0, r: 40 + Math.random() * 60, life: .6, age: 0 }); };
    const party = (x, y) => { if (calm) return; for (let i = 0; i < 70; i++) { const a = Math.random() * 6.28, s = 60 + Math.random() * 210; bits.push({ t: 'conf', x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 90, r: 3 + Math.random() * 3.5, c: flags[i % 6], a, life: 1.3 + Math.random() * .6, age: 0 }); } };
    const paintBits = dt => {
      cx.clearRect(0, 0, W, SH);
      for (let i = bits.length - 1; i >= 0; i--) { const b = bits[i]; b.age += dt; if (b.age > b.life) { bits.splice(i, 1); continue; }
        b.x += b.vx * dt; b.y += b.vy * dt; const f = 1 - b.age / b.life;
        if (b.t === 'dust') { cx.globalAlpha = f * .6; cx.fillStyle = '#F7DEC8'; cx.beginPath(); cx.arc(b.x, b.y, b.r * (1.6 - f * .6), 0, 7); cx.fill(); }
        else if (b.t === 'line') { cx.globalAlpha = f * .75; cx.fillStyle = '#fff'; cx.fillRect(b.x, b.y, b.r, 2.500); }
        else { b.vy += 330 * dt; b.a += 9 * dt; cx.globalAlpha = Math.min(1, f * 2); cx.fillStyle = b.c; cx.save(); cx.translate(b.x, b.y); cx.rotate(b.a); cx.fillRect(-b.r, -b.r / 2, b.r * 2, b.r); cx.restore(); } }
      cx.globalAlpha = 1;
    };
    const say = (txt, cls = '') => { const e = $('#rc-say'); if (!e) return; e.className = 'rc-say'; void e.offsetWidth; e.textContent = txt; e.className = 'rc-say on ' + cls; clearTimeout(say.t); say.t = setTimeout(() => { e.className = 'rc-say'; }, 1500); };

    /* ---- one frame ---- */
    const runner = (r, dt, x) => {
      /* Hop: a fast rise, a soft landing with a squash and a puff of dust. */
      const go = phase === 'count' ? 0 : Math.max(.25, speed / 105) * (r.trip > 0 ? .5 : 1), was = Math.floor(r.ph); r.ph += dt * (1.55 + go * .75) * (phase === 'count' ? .55 : 1);
      const up = Math.abs(Math.sin(Math.PI * r.ph)), hgt = phase === 'count' ? 3 : 8 + r.push * 9, sq = (1 - up) * (.06 + r.push * .05);
      if (Math.floor(r.ph) !== was && phase !== 'count') puff(x + 16, r === M ? SH - 13 : SH - 56, r.push > .3 ? 4 : 2, r.push > .3);
      r.push = Math.max(0, r.push - dt * 1.5); r.trip = Math.max(0, r.trip - dt);
      const lean = phase === 'count' ? 0 : 5 + r.push * 13 + (r.trip > 0 ? Math.sin(r.trip * 26) * 13 : 0);
      r.el.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
      r.bd.style.transform = calm ? '' : `translate3d(0,${(-up * hgt).toFixed(1)}px,0) rotate(${lean.toFixed(1)}deg) scale(${(1 + sq + r.push * .07).toFixed(3)},${(1 - sq - r.push * .04).toFixed(3)})`;
      r.sh.style.transform = `scale(${(1 - up * .28).toFixed(2)})`; r.x = x;
    };
    const frame = t => {
      if (this.on !== g || g.over) return; const dt = Math.min(.05, (t - last) / 1000); last = t;
      if (phase === 'run') {   // the rival "answers" in small uneven steps, and eases off when it is far ahead
        if (t > nextStep) { H.to = Math.min(GOAL, H.to + .5); H.push = Math.max(H.push, .35); nextStep = t + pace / 2 * (.65 + Math.random() * .7) * (H.to - M.to > 3 ? 1.3 : 1); if (H.to >= GOAL) finishRun(H); }
      }
      for (const r of [M, H]) { r.v += ((r.to - r.at) * 34 - r.v * 9.500) * dt; r.at += r.v * dt; }
      const want = phase === 'count' ? 0 : phase === 'end' ? 330 : 112 + M.push * 300 - (M.trip > 0 ? 80 : 0); speed += (want - speed) * Math.min(1, dt * 5); dist += speed * dt;
      if (!calm) for (const [el, w, f] of lay) el.style.transform = `translate3d(${-((dist * f) % w).toFixed(1)}px,0,0)`;
      const prog = Math.min(1, Math.max(M.at, H.at) / GOAL); $('#rc-city').style.transform = `translate3d(${(-prog * W * .28).toFixed(1)}px,0,0)`;
      const rw = M.el.offsetWidth, gap = Math.max(-.27, Math.min(.31, (M.at - H.at) * .055)) * W, mid = W * .5 - rw / 2;
      runner(H, dt, mid - gap + W * .075); runner(M, dt, mid + gap - W * .075);   // side by side when level
      const front = M.at - H.at; if (phase === 'run' && Math.abs(front) > .35) { const s = front > 0 ? 1 : -1; if (s !== lead) { if (lead) say(s > 0 ? T('You’re in front!', 'আপনি এগিয়ে!') : T(rName + ' is in front!', I18N.t(rName) + ' এগিয়ে!'), s > 0 ? 'good' : ''); lead = s; $('#rc-pos').textContent = s > 0 ? T('1st', '১ম') : T('2nd', '২য়'); $('#rc-pos').className = 'rc-pos on ' + (s > 0 ? 'good' : ''); } }
      const at = r => `calc(${Math.max(0, Math.min(1, r.at / GOAL)).toFixed(4)} * (100% - 40px))`; $('#rc-pm').style.left = at(M); $('#rc-ph').style.left = at(H); $('#rc-fill').style.width = at(M);
      if (arch != null) {   // the finish rolls in with the ground
        arch -= speed * dt * (calm ? 3 : 1); const tr = `translate3d(${arch.toFixed(1)}px,0,0)`; $('#rc-ab').style.transform = tr; $('#rc-af').style.transform = tr; const tp = $('#rc-tape'); if (tp) tp.style.transform = tr;
        if (!broke && arch + 30 <= winner.x + rw * .8) { broke = t; tp.classList.add('cut'); party(arch + 34, SH * .55); face(winner, 'cheer'); face(winner === M ? H : M, 'oops'); if (winner === M) { Sfx.level(); Haptic.go(Haptic.P.win); } else Sfx.pop(); { const q = $('#gr-q'); q.className = 'gr-q rc-over'; q.innerHTML = `<b role="status" class="${winner === M ? 'good' : ''}">${winner === M ? T('You win!', 'আপনি জিতেছেন!') : esc(T(rName + ' wins', I18N.t(rName) + ' জিতেছে'))}</b>`; } }
      }
      paintBits(dt);
      if (broke && t - broke > 1250) return done();
      g.raf = requestAnimationFrame(frame);
    };
    const finishRun = r => {
      if (phase === 'end') return; phase = 'end'; lock = true; winner = r; $('#rc-pos').className = 'rc-pos'; r.to = Math.max(r.to, (r === M ? H.to : M.to) + 1.4); arch = W + 60; [...scene.querySelectorAll('.rc-arch,.rc-tape')].forEach(e => e.classList.add('on'));
      $('#gr-q').classList.add('done');
    };
    const done = () => { const won = g.won = winner === M, s = !won ? 1 : g.wrong === 0 || GOAL - H.to >= 4 ? 3 : 2; this.finish(g, s, won ? GOAL + Math.round(GOAL - Math.min(GOAL, H.to)) : Math.round(M.to), won ? '<span>You reached the flag first!</span>' : '<span>So close. One more race?</span>'); };

    /* ---- questions ---- */
    const ask = () => {
      if (g.over || phase === 'end') return; const w = pool[k++ % pool.length], rev = k % 2 === 0, opts = shuffle([w, ...shuffle(pool.filter(x => x.t !== w.t)).slice(0, 2)]); if (phase === 'run') lock = false;
      this.hud(g.run >= 2 ? `<span class="g-run">${FLAME_SVG}${gNum(g.run)}</span>` : '');
      $('#gr-q').innerHTML = `<div class="gr-ask">${rev ? `<b>${esc(cleanEn(w.en))}</b>` : this.word(w)}</div><div class="gr-opts">${opts.map((x, n) => `<button data-n="${n}">${rev ? this.word(x) : `<b>${esc(cleanEn(x.en))}</b>`}</button>`).join('')}</div>`;
      if (!rev && phase === 'run') this.say(w);
      $$('.gr-opts button', body).forEach(b => b.onclick = () => {
        if (lock || g.over) return; lock = true; const ok = opts[+b.dataset.n] === w; b.classList.add(ok ? 'yes' : 'no');
        if (ok) {
          this.good(g, w); const boost = g.run % 3 === 0; M.to += boost ? 2 : 1; M.push = boost ? 1 : .55; puff(M.x + 18, SH - 13, boost ? 12 : 6, true);
          if (boost) { lines(16); face(M, 'star', 1300); say(T('Boost!', 'দারুণ গতি!'), 'good'); }
          if (rev) this.say(w); if (M.to >= GOAL) return this.later(g, () => finishRun(M), 260); this.later(g, ask, 420);
        } else { this.bad(g, w); M.trip = .75; M.push = 0; face(M, 'oops', 1100); $$('.gr-opts button', body).find((x, n) => opts[n] === w).classList.add('yes'); this.later(g, ask, 1300); }
      });
    };

    /* ---- 3, 2, 1, Go ---- */
    const beat = n => { const e = $('#rc-count'); if (!e) return; e.className = 'rc-count'; void e.offsetWidth; e.textContent = n ? gNum(n) : T('Go!', 'দৌড়!'); e.className = 'rc-count on' + (n ? '' : ' go'); Sfx.bar(n ? 440 : 880, 0, n ? .18 : .4, .16);
      if (n) return this.later(g, () => beat(n - 1), 700); phase = 'run'; lock = false; M.push = .5; H.push = .5; nextStep = performance.now() + pace * .5; puff(M.x + 14, SH - 13, 8, true); puff(H.x + 14, SH - 56, 6, true); };
    ask(); lock = true; beat(3); g.raf = requestAnimationFrame(frame);
  };
}
