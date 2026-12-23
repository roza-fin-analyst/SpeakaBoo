/* =====================================================================
   RECORDED VOICES
   Every word and line of the lessons is a small sound file made once with
   a natural voice, so it sounds the same on every phone. voice/index.js
   lists what exists: { ko: { v: 2, ext: 'mp3', h: '<7 letters per line>' } }.
   File: voice/<language>/<voice><hash>.mp3. A clip is fetched the first
   time it is needed and then kept by the service worker, so it also plays
   offline. Anything without a recording falls back to the phone's voice.
   Loaded before app.js.
   ===================================================================== */
window.Recorded = (() => {
  const sets = {}, clips = new Map(), MAX = 160;
  const tidy = t => String(t || '').normalize('NFC').replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
  /** Short stable name for a line. tools/voices.py makes the same one. */
  const hash = t => { let h = 0x811c9dc5; for (const b of new TextEncoder().encode(tidy(t))) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36).padStart(7, '0'); };
  const set = lang => {
    const k = String(lang || '').slice(0, 2).toLowerCase(), d = window.VOICE_INDEX && window.VOICE_INDEX[k]; if (!d) return null;
    if (!sets[k]) { const s = new Set(); for (let i = 0; i < d.h.length; i += 7) s.add(d.h.slice(i, i + 7)); sets[k] = { k, v: d.v || 1, ext: d.ext || 'mp3', s }; }
    return sets[k];
  };
  const has = (text, lang) => { const d = set(lang); return !!(d && d.s.has(hash(text))); };
  /** The same character always has the same voice. A word on its own always has the same voice too, but different words take turns. */
  const url = (text, lang, turn) => { const d = set(lang), h = hash(text); if (!d || !d.s.has(h)) return ''; const n = turn == null ? h.charCodeAt(6) : turn; return `voice/${d.k}/${'abcd'[n % d.v]}${h}.${d.ext}`; };
  /** As a blob, not a link: iPhones refuse sound files that come from the offline store in pieces. */
  const load = u => {
    if (clips.has(u)) { const j = clips.get(u); clips.delete(u); clips.set(u, j); return j; }
    const job = fetch(u).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.blob(); }).then(b => URL.createObjectURL(b));
    clips.set(u, job); job.catch(() => clips.delete(u));
    if (clips.size > MAX) { const [k, j] = clips.entries().next().value; clips.delete(k); j.then(o => setTimeout(() => URL.revokeObjectURL(o), 20000)).catch(() => {}); }
    return job;
  };
  /** 1 = as recorded. The turtle button stretches time and keeps the voice's pitch. */
  const speed = rate => rate >= .8 ? 1 : Math.max(.66, Math.min(1, rate + .12));
  return {
    has, hash, speed,
    /** Resolves when the line has finished; rejects if it can't be played, so the phone's voice can take over. */
    async play(text, lang, rate, turn, live) {
      const src = await Promise.race([load(url(text, lang, turn)), new Promise((_, no) => setTimeout(() => no(new Error('slow')), 3500))]);
      if (!live()) return;
      Studio.stop(); const a = Studio.el || (Studio.el = new Audio()); a.preservesPitch = a.webkitPreservesPitch = true;
      a.src = src; a.defaultPlaybackRate = a.playbackRate = speed(rate); Studio.audio = a;
      const end = new Promise(res => { a.onended = a.onerror = () => { a.onended = a.onerror = null; res(); }; });
      await a.play(); return end;
    },
    /** Fetch the clips a lesson is about to need, a few at a time, so the first tap is instant. */
    warm(lines, lang) {
      const c = navigator.connection; if (c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ''))) return;
      const q = [...new Set(lines.map(t => url(t, lang)).filter(Boolean))].slice(0, 60); let i = 0;
      const next = () => { if (i < q.length) load(q[i++]).catch(() => { i = q.length; }).then(next); };
      setTimeout(() => { next(); next(); }, 500);
    }
  };
})();
