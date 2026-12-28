// Motor adaptativo da Escola Talentos. Não toca na tela: recebe o estado S e devolve decisões. Testável em Node.
// 1) Memória por item: FSRS-5 (o agendador do Anki moderno), com os pesos padrão publicados pelo projeto.
// 2) Habilidade por lição: modelo logístico (tipo Elo), atualizado a cada resposta.
// 3) Escolha: item + formato com chance de acerto perto de 80%, puxando o que venceu ou foi errado.
"use strict";
const Motor = (() => {
  const W = [0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575, 0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621];
  const F = 19 / 81, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), sig = x => 1 / (1 + Math.exp(-x)), logit = p => Math.log(p / (1 - p));
  const TARGET = .8;
  // chute = chance de acertar sem saber; dif = quanto o formato exige além de reconhecer
  const FMT = { mcq: [.25, 0], def: [.25, -.4], julga: [.5, -.1], vf: [.5, -.3], pares: [.3, -.5], arrasta: [.45, -.2], lacuna: [.33, -.2], ordem: [.08, 0], monta: [.12, .1], num: [.02, .7], erro: [.3, .3], atende: [.25, .2] };
  const day = (d = new Date()) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const recall = (m, t) => m ? Math.pow(1 + F * Math.max(0, t - m[2]) / m[0], -.5) : 0;
  const d0 = g => clamp(W[4] - Math.exp(W[5] * (g - 1)) + 1, 1, 10);
  // memória: [estabilidade em dias, dificuldade 1-10, último dia, dia de vencer, repetições, lapsos, último formato]
  function fsrs(m, g, t, cap) {
    let s, d, reps = 1, laps = 0;
    if (!m) { s = W[g - 1]; d = d0(g); laps = g === 1 ? 1 : 0; }
    else {
      const [S, D, last, , n, l] = m, R = recall(m, t); reps = n + 1; laps = l + (g === 1 ? 1 : 0);
      const x = D - W[6] * (g - 3) * (10 - D) / 9; d = clamp(W[7] * d0(4) + (1 - W[7]) * x, 1, 10);
      if (t === last) s = S * Math.exp(W[17] * (g - 3 + W[18]));
      else if (g === 1) s = Math.min(S, W[11] * Math.pow(D, -W[12]) * (Math.pow(S + 1, W[13]) - 1) * Math.exp(W[14] * (1 - R)));
      else s = S * (1 + Math.exp(W[8]) * (11 - D) * Math.pow(S, -W[9]) * (Math.exp(W[10] * (1 - R)) - 1) * (g === 2 ? W[15] : g === 4 ? W[16] : 1));
    }
    s = clamp(s, .1, 3650); const iv = g === 1 ? 0 : clamp(Math.round(s), 1, cap || 365);
    return [+s.toFixed(2), +d.toFixed(2), t, t + iv, reps, laps];
  }
  // it = { id, les, th (tema), b (dificuldade inicial), f: [formatos possíveis] }
  const theta = (S, les, th) => { const a = S.ab[les]; if (a && a[1] > 5) return a[0]; const z = Object.entries(S.ab).filter(([k]) => k[0] === (th || les)[0]), n = z.reduce((q, [, v]) => q + v[1], 0), pr = n ? z.reduce((q, [, v]) => q + v[0] * v[1], 0) / (n + 6) : 0; return a ? (a[0] * a[1] + pr * (5 - a[1])) / 5 : pr; };
  function predict(S, it, f, t = day()) {
    const [g, x] = FMT[f] || FMT.mcq, m = S.fs[it.id], kn = sig(theta(S, it.les) - (it.b || 0) - x); let k = kn;
    if (m) { const R = recall(m, t), last = m[3] <= m[2] && m[5] ? .45 : 1; k = R * last * .95 + (1 - R * last) * kn * .7; }
    return g + (1 - g) * k;
  }
  // registra a resposta. sec = tempo gasto; lento vira "difícil" no FSRS
  function answer(S, it, f, ok, sec, opt = {}) {
    const t = opt.t || day(), p = predict(S, it, f, t), a = S.ab[it.les] || [theta(S, it.les), 0], seen = !!S.fs[it.id], n = a[1];
    const K = Math.max(.14, .75 / (1 + n * .12)) * (seen ? .6 : 1) * (1 - (FMT[f] || FMT.mcq)[0] * .5);
    S.ab[it.les] = [+clamp(a[0] + K * ((ok ? 1 : 0) - p) * 1.6, -3, 3.5).toFixed(3), n + 1];
    const g = !ok ? 1 : (sec && sec > (opt.slow || 45)) || f === "vf" || f === "julga" ? 2 : 3;
    // no mesmo dia, reencontrar o que acabou de errar não apaga o lapso: só marca que voltou a saber
    const m = fsrs(S.fs[it.id], g, t, opt.cap); m[6] = f; S.fs[it.id] = m; return p;
  }
  const isDue = (S, id, t = day()) => { const m = S.fs[id]; return !!m && m[3] <= t; };
  const due = (S, its, t = day()) => its.filter(i => isDue(S, i.id, t)).sort((a, b) => recall(S.fs[a.id], t) - recall(S.fs[b.id], t));
  // escolhe { it, f, p }. ctx: used (ids já usados), last (último formato), count (formatos da sessão), want ("due" força revisão)
  function pick(S, its, ctx = {}) {
    const t = ctx.t || day(), rnd = ctx.rnd || Math.random, used = ctx.used || new Set(), cnt = ctx.count || {}; let best = null, bs = -1e9;
    for (const it of its) {
      if (used.has(it.id)) continue; const m = S.fs[it.id], du = m && m[3] <= t;
      if (ctx.want === "due" && !du) continue;
      const base = (du ? .5 + Math.min(.3, m[5] * .1) : m ? -.55 : .12) + (it.w || 0);
      for (const f of it.f) {
        if (f === ctx.last && its.length > 6) continue;
        const p = predict(S, it, f, t); let s = base - Math.abs(p - TARGET) * 3.2 - (cnt[f] || 0) * .16 + rnd() * .3;
        if (m && m[6] === f) s -= .45; // volta com outra cara
        if (s > bs) { bs = s; best = { it, f, p }; }
      }
    }
    return best;
  }
  // domínio: acerto esperado em questão de prova sobre o assunto, descontando o que já foi esquecido
  function mastery(S, les, its, t = day()) {
    const a = S.ab[les]; if (!a || a[1] < 3) return null; const ms = (its || []).map(i => S.fs[i.id]).filter(Boolean), R = ms.length ? ms.reduce((q, m) => q + recall(m, t), 0) / ms.length : 1;
    return { v: .25 + .75 * sig(theta(S, les)) * (.65 + .35 * R), n: a[1] };
  }
  return { W, FMT, TARGET, day, recall, fsrs, theta, predict, answer, isDue, due, pick, mastery, sig, logit, clamp };
})();
if (typeof module !== "undefined") module.exports = Motor;
