// Loop diário: ofensiva com congelamento, corações, moedas, ligas, som e vibração.
// Liga.rivais é o único ponto que muda quando houver servidor: hoje devolve robôs, amanhã devolve gente.
"use strict";
const Loop = h => {
  const S = h.S, HP = 5, REGEN = 30 * 6e4, plus = h.plus, today = h.today;
  // ---------- corações ----------
  const hearts = () => { const p = S().hp; if (p.n >= HP) return HP; const k = Math.floor((Date.now() - p.t) / REGEN); if (k > 0) { p.n = Math.min(HP, p.n + k); p.t += k * REGEN; } return p.n; };
  const wait = () => hearts() >= HP ? 0 : Math.max(1, Math.ceil((S().hp.t + REGEN - Date.now()) / 6e4));
  const lose = () => { if (S().cfg.inf) return HP; const n = hearts(); if (n >= HP) S().hp.t = Date.now(); S().hp.n = Math.max(0, n - 1); h.save(); return S().hp.n; };
  const heal = k => { S().hp.n = Math.min(HP, hearts() + k); h.save(); };
  // ---------- ofensiva ----------
  const on = d => S().days[d] || S().froz[d];
  const streak = () => { let i = S().days[today()] ? 0 : -1, c = 0; while (on(plus(i))) { if (S().days[plus(i)]) c++; i--; } return c; };
  // um ou dois dias perdidos são cobertos pelos congelamentos guardados
  const thaw = () => { if (on(plus(-1)) || !Object.keys(S().days).length) return 0; let g = 1; while (g <= 2 && !on(plus(-g))) g++; const gap = g - 1; if (g > 2 && !on(plus(-g)) || gap > S().fz) return 0; for (let i = 1; i <= gap; i++) S().froz[plus(-i)] = 1; S().fz -= gap; h.save(); return gap; };
  const best = () => { const d = Object.keys(S().days).concat(Object.keys(S().froz)).sort(); let m = 0, c = 0, prev = null; for (const x of [...new Set(d)]) { const t = Date.parse(x + "T12:00Z"); c = prev && t - prev <= 864e5 * 1.01 ? c : 0; if (S().days[x]) c++; m = Math.max(m, c); prev = t; } return Math.max(m, streak()); };
  // ---------- liga ----------
  const TIER = [["Bronze", "#c98048", "#8a4f22"], ["Prata", "#aeb9c6", "#68747f"], ["Ouro", "#ffc42e", "#a87400"], ["Platina", "#4fd0c4", "#167a70"], ["Diamante", "#4cc3f5", "#0878b5"]];
  const NAMES = ["Zé Selic", "Dona Cota", "Bia Basileia", "Juca Juros", "Lia Liquidez", "Téo Tesouro", "Nina Nota", "Caio Câmbio", "Rita Resgate", "Beto Bolsa", "Duda Dividendo", "Ivo Ibovespa", "Malu Margem", "Gui Garantia", "Pepa Poupança", "Nando Nominal", "Cida Carteira", "Leo Lastro"];
  const rng = s => { let x = 2166136261; for (const c of s) x = Math.imul(x ^ c.charCodeAt(0), 16777619); return () => { x = Math.imul(x ^ x >>> 15, 2246822507); x = Math.imul(x ^ x >>> 13, 3266489909); return ((x ^= x >>> 16) >>> 0) / 4294967296; }; };
  const monday = () => plus(-((new Date().getDay() + 6) % 7));
  const Liga = {
    size: 15, up: 5, down: 5,
    // frac: quanto da semana já passou (0 a 1). Mesmo resultado para a mesma semana, em qualquer abertura.
    rivais(week, tier, frac) { const r = rng(week + "/" + tier), base = [130, 210, 320, 460, 640][tier], pool = NAMES.slice(), out = []; for (let i = 0; i < 14; i++) { const n = pool.splice(Math.floor(r() * pool.length), 1)[0], goal = base * (.12 + 1.75 * Math.pow(r(), 1.5)), days = Array.from({ length: 7 }, () => r() < .75 ? .3 + r() : 0), sum = days.reduce((a, b) => a + b, 0) || 1, t = frac * 7; let p = 0; days.forEach((v, k) => p += v * Math.min(1, Math.max(0, (t - k - .35) / .55))); out.push({ n, xp: Math.round(goal * p / sum / 5) * 5, bot: 1 }); } return out; }
  };
  const weekXp = w => { const [y, m, d] = w.split("-").map(Number); let t = 0; for (let i = 0; i < 7; i++) t += S().days[h.dk(new Date(y, m - 1, d + i))] || 0; return t; };
  const table = (w, tier, frac) => Liga.rivais(w, tier, frac).concat({ n: "Você", xp: weekXp(w), me: 1 }).sort((a, b) => b.xp - a.xp || (a.me ? -1 : b.me ? 1 : 0));
  const now = () => { const d = new Date(); return ((d.getDay() + 6) % 7 + (d.getHours() + d.getMinutes() / 60) / 24) / 7; };
  // virou a semana: fecha a anterior, sobe ou desce
  const roll = () => { const g = S().lg, w = monday(); if (!g.w) { g.w = w; h.save(); return null; } if (g.w >= w) return null; const x = weekXp(g.w), pos = table(g.w, g.tier, 1).findIndex(r => r.me) + 1, was = g.tier; let mv = 0; if (x > 0 && pos <= Liga.up && was < 4) mv = 1; else if (x > 0 && pos > Liga.size - Liga.down && was > 0) mv = -1; else if (!x && was > 0) mv = -1; g.tier += mv; g.w = w; h.save(); return x || mv ? { pos, mv, tier: g.tier } : null; };
  // ---------- som e vibração ----------
  let ac = null; const NOTE = { clique: [[520, 0, .04, .05]], par: [[660, 0, .08, .1], [880, .07, .1, .1]], certo: [[587, 0, .1, .14], [784, .09, .1, .14], [1175, .18, .22, .13]], erro: [[233, 0, .14, .13], [175, .13, .24, .13]], fim: [[523, 0, .12, .13], [659, .11, .12, .13], [784, .22, .12, .13], [1047, .33, .4, .14]], bau: [[784, 0, .08, .1], [988, .08, .08, .1], [1175, .16, .08, .1], [1568, .24, .08, .1], [1976, .32, .45, .1]], fogo: [[392, 0, .12, .12], [523, .12, .12, .12], [659, .24, .12, .12], [784, .36, .5, .13]] };
  const snd = k => { if (!S().cfg.som) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume(); const t = ac.currentTime + .01; for (const [f, a, d, v] of NOTE[k] || []) { const o = ac.createOscillator(), g = ac.createGain(); o.type = k === "erro" ? "triangle" : "sine"; o.frequency.value = f; g.gain.setValueAtTime(0, t + a); g.gain.linearRampToValueAtTime(v, t + a + .012); g.gain.exponentialRampToValueAtTime(.0008, t + a + d); o.connect(g).connect(ac.destination); o.start(t + a); o.stop(t + a + d + .03); } } catch (e) {} };
  const vib = p => { if (S().cfg.vib && navigator.vibrate) try { navigator.vibrate(p); } catch (e) {} };
  return { HP, hearts, wait, lose, heal, streak, thaw, best, on, TIER, Liga, table, now, weekXp, monday, roll, snd, vib };
};
