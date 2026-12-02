/* ===== Partitura: de melodía a partitura. Pestaña propia de la Escuela de Oído Neshamá.
   Todo va dentro de esta función: solo deja fuera renderPartitura() y ptLeave(). ===== */
(function(){
"use strict";
const PT_CSS="/* Partitura: de melodía a partitura */\n.pt [hidden]{display:none!important}\n.tabs .in{grid-template-columns:repeat(7,1fr)}\n@media (max-width:440px){.tab{font-size:11px;letter-spacing:-.02em;padding:7px 0}}\n@media (max-width:380px){.tab{font-size:10px}.tab svg{width:20px;height:20px}}\n.pt-lead{margin:-6px 0 14px;color:var(--muted)}\n.pt-in{margin-bottom:8px}\n.pt-in .btn{display:inline-flex;align-items:center;gap:8px;position:relative}\n.pt-in .btn input{position:absolute;inset:0;opacity:0;width:100%;cursor:pointer}\n.pt-dot{width:11px;height:11px;border-radius:50%;background:#c2412b;box-shadow:0 0 0 2px rgba(255,255,255,.7)}\n.pt-hint{margin:6px 0 14px;font-size:14px;color:var(--muted)}\n.pt-live{background:var(--panel);border:1px solid var(--line);border-radius:var(--r);padding:12px 14px;margin-bottom:14px;display:grid;gap:10px}\n.pt-live label{display:flex;align-items:center;gap:8px;font-size:15px}\n.pt-live input[type=checkbox]{width:20px;height:20px;accent-color:var(--gold)}\n.pt-now{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap}\n.pt-now b{font:900 40px/1 var(--display);min-width:2.6em}\n.pt-clock{font:800 18px var(--display);color:var(--bad);font-variant-numeric:tabular-nums}\n.pt-trace{width:100%;height:96px;display:block;background:var(--ink-2);border:1px solid var(--line);border-radius:12px}\n.pt-st{background:var(--ink-2);border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin-bottom:12px;display:grid;gap:8px;font-size:15px}\n.pt-bar{height:6px;border-radius:9px;background:var(--track);overflow:hidden}\n.pt-bar i{display:block;height:100%;width:0;background:var(--gold);transition:width .15s}\n.pt-paper{background:var(--paper);color:#2b2a22;border:1px solid var(--paper-line);border-radius:var(--r);padding:12px 12px 10px;box-shadow:0 14px 30px -22px rgba(43,42,34,.55)}\n.pt-head{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:4px 12px;border-bottom:1px solid var(--paper-line);padding-bottom:8px}\n.pt-paper input.pt-title{flex:1 1 200px;width:auto;font:800 19px var(--display);color:#2b2a22;background:transparent;border:0;border-bottom:1px dashed #cdbfa6;border-radius:0;padding:4px 0}\n.pt-meta{font-size:13.5px;color:#6e6858}\n.pt-sample{font-size:13.5px;color:#6e6858;margin:6px 0 0}\n.pt-score{min-height:170px;color:#2b2a22}\n.pt-score svg{display:block}\n.pt-score{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}\n.pt-score .abcjs-note,.pt-score .abcjs-note *{cursor:ns-resize;touch-action:none}\n.pt-score.drag,.pt-score.drag *{cursor:grabbing!important}\n.pt-drag{position:fixed;z-index:60;pointer-events:none;transform:translate(-50%,-130%);background:#2b2a22;color:#fff;font:800 15px var(--display,system-ui);padding:5px 10px;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.25)}\n.pt-score .hl,.pt-score .hl *{fill:#BD6B26!important;stroke:#BD6B26}\n.pt-score .pl,.pt-score .pl *{fill:#616B38!important}\n.pt-empty{color:#6e6858;text-align:center;padding:36px 8px}\n.pt-edit{display:flex;flex-wrap:wrap;gap:6px;align-items:center;border-top:1px solid var(--paper-line);padding-top:10px}\n.pt-edit .btn.ghost{color:#2b2a22;border-color:#ddd0bb;background:#fffcf7}\n.pt-edit p{flex-basis:100%;font-size:13.5px;color:#6e6858}\n.pt-play{margin:12px 0 18px}\n.pt-play audio{flex:1 1 220px;height:40px;max-width:100%}\n.pt-play small{color:var(--muted);font-size:13px}\n.pt .set label.pt-l{display:block;font-size:14px;color:var(--muted);margin-bottom:-4px}\n.pt .set .seg{margin:0}\n.pt-tempo{display:flex;align-items:center;gap:6px;flex-wrap:wrap}\n.pt-tempo input{width:4.6em;text-align:center;font:800 18px var(--display);color:var(--text);background:var(--field);border:1px solid var(--line);border-radius:10px;padding:8px 4px;font-variant-numeric:tabular-nums}\n.pt-tempo .btn.sm{min-width:40px}\n.pt select{width:100%;font:inherit;font-size:16px;color:var(--text);background:var(--field);border:1px solid var(--line);border-radius:10px;padding:11px 10px}\n.pt-rollw{display:flex;background:var(--paper);border:1px solid var(--paper-line);border-radius:12px;overflow:hidden}\n.pt-keys{flex:none;display:block;cursor:pointer;border-right:1px solid #d8ccb8}\n.pt-roll{flex:1;min-width:0;overflow-x:auto}\n.pt-roll canvas{display:block;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}\n.pt-roll canvas.drag{cursor:grabbing!important}\n.pt-tap{width:100%;height:150px;border:0;border-radius:18px;background:var(--olive);color:#fff;font:900 26px var(--display);cursor:pointer;touch-action:manipulation}\n.pt-tap.on{background:var(--gold)}\n.pt .priv ul{margin:8px 0 0;padding-left:1.2em;font-size:14px;color:var(--muted)}\n.pt .priv li{margin:4px 0}\n.pt-head{align-items:center}\n.pt-ht{flex:1 1 260px;min-width:0;display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 12px}\n.pt-dl{display:flex;flex-wrap:wrap;gap:6px}\n.pt-dl .btn{display:inline-flex;align-items:center;gap:6px}\n.pt-dl .btn.ghost{color:#2b2a22;border-color:#ddd0bb;background:#fffcf7}\n.pt-cols{display:contents}\n@media (min-width:1100px){.pt-cols{display:grid;grid-template-columns:1fr 1fr;gap:0 16px;align-items:start}.pt-paper{padding:16px 18px 12px}}\n";
try{const s=document.createElement('style');s.id='pt-css';s.textContent=PT_CSS;document.head.appendChild(s);}catch(e){}
/* Motor: audio -> notas -> partitura (ABC, MusicXML, MIDI). Sin dependencias. */
const Engine = (() => {
  const LET = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  const NAT = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const ES = { C: 'Do', D: 'Re', E: 'Mi', F: 'Fa', G: 'Sol', A: 'La', B: 'Si' };
  const TONIC = { '-6': 'Gb', '-5': 'Db', '-4': 'Ab', '-3': 'Eb', '-2': 'Bb', '-1': 'F', 0: 'C', 1: 'G', 2: 'D', 3: 'A', 4: 'E', 5: 'B' };
  const SHARPS = ['F', 'C', 'G', 'D', 'A', 'E', 'B'], FLATS = ['B', 'E', 'A', 'D', 'G', 'C', 'F'];
  const median = a => { if (!a.length) return NaN; const s = Float64Array.from(a).sort(); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  const norm = d => ((d % 12) + 18) % 12 - 6; // -6..5
  const sleep = () => new Promise(r => setTimeout(r, 0));

  /* ---------- YIN ---------- */
  function yin(x, off, W, tauMin, tauMax, sr, d, cm, th) {
    for (let tau = 1; tau <= tauMax; tau++) {
      let s = 0;
      for (let j = 0; j < W; j++) { const v = x[off + j] - x[off + j + tau]; s += v * v; }
      d[tau] = s;
    }
    let run = 0; cm[0] = 1;
    for (let tau = 1; tau <= tauMax; tau++) { run += d[tau]; cm[tau] = run > 0 ? d[tau] * tau / run : 1; }
    let tau = -1;
    for (let t = tauMin; t <= tauMax; t++) {
      if (cm[t] < th) { while (t + 1 <= tauMax && cm[t + 1] < cm[t]) t++; tau = t; break; }
    }
    if (tau < 0) { let mn = Infinity; for (let t = tauMin; t <= tauMax; t++) if (cm[t] < mn) { mn = cm[t]; tau = t; } }
    let b = tau;
    if (tau > 1 && tau < tauMax) { const a = cm[tau - 1], c = cm[tau + 1], den = a + c - 2 * cm[tau]; if (den > 0) b = tau + (a - c) / (2 * den); }
    return [sr / b, 1 - cm[tau]];
  }

  /* Tono instantáneo (para la vista en directo) */
  function pitchOnce(buf, sr) {
    let s = 0; for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i];
    const rms = Math.sqrt(s / buf.length);
    if (rms < 0.01) return null;
    const tauMax = Math.min(Math.ceil(sr / 65), buf.length >> 1), W = buf.length - tauMax - 1;
    const d = new Float32Array(tauMax + 2), cm = new Float32Array(tauMax + 2);
    const [f, conf] = yin(buf, 0, W, Math.max(2, Math.floor(sr / 2600)), tauMax, sr, d, cm, 0.2);
    if (conf < 0.75 || !isFinite(f)) return null;
    return { f, midi: 69 + 12 * Math.log2(f / 440), rms };
  }

  /* ---------- Análisis completo ---------- */
  async function analyze(x, sr, onProgress) {
    const HOP = Math.round(sr * 0.0116), W = Math.round(sr * 0.0232);
    const tauMin = Math.max(2, Math.floor(sr / 2600)), tauMax = Math.ceil(sr / 65);
    const n = Math.max(0, Math.floor((x.length - W - tauMax - 1) / HOP));
    const rms = new Float32Array(n), midi = new Float32Array(n).fill(NaN), conf = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      let s = 0; const o = i * HOP;
      for (let j = 0; j < W; j++) s += x[o + j] * x[o + j];
      rms[i] = Math.sqrt(s / W);
    }
    const sorted = Float32Array.from(rms).sort();
    const p95 = sorted[Math.floor(n * 0.95)] || 0, p10 = sorted[Math.floor(n * 0.1)] || 0;
    const thr = Math.max(0.003, p95 * 0.05, Math.min(p10 * 2.5, p95 * 0.2));
    const d = new Float32Array(tauMax + 2), cm = new Float32Array(tauMax + 2);
    let t0 = Date.now();
    for (let i = 0; i < n; i++) {
      if (rms[i] > thr) {
        const [f, c] = yin(x, i * HOP, W, tauMin, tauMax, sr, d, cm, 0.15);
        conf[i] = c;
        if (c > 0.72 && f > 60 && f < 2700) midi[i] = 69 + 12 * Math.log2(f / 440);
      }
      if (Date.now() - t0 > 40) { if (onProgress) onProgress(i / n); await sleep(); t0 = Date.now(); }
    }
    if (onProgress) onProgress(1);
    const T = i => (i * HOP + W * 0.5) / sr;
    const voiced = i => !isNaN(midi[i]);
    // corrección de octavas aisladas
    const m = Float32Array.from(midi);
    for (let i = 0; i < n; i++) {
      if (!voiced(i)) continue;
      const nb = []; for (let k = Math.max(0, i - 7); k <= Math.min(n - 1, i + 7); k++) if (voiced(k)) nb.push(midi[k]);
      const md = median(nb);
      if (Math.abs(midi[i] - md - 12) < 1.2) m[i] = midi[i] - 12; else if (Math.abs(midi[i] - md + 12) < 1.2) m[i] = midi[i] + 12;
    }
    // mediana de 5
    const sm = Float32Array.from(m);
    for (let i = 0; i < n; i++) {
      if (!voiced(i)) continue;
      const nb = []; for (let k = Math.max(0, i - 2); k <= Math.min(n - 1, i + 2); k++) if (voiced(k)) nb.push(m[k]);
      sm[i] = median(nb);
    }
    // afinación global (media circular de la parte fraccionaria)
    let cs = 0, sn = 0, wsum = 0;
    for (let i = 0; i < n; i++) if (voiced(i)) { const a = 2 * Math.PI * (sm[i] - Math.round(sm[i])); cs += rms[i] * Math.cos(a); sn += rms[i] * Math.sin(a); wsum += rms[i]; }
    let tuning = 0;
    if (wsum > 0 && Math.hypot(cs, sn) / wsum > 0.3) tuning = Math.atan2(sn, cs) / (2 * Math.PI);
    for (let i = 0; i < n; i++) if (voiced(i)) sm[i] -= tuning;
    // puentear huecos de 1-2 tramas con energía
    const v = new Uint8Array(n); for (let i = 0; i < n; i++) v[i] = voiced(i) ? 1 : 0;
    for (let i = 1; i < n - 1; i++) {
      if (v[i] || !v[i - 1]) continue;
      let j = i; while (j < n && !v[j] && j - i < 3) j++;
      if (j < n && v[j] && j - i <= 2 && Math.abs(sm[j] - sm[i - 1]) < 0.6) {
        let ok = true; for (let k = i; k < j; k++) if (rms[k] <= thr) ok = false;
        if (ok) for (let k = i; k < j; k++) { v[k] = 1; sm[k] = sm[i - 1]; }
      }
    }
    // ataques por energía
    const db = new Float32Array(n); for (let i = 0; i < n; i++) db[i] = 20 * Math.log10(rms[i] + 1e-9);
    const onset = new Uint8Array(n); let last = -99;
    for (let i = 5; i < n - 3; i++) {
      if (!v[i] || i - last < 7) continue;
      let mn = Infinity; for (let k = i - 5; k < i; k++) mn = Math.min(mn, db[k]);
      if (db[i] - mn > 7 && db[i + 3] - mn > 5) { onset[i] = 1; last = i; }
    }
    // segmentación
    const MINF = 5, notes = [];
    let cur = null;
    const close = endF => {
      if (!cur) return;
      const len = endF - cur.sf + 1;
      if (len >= MINF) {
        const a = cur.sf + Math.floor(len * 0.2), b = endF - Math.floor(len * 0.1);
        const vals = []; let e = 0;
        for (let k = a; k <= b; k++) if (v[k]) vals.push(sm[k]);
        for (let k = cur.sf; k <= endF; k++) e += rms[k];
        const pf = median(vals);
        if (isFinite(pf)) notes.push({ start: T(cur.sf), end: T(endF) + HOP / sr, midi: Math.round(pf), pf, energy: e / len, byOnset: cur.byOnset });
      }
      cur = null;
    };
    for (let i = 0; i < n; i++) {
      if (!v[i]) { close(i - 1); continue; }
      if (!cur) { cur = { sf: i, ema: sm[i], dev: 0, ds: -1, byOnset: !!onset[i] }; continue; }
      if (Math.abs(sm[i] - cur.ema) > 0.7) {
        if (cur.dev === 0) cur.ds = i;
        if (++cur.dev >= 4) { const ds = cur.ds; close(ds - 1); cur = { sf: ds, ema: sm[i], dev: 0, ds: -1, byOnset: false }; }
      } else { cur.dev = 0; cur.ema = cur.ema * 0.85 + sm[i] * 0.15; }
      if (onset[i] && i - cur.sf >= MINF) { close(i - 1); cur = { sf: i, ema: sm[i], dev: 0, ds: -1, byOnset: true }; }
    }
    close(n - 1);
    // fusionar notas iguales contiguas sin ataque
    const out = [];
    for (const nt of notes) {
      const p = out[out.length - 1];
      if (p && p.midi === nt.midi && !nt.byOnset && nt.start - p.end < 0.03) { p.end = nt.end; continue; }
      out.push(nt);
    }
    out.forEach((nt, i) => { nt.id = i; });
    return { notes: out, track: { hop: HOP / sr, t0: W * 0.5 / sr, midi: sm, voiced: v }, duration: x.length / sr, tuning };
  }

  /* ---------- Tempo ---------- */
  function coherence(on, w, B) {
    let c1 = 0, s1 = 0, c2 = 0, s2 = 0, ws = 0;
    for (let i = 0; i < on.length; i++) {
      const a = 2 * Math.PI * on[i] / B;
      c1 += w[i] * Math.cos(a); s1 += w[i] * Math.sin(a); c2 += w[i] * Math.cos(2 * a); s2 += w[i] * Math.sin(2 * a); ws += w[i];
    }
    let ph = Math.atan2(s1, c1) / (2 * Math.PI) * B; if (ph < 0) ph += B;
    return { score: (Math.hypot(c1, s1) + 0.5 * Math.hypot(c2, s2)) / ws, phase: ph };
  }
  function estimateTempo(notes, compound) {
    const PC = compound ? 66 : 105, LO = compound ? 40 : 27, HI = compound ? 160 : 120;
    if (notes.length < 3) return { bpm: 100, phase: notes.length ? notes[0].start : 0 };
    const on = notes.map(n => n.start), w = notes.map(n => Math.min(1.5, n.end - n.start) + 0.2);
    const FR = 100, L = Math.ceil((on[on.length - 1] + 1) * FR), env = new Float32Array(L);
    on.forEach((t, k) => { const c = t * FR; for (let i = Math.max(0, Math.floor(c - 6)); i < Math.min(L, c + 7); i++) env[i] += w[k] * Math.exp(-((i - c) ** 2) / 8); });
    const ac = new Float32Array(500);
    for (let lag = 20; lag < 500; lag++) { let s = 0; for (let i = 0; i + lag < L; i++) s += env[i] * env[i + lag]; ac[lag] = s; }
    let best = 60, bs = -1;
    for (let lag = LO; lag <= HI; lag++) {
      const bpm = 6000 / lag, prior = Math.exp(-0.5 * (Math.log2(bpm / PC) / 0.8) ** 2);
      const s = (ac[lag] + 0.5 * (ac[2 * lag] || 0) + 0.33 * (ac[3 * lag] || 0)) * prior;
      if (s > bs) { bs = s; best = lag; }
    }
    let bpm0 = 6000 / best, bestBpm = bpm0, bestSc = -1;
    for (let b = bpm0 * 0.94; b <= bpm0 * 1.06; b += 0.2) { const c = coherence(on, w, 60 / b); if (c.score > bestSc) { bestSc = c.score; bestBpm = b; } }
    const bpm = Math.round(bestBpm);
    return { bpm, phase: coherence(on, w, 60 / bpm).phase };
  }
  function tapTempo(taps) {
    if (taps.length < 4) return null;
    const iv = []; for (let i = 1; i < taps.length; i++) iv.push(taps[i] - taps[i - 1]);
    const B0 = median(iv); if (!(B0 > 0.2 && B0 < 2)) return null;
    const k = taps.map(t => Math.round((t - taps[0]) / B0));
    const N = taps.length, mk = k.reduce((a, b) => a + b, 0) / N, mt = taps.reduce((a, b) => a + b, 0) / N;
    let num = 0, den = 0; for (let i = 0; i < N; i++) { num += (k[i] - mk) * (taps[i] - mt); den += (k[i] - mk) ** 2; }
    const bpm = Math.round(60 / (num / den)), B = 60 / bpm;
    let c = 0, s = 0; taps.forEach(t => { const a = 2 * Math.PI * t / B; c += Math.cos(a); s += Math.sin(a); });
    let ph = Math.atan2(s, c) / (2 * Math.PI) * B; if (ph < 0) ph += B;
    return { bpm, phase: ph };
  }

  /* ---------- Tonalidad y ortografía ---------- */
  const KMAJ = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88];
  const KMIN = [6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
  function corr(a, b) { const ma = a.reduce((x, y) => x + y) / 12, mb = b.reduce((x, y) => x + y) / 12; let n = 0, da = 0, dbb = 0; for (let i = 0; i < 12; i++) { n += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; dbb += (b[i] - mb) ** 2; } return da && dbb ? n / Math.sqrt(da * dbb) : 0; }
  function detectKey(events) {
    const h = new Array(12).fill(0); events.forEach(e => { h[((e.midi % 12) + 12) % 12] += e.e - e.s; });
    if (!h.some(x => x)) return { fifths: 0, minor: false };
    let best = { r: -9 }; const tot = h.reduce((a, b) => a + b, 0);
    const MAJ = [0, 2, 4, 5, 7, 9, 11], MIN = [0, 2, 3, 5, 7, 8, 9, 10, 11];
    for (let pc = 0; pc < 12; pc++) for (const minor of [false, true]) {
      const prof = minor ? KMIN : KMAJ, rot = h.map((_, i) => prof[((i - pc) % 12 + 12) % 12]);
      let out = 0; h.forEach((v, i) => { if (!(minor ? MIN : MAJ).includes(((i - pc) % 12 + 12) % 12)) out += v; });
      const r = corr(h, rot) - 1.5 * out / tot;
      if (r > best.r) best = { r, pc, minor };
    }
    const majPc = best.minor ? (best.pc + 3) % 12 : best.pc;
    return { fifths: norm(majPc * 7), minor: best.minor };
  }
  function keyInfo(fifths, minor) {
    const tn = TONIC[fifths], L0 = LET.indexOf(tn[0]), T = (NAT[tn[0]] + (tn[1] === 'b' ? -1 : tn[1] === '#' ? 1 : 0) + 12) % 12;
    const map = {}, steps = [0, 2, 4, 5, 7, 9, 11];
    const put = (pc, letter) => { map[pc] = { letter, alter: norm(pc - NAT[letter]) }; };
    steps.forEach((s, i) => put((T + s) % 12, LET[(L0 + i) % 7]));
    if (minor) { const tm = (T + 9) % 12; if (!map[(tm + 11) % 12]) put((tm + 11) % 12, LET[(L0 + 4) % 7]); if (!map[(tm + 9) % 12]) put((tm + 9) % 12, LET[(L0 + 3) % 7]); }
    for (let pc = 0; pc < 12; pc++) {
      if (map[pc]) continue;
      const nat = LET.find(l => NAT[l] === pc);
      if (nat) put(pc, nat);
      else if (fifths >= 0) put(pc, LET.find(l => NAT[l] === (pc + 11) % 12));
      else put(pc, LET.find(l => NAT[l] === (pc + 1) % 12));
    }
    const sig = {}; LET.forEach(l => sig[l] = 0);
    if (fifths > 0) SHARPS.slice(0, fifths).forEach(l => sig[l] = 1); else FLATS.slice(0, -fifths).forEach(l => sig[l] = -1);
    const majName = tn, minPc = (T + 9) % 12, mL = LET[(L0 + 5) % 7], mAlt = norm(minPc - NAT[mL]);
    const minName = mL + (mAlt > 0 ? '#' : mAlt < 0 ? 'b' : '');
    return { fifths, minor, map, sig, abc: minor ? minName + 'm' : majName, name: minor ? minName : majName };
  }
  function spell(midi, ki) {
    const s = ki.map[((midi % 12) + 12) % 12], nat = midi - s.alter;
    return { letter: s.letter, alter: s.alter, octave: Math.floor(nat / 12) - 1 };
  }
  function esName(n) { // "Sol", "Si♭", "Fa♯m" -> nombres en español
    const acc = n[1] === '#' ? '♯' : n[1] === 'b' ? '♭' : '';
    return ES[n[0]] + acc;
  }
  function midiName(m) { const pc = ((Math.round(m) % 12) + 12) % 12; return ['Do', 'Do♯', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'Si♭', 'Si'][pc]; }

  /* ---------- Partitura ---------- */
  const METERS = { '2/4': { len: 8, beat: 4, num: 2, den: 4 }, '3/4': { len: 12, beat: 4, num: 3, den: 4 }, '4/4': { len: 16, beat: 4, num: 4, den: 4 }, '6/8': { len: 12, beat: 6, num: 6, den: 8 } };
  function decompose(pos, dur, mt) {
    const vals = mt.beat === 6 ? [12, 6, 4, 3, 2, 1] : [16, 12, 8, 6, 4, 3, 2, 1];
    const out = [];
    while (dur > 0) {
      let pick = 1;
      for (const c of vals) {
        if (c > dur || pos + c > mt.len) continue;
        if (c >= mt.beat) { if (pos % mt.beat) continue; if (c === 8 && mt.len === 16 && pos % 8) continue; }
        else if (Math.floor(pos / mt.beat) !== Math.floor((pos + c - 1) / mt.beat)) continue;
        pick = c; break;
      }
      out.push(pick); pos += pick; dur -= pick;
    }
    return out;
  }
  /* opts: bpm, meter, grid(1|2), pickup(16ths), anchor:{downbeat}|{phase}, transpose, key:'auto'|fifths, clef:'auto'|'treble'|'bass', title */
  function buildScore(notes, o) {
    const mt = METERS[o.meter], s16 = 60 / o.bpm / mt.beat, gs = s16 * o.grid, beatSec = s16 * mt.beat;
    const live = notes.filter(n => !n.deleted);
    const res = { meter: o.meter, mt, bpm: o.bpm, title: o.title || '', measures: [], events: [], pickup: 0, s16, origin: 0 };
    if (!live.length) { res.key = keyInfo(0, false); res.clef = 'treble'; return res; }
    const first = live[0].start;
    let downbeat;
    if (o.anchor && o.anchor.downbeat != null) {
      downbeat = o.anchor.downbeat;
      if (!o.pickup) { const msec = s16 * mt.len; while (first > downbeat + msec - beatSec * 0.5) downbeat += msec; }
    } else {
      const ph = o.anchor && o.anchor.phase != null ? o.anchor.phase : first;
      const target = first + o.pickup * s16;
      downbeat = ph + Math.round((target - ph) / beatSec) * beatSec;
    }
    const origin = downbeat - o.pickup * s16;
    Object.assign(res, { pickup: o.pickup, origin, s16 });
    let ev = [];
    for (const n of live) {
      let s = Math.round((n.start - origin) / gs) * o.grid, e = Math.round((n.end - origin) / gs) * o.grid;
      if (e <= 0) continue; if (s < 0) s = 0; if (e <= s) e = s + o.grid;
      const dd = e - s, q = dd > 8 ? 4 : dd > 4 ? 2 : 1;
      if (q > o.grid && !n.exact) e = s + Math.max(q, Math.round(dd / q) * q);
      ev.push({ s, e, midi: n.midi + (o.transpose || 0), id: n.id, sec: n.end - n.start, exact: !!n.exact });
    }
    ev.sort((a, b) => a.s - b.s || b.sec - a.sec);
    const ded = [];
    for (const x of ev) { const p = ded[ded.length - 1]; if (p && p.s === x.s) continue; ded.push(x); }
    ev = ded;
    for (let i = 0; i < ev.length; i++) {
      const nx = ev[i + 1]; if (!nx) break;
      if (ev[i].e > nx.s) ev[i].e = nx.s;
      const gap = nx.s - ev[i].e, dur = ev[i].e - ev[i].s;
      if (gap > 0 && !ev[i].exact && (gap <= 1 || (gap <= 2 && dur >= 4))) ev[i].e = nx.s;
    }
    res.events = ev;
    const ki = o.key === 'auto' || o.key == null ? (() => { const k = detectKey(ev); return keyInfo(k.fifths, k.minor); })() : keyInfo(+o.key, false);
    res.key = ki;
    const med = median(ev.map(x => x.midi));
    res.clef = o.clef === 'auto' || !o.clef ? (med < 57 ? 'bass' : 'treble') : o.clef;
    // compases
    const total = ev[ev.length - 1].e;
    const bounds = [0]; let b = o.pickup > 0 ? o.pickup : mt.len; bounds.push(b);
    while (b < total) { b += mt.len; bounds.push(b); }
    for (let k = 0; k < bounds.length - 1; k++) {
      const mb = bounds[k], me = bounds[k + 1], shift = mt.len - (me - mb), items = [];
      const acc = {};
      const add = (start, len, x, tieStop, tieStart) => {
        decompose(start - mb + shift, len, mt).forEach((d, i, arr) => {
          const it = { dur: d, rest: !x, beatEnd: (start - mb + shift + d) % mt.beat === 0 };
          if (x) {
            const sp = spell(x.midi, ki), keyk = sp.letter + sp.octave;
            const curA = keyk in acc ? acc[keyk] : ki.sig[sp.letter];
            Object.assign(it, sp, { midi: x.midi, id: x.id, tieStop: i > 0 || tieStop, tieStart: i < arr.length - 1 || tieStart, showAcc: sp.alter !== curA || (i === 0 && tieStop && sp.alter !== ki.sig[sp.letter]) });
            acc[keyk] = sp.alter;
          }
          items.push(it); start += d;
        });
      };
      let pos = mb;
      for (const x of ev) {
        if (x.e <= mb || x.s >= me) continue;
        const a = Math.max(x.s, mb), z = Math.min(x.e, me);
        if (a > pos) add(pos, a - pos, null);
        add(a, z - a, x, x.s < mb, x.e > me);
        pos = z;
      }
      if (pos < me) add(pos, me - pos, null);
      const empty = items.every(i => i.rest);
      res.measures.push({ items: empty && me - mb === mt.len ? [{ rest: true, dur: mt.len, full: true }] : items, len: me - mb, pickup: k === 0 && o.pickup > 0 });
    }
    return res;
  }

  /* ---------- ABC ---------- */
  function abcPitch(it) {
    let s = it.letter;
    if (it.octave >= 5) { s = s.toLowerCase() + "'".repeat(it.octave - 5); } else s += ','.repeat(4 - it.octave);
    return s;
  }
  function toABC(sc) {
    const accS = { '-2': '__', '-1': '_', 0: '=', 1: '^', 2: '^^' };
    const q = sc.mt.beat === 6 ? '3/8' : '1/4';
    let abc = `X:1\nT:${(sc.title || ' ').replace(/[\n\r%]/g, ' ')}\nM:${sc.meter}\nL:1/16\nQ:${q}=${Math.round(sc.bpm)}\nK:${sc.key.abc}${sc.clef === 'bass' ? ' clef=bass' : ''}\n`;
    const map = [];
    if (!sc.measures.length) return { abc: abc + 'x16|]', map };
    sc.measures.forEach((m, k) => {
      for (const it of m.items) {
        const st = abc.length;
        if (it.rest) abc += it.full && sc.mt.len === 16 ? 'z16' : it.full ? 'x' + it.dur : 'z' + (it.dur > 1 ? it.dur : '');
        else {
          abc += (it.showAcc ? accS[it.alter] : '') + abcPitch(it) + (it.dur > 1 ? it.dur : '') + (it.tieStart ? '-' : '');
          map.push({ start: st, end: abc.length, id: it.id });
        }
        if (it.beatEnd || it.rest) abc += ' ';
      }
      abc += k === sc.measures.length - 1 ? '|]' : '| ';
    });
    return { abc, map };
  }

  /* ---------- MusicXML ---------- */
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  function toMusicXML(sc) {
    const TYPE = { 16: ['whole', 0], 12: ['half', 1], 8: ['half', 0], 6: ['quarter', 1], 4: ['quarter', 0], 3: ['eighth', 1], 2: ['eighth', 0], 1: ['16th', 0] };
    const ACC = { '-2': 'flat-flat', '-1': 'flat', 0: 'natural', 1: 'sharp', 2: 'double-sharp' };
    let x = `<?xml version="1.0" encoding="UTF-8" standalone="no"?>\n<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 3.1 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">\n<score-partwise version="3.1">\n<work><work-title>${esc(sc.title || 'Melodía')}</work-title></work>\n<identification><encoding><software>De melodía a partitura</software></encoding></identification>\n<part-list><score-part id="P1"><part-name>Melodía</part-name></score-part></part-list>\n<part id="P1">\n`;
    const ms = sc.measures.length ? sc.measures : [{ items: [{ rest: true, full: true, dur: sc.mt.len }], len: sc.mt.len }];
    ms.forEach((m, k) => {
      const num = sc.pickup > 0 ? k : k + 1;
      x += `<measure number="${num}"${m.pickup ? ' implicit="yes"' : ''}>\n`;
      if (k === 0) {
        x += `<attributes><divisions>4</divisions><key><fifths>${sc.key.fifths}</fifths><mode>${sc.key.minor ? 'minor' : 'major'}</mode></key><time><beats>${sc.mt.num}</beats><beat-type>${sc.mt.den}</beat-type></time><clef>${sc.clef === 'bass' ? '<sign>F</sign><line>4</line>' : '<sign>G</sign><line>2</line>'}</clef></attributes>\n`;
        const qb = sc.mt.beat === 6 ? sc.bpm * 1.5 : sc.bpm;
        x += `<direction placement="above"><direction-type><metronome><beat-unit>quarter</beat-unit>${sc.mt.beat === 6 ? '<beat-unit-dot/>' : ''}<per-minute>${Math.round(sc.bpm)}</per-minute></metronome></direction-type><sound tempo="${+qb.toFixed(2)}"/></direction>\n`;
      }
      for (const it of m.items) {
        if (it.rest) {
          x += it.full ? `<note><rest measure="yes"/><duration>${it.dur}</duration><voice>1</voice></note>\n` : `<note><rest/><duration>${it.dur}</duration><voice>1</voice><type>${TYPE[it.dur][0]}</type>${TYPE[it.dur][1] ? '<dot/>' : ''}</note>\n`;
          continue;
        }
        const ties = (it.tieStop ? '<tie type="stop"/>' : '') + (it.tieStart ? '<tie type="start"/>' : '');
        const tied = (it.tieStop ? '<tied type="stop"/>' : '') + (it.tieStart ? '<tied type="start"/>' : '');
        x += `<note><pitch><step>${it.letter}</step>${it.alter ? `<alter>${it.alter}</alter>` : ''}<octave>${it.octave}</octave></pitch><duration>${it.dur}</duration>${ties}<voice>1</voice><type>${TYPE[it.dur][0]}</type>${TYPE[it.dur][1] ? '<dot/>' : ''}${it.showAcc ? `<accidental>${ACC[it.alter]}</accidental>` : ''}${tied ? `<notations>${tied}</notations>` : ''}</note>\n`;
      }
      if (k === ms.length - 1) x += '<barline location="right"><bar-style>light-heavy</bar-style></barline>\n';
      x += '</measure>\n';
    });
    return x + '</part>\n</score-partwise>\n';
  }

  /* ---------- MIDI ---------- */
  function toMIDI(sc) {
    const vlq = n => { const b = [n & 0x7f]; while ((n >>= 7)) b.unshift((n & 0x7f) | 0x80); return b; };
    const qb = sc.mt.beat === 6 ? sc.bpm * 1.5 : sc.bpm, us = Math.round(60e6 / qb);
    const off = sc.pickup > 0 ? (sc.mt.len - sc.pickup) * 120 : 0;
    const msgs = [];
    sc.events.forEach(e => { msgs.push([off + e.s * 120, 1, 0x90, e.midi, 88]); msgs.push([off + e.e * 120, 0, 0x80, e.midi, 0]); });
    msgs.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const tr = [0, 0xff, 0x51, 3, (us >> 16) & 255, (us >> 8) & 255, us & 255,
      0, 0xff, 0x58, 4, sc.mt.num, Math.log2(sc.mt.den), sc.mt.beat === 6 ? 36 : 24, 8,
      0, 0xff, 0x59, 2, (sc.key.fifths + 256) & 255, sc.key.minor ? 1 : 0, 0, 0xc0, 0];
    let t = 0;
    msgs.forEach(m => { tr.push(...vlq(m[0] - t), m[2], m[3], m[4]); t = m[0]; });
    tr.push(0, 0xff, 0x2f, 0);
    const len = tr.length;
    return new Uint8Array([0x4d, 0x54, 0x68, 0x64, 0, 0, 0, 6, 0, 0, 0, 1, 1, 0xe0, 0x4d, 0x54, 0x72, 0x6b, (len >>> 24) & 255, (len >> 16) & 255, (len >> 8) & 255, len & 255, ...tr]);
  }

  /* ---------- ZIP (sin compresión) ---------- */
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = d => { let c = 0xffffffff; for (let i = 0; i < d.length; i++) c = CRC[(c ^ d[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  function zip(files) {
    const enc = new TextEncoder(), parts = [], cen = []; let off = 0;
    const u16 = n => [n & 255, (n >> 8) & 255], u32 = n => [n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >>> 24) & 255];
    for (const f of files) {
      const name = enc.encode(f.name), data = typeof f.data === 'string' ? enc.encode(f.data) : f.data, crc = crc32(data);
      const head = [0x50, 0x4b, 3, 4, ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(crc), ...u32(data.length), ...u32(data.length), ...u16(name.length), ...u16(0)];
      parts.push(new Uint8Array(head), name, data);
      cen.push(new Uint8Array([0x50, 0x4b, 1, 2, ...u16(20), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(crc), ...u32(data.length), ...u32(data.length), ...u16(name.length), ...u16(0), ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(off)]), name);
      off += head.length + name.length + data.length;
    }
    const csize = cen.reduce((a, b) => a + b.length, 0);
    const end = new Uint8Array([0x50, 0x4b, 5, 6, 0, 0, 0, 0, ...u16(files.length), ...u16(files.length), ...u32(csize), ...u32(off), 0, 0]);
    const all = [...parts, ...cen, end], out = new Uint8Array(all.reduce((a, b) => a + b.length, 0));
    let p = 0; all.forEach(a => { out.set(a, p); p += a.length; });
    return out;
  }

  /* ---------- WAV ---------- */
  function wav(x, sr) {
    const b = new ArrayBuffer(44 + x.length * 2), v = new DataView(b), w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
    w(0, 'RIFF'); v.setUint32(4, 36 + x.length * 2, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, x.length * 2, true);
    for (let i = 0; i < x.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 32767, true);
    return new Blob([b], { type: 'audio/wav' });
  }

  /* ---------- Melodía de ejemplo (Himno de la alegría, sintetizada) ---------- */
  function demoAudio(sr) {
    const Q = 0.6, G = 67, A = 69, B = 71, C = 72, D = 74;
    const mel = [[B, 1], [B, 1], [C, 1], [D, 1], [D, 1], [C, 1], [B, 1], [A, 1], [G, 1], [G, 1], [A, 1], [B, 1], [B, 1.5], [A, 0.5], [A, 2],
      [B, 1], [B, 1], [C, 1], [D, 1], [D, 1], [C, 1], [B, 1], [A, 1], [G, 1], [G, 1], [A, 1], [B, 1], [A, 1.5], [G, 0.5], [G, 2]];
    const lead = 0.5, total = lead + mel.reduce((a, m) => a + m[1], 0) * Q + 0.8, x = new Float32Array(Math.ceil(total * sr));
    let t = lead, seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) - 0.5;
    mel.forEach(([m, q]) => {
      const st = t + rnd() * 0.03, dur = q * Q - 0.07, f0 = 440 * 2 ** ((m - 69 - 0.12) / 12);
      let ph = 0; const a = Math.floor(st * sr), L = Math.floor(dur * sr);
      for (let i = 0; i < L && a + i < x.length; i++) {
        const tt = i / sr, vib = tt > 0.18 ? 0.25 * Math.sin(2 * Math.PI * 5.3 * tt) : 0;
        ph += 2 * Math.PI * f0 * 2 ** (vib / 12) / sr;
        const env = Math.min(1, tt / 0.04) * Math.min(1, (L - i) / (0.05 * sr)) * (0.85 + 0.15 * Math.exp(-tt * 3));
        x[a + i] += 0.3 * env * (Math.sin(ph) + 0.5 * Math.sin(2 * ph) + 0.3 * Math.sin(3 * ph) + 0.15 * Math.sin(4 * ph) + 0.08 * Math.sin(5 * ph));
      }
      t += q * Q;
    });
    for (let i = 0; i < x.length; i++) x[i] += rnd() * 0.004;
    return { x, bpm: 100, phase: lead % Q };
  }

  return { analyze, pitchOnce, estimateTempo, tapTempo, buildScore, toABC, toMusicXML, toMIDI, zip, wav, demoAudio, midiName, esName, METERS };
})();

const E = Engine, SR = 22050, ORANGE = '#BD6B26';
const q = (s, r) => (r || document).querySelector(s), qq = (s, r) => Array.from((r || document).querySelectorAll(s));
const inFrame = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
const isAndroid = /Android/i.test(navigator.userAgent), isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const liveOK = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) && window.isSecureContext && (!inFrame || !!(document.featurePolicy && document.featurePolicy.allowsFeature('microphone')));
let prefs = {}; try { prefs = JSON.parse(localStorage.getItem('neshama-partitura') || '{}'); } catch (e) {}
const st = { notes: [], track: null, duration: 0, bpm: 100, meter: '4/4', grid: prefs.grid || 1, pickup: 0, anchor: { phase: 0 }, transpose: prefs.transpose || 0, key: 'auto', clef: 'auto', title: 'Himno de la alegría', sel: null, undo: [], sc: null, abc: '', map: [], byChar: new Map(), audioURL: null, metro: prefs.metro !== false, w: 0 };
const savePrefs = () => { try { localStorage.setItem('neshama-partitura', JSON.stringify({ grid: st.grid, transpose: st.transpose, metro: st.metro })); } catch (e) {} };
const say = t => { try { if (typeof toast === 'function') { toast(t); return; } } catch (e) {} };
const nm = m => { try { if (typeof nName === 'function') return nName(m); } catch (e) {} return E.midiName(m); };
const escH = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let built = false, ctx = null;
function getCtx() { if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; ctx = new C(); } if (ctx.state === 'suspended') ctx.resume().catch(() => {}); return ctx; }
const loadJS = src => new Promise((ok, ko) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = ko; document.head.appendChild(s); });
let abcP = null;
const needABC = () => window.ABCJS ? Promise.resolve(true) : (abcP = abcP || loadJS('https://cdn.jsdelivr.net/npm/abcjs@6.4.4/dist/abcjs-basic-min.js').then(() => true, () => { abcP = null; return false; }));

