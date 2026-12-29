// Tourinho arisco: provoca o comportamento, nunca a pessoa. Não toca na tela.
// Regra de honestidade: todo número vem do próprio aluno (S) ou da liga, e quem é robô aparece como robô.
// Quando houver usuários reais e servidor, basta criar situações novas aqui com o número vindo de lá.
"use strict";
const ARISCO = {
  sumido: ["{d} dias sem estudar. A prova não tirou folga.", "Olha quem lembrou o caminho! Foram {d} dias sem treino.", "{d} dias de silêncio. Eu já estava falando de juros com o pasto.", "Em {d} dias a memória cobra pedágio. Bora pagar logo, que sai barato."],
  pouco: ["{m} min hoje. Isso foi o aquecimento, né?", "{m} min e já guardou o material? Meu café demora mais.", "Com {m} min por dia, quem treina mais passa na sua frente. Mais uma etapa?", "{m} min. A prova leu isso e deu um sorrisinho."],
  metanoite: ["O dia está acabando e faltam {f} XP. Estou só olhando.", "Faltam {f} XP. Dá menos trabalho que inventar desculpa.", "{x} de {g} XP. A meta está ali na porta, de braço cruzado.", "Vai dormir devendo {f} XP? Eu cobro com juros compostos."],
  caiu: ["Você estava em {de}º e agora está em {para}º. Robô não dorme. E a sua trilha, acordou?", "De {de}º para {para}º na liga. Conseguiu descer sem sair do lugar.", "Piscou, caiu: {de}º para {para}º. Os robôs mandam lembranças.", "{para}º lugar. Era {de}º. Uma etapa agora já muda essa conversa."],
  robo: ["{r} passou você na liga. Vai deixar barato?", "{r} está {dif} XP na sua frente. Nem café ele toma.", "Ultrapassagem de {r}. Sem sono, sem prova marcada e na sua frente.", "Perdeu a posição para {r}. Eu não ia comentar, mas comentei."],
  cola: ["{r} está {dif} XP atrás de você. E não buzina antes de passar.", "Olha o retrovisor: {r}, a {dif} XP.", "A distância para {r} é de só {dif} XP. Vai parar logo agora?", "{r} está chegando: {dif} XP. Se você parar, ele passa."],
  chute: ["3 erros em {s} segundos. Isso foi pênalti de olho fechado.", "{s} segundos para errar 3. Lê o enunciado, ele não morde.", "Chutou 3 vezes em {s} segundos. O chifre é meu, a pressa é sua.", "3 seguidas em {s} segundos. Nem eu, bravo, sou tão rápido."],
  tropeco: ["3 seguidas. O assunto está bravo hoje, não é só você.", "Três tropeços. Devagar: lê a explicação antes da próxima.", "Errou 3 lendo com calma. Isso é aprender, só que coçando.", "3 seguidas. Respira, que essas voltam até você mandar nelas."],
  sequencia: ["{n} seguidas. Fiquei sem provocação. Que raiva.", "{n} sem errar. O convencido aqui era para ser eu.", "{n} certas em fila. Finge que não vi e continua.", "{n} seguidas. Não vem dizer que foi sorte, que eu contei."],
  risco: ["Ofensiva de {o} por um fio. São 3 minutos, não uma maratona.", "Sem gelo e sem estudo hoje: à meia-noite, {o} de ofensiva viram zero.", "Levou {o} para montar essa ofensiva. Vai derrubar por causa de uma etapa?", "{o} de ofensiva e nenhum gelo guardado. Gosto de emoção, mas nem tanto."],
  gelo: ["Se não estudar hoje, lá se vai um gelo para salvar {o} de ofensiva. Gelo não é plano de estudo.", "Tem gelo guardado, eu sei. Usar por falta de 3 minutos é desperdício.", "{o} de ofensiva. O gelo segura. Você segura melhor.", "Vai gastar gelo hoje? Guarda para um dia ruim de verdade."],
  vespera: ["Prova em {n} e estudo em {e} dos últimos 7 dias. Essa conta não fecha sozinha.", "Faltam {n}. Dos últimos 7 dias, você estudou em {e}. A Anbima não aceita promessa.", "{n} para a prova. Nos últimos 7, foram {e} com estudo. Hoje entra na conta?", "Prova em {n}. Ainda dá para reforçar o que pesa mais. Só enrolar que não cai na prova."],
  simruim: ["{a} de {t} no simulado. Doeu? Melhor lá do que na prova.", "O simulado deu {a} de {t}. Ele já apontou o buraco. A pá está aqui.", "{a} de {t}, e você voltou. Disso eu gosto. Bora buscar os {q} que faltaram.", "Faltaram {q} acertos no simulado. Fugir deles não conta como revisão."],
  cumpriu: ["Meta batida. Eu tinha uma bronca pronta e perdi.", "{x} XP hoje. Tá, gostei. Não espalha.", "Meta feita. Amanhã eu esqueço tudo e cobro de novo.", "Cumpriu o que prometeu. Vou ali reclamar de outra coisa."]
};
const Arisco = h => {
  const S = h.S, DIA = 864e5, num = d => { const [y, m, x] = d.split("-").map(Number); return Date.UTC(y, m - 1, x) / DIA; }, dias = n => n + (n === 1 ? " dia" : " dias");
  const A = () => { const a = S().ar || (S().ar = {}); a.u = a.u || {}; a.off = a.off || {}; return a; };
  // sorteia sem repetir a última fala usada na mesma situação, nem depois de fechar o app
  function sorteia(k) { const n = ARISCO[k].length, u = A().u[k]; let i = Math.floor(Math.random() * (u == null ? n : n - 1)); if (u != null && i >= u) i++; A().u[k] = i; return i; }
  const texto = (k, i, v) => ARISCO[k][i].replace(/\{(\w+)\}/g, (_, x) => v[x]);
  const frase = (k, v) => { const t = texto(k, sorteia(k), v || {}); h.save(); return t; };
  // foto da liga: posição e quem estava à frente. Serve para saber, na volta, quem passou
  const foto = () => { const g = S().lg, T = h.lp.table(g.w, g.tier, h.lp.now()), p = T.findIndex(x => x.me); return { w: g.w, t: g.tier, p: p + 1, xp: T[p].xp, up: T.slice(0, p).map(x => x.n), T }; };
  const guarda = () => { const f = foto(); A().lg = { w: f.w, t: f.t, p: f.p, up: f.up }; };
  const ev = {};
  // roda uma vez por abertura do app, antes de qualquer tela
  function abre() {
    const a = A(), f = foto(), z = a.lg, r = n => ({ r: n.n + " (robô)", dif: n.xp - f.xp });
    if (z && z.w === f.w && z.t === f.t && f.xp > 0) { const nv = f.T.slice(0, f.p - 1).filter(x => !z.up.includes(x.n)); if (f.p - z.p >= 2) ev.caiu = { de: z.p, para: f.p }; else if (nv.length && f.p > z.p) ev.robo = r(nv[nv.length - 1]); }
    guarda();
    const s = S().sims.filter(x => x.full).slice(-1)[0], k = s && [s.c, s.d, s.ex, s.ok].join("/");
    if (s && s.ok < h.corte(s.c) && a.sim !== k && num(h.today()) - num(s.d) <= 14) ev.simruim = { a: s.ok, t: s.n, q: h.corte(s.c) - s.ok };
    if (k) a.sim = k; h.save();
  }
  // a situação de agora: [nome, valores, pose, botão, destino]
  function agora() {
    if (!S().cfg.ari) return null; const t = h.today(), xp = S().days[t] || 0, g = S().goal, D = Object.keys(S().days).filter(d => S().days[d] && d < t).sort(), n = h.falta(), hr = new Date().getHours(), min = Math.floor(((S().tm || {})[t] || 0) / 60), o = h.lp.streak(), C = [];
    if (!D.length && !xp) return null;
    const vai = ["Estudar agora", h.passo()];
    if (xp >= g) C.push(["cumpriu", { x: xp }, "arisco"]);
    else {
      const e = [0, 1, 2, 3, 4, 5, 6].filter(i => S().days[h.plus(-i)]).length, falt = D.length ? num(t) - num(D[D.length - 1]) - 1 : 0;
      if (n > 0 && n <= 7 && e <= 3) C.push(["vespera", { n: dias(n), e: dias(e) }, "bufa", ...vai]);
      if (!xp && falt >= 2) C.push(["sumido", { d: falt }, "bufa", ...vai]);
      if (ev.simruim) C.push(["simruim", ev.simruim, "arisco", "Treinar pontos fracos", h.fraco()]);
      if (ev.caiu) C.push(["caiu", ev.caiu, "bufa", ...vai]);
      if (ev.robo) C.push(["robo", ev.robo, "arisco", ...vai]);
      if (hr >= 18 && !xp && o > 1) C.push([S().fz ? "gelo" : "risco", { o: dias(o) }, "bufa", ...vai]);
      if (hr >= 18) C.push(["metanoite", { x: xp, g, f: g - xp }, "arisco", ...vai]);
      if (xp && min >= 1 && min < 10) C.push(["pouco", { m: min }, "arisco", ...vai]);
      const f = foto(), b = f.T[f.p]; if (f.xp > 0 && b && f.xp - b.xp > 0 && f.xp - b.xp <= 25 && b.xp > 0) C.push(["cola", { r: b.n + " (robô)", dif: f.xp - b.xp }, "arisco", ...vai]);
    }
    return C.find(x => A().off[x[0]] !== t) || null;
  }
  // enquanto a situação é a mesma, a fala fica; mudou, sorteia outra
  let atual = null;
  function recado() { const c = agora(); if (!c) { atual = null; return null; } if (!atual || atual.k !== c[0]) { atual = { k: c[0], i: sorteia(c[0]) }; h.save(); } return { k: c[0], t: texto(c[0], atual.i, c[1]), pose: c[2], bt: c[3], href: c[4] }; }
  const fecha = k => { A().off[k] = h.today(); delete ev[k]; atual = null; h.save(); };
  // erros seguidos: só chama de chute quando foi rápido demais para ler
  let maus = [];
  function resposta(ok, seg) { if (ok) { maus = []; return null; } maus.push(seg); if (!S().cfg.ari || maus.length % 3) return null; const u = maus.slice(-3); return u.every(s => s < 5) ? { m: "bufa", t: frase("chute", { s: Math.max(1, Math.round(u.reduce((a, b) => a + b, 0))) }) } : { m: "calmo", t: frase("tropeco") }; }
  // tempo de estudo de verdade: conta só com tela de estudo aberta, à vista e com toque recente
  function conta(seg) { const m = S().tm || (S().tm = {}), t = h.today(); m[t] = (m[t] || 0) + seg; const k = Object.keys(m).sort(); while (k.length > 14) delete m[k.shift()]; }
  return { abre, recado, fecha, resposta, frase, guarda, conta, zera: () => { maus = []; } };
};
if (typeof module !== "undefined") module.exports = { ARISCO, Arisco };
