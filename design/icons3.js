/* The real icon, pixel for pixel. Only eyes, brows and mouth are drawn again, with Boo's own eyes. */
const fs = require('fs'), { chromium } = require('playwright'); const u = f => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
const INK = '#2B1D14', SK = '#F3EFFF', X = [209, 304], Y = 250;
const line = (d, w) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
/* Boo's eye, with the lid lowered: in = height at the nose side, out = height at the cheek side. dx turns the look. */
const eye = (i, inn, out, dx = 0, shine = 7) => { const x = X[i], s = i ? -1 : 1, yo = Y - 28 + out, yi = Y - 28 + inn, a = x - s * 27, b = x + s * 27;
  return `<clipPath id="e${i}"><path d="M${a} ${yo}L${b} ${yi}V${Y + 40}H${a}z"/></clipPath><g clip-path="url(#e${i})"><ellipse cx="${x}" cy="${Y}" rx="22" ry="27" fill="${INK}"/></g><circle cx="${x + 6 + dx}" cy="${Math.max(yo, yi) + 10}" r="${shine}" fill="#fff" clip-path="url(#e${i})"/>${line(`M${x - s * 25} ${yo + (yi - yo) * .04}L${x + s * 24} ${yi - (yi - yo) * .05}`, 7.5)}`; };
const lash = '#E58A84', bagc = '#B9A6E0';
const rim = i => `<path d="M${X[i] - 22} ${Y + 6}a22 27 0 0 0 44 0" fill="none" stroke="${lash}" stroke-width="5" stroke-linecap="round"/>`;
const bag = (i, w = 4, y = 34) => { const x = X[i]; return `<path d="M${x - 15} ${Y + y - 3}q15 9 30 0" fill="none" stroke="${bagc}" stroke-width="${w}" stroke-linecap="round"/>`; };
const F = {
  /* 1 day: lids half down, one brow up, mouth flat. Waiting for an answer. */
  day: eye(0, 23, 23, 3) + eye(1, 15, 15, 3) + line('M186 213Q208 209 231 215', 7) + line('M281 204Q306 188 329 203', 7) + line('M244 282h25', 6.5),
  /* 1 week: worn out and cross. Lids heavy, eyes red-rimmed, brows down, a frown. */
  week: rim(0) + rim(1) + eye(0, 28, 15, 2, 5.5) + eye(1, 28, 15, -14, 5.5) + line('M182 210L234 230', 9.5) + line('M331 210L279 230', 9.5) + line('M241 285Q256 276 272 283', 7),
  /* 1 month: the sparkle is gone. Wide open, lifeless, fixed on you. */
  month: rim(0) + rim(1) + X.map((x, i) => `<clipPath id="m${i}"><path d="${i ? `M${x + 30} ${Y - 30}L${x - 30} ${Y - 8}V${Y + 40}H${x + 30}z` : `M${x - 30} ${Y - 30}L${x + 30} ${Y - 8}V${Y + 40}H${x - 30}z`}"/></clipPath><ellipse cx="${x}" cy="${Y}" rx="23" ry="28" fill="${INK}" clip-path="url(#m${i})"/><circle cx="${x + (i ? -5 : 5)}" cy="${Y + 3}" r="3.200" fill="#fff"/>`).join('') + line('M178 209L238 236', 13) + line('M335 209L275 236', 13) + line('M251 219v-13M262 219v-13', 4.5) + line('M238 284h35', 7.5)
};
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 512, height: 512 } });
  for (const [k, s] of Object.entries(F)) { await p.setContent(`<body style="margin:0"><svg width="512" height="512" viewBox="0 0 512 512" style="display:block"><image href="${u('blank.png')}" width="512" height="512"/>${s}</svg>`); await p.waitForTimeout(100); await p.screenshot({ path: k + '3.png' }); }
  const L = [['/home/user/Dari/icon-512.png', 'Normal', 'Lessons on time'], ['day3.png', '1 day', 'Waiting for an answer'], ['week3.png', '1 week', 'Worn out and cross'], ['month3.png', '1 month', 'The sparkle is gone']];
  const q = await b.newPage({ viewport: { width: 960, height: 420 }, deviceScaleFactor: 2 });
  await q.setContent(`<style>body{margin:0;background:#FBF6EF;font-family:Fredoka,Nunito,'DejaVu Sans',sans-serif;color:#2B1D3F;padding:32px}.g{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;text-align:center}.big{width:200px;border-radius:46px;display:block;margin:0 auto 14px}b{font-size:21px;display:block}small{color:#6B5A7A;font-size:14px}.s{width:60px;border-radius:14px;margin-top:20px}p{text-align:center;color:#6B5A7A;font-size:14px;margin:12px 0 0}</style><div class="g">${L.map(([f, t, d]) => `<div><img class="big" src="${u(f)}"><b>${t}</b><small>${d}</small><br><img class="s" src="${u(f)}"></div>`).join('')}</div><p>Small row: the size on a phone</p>`);
  await q.waitForTimeout(300); await q.screenshot({ path: 'sheet3.png', fullPage: true }); await b.close(); })();