const LOCK = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
const DL = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>';
const KEYN = { '-6': 'Gb', '-5': 'Db', '-4': 'Ab', '-3': 'Eb', '-2': 'Bb', '-1': 'F', 0: 'C', 1: 'G', 2: 'D', 3: 'A', 4: 'E', 5: 'B' };
function markup() {
  return '<h1 class="vh">De melodía a partitura</h1>' +
  '<p class="pt-lead">Canta, silba o toca una melodía, o sube una grabación: la app reconoce las notas y el ritmo y escribe la partitura. Después puedes corregirla, escucharla y descargarla.</p>' +
  '<div class="rowx pt-in">' +
    (liveOK ? '<button class="btn" type="button" id="pt-live-b"><span class="pt-dot"></span>Grabar en directo</button>' : '') +
    (!liveOK && isAndroid ? '<label class="btn"><span class="pt-dot"></span>Grabar con la grabadora<input type="file" accept="audio/*" capture id="pt-cap"></label>' : '') +
    '<label class="btn' + (liveOK || isAndroid ? ' ghost' : '') + '">Subir audio o vídeo<input type="file" accept="audio/*,video/*,.mp3,.wav,.m4a,.aac,.ogg,.flac,.mp4,.mov,.webm" id="pt-file"></label>' +
  '</div>' +
  '<p class="pt-hint">' + (liveOK ? 'Graba en directo (con metrónomo si quieres) o sube una grabación que ya tengas.'
    : isAndroid ? '«Grabar con la grabadora» abre la grabadora del móvil: canta o toca y, al terminar, la app transcribe la grabación.'
    : isIOS ? 'En iPhone: graba en Notas de voz, pulsa Compartir › Guardar en Archivos y súbelo aquí. También vale un vídeo de la cámara.'
    : 'Sube un audio o un vídeo (mp3, wav, m4a, mp4…). Para cantar o tocar, grábate con el móvil y súbelo.') + '</p>' +
  '<div class="pt-live" id="pt-live" hidden>' +
    '<div class="rowx" id="pt-lset"><label><input type="checkbox" id="pt-metro"> Metrónomo, con un compás de entrada</label>' +
    '<button class="btn" type="button" id="pt-start"><span class="pt-dot"></span>Empezar</button></div>' +
    '<p class="small muted" id="pt-lsub"></p>' +
    '<div id="pt-lrun" hidden><div class="pt-now"><b id="pt-lnote">–</b><span class="pt-clock" id="pt-lclock">0:00</span><button class="btn" type="button" id="pt-stop">Parar y escribir</button></div><canvas class="pt-trace" id="pt-trace"></canvas></div>' +
  '</div>' +
  '<div class="pt-st" id="pt-st" role="status" hidden><span id="pt-sttx"></span><div class="pt-bar" id="pt-stbar" hidden><i></i></div></div>' +
  '<section class="pt-paper" aria-label="Partitura">' +
    '<div class="pt-head"><div class="pt-ht"><input type="text" class="pt-title" id="pt-title" aria-label="Título de la partitura"><span class="pt-meta" id="pt-meta"></span></div>' +
      '<div class="pt-dl" role="group" aria-label="Descargar la partitura"><button class="btn sm" type="button" id="pt-pdf" title="Descargar en PDF para imprimir">' + DL + '<span>PDF</span></button>' +
      '<button class="btn ghost sm" type="button" id="pt-zip" title="MusicXML para MuseScore, Sibelius o Dorico, y MIDI para cualquier programa de música">' + DL + '<span>MusicXML + MIDI</span></button></div></div>' +
    '<p class="pt-sample" id="pt-sample">Ejemplo: melodía sintetizada y escrita por la app. Graba o sube la tuya para cambiarla.</p>' +
    '<div class="pt-score" id="pt-score"><p class="pt-empty">Preparando la partitura…</p></div>' +
    '<div class="pt-edit"><p id="pt-elab">Toca una nota para seleccionarla, o arrástrala arriba o abajo para cambiarla.</p>' +
      [['up', 'Subir ½ tono'], ['down', 'Bajar ½ tono'], ['longer', 'Más larga'], ['shorter', 'Más corta'], ['del', 'Borrar']].map(([k, t]) => '<button class="btn ghost sm" type="button" data-pted="' + k + '" disabled>' + t + '</button>').join('') +
      '<button class="btn ghost sm" type="button" id="pt-undo" disabled>Deshacer</button></div>' +
  '</section>' +
  '<div class="rowx pt-play"><button class="btn" type="button" id="pt-play">Escuchar partitura</button><button class="btn ghost sm" type="button" id="pt-snd" title="Cambiar el instrumento">Suena: </button><small id="pt-origl">Tu grabación:</small><audio id="pt-orig" controls preload="metadata" aria-label="Audio original"></audio></div>' +
  '<div class="pt-cols"><div class="set"><h3>Ritmo</h3>' +
    '<label class="pt-l" for="pt-bpm">Tempo (pulsos por minuto)</label>' +
    '<div class="pt-tempo"><button class="btn ghost sm" type="button" id="pt-minus" aria-label="Bajar tempo">−</button><input type="number" id="pt-bpm" min="30" max="260"><button class="btn ghost sm" type="button" id="pt-plus" aria-label="Subir tempo">+</button><button class="btn ghost sm" type="button" id="pt-half">½</button><button class="btn ghost sm" type="button" id="pt-dbl">×2</button></div>' +
    '<div class="rowx"><button class="btn ghost sm" type="button" id="pt-detect">Detectar tempo</button><button class="btn ghost sm" type="button" id="pt-tapb">Marcar el pulso</button></div>' +
    '<p>Si el ritmo sale raro, pulsa «Marcar el pulso» y toca al ritmo mientras suena tu grabación.</p>' +
    '<label class="pt-l">Compás</label><div class="seg" id="pt-meter">' + ['2/4', '3/4', '4/4', '6/8'].map(m => '<button type="button" data-m="' + m + '">' + m + '</button>').join('') + '</div>' +
    '<label class="pt-l" for="pt-pick">Anacrusa (notas antes del primer compás)</label><select id="pt-pick"></select>' +
    '<label class="pt-l">Figura más corta</label><div class="seg" id="pt-grid"><button type="button" data-g="2">Corchea</button><button type="button" data-g="1">Semicorchea</button></div>' +
  '</div>' +
  '<div class="set"><h3>Escritura</h3>' +
    '<label class="pt-l" for="pt-key">Armadura</label><select id="pt-key"><option value="auto">Automática</option>' + [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(k => '<option value="' + k + '">' + (k ? Math.abs(k) + (k > 0 ? '♯' : '♭') + ' · ' : 'Sin alteraciones · ') + E.esName(KEYN[k]) + ' mayor</option>').join('') + '</select>' +
    '<label class="pt-l">Clave</label><div class="seg" id="pt-clef"><button type="button" data-c="auto">Automática</button><button type="button" data-c="treble">Sol</button><button type="button" data-c="bass">Fa</button></div>' +
    '<label class="pt-l" for="pt-trans">Transportar para</label><select id="pt-trans">' +
      [[0, 'Sin transportar (sonido real)'], [12, 'Guitarra o bajo (una octava más alta)'], [2, 'Instrumento en Si♭ (clarinete, trompeta)'], [9, 'Instrumento en Mi♭ (saxo alto)'], [14, 'Saxo tenor'], [7, 'Instrumento en Fa (trompa)'], [-12, 'Una octava más baja']].map(([v, t]) => '<option value="' + v + '">' + t + '</option>').join('') + '</select>' +
  '</div></div>' +
  '<div class="set"><h3>Notas que ha oído la app</h3><div class="pt-rollw"><canvas id="pt-keys" class="pt-keys" aria-label="Teclado: toca una tecla para oír su nota"></canvas><div class="pt-roll"><canvas id="pt-roll" aria-label="Notas detectadas a lo largo del tiempo"></canvas></div></div>' +
    '<p>Puntos: la altura que oye la app. Barras: las notas escritas; toca una para oírla o arrástrala arriba o abajo para cambiarla de semitono en semitono (también cambia en la partitura). Líneas: pulsos y compases. A la izquierda, el teclado dice qué nota es cada altura (Do4 es el Do central); toca una tecla para oírla.</p></div>' +
  '<details class="set priv"><summary>Consejos para que salga bien</summary><ul>' +
    '<li>Una sola voz o un solo instrumento, sin acompañamiento ni acordes.</li>' +
    '<li>Graba cerca y con poco ruido. Si cantas, usa una sílaba («na», «la») para que se separen las notas repetidas.</li>' +
    '<li>Mantén el tempo constante: el ritmo se escribe sobre una rejilla de pulsos.</li>' +
    '<li>Si sale una octava fuera de sitio, usa «Transportar»; si el ritmo sale al doble o a la mitad, usa ½ o ×2.</li>' +
    '<li>Para seguir editando en el ordenador, descarga «MusicXML + MIDI»: el MusicXML se abre en MuseScore, Sibelius o Dorico, y el MIDI en cualquier programa de música.</li></ul></details>' +
  '<p class="small muted tu-priv">' + LOCK + ' El sonido se analiza en tu propio dispositivo: no se envía a ningún sitio. El micrófono se apaga al salir de esta pestaña.</p>';
}

function status(text, frac) {
  q('#pt-st').hidden = !text; q('#pt-sttx').textContent = text || '';
  q('#pt-stbar').hidden = frac == null; if (frac != null) q('#pt-stbar i').style.width = Math.round(frac * 100) + '%';
}

/* ---------- entrada ---------- */
async function toMono22k(ab, maxSec) {
  const len = Math.min(ab.duration, maxSec), C = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const off = new C(1, Math.max(1, Math.ceil(len * SR)), SR), src = off.createBufferSource();
  src.buffer = ab; src.connect(off.destination); src.start(0);
  return (await off.startRendering()).getChannelData(0).slice(0);
}
async function loadFile(file) {
  if (!file) return;
  stopPlay(); status('Leyendo «' + file.name + '»…');
  try {
    const buf = await file.arrayBuffer();
    const ab = await new Promise((ok, ko) => { const p = getCtx().decodeAudioData(buf, ok, ko); if (p && p.catch) p.catch(ko); });
    if (ab.duration > 240) say('Solo se escriben los primeros 4 minutos.');
    const x = await toMono22k(ab, 240);
    await runAnalysis(x, { src: 'file', title: file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ') });
  } catch (e) { status('No he podido leer ese archivo. Prueba con mp3, wav o m4a.'); }
}
async function runAnalysis(x, info) {
  let pk = 0; for (let i = 0; i < x.length; i++) { const a = Math.abs(x[i]); if (a > pk) pk = a; }
  if (pk > 0.001) { const g = 0.9 / pk; for (let i = 0; i < x.length; i++) x[i] *= g; }
  status('Buscando las notas…', 0);
  const r = await E.analyze(x, SR, f => status('Buscando las notas…', f));
  Object.assign(st, { notes: r.notes, track: r.track, duration: r.duration, sel: null, undo: [], pickup: 0 });
  if (st.audioURL) URL.revokeObjectURL(st.audioURL);
  st.audioURL = URL.createObjectURL(E.wav(x, SR)); q('#pt-orig').src = st.audioURL;
  q('#pt-origl').textContent = info.demo ? 'Audio del ejemplo:' : info.src === 'file' ? 'Tu archivo:' : 'Tu grabación:';
  if (info.anchor) {
    st.anchor = info.anchor; if (info.bpm) st.bpm = info.bpm;
    if (info.anchor.downbeat != null && st.notes.length) {
      const mt = E.METERS[st.meter], s16 = 60 / st.bpm / mt.beat, unit = mt.beat === 6 ? 2 : 4, early = info.anchor.downbeat - st.notes[0].start;
      if (early > s16 * unit * 0.5) st.pickup = Math.min(mt.len - unit, Math.round(early / s16 / unit) * unit);
    }
  } else { const t = E.estimateTempo(st.notes, st.meter === '6/8'); st.bpm = t.bpm; st.anchor = { phase: t.phase }; }
  st.auto = !info.anchor;
  if (info.title != null) { st.title = info.title; q('#pt-title').value = info.title; }
  q('#pt-sample').hidden = !info.demo;
  status(r.notes.length ? '' : 'No he encontrado notas claras. Prueba a grabar más cerca, con menos ruido o con una sola voz o instrumento.');
  sync(); render();
}

/* ---------- partitura ---------- */
const opts = () => ({ bpm: st.bpm, meter: st.meter, grid: st.grid, pickup: st.pickup, anchor: st.anchor, transpose: st.transpose, key: st.key, clef: st.clef, title: st.title });
function render() {
  const sc = E.buildScore(st.notes, opts()), { abc, map } = E.toABC(sc);
  Object.assign(st, { sc, abc, map }); st.byChar = new Map();
  const el = q('#pt-score'), w = el.clientWidth; st.w = w;
  if (!sc.events.length) el.innerHTML = '<p class="pt-empty">Aquí aparecerá la partitura.</p>';
  else if (!window.ABCJS) el.innerHTML = '<p class="pt-empty">No se ha podido cargar el dibujo de partituras. Revisa la conexión y vuelve a esta pestaña.</p>';
  else if (w > 0) {
    const tune = ABCJS.renderAbc(el, abc, { responsive: 'resize', add_classes: true, clickListener: onNoteClick, selectionColor: ORANGE, staffwidth: Math.max(260, Math.min(w, w >= 900 ? 1180 : 740) - 12), wrap: { minSpacing: 1.5, maxSpacing: 2.7, preferredMeasuresPerLine: w < 520 ? 2 : w < 900 ? 4 : 6 }, paddingtop: 4, paddingbottom: 4, paddingleft: 2, paddingright: 2 })[0];
    try { tune.lines.forEach(l => (l.staff || []).forEach(s => (s.voices || []).forEach(v => v.forEach(it => { if (it.el_type === 'note' && it.abselem) st.byChar.set(it.startChar, it.abselem.elemset || []); })))); } catch (e) {}
    st.elemToId = new Map(); st.map.forEach(m => { for (const [k, v] of st.byChar) if (k >= m.start && k < m.end) v.forEach(x => { if (x) st.elemToId.set(x, m.id); }); });
  }
  const live = st.notes.filter(n => !n.deleted).length;
  q('#pt-meta').textContent = sc.events.length ? E.esName(sc.key.name) + ' ' + (sc.key.minor ? 'menor' : 'mayor') + ' · ' + st.meter + ' · tempo ' + Math.round(st.bpm) + ' · ' + live + ' notas' : '';
  markSel(); drawRoll(); q('#pt-undo').disabled = !st.undo.length;
}
const elemsFor = id => { const out = []; st.map.forEach(m => { if (m.id !== id) return; for (const [k, v] of st.byChar) if (k >= m.start && k < m.end) out.push(...v); }); return out; };
function markSel() {
  qq('#pt-score .hl').forEach(e => e.classList.remove('hl'));
  if (st.sel != null) elemsFor(st.sel).forEach(e => e.classList && e.classList.add('hl'));
  const n = st.notes.find(n => n.id === st.sel);
  qq('[data-pted]').forEach(b => { b.disabled = !n; });
  q('#pt-elab').textContent = n ? 'Nota seleccionada: ' + nm(n.midi + st.transpose) + '. Arrástrala arriba o abajo, o usa los botones (también las flechas del teclado).' : 'Toca una nota para seleccionarla, o arrástrala arriba o abajo para cambiarla.';
}
function onNoteClick(el) { const c = el && el.startChar, m = st.map.find(e => c >= e.start && c < e.end); st.sel = m ? m.id : null; markSel(); drawRoll(); }
const unitSec = () => 60 / st.bpm / E.METERS[st.meter].beat * st.grid;
const ED = {
  up: n => { n.midi += 1; }, down: n => { n.midi -= 1; },
  longer: n => { n.end += unitSec(); n.exact = true; },
  shorter: n => { n.end = Math.max(n.start + unitSec() * 0.6, n.end - unitSec()); n.exact = true; },
  del: n => { n.deleted = true; st.sel = null; }
};
function edit(k) { const n = st.notes.find(n => n.id === st.sel); if (!n) return; st.undo.push(JSON.stringify(st.notes)); ED[k](n); render(); }

/* ---------- notas detectadas ---------- */
let rollRects = [], rollGeo = null;
const BLACK = [1, 3, 6, 8, 10];
function drawRoll() {
  const cv = q('#pt-roll'), kc = q('#pt-keys'); if (!cv) return;
  const box = cv.parentElement, dpr = window.devicePixelRatio || 1;
  const live = st.notes.filter(n => !n.deleted);
  let lo = Infinity, hi = -Infinity; live.forEach(n => { lo = Math.min(lo, n.midi); hi = Math.max(hi, n.midi); });
  if (!isFinite(lo)) { lo = 55; hi = 79; }
  lo = Math.floor(lo) - 3; hi = Math.ceil(hi) + 3;
  if (hi - lo < 14) { const c = (hi + lo) / 2; lo = Math.floor(c - 7); hi = lo + 14; }
  if (rdrag) { lo = rdrag.lo; hi = rdrag.hi; }
  const rows = hi - lo + 1, rowH = Math.max(6, Math.min(12, Math.floor(360 / rows))), PAD = 4, H = rows * rowH + PAD * 2;
  const W = Math.max(box.clientWidth - 2, Math.ceil(st.duration * 60)), KW = 46;
  if (W <= 0) return;
  const Y = m => PAD + (hi - m) * rowH + rowH / 2;
  rollGeo = { lo, hi, rowH, PAD, H, KW };
  cv.style.width = W + 'px'; cv.style.height = H + 'px'; cv.width = W * dpr; cv.height = H * dpr;
  const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); rollRects = [];
  const selN = st.notes.find(n => n.id === st.sel && !n.deleted), selM = selN ? Math.round(selN.midi) : null;
  /* franjas: teclas negras más oscuras, línea entre Si y Do y entre Mi y Fa */
  for (let m = lo; m <= hi; m++) {
    const y = PAD + (hi - m) * rowH, pc = ((m % 12) + 12) % 12;
    if (m === selM) { g.fillStyle = 'rgba(189,107,38,.16)'; g.fillRect(0, y, W, rowH); }
    else if (BLACK.includes(pc)) { g.fillStyle = 'rgba(43,42,34,.055)'; g.fillRect(0, y, W, rowH); }
    if (pc === 0 || pc === 5) { g.fillStyle = pc === 0 ? 'rgba(43,42,34,.22)' : 'rgba(43,42,34,.09)'; g.fillRect(0, y + rowH - 1, W, 1); }
  }
  if (st.duration) {
    const X = t => 4 + t / st.duration * (W - 8), sc = st.sc;
    if (sc && sc.events.length) {
      const mt = sc.mt, beat = sc.s16 * mt.beat;
      for (let k = 0, t = sc.origin; t < st.duration; k++, t = sc.origin + k * beat) {
        const pos = k * mt.beat - (sc.pickup || 0), bar = ((pos % mt.len) + mt.len) % mt.len === 0;
        g.fillStyle = bar ? '#b3a78f' : '#e6dccb'; g.fillRect(Math.round(X(t)), 0, bar ? 1.5 : 1, H);
      }
    }
    const bh = Math.max(4, rowH - 2);
    live.forEach(n => {
      const x = X(n.start), w = Math.max(3, X(n.end) - x), y = Y(n.midi) - bh / 2, sel = n.id === st.sel;
      g.fillStyle = sel ? 'rgba(97,107,56,.92)' : 'rgba(189,107,38,.5)'; g.fillRect(x, y, w, bh);
      rollRects.push({ x, y, w, h: bh, id: n.id });
    });
    g.fillStyle = '#2b2a22';
    const tr = st.track;
    if (tr) for (let i = 0; i < tr.midi.length; i++) if (tr.voiced[i] && !isNaN(tr.midi[i])) g.fillRect(X(tr.t0 + i * tr.hop) - 1, Y(tr.midi[i]) - 1, 2, 2);
  }
  drawKeys(kc, selM);
}
/* Teclado vertical: una fila por semitono, a la misma altura que las notas */
function drawKeys(kc, selM) {
  if (!kc || !rollGeo) return;
  const { lo, hi, rowH, PAD, H, KW } = rollGeo, dpr = window.devicePixelRatio || 1;
  kc.style.width = KW + 'px'; kc.style.height = H + 'px'; kc.width = KW * dpr; kc.height = H * dpr;
  const g = kc.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.fillStyle = '#fffdf8'; g.fillRect(0, 0, KW, H);
  const fs = Math.min(10, Math.max(8, rowH - 2));
  g.textBaseline = 'middle'; g.textAlign = 'right';
  for (let m = lo; m <= hi; m++) {
    const y = PAD + (hi - m) * rowH, pc = ((m % 12) + 12) % 12, blk = BLACK.includes(pc), sel = m === selM;
    if (blk) { g.fillStyle = sel ? '#BD6B26' : '#3a382f'; g.fillRect(0, y + 0.5, KW * 0.58, rowH - 1); }
    else if (sel) { g.fillStyle = 'rgba(189,107,38,.28)'; g.fillRect(0, y, KW, rowH); }
    if (pc === 0 || pc === 5) { g.fillStyle = '#cbbfa9'; g.fillRect(0, y + rowH - 0.5, KW, 1); }
    const label = pc === 0 || sel || (!blk && rowH >= 9);
    if (label) {
      const name = nm(m) + (pc === 0 ? (Math.floor(m / 12) - 1) : '');
      g.font = (pc === 0 || sel ? '800 ' : '600 ') + fs + 'px system-ui,-apple-system,sans-serif';
      g.fillStyle = sel ? '#a3561b' : pc === 0 ? '#2b2a22' : '#7a7262';
      g.fillText(name, KW - 4, y + rowH / 2 + 0.5);
    }
  }
  g.fillStyle = '#d8ccb8'; g.fillRect(KW - 1, 0, 1, H);
}
function beep(midi, len) {
  if (appSnd()) { try { appWarm(); playNote(midi, ac().currentTime + 0.01, 0.8, len || 0.45); return; } catch (e) {} }
  const c = getCtx(), t = c.currentTime + 0.01, f = 440 * 2 ** ((midi - 69) / 12), o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(), g2 = c.createGain();
  o.type = 'triangle'; o.frequency.value = f; o2.frequency.value = 2 * f; g2.gain.value = 0.18;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.28, t + 0.012); g.gain.exponentialRampToValueAtTime(0.001, t + (len || 0.45));
  o.connect(g); o2.connect(g2); g2.connect(g); g.connect(c.destination); o.start(t); o2.start(t); o.stop(t + (len || 0.45) + 0.05); o2.stop(t + (len || 0.45) + 0.05);
}

/* ---------- arrastrar notas en la partitura ---------- */
/* Escala de la armadura que se ve (en notas escritas); subir o bajar un paso = la nota siguiente de esa escala */
function scaleOf(ki) { const T = (((ki && ki.fifths) || 0) * 7 % 12 + 12) % 12; return [0, 2, 4, 5, 7, 9, 11].map(x => (T + x) % 12); }
function stepScale(midi, k, sc) {
  let m = midi;
  for (let i = 0; i < Math.abs(k); i++) { do { m += k > 0 ? 1 : -1; } while (!sc.includes(((m % 12) + 12) % 12)); }
  return m;
}
/* Qué nota hay bajo el dedo o el ratón: la que se toca o, si no, la más cercana (las notas son finas y cuesta acertar) */
function noteAt(ev, root) {
  if (!st.elemToId) return null;
  for (let e = ev.target; e && e !== root; e = e.parentNode) if (st.elemToId.has(e)) return st.elemToId.get(e);
  const tol = ev.pointerType === 'touch' ? 16 : 8, x = ev.clientX, y = ev.clientY;
  let best = null, bd = Infinity;
  st.elemToId.forEach((id, el) => {
    if (!el.getBoundingClientRect) return;
    const r = el.getBoundingClientRect(); if (!r.width && !r.height) return;
    const dx = x < r.left ? r.left - x : x > r.right ? x - r.right : 0, dy = y < r.top ? r.top - y : y > r.bottom ? y - r.bottom : 0;
    if (dx > tol || dy > tol) return;
    const d = Math.hypot(x - (r.left + r.right) / 2, y - (r.top + r.bottom) / 2);
    if (d < bd) { bd = d; best = id; }
  });
  return best;
}
/* Medida de un paso (de línea a espacio) en la pantalla y dentro del dibujo */
function stepGeo() {
  const svg = q('#pt-score svg'), lines = q('#pt-score .abcjs-staff');
  let u = 0, scale = 1;
  try { if (lines) u = lines.getBBox().height / 8; } catch (e) {}
  try { const vb = svg.viewBox && svg.viewBox.baseVal; if (vb && vb.width) scale = svg.getBoundingClientRect().width / vb.width; } catch (e) {}
  if (!(u > 1)) u = 4;
  return { u, px: Math.max(5, Math.min(16, u * scale)) };
}
let drag = null;
function dragStart(e) {
  if (e.button > 0) return;
  const id = noteAt(e, q('#pt-score')); if (id == null) return;
  const n = st.notes.find(x => x.id === id && !x.deleted); if (!n) return;
  e.preventDefault(); e.stopPropagation();
  stopPlay();
  const written = Math.round(n.midi + st.transpose), geo = stepGeo();
  /* Mientras se arrastra no se redibuja la partitura (el dedo seguiría sobre un elemento que ya no existe): se mueve la nota y al soltar se redibuja */
  const els = elemsFor(id).filter(x => x && x.getAttribute).map(x => ({ x, t: x.getAttribute('transform') || '' }));
  drag = { id, y0: e.clientY, x: e.clientX, step: 0, written0: written, midi0: n.midi, scale: scaleOf(st.sc && st.sc.key), px: geo.px, u: geo.u, els, pushed: false, moved: false };
  st.sel = id; markSel(); drawRoll();
  q('#pt-score').classList.add('drag');
  window.addEventListener('pointermove', dragMove); window.addEventListener('pointerup', dragEnd); window.addEventListener('pointercancel', dragEnd);
}
function dragMove(e) {
  if (!drag) return;
  e.preventDefault();
  drag.x = e.clientX;
  const k = Math.round((drag.y0 - e.clientY) / drag.px);
  if (Math.abs(drag.y0 - e.clientY) > 4) drag.moved = true;
  bubble(true);
  if (k === drag.step) return;
  const n = st.notes.find(x => x.id === drag.id); if (!n) return;
  if (!drag.pushed) { st.undo.push(JSON.stringify(st.notes)); drag.pushed = true; }
  drag.step = k;
  n.midi = stepScale(drag.written0, k, drag.scale) - st.transpose;
  const dy = -k * drag.u;
  drag.els.forEach(o => o.x.setAttribute('transform', ('translate(0 ' + dy.toFixed(2) + ') ' + o.t).trim()));
  q('#pt-elab').textContent = 'Nota: ' + nm(n.midi + st.transpose) + '. Suelta para dejarla ahí.';
  drawRoll(); beep(n.midi, 0.35); bubble(true);
}
function dragEnd() {
  if (!drag) return;
  const d = drag; drag = null; bubble(false);
  window.removeEventListener('pointermove', dragMove); window.removeEventListener('pointerup', dragEnd); window.removeEventListener('pointercancel', dragEnd);
  const sc = q('#pt-score'); if (sc) sc.classList.remove('drag');
  if (d.pushed && d.step !== 0) render();
  else { d.els.forEach(o => { if (o.t) o.x.setAttribute('transform', o.t); else o.x.removeAttribute('transform'); }); if (d.pushed) { const n = st.notes.find(x => x.id === d.id); if (n) n.midi = d.midi0; st.undo.pop(); } markSel(); drawRoll(); }
  if (!d.moved) { const n = st.notes.find(x => x.id === d.id); if (n) beep(n.midi, 0.4); }
}
function bubble(on) {
  let b = q('#pt-drag');
  if (!on || !drag) { if (b) b.remove(); return; }
  if (!b) { b = document.createElement('div'); b.id = 'pt-drag'; b.className = 'pt-drag'; document.body.appendChild(b); }
  const n = st.notes.find(x => x.id === drag.id); if (!n) return;
  b.textContent = nm(n.midi + st.transpose);
  b.style.left = drag.x + 'px'; b.style.top = (drag.y0 - drag.step * drag.px) + 'px';
}

/* Arrastrar las barras de «Notas que ha oído la app»: cada fila es un semitono y la partitura cambia a la vez */
let rdrag = null, rollSkip = false;
function rollHit(e) {
  const cv = q('#pt-roll'); if (!cv) return null;
  const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, t = e.pointerType === 'touch' ? 9 : 4;
  let best = null, bd = Infinity;
  rollRects.forEach(o => {
    if (x < o.x - t || x > o.x + o.w + t || y < o.y - t || y > o.y + o.h + t) return;
    const d = Math.abs(y - (o.y + o.h / 2)) + (x < o.x ? o.x - x : x > o.x + o.w ? x - o.x - o.w : 0);
    if (d < bd) { bd = d; best = o; }
  });
  return best;
}
function rollDown(e) {
  if (e.button > 0 || !rollGeo) return;
  const hit = rollHit(e); rollSkip = !!hit; if (!hit) return;
  const n = st.notes.find(x => x.id === hit.id && !x.deleted); if (!n) return;
  e.preventDefault(); stopPlay();
  rdrag = { id: n.id, y0: e.clientY, x: e.clientX, base: Math.round(n.midi), midi0: n.midi, step: 0, pushed: false, moved: false, lo: rollGeo.lo, hi: rollGeo.hi, rowH: rollGeo.rowH, raf: 0 };
  st.sel = n.id; markSel(); drawRoll();
  q('#pt-roll').classList.add('drag');
  window.addEventListener('pointermove', rollMove); window.addEventListener('pointerup', rollUp); window.addEventListener('pointercancel', rollUp);
}
function rollMove(e) {
  const d = rdrag; if (!d) return;
  e.preventDefault(); d.x = e.clientX;
  if (Math.abs(d.y0 - e.clientY) > 4) d.moved = true;
  const k = Math.max(d.lo - d.base, Math.min(d.hi - d.base, Math.round((d.y0 - e.clientY) / d.rowH)));
  rollBubble();
  if (k === d.step) return;
  const n = st.notes.find(x => x.id === d.id); if (!n) return;
  if (!d.pushed) { st.undo.push(JSON.stringify(st.notes)); d.pushed = true; }
  d.step = k; n.midi = d.base + k;
  beep(n.midi, 0.35); drawRoll(); rollBubble();
  if (!d.raf) d.raf = requestAnimationFrame(() => {
    d.raf = 0; if (rdrag !== d) return;
    render(); rollBubble();
    q('#pt-elab').textContent = 'Nota: ' + nm(n.midi + st.transpose) + '. Suelta para dejarla ahí.';
  });
}
function rollUp() {
  const d = rdrag; if (!d) return; rdrag = null;
  if (d.raf) cancelAnimationFrame(d.raf);
  window.removeEventListener('pointermove', rollMove); window.removeEventListener('pointerup', rollUp); window.removeEventListener('pointercancel', rollUp);
  const cv = q('#pt-roll'); if (cv) cv.classList.remove('drag');
  rollBubble();
  const n = st.notes.find(x => x.id === d.id);
  if (d.pushed && d.step === 0 && n) { n.midi = d.midi0; st.undo.pop(); }
  if (d.pushed) render(); else drawRoll();
  if (!d.moved && n) beep(n.midi, 0.4);
}
function rollBubble() {
  let b = q('#pt-drag'); const d = rdrag;
  if (!d) { if (b && !drag) b.remove(); return; }
  const n = st.notes.find(x => x.id === d.id), cv = q('#pt-roll'); if (!n || !cv || !rollGeo) return;
  if (!b) { b = document.createElement('div'); b.id = 'pt-drag'; b.className = 'pt-drag'; document.body.appendChild(b); }
  const r = cv.getBoundingClientRect();
  b.textContent = nm(n.midi);
  b.style.left = d.x + 'px'; b.style.top = (r.top + rollGeo.PAD + (rollGeo.hi - n.midi) * rollGeo.rowH) + 'px';
}

/* ---------- reproducción ---------- */
let playT = [], playNodes = [];
const appSnd = () => typeof playNote === 'function' && typeof ac === 'function' && typeof S === 'object';
function appWarm() { try { if (appSnd() && typeof loadBank === 'function') loadBank(S.cfg.snd); } catch (e) {} }
const sndName = () => { try { return (BANKS[S.cfg.snd] || BANKS.piano).label; } catch (e) { return ''; } };
function hlPlay(id, on) { elemsFor(id).forEach(e => e.classList && e.classList.toggle('pl', on)); }
function stopPlay() { playT.forEach(clearTimeout); playT = []; playNodes.forEach(o => { try { o.stop(); } catch (e) {} }); playNodes = []; qq('#pt-score .pl').forEach(e => e.classList.remove('pl')); const b = q('#pt-play'); if (b) b.textContent = 'Escuchar partitura'; }
function play() {
  if (playT.length) { stopPlay(); return; }
  const sc = st.sc; if (!sc || !sc.events.length) return;
  q('#pt-orig').pause();
  const useApp = appSnd(); if (useApp) appWarm();
  const c = useApp ? ac() : getCtx(), s16 = sc.s16, t0 = c.currentTime + 0.15, master = useApp ? null : c.createGain();
  if (master) { master.gain.value = 0.22; master.connect(c.destination); }
  sc.events.forEach(ev => {
    const a = t0 + ev.s * s16, b = t0 + ev.e * s16, f = 440 * 2 ** ((ev.midi - st.transpose - 69) / 12);
    if (useApp) { playNodes.push(playNote(ev.midi - st.transpose, a, 0.85, Math.max(0.1, b - a - 0.02))); }
    else {
    const o1 = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(), g2 = c.createGain();
    o1.type = 'triangle'; o1.frequency.value = f; o2.frequency.value = 2 * f; g2.gain.value = 0.2;
    g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(1, a + 0.012); g.gain.exponentialRampToValueAtTime(0.45, Math.max(a + 0.03, b - 0.04)); g.gain.linearRampToValueAtTime(0, b);
    o1.connect(g); o2.connect(g2); g2.connect(g); g.connect(master); o1.start(a); o2.start(a); o1.stop(b + 0.02); o2.stop(b + 0.02); playNodes.push(o1, o2);
    }
    playT.push(setTimeout(() => hlPlay(ev.id, true), (a - c.currentTime) * 1000), setTimeout(() => hlPlay(ev.id, false), (b - c.currentTime) * 1000 - 15));
  });
  playT.push(setTimeout(stopPlay, (t0 + sc.events[sc.events.length - 1].e * s16 - c.currentTime) * 1000 + 150));
  q('#pt-play').textContent = 'Detener';
}

/* ---------- ajustes ---------- */
function sync() {
  q('#pt-bpm').value = Math.round(st.bpm); q('#pt-metro').checked = st.metro;
  qq('#pt-meter button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.m === st.meter)));
  qq('#pt-grid button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.g === st.grid)));
  qq('#pt-clef button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.c === st.clef)));
  q('#pt-key').value = String(st.key); q('#pt-trans').value = String(st.transpose);
  const mt = E.METERS[st.meter], unit = mt.beat === 6 ? 2 : 4, nmz = mt.beat === 6 ? ['corchea', 'corcheas'] : ['tiempo', 'tiempos'];
  let h = '<option value="0">Sin anacrusa</option>';
  for (let v = unit; v < mt.len; v += unit) h += '<option value="' + v + '">' + v / unit + ' ' + (v / unit > 1 ? nmz[1] : nmz[0]) + '</option>';
  q('#pt-pick').innerHTML = h; if (st.pickup >= mt.len || st.pickup % unit) st.pickup = 0; q('#pt-pick').value = String(st.pickup);
  q('#pt-lsub').textContent = 'Tempo ' + Math.round(st.bpm) + ' · compás ' + st.meter + ' (cámbialos abajo, en «Ritmo»). Con metrónomo, usa auriculares para que el clic no se grabe.';
}
const setBpm = v => { st.bpm = Math.max(30, Math.min(260, v)); st.auto = false; sync(); render(); };
function setMeter(m) {
  if (m === st.meter) return;
  const was6 = st.meter === '6/8', is6 = m === '6/8';
  st.meter = m; st.pickup = 0;
  if (was6 !== is6) {
    if (st.auto && st.notes.length) { const t = E.estimateTempo(st.notes.filter(n => !n.deleted), is6); st.bpm = t.bpm; st.anchor = { phase: t.phase }; }
    else st.bpm = Math.round(is6 ? st.bpm / 1.5 : st.bpm * 1.5);
  }
  sync(); render();
}

/* ---------- marcar el pulso ---------- */
let taps = [], tapOn = false, tapMO = null;
function closeTap() {
  if (!tapOn) return; tapOn = false; const au = q('#pt-orig'); if (au) au.pause();
  if (tapMO) { tapMO.disconnect(); tapMO = null; }
  try { if (typeof closeSheet === 'function' && !q('#sheet').hidden) closeSheet(); } catch (e) {}
}
function tapNow() {
  const au = q('#pt-orig'); if (!tapOn || au.paused) return;
  taps.push(au.currentTime); const pad = q('#pt-tappad'); if (pad) { pad.classList.add('on'); setTimeout(() => pad.classList.remove('on'), 90); }
  const r = E.tapTempo(taps), info = q('#pt-tapinfo'), ok = q('#pt-tapok');
  if (info) info.textContent = r ? 'Tempo: ' + r.bpm + ' · sigue tocando para afinarlo' : 'Faltan ' + Math.max(1, 4 - taps.length) + ' toques';
  if (ok) ok.disabled = !r;
}
function openTap() {
  if (!st.audioURL || typeof openSheet !== 'function') return;
  stopPlay(); taps = []; tapOn = true;
  openSheet('<h2>Marca el pulso</h2><p class="muted">Toca el botón (o la barra espaciadora) en cada pulso mientras suena tu grabación.</p>' +
    '<button type="button" class="pt-tap" id="pt-tappad">Toca aquí</button><p id="pt-tapinfo">Faltan 4 toques</p>' +
    '<div class="rowx"><button class="btn ghost" type="button" id="pt-tapno">Cancelar</button><button class="btn" type="button" id="pt-tapok" disabled>Aplicar</button></div>', box => {
    q('#pt-tappad', box).addEventListener('pointerdown', e => { e.preventDefault(); tapNow(); });
    q('#pt-tappad', box).addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tapNow(); } });
    q('#pt-tapno', box).onclick = closeTap;
    q('#pt-tapok', box).onclick = () => {
      let r = E.tapTempo(taps); if (!r) return;
      if (st.meter === '6/8' && r.bpm > 100) r = { bpm: Math.round(r.bpm / 3), phase: r.phase };
      st.bpm = r.bpm; st.anchor = { phase: r.phase }; st.auto = false; closeTap(); sync(); render(); say('Tempo aplicado: ' + r.bpm);
    };
  }, true);
  tapMO = new MutationObserver(() => { if (q('#sheet').hidden) closeTap(); });
  tapMO.observe(q('#sheet'), { attributes: true, attributeFilter: ['hidden'] });
  const au = q('#pt-orig'); au.currentTime = 0; au.play().catch(() => {});
}

/* ---------- descargas ---------- */
const slug = () => (st.title || 'partitura').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase().slice(0, 60) || 'partitura';
async function save(name, data, mime) {
  try {
    if (window.claude && typeof window.claude.use === 'function') {
      const dl = await window.claude.use('downloads');
      if (dl) { await dl.save({ filename: name, data }); say('Guardado: ' + name); return; }
      say('Las descargas no están disponibles en esta vista.'); return;
    }
  } catch (e) {
    if (e && e.code === 'declined') return;
    say(e && e.code === 'host_unavailable' ? 'Aquí no se pueden guardar archivos: abre la app en el navegador o en un ordenador.' : 'No se ha podido guardar el archivo.'); return;
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: mime })); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 3000);
}
function saveZip() {
  const sc = st.sc; if (!sc || !sc.events.length) { say('Todavía no hay notas que guardar.'); return; }
  save(slug() + '.zip', E.zip([{ name: slug() + '.musicxml', data: E.toMusicXML(sc) }, { name: slug() + '.mid', data: E.toMIDI(sc) }, { name: slug() + '.abc', data: st.abc }]), 'application/zip');
}
async function savePdf() {
  const sc = st.sc; if (!sc || !sc.events.length || !window.ABCJS) { say('Todavía no hay notas que guardar.'); return; }
  const btn = q('#pt-pdf'); btn.disabled = true; btn.lastChild.textContent = 'Preparando…';
  let box;
  try {
    if (!window.jspdf) await loadJS('https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js');
    if (!window.svg2pdf) await loadJS('https://cdn.jsdelivr.net/npm/svg2pdf.js@2.2.3/dist/svg2pdf.umd.min.js');
    box = document.createElement('div'); box.style.cssText = 'position:absolute;left:-10000px;top:0;width:640px;background:#fff;color:#000';
    document.body.appendChild(box);
    ABCJS.renderAbc(box, st.abc.replace(/^Q:.*\n/m, ''), { oneSvgPerLine: true, staffwidth: 600, wrap: { minSpacing: 1.6, maxSpacing: 2.6, preferredMeasuresPerLine: 4 }, paddingleft: 0, paddingright: 0, paddingtop: 6, paddingbottom: 6 });
    const doc = new window.jspdf.jsPDF({ unit: 'pt', format: 'a4' }), PW = 595.28, PH = 841.89, M = 42, k = (PW - 2 * M) / 640;
    let y = M;
    for (const svg of box.querySelectorAll('svg')) {
      const vb = svg.viewBox && svg.viewBox.baseVal, w = (vb && vb.width) || +svg.getAttribute('width') || 600, h = (vb && vb.height) || +svg.getAttribute('height') || 100;
      if (y + h * k > PH - M && y > M) { doc.addPage(); y = M; }
      await doc.svg(svg, { x: M, y, width: w * k, height: h * k }); y += h * k + 4;
    }
    doc.setPage(1); doc.setFontSize(10); doc.setTextColor(40); doc.text((st.meter === '6/8' ? 'Negra con puntillo' : 'Negra') + ' = ' + Math.round(st.bpm), M, M + 26);
    doc.setFontSize(8); doc.setTextColor(140); doc.text('Escuela de Oído Neshamá · Música con alma', M, PH - 20);
    await save(slug() + '.pdf', doc.output('arraybuffer'), 'application/pdf');
  } catch (e) { say('No se ha podido crear el PDF. Prueba con el archivo MusicXML.'); }
  if (box) box.remove(); btn.disabled = false; btn.lastChild.textContent = 'PDF';
}

