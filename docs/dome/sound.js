/* The sound of the glass dome. The plane is silent here; each set of reels has its own quiet music:
   Creative a music box in the dark, Places a slow flute over warm chords, Big events a soft drum and a far crowd.
   Everything is played by the browser, nothing is a recording except the crowd (the cabin's own murmur, far away). */
const hz = m => 440 * 2 ** ((m - 69) / 12);
const SETS = [
  { chords: [[50, 57, 61, 66], [47, 54, 57, 62], [43, 50, 54, 59], [45, 52, 57, 61]], notes: [74, 76, 78, 81, 83, 86, 88], bar: 7 },
  { chords: [[48, 55, 60, 64], [45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59]], notes: [67, 69, 72, 74, 76, 79], bar: 8.5 },
  { chords: [[45, 52, 57, 60], [41, 48, 53, 57], [48, 55, 60, 64], [43, 50, 55, 59]], notes: [69, 72, 74, 76, 79, 81], bar: 5.6 }];

/* ac can be a normal or an offline context; step(until) plans everything up to that time */
export function makeDomeSound(ac, crowd) {
  const out = ac.createGain(), cmp = ac.createDynamicsCompressor(), G = v => { const g = ac.createGain(); g.gain.value = v; return g; };
  out.gain.value = 0; cmp.threshold.value = -18; cmp.ratio.value = 4; out.connect(cmp); cmp.connect(ac.destination);
  const sr = ac.sampleRate, ir = ac.createBuffer(2, sr * 3.4, sr);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let l = 0; for (let i = 0; i < d.length; i++) { l += .32 * (Math.random() * 2 - 1 - l); d[i] = l * (1 - i / d.length) ** 2.6; } }
  const rev = ac.createConvolver(), wet = G(.9); rev.buffer = ir; rev.connect(wet); wet.connect(out);
  const nb = ac.createBuffer(1, sr, sr); { const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  /* one layer for each set, cross-faded */
  const lay = SETS.map(() => { const dry = G(0), w = G(0); dry.connect(out); w.connect(rev); return { dry, w }; });
  if (crowd) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = G(.16); s.buffer = crowd; s.loop = true; f.type = 'lowpass'; f.frequency.value = 850; s.connect(f); f.connect(g); g.connect(lay[2].dry); g.connect(lay[2].w); s.start(); }
  const note = (L, t, f, dur, v, { type = 'sine', a = .01, send = .5, pan = 0, to, vib } = {}) => {
    const o = ac.createOscillator(), g = G(0), p = ac.createStereoPanner(), s = G(send); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur * .6);
    if (vib) { const l = ac.createOscillator(), lg = G(f * .006); l.frequency.value = 4.6; l.connect(lg); lg.connect(o.frequency); l.start(t + .5); l.stop(t + dur); }
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + dur); p.pan.value = pan;
    o.connect(g); g.connect(p); p.connect(L.dry); p.connect(s); s.connect(L.w); o.start(t); o.stop(t + dur + .05);
  };
  const thump = (L, t, v) => {
    note(L, t, 104, .5, v, { to: 62, a: .004, send: .35 });
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = G(0); s.buffer = nb; f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = .8; g.gain.setValueAtTime(v * .35, t); g.gain.exponentialRampToValueAtTime(.0001, t + .07); s.connect(f); f.connect(g); g.connect(L.dry); s.start(t); s.stop(t + .1);
  };
  const chord = (L, t, c, len) => c.forEach((m, j) => { for (const d of [-5, 5]) {
    const o = ac.createOscillator(), f = ac.createBiquadFilter(), g = G(0), p = ac.createStereoPanner(); o.type = j ? 'triangle' : 'sine'; o.frequency.value = hz(m); o.detune.value = d; f.type = 'lowpass'; f.frequency.value = 780; p.pan.value = d / 12;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.022, t + len * .4); g.gain.setValueAtTime(.022, t + len * .8); g.gain.linearRampToValueAtTime(0, t + len * 1.35);
    o.connect(f); f.connect(g); g.connect(p); p.connect(L.dry); p.connect(L.w); o.start(t); o.stop(t + len * 1.4); } });
  let set = 0, bar = 0, next = 0, last = 3, on = false;
  const near = (list, r) => last = Math.max(0, Math.min(list.length - 1, last + (Math.round((r() - .5) * 4) || 1)));
  function plan(t) {
    const S = SETS[set], L = lay[set], c = S.chords[bar++ % 4], r = Math.random;
    chord(L, t, c, S.bar);
    if (set === 0) for (let x = .4; x < S.bar - .4; x += [.44, .88, 1.32, 1.76][r() * 4 | 0]) { const f = hz(S.notes[near(S.notes, r)]), pan = r() * 1.2 - .6; note(L, t + x, f, 2.2, .03, { a: .003, send: .9, pan }); note(L, t + x, f * 3.01, .5, .006, { a: .002, send: .6, pan }); }
    if (set === 1) { let x = .8 + r(); for (let i = 0; i < 3; i++) { const d = 1.5 + r() * 1.6; note(L, t + x, hz(S.notes[near(S.notes, r)]), d + .6, .03, { type: 'triangle', a: .22, send: .9, vib: 1 }); x += d; } }
    if (set === 2) { const b = S.bar / 8; for (let i = 0; i < 8; i++) { if ('10010100'[i] === '1') thump(L, t + i * b, i ? .085 : .12); if ('01001011'[i] === '1' && r() < .6) note(L, t + i * b, hz(S.notes[near(S.notes, r)]), 1.3, .02, { a: .004, send: .8, pan: r() - .5 }); } }
    return S.bar;
  }
  const level = (t, k) => lay.forEach((l, i) => { for (const g of [l.dry, l.w]) { g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(i === set ? 1 : 0, t, k); } });
  level(0, .01);
  return {
    step(until) { if (!on) return; if (next < ac.currentTime) next = ac.currentTime + .06; while (next < until) next += plan(next); },
    on(v) { on = v; const t = ac.currentTime; out.gain.cancelScheduledValues(t); out.gain.setTargetAtTime(v ? 1.5 : 0, t, v ? .7 : .16); },
    set(i) { if (i === set) return; set = i; bar = 0; last = 3; next = ac.currentTime + .15; level(ac.currentTime, .7); },
    /* a reel comes to the front: one glassy note, higher as you go along */
    reel(i) { if (on) { const S = SETS[set], f = hz(S.notes[i % S.notes.length] + 12); note(lay[set], ac.currentTime + .02, f, 1.6, .022, { a: .006, send: .9 }); } }
  };
}

