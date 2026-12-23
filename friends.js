/* =====================================================================
   BOO'S FRIENDS: six animals drawn for GabBoo, and Grandpa Sheldon.
   Each has a body and a face that can show every mood. Drawn on a stage
   where the feet stand on y=112, then fitted to Boo's 120x120 frame.
   Ids are the old ones, so saved profiles carry over.
   ===================================================================== */
(() => {
  const INK = '#2B1D3F';
  const E = (x, y, a, b, f, st = '', w = 0, t = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${st ? ` stroke="${st}" stroke-width="${w}"` : ''}${t ? ` transform="${t}"` : ''}/>`;
  const P = (d, f, st = '', w = 3.4) => `<path d="${d}" fill="${f}"${st ? ` stroke="${st}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ''}/>`;
  const L = (d, c, w = 3) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const R = (x, y, w, h, r, f, st = '', sw = 3.4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${st ? ` stroke="${st}" stroke-width="${sw}"` : ''}/>`;
  const G = (c, s) => `<g class="${c}">${s}</g>`;

  /* ---------- eyes ---------- */
  const dot = (x, y, k, dx = 0, dy = 0) => `<g class="eye">${E(x + dx, y + dy, 6.6 * k, 8.2 * k, INK)}${E(x + 2 * k + dx, y - 3 * k + dy, 2.5 * k, 2.7 * k, '#fff')}${E(x - 1.6 * k + dx, y + 3 * k + dy, 1.2 * k, 1.2 * k, '#fff')}</g>`;
  const up = (x, y, k) => L(`M${x - 6 * k} ${y + 2 * k}q${6 * k} ${-8 * k} ${12 * k} 0`, INK, 3.2);
  const down = (x, y, k) => L(`M${x - 6 * k} ${y}q${6 * k} ${6 * k} ${12 * k} 0`, INK, 3.2);
  const squeeze = (x, y, k, s) => L(`M${x - 4.5 * k * s} ${y - 4.5 * k}L${x + 4 * k * s} ${y}L${x - 4.5 * k * s} ${y + 4.5 * k}`, INK, 3.2);
  const wink = (x, y, k) => L(`M${x - 6 * k} ${y}h${12 * k}`, INK, 3.2);
  const heart = (x, y, k) => `<path transform="translate(${x} ${y}) scale(${k * .95})" d="M0 8C-10 1-11-6-5.500-8.500c3-1.200 5.500 1 5.500 3.500 0-2.500 2.500-4.700 5.500-3.500C11-6 10 1 0 8z" fill="#FF3D6E" stroke="#C4123F" stroke-width="1.400"/>`;
  const star = (x, y, k) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0-9.500l2.800 6 6.500.7-4.800 4.400 1.300 6.400L0 4.800-5.800 8l1.300-6.400-4.800-4.400 6.500-.7z" fill="#FFC23D" stroke="#C98A00" stroke-width="1.400" stroke-linejoin="round"/>`;
  const wide = (x, y, k) => E(x, y, 8 * k, 8.6 * k, '#fff', INK, 2.4) + E(x, y, 3.2 * k, 3.4 * k, INK);
  const swirl = (x, y, k) => `<path transform="translate(${x} ${y}) scale(${k * .95})" d="M-1 0a1 1 0 1 1 2 0a3 3 0 1 1-6 0a5 5 0 1 1 10 0a7 7 0 1 1-14 0" fill="none" stroke="${INK}" stroke-width="2.200" stroke-linecap="round"/>`;
  const EYES = {
    dot: (f, m) => dot(...f.l, f.k) + dot(...f.r, f.k), up: f => up(...f.l, f.k) + up(...f.r, f.k), down: f => down(...f.l, f.k) + down(...f.r, f.k),
    squeeze: f => squeeze(...f.l, f.k, 1) + squeeze(...f.r, f.k, -1), heart: f => heart(...f.l, f.k) + heart(...f.r, f.k), star: f => star(...f.l, f.k) + star(...f.r, f.k),
    wide: f => wide(...f.l, f.k) + wide(...f.r, f.k), swirl: f => swirl(...f.l, f.k) + swirl(...f.r, f.k), wink: f => dot(...f.l, f.k) + wink(...f.r, f.k),
    look: f => dot(...f.l, f.k, 1.5, -2) + dot(...f.r, f.k, 1.5, -2)
  };
  /* ---------- brows: worried ones rise in the middle, cross ones dip ---------- */
  const brow = (f, kind) => { const c = f.bc || INK, h = f.bh || 12 * f.k, w = 5 * f.k, one = ([x, y], s) => kind === 'sad' ? L(`M${x - w * s} ${y - h + 1.5}l${2 * w * s} -4`, c, 3) : kind === 'cross' ? L(`M${x - w * s} ${y - h - 3}l${2 * w * s} 4`, c, 3) : L(`M${x - w} ${y - h - 1}q${w} -4 ${2 * w} 0`, c, 3); return one(f.l, 1) + one(f.r, -1); };
  /* ---------- a plain mouth, for friends without a snout or a beak ---------- */
  const mouth = (x, y, s, kind) => ({
    smile: L(`M${x - 7 * s} ${y}q${7 * s} ${7 * s} ${14 * s} 0`, INK, 2.8),
    open: P(`M${x - 11 * s} ${y - 2 * s}q${11 * s} ${4 * s} ${22 * s} 0-${2 * s} ${12 * s}-${11 * s} ${12 * s}t-${11 * s}-${12 * s}z`, INK, INK, 2) + E(x, y + 6.500 * s, 5 * s, 2.600 * s, '#FF7A9A'),
    sad: L(`M${x - 7 * s} ${y + 5 * s}q${7 * s} -${7 * s} ${14 * s} 0`, INK, 2.8), o: E(x, y + 3 * s, 4.500 * s, 5.500 * s, INK), flat: L(`M${x - 6 * s} ${y + 2 * s}h${12 * s}`, INK, 2.8),
    wavy: L(`M${x - 8 * s} ${y + 2 * s}q${4 * s} -${4 * s} ${8 * s} 0t${8 * s} 0`, INK, 2.8)
  })[kind];

  /* mood -> eyes, brows, mouth, and the little things that float around */
  const spark = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-8C1-2 2-1 8 0C2 1 1 2 0 8C-1 2-2 1-8 0C-2-1-1-2 0-8z" fill="#FFC23D"/>`;
  const hrt = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 6C-7 1-8-5-4-6c2-1 4 1 4 2 0-1 2-3 4-2 4 1 3 7-4 12z" fill="#FF6B8B"/>`;
  const zz = '<text x="102" y="24" font-family="Fredoka, sans-serif" font-weight="700" font-size="16" fill="#8C6BC4">z</text><text x="111" y="12" font-family="Fredoka, sans-serif" font-weight="700" font-size="12" fill="#8C6BC4">z</text>';
  const dots = '<circle cx="99" cy="26" r="3" fill="#fff" stroke="#C9B8D8" stroke-width="1.500"/><circle cx="106" cy="17" r="4" fill="#fff" stroke="#C9B8D8" stroke-width="1.500"/><circle cx="114" cy="7" r="5" fill="#fff" stroke="#C9B8D8" stroke-width="1.500"/>';
  const M = {
    happy: ['rest', '', 'rest'], cheer: ['squeeze', '', 'open', spark(8, 22) + spark(111, 14, 1.1) + spark(112, 66, .7)], star: ['star', '', 'open', spark(7, 24) + spark(112, 14, 1.1)], love: ['heart', '', 'open', hrt(110, 16, 1) + hrt(9, 24, .7)],
    proud: ['up', '', 'smile', spark(110, 18, 1) + spark(9, 28, .7)], laugh: ['squeeze', '', 'open'], giggle: ['up', '', 'open'], boo: ['wink', '', 'open'],
    think: ['look', 'up', 'flat', dots], sad: ['dot', 'sad', 'sad', '', 'tear'], cry: ['down', 'sad', 'sad', '', 'tears'], oops: ['wink', 'sad', 'wavy', '', 'drop'], pout: ['dot', 'cross', 'sad'],
    shocked: ['wide', 'up', 'o'], dizzy: ['swirl', '', 'wavy'], sleep: ['down', '', 'o', zz], peek: ['up', '', 'open', '', 'paws']
  };
  function face(f, mood) {
    const [e, b, m, float = '', extra] = M[mood] || M.happy, y = f.l[1], [lx] = f.l, [rx] = f.r, k = f.k;
    let s = (f.under ? f.under(e) : '') + (f.cheeks || []).map(([x, yy, z]) => E(x, yy, 6 * z, 3.7 * z, '#FFAA98')).join('');
    s += e === 'rest' ? (f.rest ? f.rest() : EYES.dot(f)) : f.eyes && f.eyes[e] ? f.eyes[e]() : EYES[e](f);
    s += f.mouth(m); if (b) s += brow(f, b); else if (f.brow && e === 'rest') s += brow(f, f.brow);
    if (extra === 'tear') s += P(`M${rx + 5 * k} ${y + 9 * k}q5 8 0 12-5-4 0-12z`, '#8FD3FF', '#4FA3DE', 1.4);
    if (extra === 'tears') s += L(`M${lx - 3 * k} ${y + 6 * k}q-3 12-1 24M${rx + 3 * k} ${y + 6 * k}q3 12 1 24`, '#7CC8FF', 5);
    if (extra === 'drop') s += P(`M${rx + 15 * k} ${y - 13 * k}q5 7 0 11-5-4 0-11z`, '#8FD3FF', '#4FA3DE', 1.4);
    if (f.over) s += f.over(e);
    if (extra === 'paws') s += [[lx, y, -12], [rx, y, 12]].map(([x, yy, r]) => `<g transform="rotate(${r} ${x} ${yy})">${E(x, yy + 1, 11.5 * k, 11 * k, f.c, f.d, 3)}${L(`M${x - 4 * k} ${yy - 8 * k}v5M${x} ${yy - 9 * k}v5M${x + 4 * k} ${yy - 8 * k}v5`, f.d, 2)}</g>`).join('');
    return f.fit(s) + float;
  }
  /* fit: scale s around the middle x and the feet. hat/ears/eyes say where costumes sit. */
  const make = (o, s, cx) => {
    const fit = inner => `<g transform="translate(${(60 - s * cx).toFixed(2)} ${(110 - s * 112).toFixed(2)}) scale(${s})">${inner}</g>`, f = { ...o.f, c: o.c, d: o.d, fit };
    return { c: o.c, d: o.d, ink: INK, cheek: '#FFAA98', ey: 56, my: 68, sp: 16, body: fit(o.body), face: mood => face(f, mood),
      wear(id, draw) {
        const [lx, y] = f.l, [rx] = f.r, mid = (lx + rx) / 2, at = (x, yy, z, ox, oy) => fit(`<g transform="translate(${x} ${yy}) scale(${z}) translate(${-ox} ${-oy})">${draw}</g>`);
        return id === 'shades' ? at(mid, y, (rx - lx) / 32, 60, 56) : id === 'headphones' ? at(o.ears[0], o.ears[1], o.ears[2], 60, 60) : at(o.hat[0], o.hat[1], o.hat[2], 60, 28);
      } };
  };

  const A = {};

  /* ---------- Ellie: the elephant grandma who never forgets ---------- */
  A.nabi = make({ c: '#B7C2E8', d: '#6B78A8',
    body: L('M100 92q12 2 13 14', '#6B78A8', 4) + E(60, 82, 40, 31, '#A9B6E0', '#6B78A8', 3.4) + R(28, 98, 21, 14, 6, '#A9B6E0', '#6B78A8') + R(71, 98, 21, 14, 6, '#A9B6E0', '#6B78A8') + P('M29 78q31 17 62 0l6 21q-37 17-74 0z', '#F58A2C', '#C0560F') + L('M27 97q33 14 66 0', '#FFD36B', 3.4) + [[38, 90], [49, 93.5], [60, 94.5], [71, 93.5], [82, 90]].map(([x, y]) => E(x, y, 2, 2, '#FFE9B8')).join('')
      + G('arm-l', P('M33 26C14 14-8 24-8 46c0 18 14 30 28 26 10-3 15-12 16-22z', '#A9B6E0', '#6B78A8') + P('M28 34C16 26 1 32 1 46c0 11 9 19 18 17 8-2 11-10 11-18z', '#F9BDB2')) + G('arm-r', P('M87 26c19-12 41-2 41 20 0 18-14 30-28 26-10-3-15-12-16-22z', '#A9B6E0', '#6B78A8') + P('M92 34c12-8 27-2 27 12 0 11-9 19-18 17-8-2-11-10-11-18z', '#F9BDB2'))
      + P('M60 4c22 0 33 15 33 34 0 16-9 27-22 30H49C36 65 27 54 27 38 27 19 38 4 60 4z', '#B7C2E8', '#6B78A8') + `<ellipse cx="45" cy="14" rx="5" ry="7" fill="#fff" opacity=".55" transform="rotate(40 45 14)"/>` + P('M50 6q3-9 10-9t10 9q-10 5-20 0z', '#8794C4', '#6B78A8', 2.8)
      + P('M51 47q9-6 18 0c3 18 0 26 6 32 5 5 11 2 11-4 4-2 8 0 9 3 0 11-12 17-21 12-14-7-21-20-23-43z', '#B7C2E8', '#6B78A8') + L('M56 58q5-2 9 0M57 67q5-2 9 0', '#8794C4', 2.4),
    f: { l: [43, 37], r: [77, 37], k: .82, bh: 14, cheeks: [[35, 53, .85], [85, 53, .85]],
      over: () => E(43, 37, 11, 10.5, 'none', '#C0560F', 2.6) + E(77, 37, 11, 10.5, 'none', '#C0560F', 2.6) + L('M54 36q6-3 12 0', '#C0560F', 2.6),
      mouth: m => ({ rest: L('M42 57q4 5 8 3', INK, 2.8), smile: L('M41 56q4 6 9 4', INK, 2.8), open: P('M40 55q5 2 10 2 1 9-4 9-6-1-6-11z', INK, INK, 2) + E(46, 63, 2.6, 1.8, '#FF7A9A'), sad: L('M42 61q3-5 8-3', INK, 2.8), o: E(46, 60, 3, 3.8, INK), flat: L('M42 60l8-1', INK, 2.8), wavy: L('M41 60q2.500-3 4.500 0t4.500-1', INK, 2.8) })[m] } , hat: [60, 7, .84], ears: [60, 40, .8] }, .85, 60);

  /* ---------- Snappy: the shy gharial ---------- */
  A.horangi = make({ c: '#8ACB80', d: '#3C7A46',
    body: P('M80 98q26 6 40-14 4-8-2-10-10 12-22 8-8-3-10-12z', '#7CBF73', '#3C7A46') + L('M104 86l4-7M112 81l5-5', '#3C7A46', 2.6) + P('M42 60h38q10 8 10 28 0 20-17 20H50q-17 0-17-20 0-20 9-28z', '#7CBF73', '#3C7A46') + P('M48 66h22q7 8 7 21 0 17-13 17H53q-12 0-12-16 0-14 7-22z', '#F4F0C8') + L('M44 79h30M43 89h32M47 98h25', '#D9D49A', 2.4) + E(47, 109, 10, 5, '#7CBF73', '#3C7A46', 3) + E(75, 109, 10, 5, '#7CBF73', '#3C7A46', 3)
      + P('M50 12c3-9 16-9 19 0 4-8 17-6 18 3 8 6 10 16 9 28-1 16-12 25-28 25-9 0-14-3-20-5L2 57q-9 0-11-7-1-9 7-10L38 34q3-14 12-22z', '#8ACB80', '#3C7A46') + E(-2, 38, 7, 5.5, '#6BAE63', '#3C7A46', 3)
      + G('arm-l', L('M40 74q6 8 16 6', '#3C7A46', 9) + L('M40 74q6 8 16 6', '#8ACB80', 4.6)) + G('arm-r', L('M83 74q-6 8-16 6', '#3C7A46', 9) + L('M83 74q-6 8-16 6', '#8ACB80', 4.6)) + P('M42 60q22 11 44 0l1 6q-23 12-46 0z', '#8C6BC4', '#5B3F86', 2.6),
    f: { l: [57.5, 19], r: [78.5, 20], k: .82, bh: 14, bc: '#3C7A46', brow: 'sad', cheeks: [[72, 41, .95]],
      under: () => E(59, 17, 10.5, 11, '#fff', '#3C7A46', 2.8) + E(80, 18, 10.5, 11, '#fff', '#3C7A46', 2.8),
      eyes: { wide: () => E(59, 18, 3, 3.4, INK) + E(79, 19, 3, 3.4, INK) },
      mouth: m => { const teeth = P('M2 48l3 5 3-4.500M14 49l3 5 3-4.500M26 50l3 5 3-4.500', '#fff', '#3C7A46', 1.8), line = L('M-9 47q24 4 52 4', '#3C7A46', 3);
        return m === 'open' ? P('M-8 47q26 4 58 3-5 10-20 9-22-1-38-12z', INK, '#3C7A46', 2.6) + E(29, 55.5, 9, 2.4, '#FF7A9A') + teeth : line + teeth + ({ rest: L('M43 51q7 4 12-1', '#3C7A46', 3), smile: L('M43 51q8 5 14-2', '#3C7A46', 3), sad: L('M43 51q7 0 10 5', '#3C7A46', 3), o: L('M43 51l5 1', '#3C7A46', 3), flat: L('M43 51h9', '#3C7A46', 3), wavy: L('M43 51q4-3 7 0t6 0', '#3C7A46', 3) })[m]; } }, hat: [69, 8, .62], ears: [69, 28, .62] }, .86, 55);

  /* ---------- Tabby: the cat who is hard to impress ---------- */
  const catEyes = (lid, p = '') => [45, 75].map(x => E(x, 41, 9.5, 9.5, '#fff', '#B85F17', 2.4)).join('') + p;
  A.tokki = make({ c: '#F9A95A', d: '#B85F17',
    body: P('M88 100c24 5 34-12 27-29-3-8-14-6-12 2 2 8 0 12-10 12z', '#F9A95A', '#B85F17') + L('M110 80l5 1M106 90l4 4', '#D9782A', 3) + P('M60 44c20 0 38 30 36 56q-1 10-11 10H35q-10 0-11-10C22 74 40 44 60 44z', '#F9A95A', '#B85F17') + P('M60 72c10 0 15 15 14 36H46c-1-21 4-36 14-36z', '#FFF3DC') + L('M50 110v-12M70 110v-12', '#B85F17', 2.6) + L('M29 82l8 2M27 92l8 1M91 82l-8 2M93 92l-8 1', '#D9782A', 3.4)
      + P('M29 39L27 8q13 1 22 10 12-3 22 0Q80 9 93 8L91 39c2 21-13 31-31 31S27 60 29 39z', '#F9A95A', '#B85F17') + P('M33 25l-1-10q7 2 10 6zM87 25l1-10q-7 2-10 6z', '#F7A79C') + L('M60 19v8M53 20l1 6M67 20l-1 6', '#D9782A', 3.4) + E(60, 57, 15, 10, '#FFF3DC') + P('M60 73l-15-7q-5 8 0 16zM60 73l15-7q5 8 0 16z', '#8C6BC4', '#5B3F86', 2.8) + E(60, 73.5, 4.5, 4.5, '#B79BE3', '#5B3F86', 2.6),
    f: { l: [45, 41], r: [75, 41], k: .95, bh: 13, bc: '#7A3D10', cheeks: [[36, 53, .7], [84, 53, .7]],
      rest: () => catEyes() + `<g class="eye">${E(47, 43, 5, 6, '#4E9A5E') + E(77, 43, 5, 6, '#4E9A5E') + E(47.5, 43, 2.6, 4, INK) + E(77.5, 43, 2.6, 4, INK) + E(49, 41.5, 1.3, 1.3, '#fff') + E(79, 41.5, 1.3, 1.3, '#fff')}</g>` + P('M34 29h23v10H34zM63 29h23v10H63z', '#F9A95A') + L('M35 39h20.500M64.500 39h20.500', '#7A3D10', 3.2),
      eyes: { dot: () => catEyes() + `<g class="eye">${E(45, 42, 6, 7, '#4E9A5E') + E(75, 42, 6, 7, '#4E9A5E') + E(45, 42, 3.4, 5, INK) + E(75, 42, 3.4, 5, INK) + E(47, 39.5, 1.8, 1.8, '#fff') + E(77, 39.5, 1.8, 1.8, '#fff')}</g>`, look: () => catEyes() + E(47, 38.5, 5, 5.5, '#4E9A5E') + E(77, 38.5, 5, 5.5, '#4E9A5E') + E(47, 38.5, 2.6, 3.6, INK) + E(77, 38.5, 2.6, 3.6, INK) },
      mouth: m => P('M56.500 50h7l-3.500 4z', '#E2574C') + ({ rest: L('M60 54v3q-4 3-8 .5M60 57q3 2 7 0', '#7A3D10', 2.4), smile: L('M60 54v2q-4 5-9 1M60 56q4 5 9 1', '#7A3D10', 2.4), open: P('M51 56q9 3 18 0-1 10-9 10t-9-10z', INK, '#7A3D10', 2) + E(60, 62.500, 4, 2.200, '#FF7A9A'), sad: L('M60 54v3M53 61q7-6 14 0', '#7A3D10', 2.4), o: E(60, 60, 3.2, 4, INK), flat: L('M60 54v4M54 59h12', '#7A3D10', 2.4), wavy: L('M60 54v3M53 59q3.500-3 7 0t7 0', '#7A3D10', 2.4) })[m] }, hat: [60, 19, .62], ears: [60, 42, .8] }, .94, 66);

  /* ---------- Otto: the otter who turns everything into a contest ---------- */
  A.ori = make({ c: '#A96E49', d: '#5E3620',
    body: P('M74 98q22 12 40-4 8-9 1-13-9 6-20 1-10-5-16-9z', '#9A6240', '#5E3620') + P('M40 48h40q8 18 8 40 0 22-20 22H52q-20 0-20-22 0-22 8-40z', '#A96E49', '#5E3620') + P('M60 56c13 0 18 16 18 30 0 13-7 18-18 18s-18-5-18-18c0-14 5-30 18-30z', '#F6DDBB') + E(46, 110, 10, 4.6, '#8A5535', '#5E3620', 3) + E(74, 110, 10, 4.6, '#8A5535', '#5E3620', 3)
      + G('arm-l', L('M37 62Q18 56 13 34', '#5E3620', 13) + L('M37 62Q18 56 13 34', '#A96E49', 7)) + G('arm-r', L('M83 62q14 6 18 20', '#5E3620', 13) + L('M83 62q14 6 18 20', '#A96E49', 7)) + E(34, 14, 7, 7, '#A96E49', '#5E3620', 3.2) + E(86, 14, 7, 7, '#A96E49', '#5E3620', 3.2) + P('M60 0c22 0 33 13 33 29S81 57 60 57 27 45 27 29 38 0 60 0z', '#A96E49', '#5E3620') + P('M60 27c9-6 24-2 24 10 0 11-10 17-24 17s-24-6-24-17c0-12 15-16 24-10z', '#F6DDBB')
      + P('M29 17q31-14 62 0l1 7q-32-13-64 0z', '#E2574C', '#A83A34', 2.4) + L('M31 35l-9-2M31 41l-9 2M89 35l9-2M89 41l9 2', '#5E3620', 2) + L('M51 58l9 13 9-13', '#8C6BC4', 4) + E(60, 77, 8.5, 8.5, '#FFC94D', '#C98A12', 2.8) + L('M57.500 74.500l3-2v9', '#7A4A08', 2.6),
    f: { l: [44, 28], r: [76, 28], k: .88, bh: 10, cheeks: [[36, 40, .75], [84, 40, .75]],
      mouth: m => E(60, 33, 5.5, 4, INK) + mouth(60, m === 'rest' || m === 'open' ? 42 : 42, m === 'rest' ? .95 : m === 'open' ? 1.06 : .8, m === 'rest' ? 'open' : m) }, hat: [60, 10, .84], ears: [60, 30, .82] }, .95, 63);

  /* ---------- turtles: Shelly with headphones, Grandpa Sheldon with glasses ---------- */
  const turtle = (c, d, sh, sd, pl, rim, extra) => P('M108 98q12 0 14 7-9 5-18 0z', c[1], d, 3) + R(30, 95, 19, 16, 6, c[1], d) + R(82, 95, 19, 16, 6, c[1], d) + P('M22 98C22 62 42 44 66 44s46 18 46 54z', sh, sd) + P('M50 60l16-8 17 8v17l-17 9-16-9zM50 77L30 88M83 77l21 11M66 86v12M50 60l-11-7M83 60l12-6', pl, sd, 2.8) + R(18, 93, 98, 9, 4.5, rim, sd, 3)
    + P('M34 92Q24 86 26 62h20q-2 20 6 28z', c[1], d) + P('M28 16c18 0 28 10 28 26S45 68 28 68-1 58-1 42 10 16 28 16z', c[0], d) + `<ellipse cx="18" cy="24" rx="5" ry="3" fill="#fff" opacity=".6" transform="rotate(-20 18 24)"/>` + extra;
  const tFace = { l: [16, 42], r: [39.5, 42], k: .8, bh: 11, cheeks: [[7.5, 51, .8], [47.5, 51, .8]] };
  A.gom = make({ c: '#9FD8BC', d: '#3B7F66',
    body: turtle(['#9FD8BC', '#8FCBB0'], '#3B7F66', '#F2A33C', '#A8611A', '#FFC46B', '#FFE3B0', L('M-3 40Q-5 10 28 10T59 40', '#5B3F86', 5) + R(-9, 35, 11, 19, 5.5, '#8C6BC4', '#5B3F86', 3) + R(54, 35, 11, 19, 5.5, '#8C6BC4', '#5B3F86', 3) + L('M82 28v-13l11-3v13', '#8C6BC4', 3) + E(79.5, 28.5, 3.5, 2.8, '#8C6BC4') + E(90.5, 25.5, 3.5, 2.8, '#8C6BC4')),
    f: { ...tFace, rest: () => EYES.down(tFace), mouth: m => mouth(28, 54, .95, m === 'rest' ? 'smile' : m) }, hat: [28, 15, .72], ears: [28, 44, .74] }, .87, 57);
  A.sheldon = make({ c: '#BCD3A4', d: '#5E7A48',
    body: turtle(['#BCD3A4', '#A9C48E'], '#5E7A48', '#7FA9CF', '#3F6690', '#A9CBE8', '#E4F0FA', P('M7 26q3-15 21-15t21 15q-21-7-42 0z', '#B5563C', '#7C3322', 2.8) + L('M3 28q25-9 50 0', '#7C3322', 4)),
    f: { ...tFace, bc: '#8C8576', bh: 13, over: () => E(16, 42, 9.5, 9, 'none', '#6B4A2B', 2.4) + E(39.5, 42, 9.5, 9, 'none', '#6B4A2B', 2.4) + L('M25.500 41q2.500-2 4.500 0', '#6B4A2B', 2.4) + P('M28 54q-5-4-9-1-4 3-8 1 2 7 9 6 5 0 8-3 3 3 8 3 7 1 9-6-4 2-8-1-4-3-9 1z', '#fff', '#A9A08F', 1.8),
      mouth: m => m === 'open' ? P('M21 57q7 2 14 0 0 8-7 8t-7-8z', INK, INK, 2) : m === 'o' ? E(28, 62, 3, 3, INK) : m === 'sad' ? L('M24 64q4-3 8 0', INK, 2.6) : L('M24 61.500q4 3 8 0', INK, 2.6) }, hat: [28, 16, .7], ears: [28, 44, .74] }, .87, 57);

  /* ---------- Chirpy: the tailorbird who stitches and tells all the news ---------- */
  A.byte = make({ c: '#A8CF62', d: '#48732A',
    body: L('M53 98v13M53 111h-7M53 111h6M68 98v13M68 111h-6M68 111h7', '#C0560F', 3) + P('M80 76L104 30q9 1 9 9L94 88z', '#7FB24A', '#48732A') + L('M107 38L90 76', '#48732A', 2.4) + P('M60 40c20 0 31 14 31 31S78 101 60 101 30 88 30 71s10-31 30-31z', '#A8CF62', '#48732A') + P('M57 64c13 0 20 9 19 19-1 9-7 16-17 16-11 0-21-6-24-15 1-12 9-20 22-20z', '#FFF6DF') + P('M33 60Q36 38 60 38t28 22q-9-9-26-9T33 60z', '#E0763A') + P('M60 40c20 0 31 14 31 31S78 101 60 101 30 88 30 71s10-31 30-31z', 'none', '#48732A')
      + G('arm-r', P('M74 72q17-4 24 8-8 14-24 8-7-8 0-16z', '#7FB24A', '#48732A', 3)) + L('M62 38q-2-8 4-11M57 38q-6-6-3-11', '#E0763A', 3.4) + P('M88 96q2-14 18-16 3 15-10 20-5 1-8-4z', '#5FA777', '#3F8059', 2.6) + L('M90 98l12-14', '#CFE8CF', 1.8),
    f: { l: [44, 62], r: [66, 62], k: .92, bh: 12, cheeks: [[38, 76, .7], [72, 75, .7]],
      mouth: m => m === 'rest' || m === 'open' ? P('M31 64L10 55q8 12 20 14zM30 71L12 80q12 2 20-3z', '#FFB23E', '#B96A12', 2.8) + L('M1 48l-6-4M-2 62h-8M2 76l-6 5', '#F58A2C', 3.4) : m === 'o' ? P('M31 65L15 62q5 8 15 7zM30 71L17 77q8 1 14-1z', '#FFB23E', '#B96A12', 2.8) : m === 'sad' || m === 'wavy' ? P('M31 65L12 74q10 5 20 1z', '#FFB23E', '#B96A12', 2.8) + L('M14 74l14-3', '#B96A12', 2) : P('M31 64L9 69q10 8 22 7z', '#FFB23E', '#B96A12', 2.8) + L('M12 69.500l17 0', '#B96A12', 2) }, hat: [59, 40, .66], ears: [59, 62, .74] }, .93, 52.5);

  /* costumes: the friend's own hat spot */
  window.FRIENDS = A;
})();