/* ---------- grabación en directo ---------- */
const rec = { on: false };
function clickAt(c, t, acc) {
  if (!rec.noise) { const b = c.createBuffer(1, Math.round(c.sampleRate * 0.025), c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (c.sampleRate * 0.004)); rec.noise = b; }
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  s.buffer = rec.noise; f.type = 'bandpass'; f.frequency.value = acc ? 2600 : 1800; g.gain.value = acc ? 1.2 : 0.6;
  s.connect(f); f.connect(g); g.connect(c.destination); s.start(t);
}
async function startLive() {
  const c = getCtx(); let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); }
  catch (e) { say('No se ha podido usar el micrófono. Revisa los permisos o sube una grabación.'); return; }
  stopPlay(); try { await c.resume(); } catch (e) {}
  Object.assign(rec, { on: true, stream, chunks: [], t0: null, trace: [] });
  const src = c.createMediaStreamSource(stream), sink = c.createGain(); sink.gain.value = 0; sink.connect(c.destination);
  try {
    const code = "class R extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(2048);this.n=0;this.t=0}process(i){const c=i[0]&&i[0][0];if(c){for(let k=0;k<c.length;k++){if(this.n===0)this.t=currentTime+k/sampleRate;this.b[this.n++]=c[k];if(this.n===2048){this.port.postMessage({t:this.t,d:this.b});this.b=new Float32Array(2048);this.n=0}}}return true}}registerProcessor('pt-rec',R)";
    if (!rec.mod) { await c.audioWorklet.addModule(URL.createObjectURL(new Blob([code], { type: 'application/javascript' }))); rec.mod = true; }
    rec.node = new AudioWorkletNode(c, 'pt-rec');
    rec.node.port.onmessage = e => { if (rec.t0 == null) rec.t0 = e.data.t; rec.chunks.push(e.data.d); };
  } catch (e) {
    rec.node = c.createScriptProcessor(2048, 1, 1);
    rec.node.onaudioprocess = e => { const d = e.inputBuffer.getChannelData(0); if (rec.t0 == null) rec.t0 = c.currentTime - d.length / c.sampleRate; rec.chunks.push(new Float32Array(d)); };
  }
  src.connect(rec.node); rec.node.connect(sink);
  rec.an = c.createAnalyser(); rec.an.fftSize = 2048; src.connect(rec.an); rec.src = src;
  const mt = E.METERS[st.meter], beat = 60 / st.bpm, per = mt.beat === 6 ? 2 : mt.num;
  Object.assign(rec, { metro: st.metro, beat, per, down: c.currentTime + 0.25 + (st.metro ? per * beat : 0) });
  if (st.metro) { let i = 0, next = c.currentTime + 0.25; rec.iv = setInterval(() => { while (next < c.currentTime + 0.15) { clickAt(c, next, i % per === 0); i++; next += beat; } }, 25); }
  q('#pt-lset').hidden = true; q('#pt-lrun').hidden = false;
  liveLoop();
}
function liveLoop() {
  if (!rec.on) return;
  const c = ctx, now = c.currentTime, buf = new Float32Array(rec.an.fftSize); rec.an.getFloatTimeDomainData(buf);
  const dec = c.sampleRate > 30000 ? 2 : 1, x = new Float32Array(buf.length / dec); for (let i = 0; i < x.length; i++) x[i] = buf[i * dec];
  const p = E.pitchOnce(x, c.sampleRate / dec);
  if (now < rec.down && rec.metro) { q('#pt-lnote').textContent = String(rec.per - Math.floor((rec.down - now) / rec.beat) || 1); q('#pt-lclock').textContent = 'Prepárate…'; }
  else { const s = Math.max(0, now - rec.down); q('#pt-lnote').textContent = p ? nm(p.midi) : '–'; q('#pt-lclock').textContent = '● ' + Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0'); if (s > 180) { stopLive(); return; } }
  rec.trace.push([now, p ? p.midi : null]); while (rec.trace.length && rec.trace[0][0] < now - 8) rec.trace.shift();
  const cv = q('#pt-trace'), dpr = window.devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr;
  const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = ORANGE;
  const ms = rec.trace.filter(t => t[1] != null).map(t => t[1]), lo = Math.min(...ms, 60) - 4, hi = Math.max(...ms, 72) + 4;
  rec.trace.forEach(([t, m]) => { if (m != null) g.fillRect(W - (now - t) / 8 * W, H - 4 - (m - lo) / (hi - lo) * (H - 8), 3, 3); });
  requestAnimationFrame(liveLoop);
}
async function stopLive(discard) {
  if (!rec.on) return; rec.on = false; clearInterval(rec.iv);
  try { rec.src.disconnect(); rec.node.disconnect(); } catch (e) {}
  rec.stream.getTracks().forEach(t => t.stop());
  q('#pt-lset').hidden = false; q('#pt-lrun').hidden = true; q('#pt-live').hidden = true;
  if (discard) return;
  const c = ctx, total = rec.chunks.reduce((a, b) => a + b.length, 0);
  if (total < c.sampleRate * 0.5) { say('La grabación es demasiado corta.'); return; }
  const ab = c.createBuffer(1, total, c.sampleRate), d = ab.getChannelData(0); let o = 0; rec.chunks.forEach(ch => { d.set(ch, o); o += ch.length; });
  status('Preparando la grabación…');
  const x = await toMono22k(ab, 240);
  const lat = Math.min(0.15, (c.outputLatency || 0) + (c.baseLatency || 0) + 0.01), info = { title: 'Mi melodía' };
  if (rec.metro) { info.anchor = { downbeat: rec.down - rec.t0 + lat }; info.bpm = st.bpm; }
  await runAnalysis(x, info);
}

/* ---------- montaje ---------- */
function bind() {
  q('#pt-title').value = st.title;
  q('#pt-file').onchange = e => { loadFile(e.target.files[0]); e.target.value = ''; };
  const cap = q('#pt-cap'); if (cap) cap.onchange = e => { loadFile(e.target.files[0]); e.target.value = ''; };
  const lb = q('#pt-live-b'); if (lb) lb.onclick = () => { q('#pt-live').hidden = !q('#pt-live').hidden; sync(); };
  q('#pt-start').onclick = startLive; q('#pt-stop').onclick = () => stopLive(false);
  q('#pt-metro').onchange = e => { st.metro = e.target.checked; savePrefs(); };
  qq('[data-pted]').forEach(b => b.onclick = () => edit(b.dataset.pted));
  q('#pt-undo').onclick = () => { if (!st.undo.length) return; st.notes = JSON.parse(st.undo.pop()); if (!st.notes.some(n => n.id === st.sel && !n.deleted)) st.sel = null; render(); };
  q('#pt-title').oninput = e => { st.title = e.target.value; clearTimeout(st.tt); st.tt = setTimeout(render, 400); };
  q('#pt-play').onclick = play; q('#pt-orig').onplay = () => { if (playT.length) stopPlay(); };
  const sb = q('#pt-snd'), paintSnd = () => { if (sb) { sb.hidden = !appSnd(); sb.textContent = 'Suena: ' + sndName(); } };
  if (sb) sb.onclick = () => { stopPlay(); if (typeof openSound === 'function') openSound(); };
  paintSnd(); document.addEventListener('neshama-snd', paintSnd); appWarm();
  q('#pt-bpm').onchange = e => setBpm(+e.target.value || st.bpm);
  q('#pt-minus').onclick = () => setBpm(Math.round(st.bpm) - 1); q('#pt-plus').onclick = () => setBpm(Math.round(st.bpm) + 1);
  q('#pt-half').onclick = () => setBpm(Math.round(st.bpm / 2)); q('#pt-dbl').onclick = () => setBpm(Math.round(st.bpm * 2));
  q('#pt-detect').onclick = () => { if (!st.notes.length) return; const t = E.estimateTempo(st.notes.filter(n => !n.deleted), st.meter === '6/8'); st.bpm = t.bpm; st.anchor = { phase: t.phase }; st.auto = true; sync(); render(); say('Tempo detectado: ' + t.bpm); };
  q('#pt-tapb').onclick = openTap;
  qq('#pt-meter button').forEach(b => b.onclick = () => setMeter(b.dataset.m));
  qq('#pt-grid button').forEach(b => b.onclick = () => { st.grid = +b.dataset.g; savePrefs(); sync(); render(); });
  qq('#pt-clef button').forEach(b => b.onclick = () => { st.clef = b.dataset.c; sync(); render(); });
  q('#pt-pick').onchange = e => { st.pickup = +e.target.value; render(); };
  q('#pt-key').onchange = e => { st.key = e.target.value === 'auto' ? 'auto' : +e.target.value; render(); };
  q('#pt-trans').onchange = e => { st.transpose = +e.target.value; savePrefs(); render(); };
  q('#pt-zip').onclick = saveZip; q('#pt-pdf').onclick = savePdf;
  q('#pt-roll').onclick = e => {
    if (rollSkip) { rollSkip = false; return; }
    const r = e.target.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const hit = rollRects.find(o => x >= o.x - 3 && x <= o.x + o.w + 3 && y >= o.y - 4 && y <= o.y + o.h + 4);
    st.sel = hit ? hit.id : null; markSel(); drawRoll();
    if (hit) { const n = st.notes.find(x => x.id === hit.id); if (n) beep(n.midi, 0.4); }
  };
  q('#pt-keys').onclick = e => {
    if (!rollGeo) return;
    const r = e.target.getBoundingClientRect(), y = e.clientY - r.top, m = rollGeo.hi - Math.floor((y - rollGeo.PAD) / rollGeo.rowH);
    if (m >= rollGeo.lo && m <= rollGeo.hi) beep(m, 0.6);
  };
  const rollEl = q('#pt-roll');
  rollEl.addEventListener('pointerdown', rollDown);
  rollEl.addEventListener('pointermove', e => { if (!rdrag && e.pointerType === 'mouse') rollEl.style.cursor = rollHit(e) ? 'ns-resize' : 'pointer'; });
  rollEl.addEventListener('touchmove', e => { if (rdrag) e.preventDefault(); }, { passive: false });
  const scoreEl = q('#pt-score');
  scoreEl.addEventListener('pointerdown', dragStart);
  scoreEl.addEventListener('touchmove', e => { if (drag) e.preventDefault(); }, { passive: false });
  document.addEventListener('keydown', e => {
    const v = document.getElementById('v-partitura'); if (!v || v.hidden) return;
    const sh = q('#sheet');
    if (tapOn && sh && !sh.hidden) { if (e.code === 'Space') { e.preventDefault(); tapNow(); } return; }
    if ((sh && !sh.hidden) || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); q('#pt-undo').click(); return; }
    if (st.sel == null) return;
    const k = { ArrowUp: 'up', ArrowDown: 'down', ArrowRight: 'longer', ArrowLeft: 'shorter', Delete: 'del', Backspace: 'del' }[e.key];
    if (k) { e.preventDefault(); edit(k); }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { stopPlay(); if (rec.on) stopLive(false); } });
  try { new ResizeObserver(() => { const w = q('#pt-score').clientWidth; if (w > 0 && Math.abs(w - st.w) > 40 && st.sc) render(); }).observe(q('#pt-score')); } catch (e) {}
}
window.renderPartitura = function () {
  const v = document.getElementById('v-partitura'); if (!v) return;
  if (built) { const w = q('#pt-score').clientWidth; if (st.sc && w > 0 && Math.abs(w - st.w) > 40) render(); return; }
  built = true; v.classList.add('pt'); v.innerHTML = markup(); bind(); sync();
  status('Preparando la partitura…');
  needABC().then(async () => { const d = E.demoAudio(SR); await runAnalysis(d.x, { demo: true, title: 'Himno de la alegría', anchor: { phase: d.phase }, bpm: d.bpm }); });
};
window.ptLeave = function () { if (!built) return; stopPlay(); if (rec.on) stopLive(true); closeTap(); };
})();