/* the sound follows the flight's own choice: on only if the visitor had it on, and a button here changes it for both */
export function domeSound(btn, start) {
  let ac = null, A = null, on = false, set = 0, iv = 0, gone = false, ot = 0;
  const paint = () => { btn.setAttribute('aria-pressed', String(on)); btn.textContent = on ? 'Sound on' : 'Sound off'; };
  async function go(v) {
    on = v; paint(); clearTimeout(ot);
    if (!v) { if (A) { A.on(false); ot = setTimeout(() => ac.suspend(), 900); } return; }
    if (!ac) {
      const C = self.AudioContext || self.webkitAudioContext; if (!C) { btn.hidden = true; on = false; return; } ac = new C(); ac.resume();
      let crowd = null; try { crowd = await ac.decodeAudioData(await (await fetch(new URL('../journey/snd/cabin-murmur.mp3', import.meta.url))).arrayBuffer()); } catch (e) { }
      if (gone) { ac.close(); return; } A = makeDomeSound(ac, crowd); A.set(set); iv = setInterval(() => { if (ac.state === 'running') A.step(ac.currentTime + 1.2); }, 300);
    }
    ac.resume(); if (on) { A.on(true); A.step(ac.currentTime + 1.2); }
  }
  const vis = () => { if (ac && on) document.hidden ? ac.suspend() : ac.resume(); };
  document.addEventListener('visibilitychange', vis); btn.addEventListener('click', () => go(!on)); paint(); if (start) go(true);
  return { set(i) { set = i; if (A) A.set(i); }, reel(i) { if (A && on) A.reel(i); }, get on() { return on; }, close() { gone = true; clearInterval(iv); clearTimeout(ot); document.removeEventListener('visibilitychange', vis); if (ac && A) { A.on(false); setTimeout(() => ac.close(), 800); } } };
}
