// Sons do Tourinho, sintetizados na hora com Web Audio: nenhum arquivo de áudio, funciona offline.
// Paleta: marimba (acertos), sino (brilho), madeira (toques), sopro (fogo, bufada) e a voz do touro. Tudo em dó maior.
// Cada som é uma função (k, t, o): k = instrumentos ligados a uma saída, t = início em segundos, o = opções.
"use strict";
const Instrumentos = (c, out) => {
  const rnd = (a, b) => a + Math.random() * (b - a), hz = n => 440 * 2 ** ((n - 69) / 12);
  // envelope: sobe em a, cai até o silêncio em d. Sempre começa e termina em zero, para não estalar
  const env = (t, v, a, d, dest) => { const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(v * .001, t + a + d); g.gain.linearRampToValueAtTime(0, t + a + d + .01); g.connect(dest || out); return g; };
  const osc = (type, f, t, d, dest, f2) => { const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); o.connect(dest); o.start(t); o.stop(t + d + .05); return o; };
  const filt = (type, f, q, dest) => { const b = c.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(dest); return b; };
  let ruido = null;
  const noise = (t, d, dest) => { if (!ruido) { ruido = c.createBuffer(1, c.sampleRate, c.sampleRate); const x = ruido.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; } const s = c.createBufferSource(); s.buffer = ruido; s.loop = true; s.connect(dest); s.start(t, rnd(0, .9)); s.stop(t + d + .05); };
  return {
    rnd,
    marimba(n, t, v, d = .32) { const f = hz(n) * rnd(.998, 1.002); osc("sine", f, t, d, env(t, v, .004, d)); osc("sine", f * 3.93, t, .09, env(t, v * .3, .002, .08)); osc("triangle", f * 2, t, .14, env(t, v * .12, .003, .13)); },
    sino(n, t, v, d = .6) { const f = hz(n); [[1, 1, 1], [2.76, .38, .55], [5.4, .16, .3]].forEach(([m, a, e]) => osc("sine", f * m, t, d * e, env(t, v * a, .003, d * e))); },
    metal(t, v, f = 3100) { [1, 1.34, 1.79, 2.41].forEach((m, i) => osc("sine", f * m, t, .16, env(t, v / (i + 1.4), .001, .15 - i * .025))); },
    madeira(t, v, f = 620) { osc("sine", f * 1.5, t, .05, env(t, v, .002, .05), f); noise(t, .02, filt("bandpass", f * 3, 1.2, env(t, v * .5, .001, .018))); },
    metais(n, t, v, d = .3) { const g = env(t, v, .025, d), l = filt("lowpass", 700, .8, g); l.frequency.setValueAtTime(700, t); l.frequency.linearRampToValueAtTime(2600, t + .06); l.frequency.exponentialRampToValueAtTime(900, t + d); [-.003, .003].forEach(x => osc("sawtooth", hz(n) * (1 + x), t, d, l)); },
    baque(t, v, f = 210) { osc("sine", f, t, .16, env(t, v, .006, .15), f * .55); osc("triangle", f * 2, t, .07, env(t, v * .35, .004, .06), f * 1.2); },
    sopro(t, d, v, f1, f2, q = .9) { const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + d * .45); g.gain.linearRampToValueAtTime(0, t + d); g.connect(out); const b = filt("bandpass", f1, q, g); b.frequency.setValueAtTime(f1, t); b.frequency.exponentialRampToValueAtTime(f2, t + d); noise(t, d, b); },
    // a voz: boca fechada (m), abre (uu) e fecha. Agudo e curto, para soar filhote
    muu(t, v, d = .5, tom = 1) {
      const f = 262 * tom * rnd(.95, 1.06), g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * .55, t + .05); g.gain.linearRampToValueAtTime(v, t + d * .35); g.gain.setValueAtTime(v, t + d * .6); g.gain.linearRampToValueAtTime(0, t + d); g.connect(out);
      const boca = filt("lowpass", 380, 1.2, g); boca.frequency.setValueAtTime(380, t); boca.frequency.linearRampToValueAtTime(1500, t + d * .38); boca.frequency.linearRampToValueAtTime(420, t + d);
      const o1 = c.createGain(), soma = c.createGain(); soma.gain.value = 1.7; soma.connect(boca); [[330, 5, 1], [760, 6, .75], [2300, 7, .12]].forEach(([x, q, a]) => { const w = c.createGain(); w.gain.value = a; w.connect(soma); const b = filt("bandpass", x, q, w); o1.connect(b); });
      const tr = c.createOscillator(), tg = c.createGain(); tr.frequency.value = 6.2; tg.gain.value = f * .013; tr.connect(tg); tr.start(t); tr.stop(t + d + .05);
      [["sawtooth", 1, .8], ["triangle", 1.004, .6]].forEach(([y, m, a]) => { const o = c.createOscillator(), w = c.createGain(); w.gain.value = a; o.type = y; o.frequency.setValueAtTime(f * m * .82, t); o.frequency.linearRampToValueAtTime(f * m * 1.13, t + d * .4); o.frequency.linearRampToValueAtTime(f * m * .78, t + d); tg.connect(o.frequency); o.connect(w).connect(o1); o.start(t); o.stop(t + d + .05); });
    },
    // ar pelo nariz, com uma tremida grave: dois jatos curtos
    bufada(t, v) { [[0, .13, .8], [.17, .24, 1]].forEach(([a, d, k]) => { const s = t + a, g = c.createGain(); g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v * k, s + .02); g.gain.exponentialRampToValueAtTime(v * .001, s + d); g.connect(out); const tr = c.createGain(); tr.gain.value = .7; tr.connect(g); const l = c.createOscillator(), lg = c.createGain(); l.type = "triangle"; l.frequency.value = 34; lg.gain.value = .3; l.connect(lg).connect(tr.gain); l.start(s); l.stop(s + d + .05); noise(s, d, filt("bandpass", 950, .8, tr)); noise(s, d, filt("bandpass", 2600, 1.4, filt("lowpass", 3800, .5, tr))); }); }
  };
};
// tom sobe a cada acerto seguido, uma nota da escala por vez, e para no topo
const ESCALA = [0, 2, 4, 5, 7, 9, 11, 12];
const SONS = {
  clique: (k, t) => k.madeira(t, .12, 760),
  encaixe: (k, t) => { k.madeira(t, .2, 520); k.madeira(t + .035, .13, 780); },
  tique: (k, t) => k.madeira(t, .13, 1150),
  acerto: (k, t, o) => { const n = o.seq || 1, b = 72 + ESCALA[Math.min(n, 8) - 1]; k.marimba(b, t, .3, .26); k.marimba(b + 7, t + .075, .34, .36); if (n >= 5) k.sino(b + 12, t + .15, .07, .45); if (n >= 8) k.sino(b + 19, t + .21, .05, .4); },
  erro: (k, t) => { k.marimba(67, t, .36, .15); k.marimba(61, t + .11, .42, .27); },
  par: (k, t, o) => { const b = 76 + ESCALA[Math.min(o.seq || 1, 8) - 1]; k.madeira(t, .16, 640); k.marimba(b, t + .03, .32, .24); },
  naopar: (k, t) => { k.madeira(t, .2, 420); k.marimba(63, t + .02, .34, .15); },
  palavra: (k, t, o) => { const b = 72 + ESCALA[Math.min(o.seq || 1, 5) - 1]; [0, 4, 7, 12].forEach((x, i) => k.marimba(b + x, t + i * .055, .25, .24)); k.sino(b + 24, t + .22, .05, .5); },
  moeda: (k, t) => [0, .075, .13].forEach((a, i) => k.metal(t + a, [.17, .13, .19][i], [2650, 3050, 3480][i])),
  xp: (k, t) => [79, 81, 84, 86, 88, 91].forEach((n, i) => k.marimba(n, t + i * .045, .11 + i * .012, .1)),
  bau: (k, t) => { k.madeira(t, .3, 330); k.madeira(t + .09, .24, 420); k.sopro(t + .12, .34, .16, 500, 2400, 1.6); [72, 76, 79, 84, 88].forEach((n, i) => k.marimba(n, t + .36 + i * .06, .24, .34)); k.sino(96, t + .66, .08, .8); [.78, .86, .93, 1.02].forEach((a, i) => k.metal(t + a, .13, 2700 + i * 260)); },
  coracao: (k, t) => { k.baque(t, .5, 230); k.baque(t + .15, .36, 190); k.marimba(70, t + .3, .27, .16); k.marimba(65, t + .4, .27, .3); },
  cura: (k, t) => { k.baque(t, .36, 210); [67, 72, 76, 79].forEach((n, i) => k.marimba(n, t + .1 + i * .07, .25, .3)); k.sino(91, t + .36, .07, .6); },
  fogo: (k, t) => { k.sopro(t, .5, .34, 260, 2600, .8); [.2, .29, .35, .43].forEach(a => k.madeira(t + a, .09, k.rnd(1500, 2400))); [67, 71, 74, 79].forEach((n, i) => k.marimba(n, t + .34 + i * .07, .27, .42)); k.sino(91, t + .62, .08, .8); },
  sobe: (k, t) => { [[67, 0, .13], [67, .14, .1], [72, .26, .15], [76, .42, .15], [79, .58, .62]].forEach(([n, a, d]) => k.metais(n, t + a, .15, d)); [72, 76].forEach(n => k.metais(n, t + .58, .085, .62)); k.sino(91, t + .6, .07, .9); k.sino(96, t + .72, .05, .9); },
  desce: (k, t) => [72, 69, 65, 64].forEach((n, i) => k.marimba(n, t + i * .13, .25, .3)),
  segue: (k, t) => [72, 76, 72].forEach((n, i) => k.marimba(n, t + i * .11, .25, .28)),
  fim: (k, t, o) => { [[72, 0], [76, .09], [79, .18], [84, .3]].forEach(([n, a]) => k.marimba(n, t + a, .29, .42)); [76, 79].forEach(n => k.marimba(n, t + .3, .15, .5)); k.sino(96, t + .32, .07, .9); if (o.perf) [88, 91, 96].forEach((n, i) => k.sino(n, t + .46 + i * .08, .06, .7)); k.muu(t + .66, .25, .46, 1.06); },
  licao: (k, t) => { [[67, 0, .11], [72, .12, .11], [76, .24, .11], [79, .36, .2], [76, .57, .11], [79, .69, .75]].forEach(([n, a, d]) => { k.metais(n, t + a, .13, d); k.marimba(n + 12, t + a, .16, .3); }); [72, 84].forEach(n => k.metais(n, t + .69, .065, .75)); [96, 100, 103].forEach((n, i) => k.sino(n, t + .74 + i * .09, .055, .9)); k.muu(t + 1.2, .3, .55, 1); },
  quase: (k, t) => { k.marimba(67, t, .24, .3); k.marimba(69, t + .13, .24, .3); k.marimba(67, t + .26, .24, .45); },
  muu: (k, t, o) => k.muu(t, .27, o.d || .52, o.tom || 1),
  bufada: (k, t) => k.bufada(t, .85),
  serie: (k, t) => { [84, 88, 91].forEach((n, i) => k.sino(n, t + i * .06, .06, .5)); k.muu(t + .2, .2, .34, 1.14); }
};
// prato da casa: curva macia que nunca deixa a saída passar de 0,8, mesmo com sons empilhados
const teto = () => { const n = 2049, y = new Float32Array(n); for (let i = 0; i < n; i++) { const x = (i / (n - 1) * 2 - 1) * 2, a = Math.abs(x); y[i] = Math.sign(x) * (a < .5 ? a : .5 + .3 * Math.tanh((a - .5) / .3)); } return y; };
const saida = c => { const g = c.createGain(), pre = c.createGain(), w = c.createWaveShaper(); w.curve = teto(); pre.gain.value = .5; g.connect(pre).connect(w).connect(c.destination); return g; };
const Sons = h => {
  let c = null, out = null, k = null, seq = 0, dupla = 0, ult = -1, fila = null, solto = false; const st = { n: 0, log: [] };
  const abre = () => { if (c) return c; const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; try { if (navigator.audioSession) navigator.audioSession.type = "ambient"; } catch (e) {} c = new A(); out = saida(c); k = Instrumentos(c, out); return c; };
  const agora = (nome, o) => { st.n++; st.log.push(nome); if (st.log.length > 40) st.log.shift(); SONS[nome](k, c.currentTime + .012 + (o.em || 0), o); };
  function toca(nome, o = {}) {
    // acertos seguidos e pares seguidos sobem de tom em contas separadas
    if (nome === "acerto") { seq++; dupla = 0; } else if (nome === "erro") seq = dupla = 0; else if (nome === "par") dupla++; else if (nome === "naopar") dupla = 0;
    ult = performance.now(); if (!h.on() || !SONS[nome] || document.hidden) return; o = Object.assign({ seq: nome === "par" ? dupla : seq }, o);
    try { if (!solto || !abre()) return; if (c.state === "running") return agora(nome, o); const t0 = ult; c.resume().then(() => { if (performance.now() - t0 < 400 && h.on()) agora(nome, o); }, () => {}); } catch (e) {}
  }
  // som de entrada: antes do primeiro toque o navegador não deixa tocar. Fica na fila e sai no toque, se a cena ainda estiver na tela
  const entra = (nome, vale, o) => { if (solto) toca(nome, o); else fila = [nome, vale, o]; };
  // Safari só libera áudio dentro de um toque. Vale também depois de ligação ou tela bloqueada, quando ele volta a travar
  const solta = () => { if (!h.on()) return; try { if (!abre()) return; if (c.state !== "running") c.resume().catch(() => {}); if (!solto) { const b = c.createBufferSource(); b.buffer = c.createBuffer(1, 1, 22050); b.connect(c.destination); b.start(0); solto = true; } if (fila) { const f = fila; fila = null; setTimeout(() => { if (f[1]()) toca(f[0], f[2]); }, 90); } } catch (e) {} };
  ["touchend", "pointerup", "keydown", "click"].forEach(e => addEventListener(e, solta, { capture: true, passive: true }));
  document.addEventListener("visibilitychange", () => { if (!c) return; if (document.hidden) c.suspend().catch(() => {}); else c.resume().catch(() => {}); });
  // clique discreto em tudo que é botão, só quando a ação não tocou som próprio; e o touro responde ao carinho
  document.addEventListener("click", e => { const b = e.target.closest("button,a[href],label,summary,[role=button]"); if (ult > e.timeStamp) return; if (b) toca("clique"); else if (e.target.closest(".touro")) toca("muu", { d: Math.random() < .5 ? .36 : .52, tom: Math.random() * .24 + .92 }); });
  return { toca, entra, zera: () => { seq = dupla = 0; }, cala: () => { fila = null; if (c) { const g = out; g.disconnect(); out = saida(c); k = Instrumentos(c, out); } }, st, ctx: () => c };
};
if (typeof module !== "undefined") module.exports = { SONS, Instrumentos };
