/* =====================================================================
   GabBoo · hand-drawn city scenes for the Today card.
   Each city has three depths (far haze, middle, front) and is lit from the
   left: every shape gets a bright side and a shaded side. Colours change
   with the hour, and small things move (boats, a bus, a big wheel).
   Tall landmarks stay left of x = 300 so Boo never covers them.
   ===================================================================== */
(function () {
  const PAL = {
    dawn: { far: '#E3B9B0', mid: '#B98C9C', a: '#D9A58C', b: '#C98B7A', stone: '#F0CFA8', roof: '#8C5A62', dark: '#6B4658', green: '#8E9A6C', green2: '#6F7D58', water: '#EBC3B4', water2: '#FFE3CC', win: '#FFF1D6', shade: 'rgba(80,40,70,.24)', light: 'rgba(255,240,215,.35)' },
    day: { far: '#BBD6E8', mid: '#93B7D0', a: '#E9D9BF', b: '#C9D6DE', stone: '#F3E4C6', roof: '#B5654A', dark: '#56718A', green: '#7FB37A', green2: '#5C9160', water: '#8CC5DD', water2: '#D3EEF7', win: '#6F93AD', shade: 'rgba(40,60,100,.2)', light: 'rgba(255,255,255,.4)' },
    dusk: { far: '#C58FB4', mid: '#8F6198', a: '#8D5B7E', b: '#74507F', stone: '#C98F86', roof: '#5C3A63', dark: '#46305A', green: '#5E5570', green2: '#4A4562', water: '#B77A9C', water2: '#FFC29B', win: '#FFD88A', shade: 'rgba(35,15,60,.34)', light: 'rgba(255,205,160,.22)' },
    night: { far: '#3D3A78', mid: '#2C2B60', a: '#2A2B5C', b: '#232450', stone: '#4D4777', roof: '#1D1C44', dark: '#15153A', green: '#25305A', green2: '#1B2449', water: '#232658', water2: '#6C6BB0', win: '#FFD36E', shade: 'rgba(5,4,30,.4)', light: 'rgba(150,150,255,.13)' }
  };
  let P, dark, n = 0;
  const R = (x, y, w, h, f, x2 = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${x2}/>`;
  const D = (d, f, x2 = '') => `<path d="${d}" fill="${f}" ${x2}/>`;
  const C = (x, y, r, f, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${x2}/>`;
  const Ln = (d, s, w = 1, x2 = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" ${x2}/>`;
  const lit = () => (dark ? P.win : P.win);
  /** Windows: at night some are dark and a few flicker. */
  const wins = (x, y, w, h, cx, cy, ww = 2.4, wh = 3.4) => {
    let s = ''; const gx = w / cx, gy = h / cy;
    for (let i = 0; i < cx; i++) for (let j = 0; j < cy; j++) {
      const k = (i * 7 + j * 5 + Math.round(x)) % 9, off = dark && k > 5;
      s += R((x + gx * (i + .5) - ww / 2).toFixed(1), (y + gy * (j + .5) - wh / 2).toFixed(1), ww, wh, off ? P.dark : lit(), `rx=".4" opacity="${off ? .7 : dark ? .95 : .55}"${dark && k === 2 ? ' class="cw"' : ''}`);
    }
    return s;
  };
  /** A building with a lit left edge and a shaded right side. */
  const B = (x, y, w, f, cx = 3, cy = 4, base = 114) => R(x, y, w, base - y, f) + R(x, y, w * .16, base - y, P.light) + R(x + w * .68, y, w * .32, base - y, P.shade) + wins(x + 1.5, y + 3, w - 3, base - y - 7, cx, cy);
  const tree = (x, y, r) => R(x - .8, y, 1.6, r * 1.5, P.dark) + C(x, y - r * .3, r, P.green2) + C(x - r * .3, y - r * .55, r * .72, P.green);
  const palm = (x, y, h) => Ln(`M${x} ${y}q2 ${-h / 2} 0 ${-h}`, P.dark, 1.8) + [[-9, 3], [-7, -4], [0, -6], [7, -4], [9, 3]].map(([a, b]) => Ln(`M${x} ${y - h}q${a / 2} ${b - 3} ${a} ${b}`, P.green2, 2)).join('');
  const water = (y = 114) => R(0, y, 400, 130 - y, P.water) + [[20, 4, 46], [96, 8, 34], [150, 4, 60], [232, 9, 40], [290, 5, 52], [352, 10, 36]].map(([x, dy, w]) => R(x, y + dy, w, 1.1, P.water2, 'rx=".5" opacity=".75" class="cwv"')).join('');
  const ground = (y = 114, f) => R(0, y, 400, 130 - y, f || P.green2) + R(0, y, 400, 1.6, P.light);
  const row = (list, y0) => list.map(([x, y, w]) => R(x, y, w, (y0 || 114) - y, P.mid)).join('');
  const haze = () => R(0, 78, 400, 38, 'url(#cHz)');

  const CITY = {
    ko() { // Seoul: Namsan hill and tower, Lotte tower in the haze, hanok roofs in front
      const hanok = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">` + R(8, 14, 54, 16, P.stone) + R(44, 14, 18, 16, P.shade) + [14, 26, 38, 50].map(a => R(a, 14, 2, 16, P.roof)).join('') + R(18, 18, 6, 8, dark ? P.win : '#FFF8E8') + R(30, 18, 6, 8, dark ? P.win : '#FFF8E8') + D('M-2 13q8-1 14-10h46q6 9 14 10q-4 4-10 3h-54q-6 1-10-3z', P.dark) + Ln('M12 3h46', P.light, 1.6) + Array.from({ length: 11 }, (_, i) => Ln(`M${13 + i * 4.4} 4L${8 + i * 5.4} 15`, P.light, .7)).join('') + '</g>';
      return D('M0 96q46-34 96-12q40-34 92-8q60-36 116-4q50-18 96 6V130H0z', P.far) + D('M330 114l5-86h3l5 86z', P.far)
        + row([[4, 78, 22], [30, 86, 18], [52, 72, 16], [214, 82, 20], [240, 74, 16], [262, 86, 24], [292, 78, 18], [350, 82, 22], [376, 74, 20]]) + haze()
        + D('M70 114q50-52 96-50q46 2 84 50z', P.green) + D('M166 64q46 2 84 50h-66q4-30-18-50z', P.shade)
        + [[104, 96, 5], [120, 88, 5], [136, 80, 5], [190, 82, 5], [206, 92, 5], [222, 102, 5]].map(t => tree(...t)).join('')
        + R(163.6, 34, 4.8, 34, P.stone) + R(166.4, 34, 2, 34, P.shade) + D('M156 30h20l-3 8h-14z', P.b) + R(156, 27, 20, 3.4, dark ? P.win : P.stone) + D('M166 30h10l-3 8h-7z', P.shade) + R(165, 8, 2, 20, P.dark) + C(166, 8, 1.6, '#FF6B5B', 'class="cw"')
        + ground(112) + B(4, 84, 26, P.a, 3, 3) + B(276, 80, 26, P.b, 3, 4) + B(306, 90, 30, P.a, 4, 3) + B(340, 82, 26, P.b, 3, 4) + B(370, 92, 28, P.a, 3, 2)
        + hanok(26, 90, .95) + hanok(204, 92, .9) + tree(108, 110, 6) + tree(190, 112, 5);
    },
    ar() { // Cairo: pyramids in the haze, a mosque with two minarets, palms, the Nile with sails
      const pyr = (x, y, w) => { const h = 114 - y; return D(`M${x} ${y}l${-w} ${h}h${w * 1.25}z`, P.stone) + D(`M${x} ${y}l${w * .25} ${h}h${w * .75}z`, P.stone) + D(`M${x} ${y}l${w * .25} ${h}h${w * .75}z`, P.shade) + [.3, .5, .7, .86].map(t => Ln(`M${x - w * t} ${y + h * t}h${w * t * 1.25}`, P.shade, .5)).join(''); };
      const minaret = (x, y) => R(x, y, 8, 114 - y, P.stone) + R(x + 5, y, 3, 114 - y, P.shade) + R(x - 2, y + 20, 12, 3, P.a) + R(x - 2, y + 2, 12, 3, P.a) + R(x + 1.4, y - 12, 5.2, 14, P.stone) + D(`M${x + .4} ${y - 11}q3.6-10 7.2 0z`, P.roof) + Ln(`M${x + 4} ${y - 18}v-5`, P.dark, 1) + Ln(`M${x + 5.5} ${y - 26}a2.4 2.4 0 1 0 0 4`, dark ? P.win : P.roof, 1.1) + R(x + 2.6, y + 9, 2.4, 6, dark ? P.win : P.shade, 'rx="1.2"') + R(x + 2.6, y + 30, 2.4, 6, dark ? P.win : P.shade, 'rx="1.2"');
      const sail = (x, y, s, c) => `<g class="${c}"><g transform="translate(${x} ${y}) scale(${s})">` + D('M0 0q9 3 20 0l-3 4h-14z', P.dark) + D('M8 0l1-19q9 8 9 17z', '#FFF6E6') + D('M9 0l0-19q4 10 3 18z', P.shade) + '</g></g>';
      return D('M0 104q70-14 140-4q90-16 260 2V130H0z', P.far) + `<g opacity=".82">${pyr(68, 52, 46)}${pyr(122, 66, 34)}${pyr(22, 76, 24)}</g>`
        + row([[138, 96, 16], [156, 90, 14], [292, 92, 20], [316, 86, 16], [336, 94, 24], [364, 88, 18]]) + haze()
        + B(300, 92, 26, P.a, 3, 2) + B(328, 98, 30, P.stone, 3, 1) + B(362, 94, 34, P.a, 4, 2) + minaret(180, 48) + minaret(268, 48)
        + R(192, 88, 72, 26, P.stone) + R(240, 88, 24, 26, P.shade) + D('M200 88q0-30 28-34q28 4 28 34z', P.b) + D('M228 54q28 4 28 34h-17q2-22-11-34z', P.shade) + [212, 222, 234, 244].map(a => Ln(`M228 55Q${a} 66 ${a} 87`, P.light, .7)).join('') + Ln('M228 54v-8', P.dark, 1.2) + Ln('M230 40a3 3 0 1 0 0 5', dark ? P.win : P.roof, 1.3)
        + [198, 212, 246].map(a => D(`M${a} 114v-11q0-5 4-7q4 2 4 7v11z`, dark ? P.win : P.shade)).join('') + D('M222 114v-14q0-7 6-9q6 2 6 9v14z', dark ? P.win : P.dark)
        + D('M0 114h400v3H0z', P.green2) + palm(146, 115, 22) + palm(158, 116, 16) + palm(290, 115, 20) + palm(12, 116, 18) + water(117) + sail(60, 122, 1, 'cbo') + sail(320, 124, .8, 'cbo2');
    },
    es() { // Mexico City: snowy volcano, the cathedral, the Angel column, bright houses
      const col = dark ? [P.a, P.b, P.stone, P.a, P.b] : ['#E8836A', '#F3B64F', '#4FA79A', '#D96C8A', '#6FA8D6'];
      const house = (x, y, w, f) => R(x, y, w, 114 - y, f) + R(x + w * .72, y, w * .28, 114 - y, P.shade) + R(x - 1, y - 2, w + 2, 3, P.stone) + [0, 1].map(i => D(`M${x + 4 + i * (w / 2)} ${y + 13}v-6q0-3 3-3q3 0 3 3v6z`, dark ? P.win : '#FFF5E2') + R(x + 3 + i * (w / 2), y + 13, 8, 1.4, P.dark)).join('') + D(`M${x + w / 2 - 3} 114v-8q0-3 3-3q3 0 3 3v8z`, P.dark);
      const belfry = x => R(x, 62, 18, 52, P.stone) + R(x + 12, 62, 6, 52, P.shade) + R(x - 1.5, 60, 21, 3, P.a) + R(x + 2, 44, 14, 16, P.stone) + R(x + 11, 44, 5, 16, P.shade) + D(`M${x + 6} 60v-8q0-3 3-3q3 0 3 3v8z`, dark ? P.win : P.dark) + D(`M${x + 1} 44q8-14 16 0z`, P.roof) + Ln(`M${x + 9} 37v-8M${x + 6.5} 32h5`, P.dark, 1.2) + D(`M${x + 6} 88v-9q0-3 3-3q3 0 3 3v9z`, dark ? P.win : P.shade);
      return D('M0 114L64 62q10-10 20 0q40 34 76 36q60-18 120-10q60-18 120 0v26z', P.far) + D('M52 72l12-10q10-10 20 0l12 11q-6 0-9-4q-4 6-8 1q-5 6-9 1q-5 6-9 1q-4 3-9 0z', dark ? '#8784C4' : '#fff') + D('M72 54q-6-8 2-13q8-2 5-9q10-3 12 4q-1 8-9 9q-1 6-5 9z', '#fff', `opacity="${dark ? .18 : .6}" class="cpf"`)
        + row([[120, 84, 14], [138, 76, 16], [262, 78, 14], [280, 86, 22], [330, 80, 16], [350, 72, 14], [372, 86, 24]]) + haze()
        + ground(112, P.stone) + belfry(166) + belfry(222) + R(184, 78, 38, 36, P.stone) + D('M184 78q19-14 38 0z', P.a) + R(210, 78, 12, 36, P.shade) + C(203, 90, 5, dark ? P.win : P.b) + C(203, 90, 5, 'none', `stroke="${P.a}" stroke-width="1.4"`) + D('M197 114v-10q0-6 6-6q6 0 6 6v10z', P.dark) + D('M244 90q0-14 12-16q12 2 12 16z', col[1]) + D('M256 74q12 2 12 16h-7q0-10-5-16z', P.shade) + R(240, 90, 32, 24, P.stone) + R(262, 90, 10, 24, P.shade)
        + R(131, 60, 4, 54, P.stone) + R(133.4, 60, 1.6, 54, P.shade) + R(126, 104, 14, 10, P.a) + R(128.5, 57, 9, 3, P.a) + D('M133 44l-7 5q4 0 6-1l-1 9h4l-1-9q2 1 6 1z', dark ? P.win : '#E9B02E') + C(133, 43, 1.8, dark ? P.win : '#E9B02E')
        + house(4, 86, 28, col[0]) + house(34, 92, 26, col[1]) + house(62, 84, 28, col[2]) + house(92, 94, 26, col[3]) + house(276, 88, 28, col[4]) + house(306, 94, 26, col[0]) + house(334, 86, 30, col[1]) + house(366, 92, 32, col[2]) + tree(148, 110, 5) + tree(272, 110, 5);
    },
    fr() { // Paris: the Eiffel Tower, Sacré-Cœur on its hill, mansard roofs, a bridge over the Seine
      const haus = (x, y, w) => R(x, y, w, 114 - y, P.a) + R(x + w * .7, y, w * .3, 114 - y, P.shade) + D(`M${x - 1} ${y}l4-10h${w - 6}l4 10z`, P.dark) + R(x + 5, y - 15, 3.4, 6, P.roof) + R(x + w - 9, y - 14, 3.4, 5, P.roof) + wins(x + 1, y - 9, w - 2, 8, 3, 1, 2.4, 3.6) + wins(x + 1, y + 1, w - 2, 114 - y - 4, 3, Math.max(2, Math.round((114 - y) / 11)), 2.6, 5) + R(x, y + 11, w, .9, P.dark, 'opacity=".45"');
      const E = dark ? '#6B5A86' : '#8A6A52', gold = dark ? '#FFC766' : E;
      return D('M0 100q60-26 120-8q60 14 130 4q70-14 150 0V130H0z', P.far) + `<g opacity=".9">` + R(66, 76, 22, 14, P.stone) + D('M69 77q0-15 8-19q8 4 8 19z', P.stone) + D('M77 58q8 4 8 19h-5q1-12-3-19z', P.shade) + D('M59 79q0-8 4-10q4 2 4 10zM87 79q0-8 4-10q4 2 4 10z', P.stone) + '</g>'
        + row([[4, 90, 20], [104, 92, 24], [214, 88, 26], [246, 92, 20], [270, 86, 22], [300, 90, 28], [340, 86, 20], [366, 92, 30]]) + haze() + ground(110)
        + `<g>` + Ln('M170 6v10', E, 1.6) + (dark ? D('M170 14L70 4L70 0z', '#FFE9A8', 'opacity=".2" class="cbm"') : '') + D('M168.4 16h3.2l2.6 34h-8.4z', gold) + D('M165 50h10l5 28h-20z', gold) + R(162, 48, 16, 3, E) + R(156.5, 76, 27, 4, E) + D('M158 80h24l12 34h-13q-3-15-11-15t-11 15h-13z', gold) + D('M170 16h1.6l2.6 34l5 28l15 36h-13q-3-15-11-15z', P.shade)
        + [[166, 56, 174, 64], [174, 56, 166, 64], [164, 66, 177, 75], [176, 66, 163, 75], [167.5, 24, 172.5, 32], [172.5, 24, 167.5, 32], [167, 34, 173, 44], [173, 34, 167, 44], [158, 84, 151, 104], [154, 86, 158, 102], [182, 84, 189, 104], [186, 86, 182, 102]].map(l => Ln(`M${l[0]} ${l[1]}L${l[2]} ${l[3]}`, dark ? '#7A5A3A' : '#5E4534', .8)).join('') + (dark ? [[170, 22], [167, 44], [173, 60], [164, 72], [178, 90], [158, 96]].map(([x, y]) => C(x, y, 1, '#fff', 'class="cw"')).join('') : '') + '</g>'
        + haus(2, 82, 34) + haus(38, 88, 32) + haus(72, 80, 34) + haus(108, 90, 28) + haus(214, 84, 34) + haus(250, 90, 32) + haus(284, 82, 34) + haus(320, 90, 34) + haus(356, 84, 40)
        + tree(142, 110, 5) + tree(200, 110, 5) + water(114) + D('M110 113h120v5q-6 0-8 5h-20q-2-6-12-6t-12 6h-16q-2-6-12-6t-12 6h-20q-2-5-8-5z', P.stone) + R(108, 112, 124, 2.4, P.a) + `<g class="cbo">` + D('M40 121h34l-4 5H44z', P.dark) + R(46, 117.5, 20, 4, '#FFF6E6') + '</g>';
    },
    de() { // Berlin: the TV tower, Brandenburg Gate, the Reichstag dome, linden trees
      const gate = R(150, 84, 92, 7, P.stone) + R(154, 77, 84, 7, P.stone) + R(182, 71, 28, 6, P.stone) + R(148, 90, 96, 2.4, P.a) + [154, 169, 184, 200, 215, 230].map(x => R(x, 92, 7, 22, P.stone) + R(x + 4.6, 92, 2.4, 22, P.shade) + R(x - 1, 92, 9, 2, P.a) + Ln(`M${x + 2} 95v18`, P.light, .7)).join('') + D('M184 71q2-7 6-7l1 3q3-4 6-3l1 3q3-3 6-2l1 6z', dark ? '#5E8C86' : '#4F9A8A') + Ln('M201 64v-7', dark ? '#5E8C86' : '#4F9A8A', 1.4) + C(201, 56, 1.8, dark ? P.win : '#4F9A8A') + (dark ? D('M154 92h84v22h-84z', '#FFC766', 'opacity=".16"') : '');
      const tower = D('M110.4 50h5.2l2.4 64h-10z', P.stone) + D('M113 50h2.6l2.4 64h-5z', P.shade) + C(113, 44, 10, P.b) + D('M113 34a10 10 0 0 1 0 20q5-10 0-20z', P.shade) + Ln('M103.4 46q9.6 4 19.2 0', P.dark, 1.4) + Array.from({ length: 7 }, (_, i) => C(105.4 + i * 2.6, 43.4, .8, dark ? P.win : '#fff')).join('') + R(112, 14, 2, 20, dark ? '#B9B4E6' : '#D9534A') + R(112, 20, 2, 4, '#fff') + R(112, 28, 2, 3, '#fff') + C(113, 13, 1.5, '#FF6B5B', 'class="cw"');
      const reich = R(22, 92, 66, 22, P.stone) + R(66, 92, 22, 22, P.shade) + R(20, 90, 70, 3, P.a) + R(19, 86, 8, 28, P.stone) + R(83, 86, 8, 28, P.stone) + D('M46 90q1-15 10-15t10 15z', dark ? '#FFE3A0' : '#CFEAF3', 'opacity=".9"') + Ln('M49 85h14M47 88h18M56 75v15M51 77q-2 7-1 13M61 77q2 7 1 13', P.dark, .6) + D('M44 95h24l-12-6z', P.a) + [46, 51, 56, 61, 66].map(x => R(x - 1, 96, 2, 18, P.a)).join('') + wins(28, 95, 16, 17, 2, 2) + wins(69, 95, 14, 17, 2, 2);
      return D('M0 100q80-16 170-4q100-14 230 0V130H0z', P.far) + row([[4, 86, 18], [92, 88, 14], [128, 84, 18], [246, 82, 18], [268, 90, 20], [292, 84, 16], [326, 88, 20], [352, 80, 16], [376, 90, 24]]) + haze() + tower + ground(112)
        + B(256, 86, 26, P.a, 3, 3) + B(284, 92, 30, P.b, 4, 2) + B(318, 84, 26, P.stone, 3, 3) + B(346, 92, 24, P.a, 3, 2) + B(372, 86, 28, P.b, 3, 3) + reich + gate
        + [[8, 108, 7], [98, 108, 6], [138, 109, 6], [252, 109, 6], [310, 109, 7], [342, 110, 6], [392, 109, 7]].map(t => tree(...t)).join('') + `<g class="cbu">` + R(-34, 114, 30, 8, '#F2C230', 'rx="2"') + R(-32, 115.6, 26, 3, dark ? P.win : '#3B4A5C') + C(-28, 122.4, 1.8, '#222') + C(-10, 122.4, 1.8, '#222') + '</g>' + R(0, 124, 400, 1, P.light);
    },
    ja() { // Tokyo: Mount Fuji, Tokyo Tower, a five-storey pagoda, a red gate and cherry trees
      const red = dark ? '#C2483E' : '#E0533B';
      const pag = x => { let s = ''; for (let i = 0; i < 5; i++) { const y = 104 - i * 12, w = 34 - i * 3.4; s += R(x - w / 2 + 6, y - 1, w - 12, 11, i % 2 ? P.stone : (dark ? '#8A3A44' : '#C9584A')) + R(x + 2, y - 1, w / 2 - 8, 11, P.shade) + R(x - 2, y + 2, 4, 6, dark ? P.win : '#FFF3DC') + D(`M${x - w / 2 - 3} ${y}q6-1 9-6h${w - 12}q3 5 9 6q-2 2-5 1.4h${-(w - 4)}q-3 .6-5-1.4z`, P.dark); } return s + Ln(`M${x} 50v-12`, dark ? P.win : '#C99A2E', 1.4) + [40, 43, 46].map(y => Ln(`M${x - 2} ${y}h4`, dark ? P.win : '#C99A2E', 1)).join(''); };
      const sakura = (x, y, r) => Ln(`M${x} ${y + 8}q-1-6 0-10`, P.dark, 2) + [[0, 0, 1], [-.8, .3, .7], [.8, .25, .75], [-.3, -.6, .7], [.45, -.5, .65]].map(([a, b, c]) => C(x + a * r, y + b * r, r * c, dark ? '#9A6FA8' : '#F7B7C8')).join('') + C(x - r * .4, y - r * .4, r * .5, dark ? '#B98AC2' : '#FFD9E2');
      return D('M0 114L96 50q12-8 24 0l110 64z', P.far) + D('M78 62l18-12q12-8 24 0l20 12q-7 4-11 0q-5 6-10 1q-5 7-11 1q-6 6-11 0q-6 6-10 0q-5 2-9-2z', dark ? '#8784C4' : '#fff') + D('M112 47q4 1 8 3l110 64h-60q-34-30-58-67z', P.shade, 'opacity=".5"')
        + row([[4, 88, 18], [26, 80, 14], [44, 92, 20], [128, 86, 16], [148, 78, 14], [230, 80, 16], [250, 72, 14], [268, 86, 20], [296, 78, 16], [340, 82, 18], [362, 74, 14], [380, 88, 20]]) + haze() + ground(112)
        + `<g>` + R(197.2, 14, 1.8, 18, '#fff') + D('M195.6 30h5l3 24h-11z', red) + R(191, 53, 14, 5, '#fff') + R(191, 56, 14, 2, P.shade) + D('M192.6 58h11l7 26h-25z', red) + R(184, 83, 28, 6, '#fff') + wins(184, 83, 28, 6, 6, 1, 2, 2.6) + D('M186 89h24l12 25h-11q-4-13-13-13t-13 13h-11z', red) + D('M198 30h2.6l3 24v4l7 26v5l11 25h-11q-4-13-13-13z', P.shade) + [[195, 62, 204, 72], [203, 62, 193, 72], [192, 74, 208, 82], [206, 74, 189, 82], [196, 36, 201, 44], [201, 36, 195, 44], [186, 92, 180, 108], [210, 92, 216, 108]].map(l => Ln(`M${l[0]} ${l[1]}L${l[2]} ${l[3]}`, '#fff', .9, 'opacity=".8"')).join('') + C(198, 13, 1.6, '#FF6B5B', 'class="cw"') + '</g>'
        + B(222, 88, 24, P.b, 3, 3) + B(270, 90, 28, P.a, 4, 2) + B(302, 82, 26, P.b, 3, 4) + B(332, 92, 30, P.a, 4, 2) + B(366, 84, 32, P.b, 4, 3) + B(2, 92, 26, P.a, 3, 2) + pag(66)
        + D('M112 94q22 4 44 0l1 4q-23 4-46 0z', red) + R(116, 102, 36, 2.6, red) + R(119, 97, 4, 25, red) + R(145, 97, 4, 25, red) + R(121.4, 97, 1.6, 25, P.shade) + R(147.4, 97, 1.6, 25, P.shade) + R(118, 119, 6, 3, P.dark) + R(144, 119, 6, 3, P.dark)
        + sakura(100, 106, 9) + sakura(34, 108, 8) + sakura(166, 108, 8) + sakura(254, 108, 9) + sakura(394, 108, 8) + [[90, 96, 0], [172, 92, 1.6], [250, 90, 3]].map(([x, y, d]) => C(x, y, 1.2, '#FFC4D3', `class="cpt" style="animation-delay:-${d}s"`)).join('');
    },
    zh() { // Shanghai: the Oriental Pearl, the three giants of Pudong, a garden pavilion, the river
      const pearl = dark ? '#C77DFF' : '#D7687E', ball = (x, y, r) => C(x, y, r, pearl) + D(`M${x} ${y - r}a${r} ${r} 0 0 1 0 ${2 * r}q${r * .8}-${r} 0-${2 * r}z`, P.shade) + C(x - r * .35, y - r * .35, r * .25, '#fff', 'opacity=".55"') + Ln(`M${x - r * .94} ${y + r * .1}q${r * .94} ${r * .4} ${r * 1.88} 0`, dark ? '#FFE0FF' : '#fff', .9, 'opacity=".7"');
      return D('M0 102q90-14 200-4q100-12 200 2V130H0z', P.far) + row([[4, 86, 18], [26, 78, 16], [46, 90, 20], [112, 84, 14], [180, 82, 18], [272, 78, 16], [292, 86, 20], [336, 80, 18], [358, 88, 16], [378, 78, 20]]) + haze()
        + D('M200 114q-4-50 7-92q3-6 8-3q9 42 5 95z', P.b) + D('M211 18l4 1q9 42 5 95h-8q6-50-1-96z', P.shade) + Array.from({ length: 11 }, (_, i) => Ln(`M${204 - i * .25} ${32 + i * 7.4}q8 3 ${14 + i * .3} 0`, dark ? P.win : '#fff', .8, `opacity="${dark ? .75 : .6}"`)).join('')
        + D('M232 114V44l4-10h9l4 10v70z', P.a) + D('M236 34h9l1.4 6h-11.8z', P.far) + R(243, 40, 6, 74, P.shade) + wins(233, 48, 15, 62, 3, 8, 2.2, 3) + D('M256 114V62h3v-7h3v-6h2l1-8l1 8h2v6h3v7h3v52z', P.stone) + D('M265 41l1 8h2v6h3v7h3v52h-8z', P.shade) + wins(257, 64, 16, 48, 3, 6, 2.2, 3)
        + `<g>` + R(149, 12, 2, 20, P.dark) + C(150, 12, 1.4, '#FF6B5B', 'class="cw"') + [146.6, 149.2, 151.8].map(x => R(x, 36, 1.6, 62, P.stone)).join('') + D('M144 90l-13 24h4l12-20zM156 90l13 24h-4l-12-20z', P.stone) + ball(150, 34, 4) + ball(150, 53, 9.5) + ball(150, 86, 13) + '</g>'
        + ground(112, P.green2) + B(284, 86, 26, P.b, 3, 3) + B(312, 92, 28, P.a, 4, 2) + B(344, 84, 24, P.b, 3, 3) + B(370, 90, 28, P.a, 4, 2) + B(2, 90, 24, P.a, 3, 2)
        + `<g>` + R(42, 100, 44, 14, dark ? '#7A3440' : '#C4513F') + R(70, 100, 16, 14, P.shade) + [46, 56, 66, 78].map(x => R(x, 102, 5, 9, dark ? P.win : '#FFF0D2')).join('') + D('M30 97q10 1 16-9h36q6 10 16 9q-3 6-11 5H41q-8 1-11-5z', P.dark) + R(52, 80, 24, 9, dark ? '#7A3440' : '#C4513F') + D('M42 78q8 1 13-8h18q5 9 13 8q-3 5-9 4H51q-6 1-9-4z', P.dark) + D('M58 70q6-10 12 0z', P.dark) + C(64, 63.6, 1.6, dark ? P.win : '#E0A93A') + [38, 90].map(x => Ln(`M${x} 102v3`, P.dark, .8) + C(x, 107, 2.4, '#E5483B')).join('') + '</g>'
        + tree(104, 109, 6) + tree(184, 110, 5) + tree(30, 110, 5) + water(115) + `<g class="cbo">` + D('M300 121q12 3 26 0l-3 5h-19z', '#7A4A32') + D('M306 120v-13q7 1 7 13zM315 120v-16q9 2 8 16z', '#E5743B') + Ln('M306 112h7M306 116h7M315 109h7M315 115h8', '#8C3C1E', .6) + '</g>';
    },
    en() { // London: Big Ben and Parliament, the London Eye, Tower Bridge, a red bus
      const gold = dark ? '#C99B52' : '#DDB06A', eyeC = dark ? '#C9C4F2' : '#8FA9BD', cx = 262, cy = 76, r = 30;
      const ben = R(118, 44, 15, 70, gold) + R(128, 44, 5, 70, P.shade) + [121, 124, 127].map(x => Ln(`M${x} 64v48`, P.shade, .8)).join('') + R(116, 42, 19, 2.6, P.a) + R(116, 26, 19, 17, gold) + R(129, 26, 6, 17, P.shade) + C(125.5, 34.5, 6.4, dark ? '#FFF2C4' : '#FFFBEF') + C(125.5, 34.5, 6.4, 'none', `stroke="${P.dark}" stroke-width="1"`) + Ln('M125.5 34.5v-4.4', P.dark, 1) + Ln('M125.5 34.5l3 2', P.dark, 1) + D('M116 26l5-9h9l5 9z', P.dark) + R(121.5, 12, 8, 5, gold) + D('M121 12l4.5-11l4.5 11z', P.dark);
      const parl = R(24, 84, 94, 30, gold) + [24, 40, 56, 72, 88, 104].map(x => R(x, 78, 4, 36, gold) + R(x + 2.4, 78, 1.6, 36, P.shade) + D(`M${x - .5} 78l2.5-8l2.5 8z`, P.dark)).join('') + [30, 46, 62, 78, 94, 109].map(x => [88, 100].map(y => D(`M${x} ${y + 8}v-5q0-3 2.4-4q2.4 1 2.4 4v5z`, dark ? P.win : P.dark, `opacity="${dark ? 1 : .55}"`)).join('')).join('') + R(4, 58, 20, 56, gold) + R(17, 58, 7, 56, P.shade) + [4, 10.6, 17.2, 22].map(x => D(`M${x - .5} 58l1.7-8l1.7 8z`, P.dark)).join('') + wins(5, 62, 17, 46, 3, 4, 2.2, 5);
      const eye = `<g class="ceye" style="transform-origin:${cx}px ${cy}px">` + C(cx, cy, r, 'none', `stroke="${eyeC}" stroke-width="2"`) + C(cx, cy, r - 3.4, 'none', `stroke="${eyeC}" stroke-width=".7"`) + Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a); return Ln(`M${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}`, eyeC, .5) + `<ellipse cx="${(cx + (r + 2.6) * Math.cos(a)).toFixed(1)}" cy="${(cy + (r + 2.6) * Math.sin(a)).toFixed(1)}" rx="2.3" ry="1.8" fill="${dark ? (i % 2 ? '#FF9AD5' : '#9AD0FF') : '#EAF3F8'}" stroke="${P.dark}" stroke-width=".4"/>`; }).join('') + '</g>' + Ln(`M${cx} ${cy}L${cx - 15} 114M${cx} ${cy}L${cx + 15} 114`, dark ? '#8E88C4' : '#6F8AA0', 2) + C(cx, cy, 3, P.dark);
      return D('M0 102q100-12 200-3q100-12 200 1V130H0z', P.far) + D('M206 114q0-46 9-62q9 16 9 62z', P.far) + row([[138, 90, 16], [158, 82, 14], [176, 88, 18], [300, 84, 16], [322, 90, 20], [348, 82, 14], [368, 88, 26]]) + haze()
        + R(196, 94, 40, 20, P.stone) + D('M203 94q0-19 13-21q13 2 13 21z', P.b) + D('M216 73q13 2 13 21h-8q1-14-5-21z', P.shade) + Ln('M216 73v-7', dark ? P.win : '#C99A2E', 1.4) + [200, 206, 212, 218, 224, 230].map(x => R(x, 97, 2, 17, P.a)).join('')
        + eye + B(140, 92, 24, P.b, 3, 2) + B(166, 86, 26, P.a, 3, 3) + B(298, 88, 24, P.a, 3, 3) + B(324, 94, 30, P.b, 4, 2) + B(356, 86, 24, P.stone, 3, 3) + B(382, 92, 18, P.a, 2, 2) + parl + ben + R(0, 112, 400, 4, P.stone) + R(0, 114.5, 400, 1.5, P.shade)
        + `<g class="cbu">` + R(-32, 99, 27, 14, '#D8342B', 'rx="1.6"') + R(-30, 101, 23, 3.4, dark ? P.win : '#CDE6F2') + R(-30, 106.4, 23, 3, dark ? P.win : '#CDE6F2') + C(-26, 113, 1.9, '#222') + C(-11, 113, 1.9, '#222') + '</g>'
        + water(116) + `<g class="cbo">` + D('M176 122h32l-4 5h-24z', '#2F4F73') + R(182, 118, 18, 4, '#FFF6E6') + '</g>';
    }
  };
  window.citySceneSVG = function (code, sky) {
    P = PAL[sky] || PAL.day; dark = sky === 'night' || sky === 'dusk';
    const id = 'cHz' + (++n), body = (CITY[code] || CITY.ko)().replace(/#cHz\)/g, `#${id})`);
    return `<svg class="skyline city" viewBox="0 0 400 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${P.far}" stop-opacity="0"/><stop offset="1" stop-color="${P.far}" stop-opacity=".75"/></linearGradient></defs>${body}</svg>`;
  };
})();
