// Escola Talentos: motor do app. Estado no aparelho (localStorage talentos.v1), telas por #hash.
"use strict";
{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], app = $("#app");
const KEY = "talentos.v1", PASS = .7, DAY = 864e5, GOAL = 40;
const CERTS = [
  { id: "cpa", name: "CPA", m: "jose", mn: "José", n: 50, ok: 35, fee: "R$ 225", pre: "Sem pré-requisito", what: "Porta de entrada: atendimento e suporte comercial.",
    themes: [["Sistema financeiro", 20, 10, ["a1", "a3", "a2", "a6", "a7", "a4", "a5", "a8"]], ["Produtos", 40, 20, ["b1", "b5", "b6", "b2", "b7", "b8", "b3", "b9", "b4", "b10", "b11", "b12"]], ["Relacionamento com o cliente", 30, 15, ["c1", "c4", "c5", "c2", "c6", "c7", "c3", "c8", "c9"]], ["Inovação", 10, 5, ["d1", "d2", "d3", "d4"]]] },
  { id: "r", name: "C‑Pro R", m: "lidia", mn: "Lídia", n: 45, ok: 32, fee: "R$ 500", pre: "Exige a CPA", what: "Para quem recomenda investimentos a clientes.",
    themes: [["Prospecção e relacionamento", 20, 9, ["e1", "e2"]], ["Análise do cliente", 20, 9, ["f1", "f2"]], ["Indicação de investimentos", 40, 18, ["g1", "g2", "g3"]], ["Portfólio e monitoramento", 20, 9, ["h1", "h2"]]] },
  { id: "i", name: "C‑Pro I", m: "salomao", mn: "Salomão", n: 40, ok: 28, fee: "R$ 500", pre: "Exige a CPA", what: "A mais técnica: produtos, previdência e risco.",
    themes: [["Produtos de investimento", 40, 16, ["i1", "i2", "i3"]], ["Alternativos e exterior", 15, 6, ["j1"]], ["Previdência complementar", 25, 10, ["l1", "l2"]], ["Risco e carteiras", 20, 8, ["n1", "n2"]]] }
];
const lessons = c => c.themes.flatMap(t => t[3]), ALL = CERTS.flatMap(lessons);
const certOf = id => CERTS.find(c => lessons(c).includes(id)), themeOf = id => certOf(id).themes.find(t => t[3].includes(id));
const CARDS = ALL.flatMap(id => LES[id].k.map((k, i) => ({ id: id + "." + i, les: id, f: k[0], b: k[1] }))).concat(CONLIST);

// ---------- banco: toda questão vira { ref, les, q, o:[certa, 3 erradas], e:[por quê de cada], x } ----------
const Q = ref => {
  const p = ref[1] === ":" ? ref[0] : "", z = p === "k" ? CONQ[ref.slice(2)] : p === "m" ? CALCQ[ref.slice(2)] : null; if (z) return z;
  const [id, i] = ref.split("."), q = LES[id] && LES[id].q[+i]; return q && { les: id, q: q[0], o: q[1], x: q[2], e: [q[2], ...(q[3] || ["", "", ""])] };
};
const POOL = {}; ALL.forEach(id => POOL[id] = LES[id].q.map((_, i) => id + "." + i));
Object.keys(CONQ).forEach(k => POOL[CONQ[k].les].push("k:" + k)); Object.keys(CALCQ).forEach(k => POOL[CALCQ[k].les].push("m:" + k));
const TREE = Object.fromEntries(TREES.map(t => [t.id, t]));

// ---------- estado ----------
const fresh = () => ({ v: 1, xp: 0, days: {}, les: {}, cards: {}, wrong: {}, sims: [], run: null, cert: "cpa", date: {}, seen: {}, m: {}, diag: {}, ex: {}, tr: {}, did: {}, gm: {} });
let S = fresh();
const load = r => { S = Object.assign(fresh(), r); if (S.run && (!S.run.qs || S.run.qs.some(([x]) => !Q(x)))) S.run = null; Object.keys(S.wrong).forEach(r => { if (!Q(r)) delete S.wrong[r]; }); };
try { const r = JSON.parse(localStorage.getItem(KEY)); if (r && r.v === 1) load(r); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const dk = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const today = () => dk(new Date()), plus = n => { const d = new Date(); d.setDate(d.getDate() + n); return dk(d); };
function gain(n) { S.xp += n; S.days[today()] = (S.days[today()] || 0) + n; save(); head(); }
function streak() { let i = S.days[today()] ? 0 : -1, c = 0; while (S.days[plus(i)]) { c++; i--; } return c; }
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";").replace(/(R\$|US\$) (?=\d)/g, "$1\u00a0");
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const L = id => S.les[id] || {}, setL = (id, o) => { S.les[id] = Object.assign({}, L(id), o); save(); };
const passed = id => (L(id).best || 0) >= PASS;
const part = ids => ids.reduce((t, id) => t + (L(id).story ? .5 : 0) + (passed(id) ? .5 : 0), 0) / ids.length, prog = c => part(lessons(c));
const stage = c => { const p = prog(c); return p >= 1 ? 3 : p >= .5 ? 2 : p >= .1 ? 1 : 0; };
const nextOf = c => lessons(c).find(id => !passed(id));
const cur = () => CERTS.find(c => c.id === S.cert) || CERTS[0];
const pc = x => Math.round(x * 100) + "%", pl = (n, a, b) => n + " " + (n === 1 ? a : b);
const money = n => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
// feito hoje: alimenta o plano do dia
const did = k => { if (S.did.d !== today()) S.did = { d: today() }; S.did[k] = (S.did[k] || 0) + 1; save(); }, isDid = k => S.did.d === today() && S.did[k];

// ---------- domínio por lição: média que dá mais peso ao recente ----------
function score(ref, ok) {
  const q = Q(ref); if (!q) return; const m = S.m[q.les] || [.5, 0]; S.m[q.les] = [+(m[0] * .8 + (ok ? .2 : 0)).toFixed(3), m[1] + 1]; S.seen[ref] = (S.seen[ref] || 0) + 1;
  if (ok) delete S.wrong[ref]; else { S.wrong[ref] = 1; if (ref[0] === "k") due(ref); else LES[q.les].k.slice(0, 2).forEach((_, i) => due(q.les + "." + i)); }
}
const due = id => { S.cards[id] = { d: today(), b: 0 }; };
const level = ids => { const a = ids.map(i => S.m[i]).filter(m => m && m[1] > 1); if (!a.length) return null; return a.reduce((t, m) => t + m[0], 0) / a.length; };
const lvName = v => v == null ? "Sem dados" : v < .5 ? "Fraco" : v < .7 ? "Em construção" : v < .82 ? "Bom" : "Forte", lvCls = v => v == null ? "n" : v < .5 ? "w" : v < .7 ? "m" : "g";
// peso na prova × o que falta dominar
const weak = c => lessons(c).filter(id => S.m[id] && S.m[id][1] > 1).map(id => [id, (1 - S.m[id][0]) * themeOf(id)[1] / themeOf(id)[3].length]).filter(([id]) => S.m[id][0] < .7).sort((a, b) => b[1] - a[1]).map(x => x[0]);

// ---------- reserva: o que está em simulado ainda não feito não aparece em lugar nenhum ----------
const examDone = k => S.ex[k];
const held = () => new Set(SIMS.flatMap((s, k) => examDone(k) ? [] : s.q)), heldT = () => new Set(SIMS.flatMap((s, k) => examDone(k) ? [] : s.t));
const train = id => { const h = held(); return POOL[id].filter(r => !h.has(r)); };
// menos vistas primeiro
const pick = (refs, n) => shuf(refs).sort((a, b) => (S.seen[a] || 0) - (S.seen[b] || 0)).slice(0, n);

// ---------- desenho ----------
const I = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC = { home: I('<path d="M3 11l9-7 9 7v9H4z"/>'), path: I('<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7"/>'), sim: I('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>'), cards: I('<rect x="3" y="7" width="14" height="14" rx="2"/><path d="M7 3h14v14"/>'), calc: I('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 12h.01M15 12h.01M9 16h.01M15 16h.01"/>'), x: I('<path d="M6 6l12 12M18 6L6 18"/>'), back: I('<path d="M15 5l-7 7 7 7"/>'), ok: I('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  fire: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#ff8a1f" d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-2 2-5 1-9z"/><path fill="#ffd23e" d="M12 12c2 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5z"/></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#ffc42e" stroke="#d99a00" stroke-width="1.4" stroke-linejoin="round" d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.2-5.9 3.2 1.2-6.5L2.500 9.400l6.600-.9z"/></svg>' };
const PIC = { bank: '<path d="M3 9l9-6 9 6zM5 9v9M10 9v9M14 9v9M19 9v9M3 20h18"/>', pct: '<path d="M19 5L5 19"/><circle cx="7" cy="7" r="3"/><circle cx="17" cy="17" r="3"/>', doc: '<path d="M6 3h9l4 4v14H6zM9 12h7M9 16h7M9 8h3"/>', chart: '<path d="M4 20V4M4 20h16M7 15l4-5 3 3 5-7"/>', umb: '<path d="M3 12a9 9 0 0 1 18 0zM12 12v6a2.500 2.500 0 0 1-5 0M12 3V2"/>', card: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h4"/>', home: '<path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/>', aim: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>', shield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5"/>', bulb: '<path d="M9 18h6M10 21h4M8 15a7 7 0 1 1 8 0v0H8z"/>', head: '<path d="M8 21v-4H6a2 2 0 0 1-2-2v-2l-1-1 2-4a7 7 0 1 1 11 6v7M10 8.500c0-2 4-2 4 .5 0 1.500-2 1.500-2 3"/>', chat: '<path d="M4 4h16v12H10l-5 4v-4H4zM8 9h8M8 12h5"/>', look: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', pie: '<path d="M11 4a8.500 8.500 0 1 0 9 9h-9z"/><path d="M15 3a7 7 0 0 1 6 6h-6z"/>', box: '<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9"/>', turn: '<path d="M20 11a8 8 0 0 0-14-4L3 10M3 4v6h6M4 13a8 8 0 0 0 14 4l3-3M21 20v-6h-6"/>', wave: '<path d="M2 12h4l3-8 5 16 3-8h5"/>', layer: '<path d="M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>', curve: '<path d="M4 4v16h16M7 17c1-8 5-10 12-11"/>', bars: '<path d="M6 3v4M6 15v5M12 5v3M12 17v3M18 3v2M18 12v5"/><rect x="4" y="7" width="4" height="8"/><rect x="10" y="8" width="4" height="9"/><rect x="16" y="5" width="4" height="7"/>', city: '<path d="M4 21V5l8-2v18M12 9h8v12M3 21h18M7.500 8h1M7.500 12h1M7.500 16h1M16 13h.5M16 17h.5"/>', cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M8 15h3"/>', dial: '<path d="M4 18a9 9 0 1 1 16 0M12 14l4-5"/><circle cx="12" cy="14" r="1.500"/>' };
const PICS = { a1: "bank", a2: "pct", a3: "bank", a4: "curve", a5: "wave", a6: "pct", a7: "home", a8: "shield", b1: "doc", b2: "chart", b3: "umb", b4: "card", b5: "pct", b6: "layer", b7: "bars", b8: "pie", b9: "umb", b10: "card", b11: "turn", b12: "shield", c1: "home", c2: "aim", c3: "shield", c4: "look", c5: "cal", c6: "dial", c7: "chat", c8: "user", c9: "look", d1: "bulb", d2: "bulb", d3: "box", d4: "card", e1: "head", e2: "chat", f1: "look", f2: "user", g1: "pie", g2: "box", g3: "umb", h1: "turn", h2: "wave", i1: "layer", i2: "curve", i3: "bars", j1: "city", l1: "umb", l2: "cal", n1: "curve", n2: "dial" };
IC.game = I('<rect x="2" y="7" width="20" height="11" rx="5.500"/><path d="M7 10.500v4M5 12.500h4M15.500 11h.01M18 14h.01"/>'); IC.map = I('<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/>'); IC.go = I('<path d="M9 5l7 7-7 7"/>');
const disc = (c, mood) => `<div class="disc">${mArt(c.m, stage(c), false, mood)}</div>`;
const face = (c, z, mood) => `<span class="face" style="width:${z}px;height:${z}px">${mArt(c.m, stage(c), true, mood)}</span>`;
const who = (n, z, age, mood) => `<span class="face" style="width:${z}px;height:${z}px">${clientS(n, age, mood, true)}</span>`;
const bar = p => `<span class="bar"><i style="width:${pc(p)}"></i></span>`;
const go = h => { if (location.hash === "#" + h) route(); else location.hash = h; };
const conf = () => `<div class="conf" aria-hidden="true">${Array.from({ length: 26 }, (_, k) => `<i style="left:${(k * 37 + 5) % 100}%;background:${["#1cb0f6", "#a560e8", "#ff6b6b", "#ffc42e", "#2fae4e"][k % 5]};animation-delay:${(k * 7 % 12) / 14}s"></i>`).join("")}</div>`;

function head() { const n = streak(); $("#stats").innerHTML = `<span role="img" aria-label="${pl(n, "dia seguido", "dias seguidos")}">${IC.fire}${n}</span><span role="img" aria-label="${S.xp} pontos">${IC.star}${S.xp}</span>`; }
function tabs(on) {
  const n = dueCards().length;
  $("#tabs").innerHTML = [["inicio", "Início", IC.home], ["trilha", "Trilha", IC.path], ["jogos", "Jogos", IC.game], ["simulado", "Simulado", IC.sim], ["cards", "Revisão", IC.cards]]
    .map(([h, t, i]) => `<a href="#${h}" ${on === h ? 'aria-current="page"' : ""}>${i}<span>${t}</span>${h === "cards" && n ? `<em>${n > 99 ? "99+" : n}</em>` : ""}</a>`).join("");
}
function paint(html, c, full) { document.body.dataset.c = c || cur().id; document.body.classList.toggle("full", !!full); app.innerHTML = html; scrollTo(0, 0); }
const pickCert = () => `<div class="seg" role="group" aria-label="Certificação">${CERTS.map(c => `<button data-cert="${c.id}" aria-pressed="${c === cur()}">${c.name}</button>`).join("")}</div>`;
function bindCert() { $$("[data-cert]").forEach(b => b.onclick = () => { S.cert = b.dataset.cert; save(); route(); }); }

// ---------- plano de estudos ----------
const daysTo = c => { const d = S.date[c.id]; if (!d) return null; const [y, m, x] = d.split("-").map(Number); return Math.round((new Date(y, m - 1, x) - new Date(new Date().setHours(0, 0, 0, 0))) / DAY); };
const freeEx = () => SIMS.map((_, k) => k).filter(k => !examDone(k));
function plan(c) {
  const n = daysTo(c), left = lessons(c).filter(x => !passed(x)), w = weak(c), t = [], cpa = c.id === "cpa", d = dueCards().length;
  // trilha até cerca de 70% do prazo; o resto é simulado e revisão
  const span = n > 0 ? Math.max(1, Math.ceil(n * .7)) : 0, per = left.length ? (span ? Math.max(1, Math.min(4, Math.ceil(left.length / span))) : 1) : 0;
  if (cpa && !S.diag.cpa) t.push(["diag", "Fazer o diagnóstico", "16 questões para achar seus pontos fracos", "diagnostico", 12, S.diag.cpa]);
  if (d || isDid("cards")) t.push(["cards", d ? `Revisar ${pl(Math.min(d, 15), "card", "cards")}` : "Cards revisados", "Antes que você esqueça", "cards", 5, !d || isDid("cards")]);
  const doneL = isDid("les") || 0; if (left.length || doneL) { const id = left[0]; t.push(["les", per > 1 ? `Estudar ${per} lições` : "Estudar uma lição", id ? LES[id].title : "Trilha completa", id ? (L(id).story ? "p-" : "s-") + id : "trilha", 15 * Math.max(1, per), doneL >= Math.max(1, per)]); }
  if (w.length || isDid("weak")) t.push(["weak", "Reforçar um ponto fraco", w[0] ? LES[w[0]].title : "Feito por hoje", w[0] ? "r-" + w[0] : "mapa", 8, isDid("weak")]);
  t.push(["game", "Um jogo rápido", "Fixa conceitos e enche a revisão", "jogos", 4, isDid("game")]);
  const last = S.sims.filter(s => s.c === c.id && s.full).slice(-1)[0], rest = last ? Math.round((new Date() - new Date(last.d + "T12:00")) / DAY) : 99;
  if ((prog(c) > .5 || (n != null && n >= 0 && n <= 21)) && (rest >= 5 || isDid("sim"))) t.push(["sim", "Fazer um simulado completo", cpa && freeEx().length ? `${pl(freeEx().length, "inédito disponível", "inéditos disponíveis")}` : "Com questões já vistas", "simulado", 90, isDid("sim")]);
  let msg = "Escolha a data da prova e eu calculo o ritmo.";
  if (n != null) msg = n < 0 ? "Essa data já passou. Marque a próxima." : n === 0 ? "A prova é hoje. Confie no que estudou." : !left.length ? `Faltam <b>${pl(n, "dia", "dias")}</b>. Trilha completa: agora é simulado, árvore e revisão.` : `Faltam <b>${pl(n, "dia", "dias")}</b> e ${pl(left.length, "lição", "lições")}. Ritmo: ${left.length > span ? `<b>${per} por dia</b>` : `<b>uma a cada ${pl(Math.max(1, Math.floor(span / left.length)), "dia", "dias")}</b>`} por ${pl(span, "dia", "dias")}, e o resto para simulados.${left.length / span > 4 ? " O prazo está muito curto para a trilha inteira: comece pelos temas de maior peso." : ""}`;
  return { t, msg };
}

// ---------- início ----------
function home() {
  const c = cur(), id = nextOf(c), l = id && LES[id], h = new Date().getHours(), d = S.date[c.id], p = plan(c), xp = S.days[today()] || 0, gp = Math.min(1, xp / GOAL), wd = (new Date().getDay() + 6) % 7, on = !!(l && S.at && S.at.id === id && S.at.i), CIR = 2 * Math.PI * 38, fst = c.id === "cpa" && !S.diag.cpa && !S.xp;
  paint(`${pickCert()}
  <section class="hero"><div><p>${h < 5 ? "Boa madrugada" : h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite"}! ${c.mn} te espera na ${c.name}.</p>
    <h1>${fst ? "Vamos descobrir de onde você parte" : l ? esc(l.title) : "Trilha da " + c.name + " completa"}</h1><p>${fst ? "16 questões, sem nota, para montar seu plano." : l ? esc(l.sub) : "Faça um simulado para medir se está pronto."}</p></div>${disc(c, "ok")}
    <a class="btn" href="#${fst ? "diagnostico" : l ? (L(id).story ? "p-" : "s-") + id : "simulado"}">${fst ? "Fazer o diagnóstico" : l ? (L(id).story ? "Fazer a prova da lição" : on ? "Continuar de onde parei" : "Começar a lição") : "Ir para o simulado"}</a></section>
  <section class="pan"><h2>Seu plano de hoje</h2><div class="todo">${p.t.map(([k, t, s, href, min, ok]) => `<a href="#${href}" class="${ok ? "ok" : ""}"><i>${ok ? IC.ok : ""}</i><span><b>${t}</b><small>${esc(s)}</small></span><small>${ok ? "Feito" : min + " min"}</small></a>`).join("")}</div>
    <label for="exam">Data da sua prova</label><input type="date" id="exam" value="${esc(d || "")}"><p>${p.msg}</p></section>
  <section class="two"><div class="goal"><svg class="ring" viewBox="0 0 90 90" role="img" aria-label="${xp} de ${GOAL} pontos hoje"><circle cx="45" cy="45" r="38"/>${xp ? `<circle class="p" cx="45" cy="45" r="38" stroke-dasharray="${gp * CIR} ${CIR}"/>` : ""}<text x="45" y="52">${xp}</text></svg><h2>${gp >= 1 ? "Meta de hoje batida!" : "Meta de hoje"}</h2><p>${gp >= 1 ? "O resto do dia é bônus." : `Faltam ${GOAL - xp} pontos.`}</p></div>
  <div class="week" role="img" aria-label="Dias estudados nesta semana">${["S", "T", "Q", "Q", "S", "S", "D"].map((x, k) => { const y = S.days[plus(k - wd)]; return `<span class="${y ? "on" : ""} ${k === wd ? "now" : ""}"><i>${y ? IC.ok : ""}</i>${x}</span>`; }).join("")}</div></section>
  <section class="pan"><h2>Onde você está</h2>${c.themes.map(t => { const v = level(t[3]); return `<div class="th"><span>${t[0]}</span><small>${t[1]}% da prova</small>${bar(part(t[3]))}<small class="full">Trilha ${pc(part(t[3]))} <em class="lv ${lvCls(v)}">${lvName(v)}</em></small></div>`; }).join("")}
    ${c.id === "cpa" ? `<a class="btn sec" href="#mapa">Ver o mapa do programa</a>` : ""}<p class="note">${c.n} questões, ${c.ok} acertos para passar, 2h30, ${c.fee}. ${c.pre}.</p></section>
  <section class="two"><a class="tool" href="#calculadora">${spot("calc")}<b>Calculadora CDB x LCI</b></a>${c.id === "cpa" ? `<a class="tool" href="#arvores">${spot("talk")}<b>Atender clientes</b></a>` : `<a class="tool" href="#jogos">${spot("aim")}<b>Jogos de fixação</b></a>`}</section>
  <details class="pan"><summary>Guardar ou recuperar meu progresso</summary><p>O progresso fica só neste aparelho. Copie o código abaixo para levar a outro, ou cole um código salvo e toque em recuperar.</p><label for="bk">Código do progresso</label><textarea id="bk" rows="3"></textarea><div class="row"><button class="btn sec" id="bkc">Copiar</button><button class="btn sec" id="bkr">Recuperar</button></div><p id="bkm" role="status"></p></details>
  <p class="note">Material de estudo próprio, sem vínculo com a Anbima e sem garantia de aprovação. Regras conferidas em 27/12/2026. Antes da prova, confira o edital e o programa em vigor no site da Anbima.</p>`);
  bindCert();
  $("#exam").onchange = e => { S.date[c.id] = e.target.value; save(); const y = scrollY; home(); scrollTo(0, y); };
  $("#bk").value = JSON.stringify(S);
  $("#bkc").onclick = async () => { try { await navigator.clipboard.writeText(JSON.stringify(S)); $("#bkm").textContent = "Código copiado."; } catch (e) { $("#bk").select(); $("#bkm").textContent = "Selecionei o código. Copie pelo menu do aparelho."; } };
  $("#bkr").onclick = () => { try { const r = JSON.parse($("#bk").value); if (!r || r.v !== 1 || typeof r.les !== "object" || typeof r.xp !== "number") throw 0; load(r); save(); route(); } catch (e) { $("#bkm").textContent = "Esse código não parece válido. Cole o texto inteiro."; } };
}

// ---------- mapa do programa ----------
function mapa() {
  S.cert = "cpa"; const T = { 1: "Sistema financeiro", 2: "Produtos", 3: "Relacionamento com o cliente", 4: "Inovação" }, cov = PROG.filter(p => !p[3]).length;
  paint(`<a class="bk" href="#inicio">${IC.back} Início</a><header class="hd">${face(CERTS[0], 84, "hm")}<div><h1>Mapa do programa</h1><p>Programa detalhado da CPA, versão 1.2, item por item.</p></div></header>
  <section class="pan on"><p><b>${PROG.length} assuntos</b> do programa: ${cov} com lição, exemplos e questões, e ${PROG.length - cov} com <b>visão básica</b>, que ainda vamos aprofundar. O próprio edital avisa que o programa orienta, mas não é lista fechada.</p></section>
  ${[1, 2, 3, 4].map(k => `<section class="unit"><div class="uh"><h2>${T[k]}</h2><small>${CERTS[0].themes[k - 1][1]}% da prova</small></div><div class="prog">${PROG.filter(p => +p[0][0] === k).map(p => { const v = level(p[2]), done = p[2].every(passed); return `<div><small>${p[0]}</small><span><b>${p[1]}</b>${p[3] ? " <small>visão básica</small>" : ""}<span class="chips">${p[2].map(id => `<a href="#l-${id}">${esc(LES[id].title)}</a>`).join("")}</span></span><em class="lv ${done && v == null ? "g" : lvCls(v)}">${done && v == null ? "Feito" : lvName(v)}</em></div>`; }).join("")}</div></section>`).join("")}`, "cpa");
}

// ---------- trilha ----------
function trail() {
  const c = cur(), nx = nextOf(c), H = 112, off = [0, 1, 2, 1], X = k => 36 + off[k % 4] * 38; let n = 0;
  const way = (a, b, y) => { let d = `M${X(a)} ${y(a)}`; for (let k = a; k < b; k++) d += `C${X(k)} ${y(k) + H * .5} ${X(k + 1)} ${y(k + 1) - H * .5} ${X(k + 1)} ${y(k + 1)}`; return d; };
  paint(`${pickCert()}<header class="hd">${face(c, 84)}<div><h1>${c.name}</h1><p>${c.what} ${pl(lessons(c).length, "lição", "lições")}.</p></div></header>
  ${c.themes.map(t => { const a = n, m = t[3].length, y = k => (k - a) * H + H / 2, dn = t[3].findIndex(x => !passed(x)), last = dn < 0 ? m - 1 : dn; n += m;
    return `<section class="unit"><div class="uh"><h2>${t[0]}</h2><small>${t[1]}% da prova</small></div><div class="way"><svg width="150" height="${m * H}" aria-hidden="true"><path d="${way(a, a + m - 1, y)}"/>${last > 0 ? `<path class="f" d="${way(a, a + last, y)}"/>` : ""}</svg>${t[3].map((id, k) => { const l = LES[id], b = L(id).best; return `<a class="les ${passed(id) ? "done" : ""} ${id === nx ? "nx" : ""}" style="padding-left:${X(a + k) - 36}px" href="#l-${id}"><i>${passed(id) ? IC.ok : I(PIC[PICS[id]])}</i><span><b>${esc(l.title)}</b><small>${passed(id) ? `Prova: ${pc(b)}` : b != null ? `Prova: ${pc(b)}, tente de novo` : L(id).story ? "Falta a prova" : id === nx ? "Sua próxima lição" : ""}</small></span></a>`; }).join("")}</div></section>`; }).join("")}`);
  bindCert();
}
function lesson(id) {
  const c = certOf(id), l = LES[id], t = themeOf(id), v = level([id]);
  paint(`<a class="bk" href="#trilha">${IC.back} Trilha</a><header class="lh">${spot(id)}<p>${c.name}, ${t[0]}</p><h1>${esc(l.title)}</h1><p>${esc(l.sub)}</p><em class="lv ${lvCls(v)}">${lvName(v)}</em></header>
  <div class="row"><a class="btn" href="#s-${id}">${L(id).story ? "Rever a lição" : "Começar"}</a><a class="btn sec" href="#p-${id}">Prova da lição${L(id).best != null ? ", " + pc(L(id).best) : ""}</a><a class="btn sec" href="#r-${id}">Treino livre</a></div>
  <section class="stack"><h2>Resumo para decorar</h2><dl>${l.k.map(k => `<div><dt>${esc(k[0])}</dt><dd>${esc(k[1])}</dd></div>`).join("")}</dl></section>`, c.id);
}

// ---------- lição em telas ----------
let st = null;
const foot = (prev, label, off) => `<div class="foot" id="ft"><div class="fb" id="fb" role="status"></div><nav><button class="btn sec" id="pv" ${prev ? "" : "disabled"} aria-label="Voltar">${IC.back}</button><button class="btn" id="nx" ${off ? "disabled" : ""}>${label}</button></nav></div>`;
function tell(ok, why, combo) { $("#fb").innerHTML = `${face(CERTS.find(c => c.id === document.body.dataset.c), 48, ok ? "ok" : "sad")}<div><b>${ok ? (combo > 2 ? combo + " seguidas!" : "Certo!") : "Ainda não"}</b>${fmt(String(why).replace(/^Certo\. /, ""))}</div>`; $("#ft").className = "foot " + (ok ? "r" : "w"); $("#nx").disabled = false; }
function graph(k, d) {
  const W = 340, H = 190;
  if (k === "bars") { const mx = Math.max(...d.map(x => x[1])), mn = Math.min(...d.map(x => x[1])), z = mn / mx > .8 ? mn - (mx - mn) * 1.2 : 0, w = W / d.length; return `<svg class="gr" viewBox="0 0 ${W} ${H}" role="img" aria-label="${d.map(x => esc(x[0]) + ": " + x[1].toLocaleString("pt-BR")).join("; ")}">${d.map(([n, v], i) => { const h = (v - z) / (mx - z) * 125; return `<rect x="${i * w + 6}" y="${155 - h}" width="${w - 12}" height="${h}" rx="7"/><text x="${i * w + w / 2}" y="${148 - h}">${v.toLocaleString("pt-BR")}</text><text class="s" x="${i * w + w / 2}" y="178">${esc(n)}</text>`; }).join("")}</svg>`; }
  const all = d.s.flatMap(x => x[1]), mx = Math.max(...all), px = i => 14 + i * (W - 74) / (d.x.length - 1), py = v => 160 - v / mx * 140;
  return `<svg class="gr" viewBox="0 0 ${W} ${H}" role="img" aria-label="${d.s.map(([n, v]) => esc(n) + ": " + v.join(", ")).join("; ")}"><path class="ax" d="M10 160H${W - 50}"/>${d.x.map((t, i) => `<text class="s" x="${px(i)}" y="182">${esc(t)}</text>`).join("")}${d.s.map(([n, v], j) => `<path class="l${j}" d="M${v.map((y, i) => px(i) + " " + py(y)).join("L")}"/><text class="e t${j}" x="${W - 56}" y="${py(v[v.length - 1]) + 4}">${esc(n)}</text>`).join("")}</svg>`;
}
function story(id) { S.cert = certOf(id).id; save(); st = { id, i: (S.at && S.at.id === id && S.at.i < LES[id].s.length) ? S.at.i : 0, x: 0 }; slide(); }
function slide() {
  const { id, i } = st, l = LES[id], c = certOf(id), s = l.s[i], N = l.s.length, k = s[0], gate = k === "tf" || k === "c";
  S.at = { id, i }; save();
  const opts = a => `<div class="ops">${a.map(([x, k]) => `<button data-k="${k}">${fmt(x)}</button>`).join("")}</div>`;
  const tb = (h, r) => `<div class="scroll"><table><thead><tr>${h.map(x => `<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>${r.map(r => `<tr>${r.map(x => `<td>${fmt(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  let h = "";
  if (k === "m") h = `<div class="mst">${disc(c, "ok")}</div><p class="say">${fmt(s[1])}</p>`;
  if (k === "t") h = `${spot(id)}<h1>${esc(s[1])}</h1><p>${fmt(s[2])}</p>`;
  if (k === "b") h = `<strong class="big">${esc(s[1])}</strong><p>${fmt(s[2])}</p>`;
  if (k === "l") h = `<div class="ask">${face(c, 64)}<h1>${esc(s[1])}</h1></div><ul>${s[2].map(x => `<li>${fmt(x)}</li>`).join("")}</ul>`;
  if (k === "tb") h = `<div class="ask">${face(c, 64)}<h1>${esc(s[1])}</h1></div>${tb(s[2], s[3])}`;
  if (k === "g") h = `<h1>${esc(s[1])}</h1>${graph(s[2], s[3])}<p class="note">${esc(s[4])}</p>`;
  if (k === "x") h = `<p class="kind">Exemplo resolvido</p><h1>${esc(s[1])}</h1><p class="say">${fmt(s[2])}</p><ol class="steps">${s[3].map((x, j) => `<li ${j < st.x ? "" : "hidden"}>${fmt(x)}</li>`).join("")}</ol><p class="ans" ${st.x > s[3].length ? "" : "hidden"}>${fmt(s[4])}</p>`;
  if (k === "tf") h = `<div class="ask">${face(c, 64, "hm")}<p class="kind">Verdadeiro ou falso?</p></div><h1>${fmt(s[1])}</h1>` + opts([["Verdadeiro", 1], ["Falso", 0]]);
  if (k === "c") h = `<div class="ask">${who(s[1], 84)}<p class="kind">${esc(s[1])}</p></div><p class="say up">${fmt(s[2])}</p><p class="kind">Como você responde?</p>` + opts(shuf(s[3].map((o, k) => [o[0], k])));
  const lab = () => k === "x" && st.x <= s[3].length ? (st.x < s[3].length ? "Próximo passo" : "Ver a resposta") : i === N - 1 ? "Ir para a prova" : "Continuar";
  paint(`<div class="st"><div class="top2"><div class="bar2"><a href="#l-${id}" aria-label="Fechar">${IC.x}</a><span class="bar"><i style="width:${(i + 1) / N * 100}%"></i></span></div><p class="sub"><span>${esc(l.title)}</span><span>${i + 1} de ${N}</span></p></div>
  <article class="k-${k}">${h}</article>${foot(i, lab(), gate)}</div>`, c.id, true);
  $("#pv").onclick = () => { st.i--; st.x = 0; slide(); };
  $("#nx").onclick = () => {
    if (k === "x" && st.x <= s[3].length) { st.x++; const li = $$(".steps li")[st.x - 1], e = li || $(".ans"); e.hidden = false; $("#nx").textContent = lab(); e.scrollIntoView({ block: "nearest" }); return; }
    if (st.i < N - 1) { st.i++; st.x = 0; slide(); return; }
    if (!L(id).story) { setL(id, { story: 1 }); gain(20); } S.at = null; save(); go("p-" + id); };
  $$(".ops button").forEach(b => b.onclick = () => {
    const ok = k === "tf" ? (b.dataset.k === "1") === s[2] : s[3][+b.dataset.k][1], why = k === "tf" ? s[3] : s[3][+b.dataset.k][2];
    $$(".ops button").forEach(o => { o.disabled = true; if (k === "tf" ? (o.dataset.k === "1") === s[2] : s[3][+o.dataset.k][1]) o.classList.add("r"); }); if (!ok) b.classList.add("w"); tell(ok, why);
  });
}

// ---------- provas: l lição, r treino livre, q rápido, e erros, d diagnóstico, f completo ----------
const mix = refs => refs.map(r => [r, shuf([0, 1, 2, 3])]);
let tick = 0;
function startRun(kind, c, refs, extra) { S.run = Object.assign({ kind, c: c.id, qs: mix(refs), ans: {}, i: 0, t0: Date.now() }, extra || {}); save(); }
const run = (k, refs, extra) => { startRun(k, cur(), refs, extra); go("prova"); };
function draw(c, full) {
  const out = []; c.themes.forEach(t => out.push(...pick(t[3].flatMap(train), full ? t[2] : Math.max(1, Math.round(t[1] / 10)))));
  return full ? shuf(out) : shuf(out).slice(0, 10);
}
function diag() { S.cert = "cpa"; const c = CERTS[0], n = [3, 6, 5, 2], refs = c.themes.flatMap((t, i) => pick(shuf(t[3]).slice(0, n[i]).map(id => { const a = train(id), b = a.filter(r => r[0] !== "m" || Math.random() < .4); return pick(b.length ? b : a, 1)[0]; }), n[i])); if (!S.run || S.run.kind !== "d") startRun("d", c, shuf(refs)); question(); }
function quiz(id) { if (!S.run || S.run.kind !== "l" || S.run.les !== id) startRun("l", certOf(id), shuf(pick(train(id), 8)), { les: id }); question(); }
function drill(id) { if (!S.run || S.run.kind !== "r" || S.run.les !== id) startRun("r", certOf(id), shuf(pick(train(id), 10)), { les: id }); question(); }
const isEx = R => R.ex != null, total = R => R.qs.length + (isEx(R) ? 10 : 0);
function question() {
  const R = S.run; if (!R) return go("simulado");
  if (R.i >= R.qs.length) return examTree();
  const c = CERTS.find(x => x.id === R.c), full = R.kind === "f", [ref, ord] = R.qs[R.i], q = Q(ref), a = R.ans[R.i], n = total(R), last = R.i === n - 1, out = R.les ? "l-" + R.les : R.kind === "d" ? "inicio" : "simulado", name = { f: R.kind === "f" && isEx(R) ? "Simulado " + (R.ex + 1) : "Simulado completo", d: "Diagnóstico" }[R.kind] || themeOf(q.les)[0];
  paint(`<div class="st"><div class="top2"><div class="bar2"><a href="#${out}" aria-label="Sair">${IC.x}</a><span class="bar"><i style="width:${(R.i + 1) / n * 100}%"></i></span></div><p class="sub"><span>Questão ${R.i + 1} de ${n}</span>${full ? `<b id="clk"></b>` : ""}</p></div>
  <article><p class="kind">${name}</p><h1 class="qq">${fmt(q.q)}</h1><div class="ops">${ord.map((k, j) => `<button data-k="${k}" ${full && a === k ? 'class="sel" aria-pressed="true"' : ""}><i>${"ABCD"[j]}</i><span>${fmt(q.o[k])}<small hidden>${k ? fmt(q.e[k]) : ""}</small></span></button>`).join("")}</div></article>
  ${foot(full && R.i, last ? "Entregar" : full && a == null ? "Pular" : "Próxima", !full && a == null)}${full ? `<div class="map">${R.qs.map((_, j) => `<button data-j="${j}" class="${R.ans[j] != null ? "f" : ""}" ${j === R.i ? 'aria-current="true"' : ""} aria-label="Questão ${j + 1}">${j + 1}</button>`).join("")}</div>${isEx(R) ? `<p class="note">As questões 41 a 50 são dois atendimentos em árvore de decisão.</p>` : ""}` : ""}</div>`, c.id, true);
  const show = k => { const ok = k === 0; $$(".ops button").forEach(o => { o.disabled = true; o.querySelector("small").hidden = o.dataset.k === "0" || !o.querySelector("small").textContent; if (o.dataset.k === "0") o.classList.add("r"); else if (+o.dataset.k === k) o.classList.add("w"); }); let cb = 0; for (let j = R.i; j >= 0 && R.ans[j] === 0; j--) cb++; tell(ok, q.x, cb); };
  if (!full && a != null) show(a);
  $$(".ops button").forEach(b => b.onclick = () => { const k = +b.dataset.k; R.ans[R.i] = k; if (!full) score(ref, k === 0); save(); if (full) { $$(".ops button").forEach(o => { o.classList.toggle("sel", o === b); o.setAttribute("aria-pressed", o === b); }); $("#nx").textContent = last ? "Entregar" : "Próxima"; const m = $(`[data-j="${R.i}"]`); if (m) m.classList.add("f"); } else show(k); });
  $("#pv").onclick = () => { R.i--; save(); question(); };
  $("#nx").onclick = () => { if (R.i === R.qs.length - 1 && isEx(R) || last) { const miss = R.qs.filter((_, j) => R.ans[j] == null).length; if (full && miss && !R.warn) { R.warn = 1; $("#fb").innerHTML = `<div>Você deixou ${miss} em branco. ${isEx(R) ? "Depois de entrar nos atendimentos não dá para voltar." : ""} Toque de novo para seguir assim mesmo.</div>`; $("#ft").className = "foot w"; return; } if (last) return finish(); } R.i++; save(); question(); };
  $$("[data-j]").forEach(b => b.onclick = () => { R.i = +b.dataset.j; save(); question(); });
  if (full) clock();
}
function clock() { clearInterval(tick); const f = () => { const e = $("#clk"), R = S.run; if (!e || !R) return clearInterval(tick); const s = Math.max(0, 9000 - Math.floor((Date.now() - R.t0) / 1000)); e.textContent = `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; if (!s) { clearInterval(tick); finish(); } }; f(); if (S.run) tick = setInterval(f, 1000); }

// ---------- árvore de decisão ----------
const mood = p => p == null ? "" : p >= 5 ? "ok" : p >= 3 ? "" : "sad";
function talk(t, k, path, extra) {
  const s = t.s[k], prev = k ? t.s[k - 1].o[path[k - 1]][1] : null, bad = prev != null && prev < 3, says = bad ? s.b : s.c;
  return `<div class="cl">${who(t.n, 92, t.age, mood(prev))}<div><b>${esc(t.n)}, ${t.age} anos</b><small>${esc(t.who)}</small><small>Objetivo: ${esc(t.goal)}</small></div></div>
  ${k ? `<p class="said">Você disse: ${esc(t.s[k - 1].o[path[k - 1]][0])}</p>` : ""}<p class="say up">${esc(says)}</p><p class="kind">O que você responde?</p><div class="ops">${shuf([0, 1, 2, 3]).map(j => `<button data-k="${j}"><span>${esc(s.o[j][0])}<small hidden></small></span></button>`).join("")}</div>`;
}
function examTree() {
  const R = S.run, j = R.i - R.qs.length, t = TREE[SIMS[R.ex].t[Math.floor(j / 5)]], k = j % 5, base = R.i - k, path = [0, 1, 2, 3, 4].map(x => R.ans[base + x]), last = j === 9;
  paint(`<div class="st"><div class="top2"><div class="bar2"><a href="#simulado" aria-label="Sair">${IC.x}</a><span class="bar"><i style="width:${(R.i + 1) / 50 * 100}%"></i></span></div><p class="sub"><span>Questão ${R.i + 1} de 50, atendimento ${Math.floor(j / 5) + 1}</span><b id="clk"></b></p></div><article>${talk(t, k, path)}</article>${foot(0, last ? "Entregar" : "Responder", true)}</div>`, R.c, true);
  $$(".ops button").forEach(b => b.onclick = () => { R.ans[R.i] = +b.dataset.k; $$(".ops button").forEach(o => o.classList.toggle("sel", o === b)); $("#nx").disabled = false; });
  $("#nx").onclick = () => { if (R.ans[R.i] == null) return; if (last) return finish(); R.i++; save(); question(); };
  clock();
}
let tv = null;
function treeList() {
  S.cert = "cpa"; const h = heldT(), free = TREES.filter(t => !h.has(t.id));
  paint(`<a class="bk" href="#inicio">${IC.back} Início</a><header class="lh">${spot("talk")}<h1>Atender clientes</h1><p>Árvores de decisão no formato da prova: cinco falas, quatro respostas, e a conversa muda conforme o que você diz.</p></header>
  <section class="stack">${free.map(t => { const b = S.tr[t.id]; return `<a class="cl card" href="#a-${t.id}">${who(t.n, 76, t.age, b == null ? "" : b > 19 ? "ok" : "sad")}<div><b>${esc(t.n)}, ${t.age} anos</b><small>${esc(t.goal)}</small><small>${b == null ? "Ainda não atendido" : `Melhor resultado: ${b} de 25`}</small></div>${IC.go}</a>`; }).join("")}</section>
  <p class="note">${TREES.length - free.length ? `Outros ${TREES.length - free.length} atendimentos estão guardados para os simulados inéditos e aparecem aqui depois que você fizer cada um.` : "Todos os atendimentos estão liberados."}</p>`, "cpa");
}
function treePlay(id) { if (heldT().has(id)) return go("arvores"); tv = { id, k: 0, path: [], ans: false }; treeStep(); }
function treeStep() {
  const t = TREE[tv.id], k = tv.k, sum = tv.path.reduce((a, o, i) => a + t.s[i].o[o][1], 0);
  paint(`<div class="st"><div class="top2"><div class="bar2"><a href="#arvores" aria-label="Sair">${IC.x}</a><span class="bar"><i style="width:${(k + 1) / 5 * 100}%"></i></span></div><p class="sub"><span>Fala ${k + 1} de 5</span><span>${sum} pontos</span></p></div><article>${talk(t, k, tv.path)}</article>${foot(0, k === 4 ? "Ver o desfecho" : "Continuar", true)}</div>`, "cpa", true);
  $$(".ops button").forEach(b => b.onclick = () => { const o = t.s[k].o, me = +b.dataset.k, p = o[me][1]; tv.path[k] = me; $$(".ops button").forEach(x => { x.disabled = true; const y = o[+x.dataset.k], m = x.querySelector("small"); m.hidden = false; m.textContent = `${pl(y[1], "ponto", "pontos")}. ${y[2]}`; if (y[1] === 5) x.classList.add("r"); else if (x === b) x.classList.add(p === 3 ? "mid" : "w"); });
    $(".cl .face").outerHTML = who(t.n, 92, t.age, mood(p)); tell(p >= 3, o[me][2]); $("#fb b").textContent = p === 5 ? "Melhor resposta" : p === 3 ? "Boa, mas dava para ir além" : p === 1 ? "Resposta fraca" : "Resposta incorreta"; });
  $("#nx").onclick = () => { if (k < 4) { tv.k++; treeStep(); } else treeEnd(); };
}
function treeEnd() {
  const t = TREE[tv.id], sum = tv.path.reduce((a, o, i) => a + t.s[i].o[o][1], 0), e = sum >= 20 ? 0 : sum >= 11 ? 1 : 2; S.tr[t.id] = Math.max(S.tr[t.id] || 0, sum); did("weak"); gain(5 + sum);
  t.s.forEach((s, i) => { const m = S.m[s.l] || [.5, 0]; S.m[s.l] = [+(m[0] * .8 + t.s[i].o[tv.path[i]][1] / 5 * .2).toFixed(3), m[1] + 1]; }); save();
  paint(`<section class="res">${e ? "" : conf()}<div class="mst"><div class="disc">${clientS(t.n, t.age, ["ok", "", "sad"][e])}</div></div><strong class="big">${sum} de 25</strong><h1>${["Atendimento excelente", "Atendimento razoável", "O cliente saiu mal atendido"][e]}</h1><p>${esc(t.end[e])}</p><div class="row"><button class="btn" id="again">Atender de novo</button><a class="btn sec" href="#arvores">Outros clientes</a></div></section>
  <section class="pan"><h2>A conversa, fala por fala</h2>${t.s.map((s, i) => { const o = s.o[tv.path[i]], b = s.o.find(x => x[1] === 5); return `<div class="rev"><b>${esc(s.c)}</b><p>Você: ${esc(o[0])}</p><p>${pl(o[1], "ponto", "pontos")}. ${esc(o[2])}</p>${o[1] < 5 ? `<p><b>Melhor:</b> ${esc(b[0])}</p>` : ""}<a href="#l-${s.l}">${esc(LES[s.l].title)}</a></div>`; }).join("")}</section>`, "cpa");
  $("#again").onclick = () => treePlay(t.id);
}

// ---------- resultado ----------
function finish() {
  clearInterval(tick);
  const R = S.run, c = CERTS.find(x => x.id === R.c), n = total(R), by = {}, bad = [], ls = {}; let ok = 0, tp = 0;
  const add = (les, g) => { const t = themeOf(les)[0]; by[t] = by[t] || [0, 0]; by[t][1]++; ls[les] = ls[les] || [0, 0]; ls[les][1]++; if (g) { ok++; by[t][0]++; ls[les][0]++; } };
  R.qs.forEach(([ref], i) => { const q = Q(ref), g = R.ans[i] === 0; add(q.les, g); if (R.kind === "f") score(ref, g); if (!g) bad.push([ref, R.ans[i]]); });
  if (isEx(R)) for (let j = 0; j < 10; j++) { const t = TREE[SIMS[R.ex].t[Math.floor(j / 5)]], s = t.s[j % 5], a = R.ans[R.qs.length + j], p = a == null ? 0 : s.o[a][1]; tp += p; add(s.l, p === 5); if (p < 5) bad.push([t, j % 5, a]); }
  const p = ok / n, pass = R.kind === "f" ? ok >= c.ok : p >= PASS;
  let first = false;
  if (R.kind === "l") { first = !passed(R.les) && pass; setL(R.les, { best: Math.max(L(R.les).best || 0, p) }); if (pass) did("les"); LES[R.les].k.forEach((_, i) => { const k = R.les + "." + i; if (!S.cards[k]) S.cards[k] = { d: today(), b: 0 }; }); }
  else if (R.kind === "d") S.diag.cpa = { d: today(), ok, n }; else if (R.kind === "r" || R.kind === "e") did("weak");
  else { S.sims.push({ c: c.id, full: R.kind === "f", ok, n, d: today(), ex: R.ex, by, tp: isEx(R) ? tp : undefined }); S.sims = S.sims.slice(-60); if (R.kind === "f") did("sim"); if (isEx(R)) S.ex[R.ex] = [ok, today()]; }
  const min = Math.max(1, Math.round((Date.now() - R.t0) / 6e4)); S.run = null; gain(ok * 2 + (first ? 20 : 0));
  const nx = nextOf(c), F = R.kind === "f", D = R.kind === "d", wk = Object.entries(ls).filter(([, v]) => v[0] / v[1] < .7).sort((a, b) => (b[1][1] - b[1][0]) * themeOf(b[0])[1] - (a[1][1] - a[1][0]) * themeOf(a[0])[1]).slice(0, 4);
  paint(`<section class="res">${pass ? conf() : ""}<div class="mst">${disc(c, pass ? "ok" : "hm")}</div><strong class="big">${ok} de ${n}</strong><h1>${D ? "Diagnóstico pronto" : pass ? (F ? "Você passaria neste simulado" : "Muito bem!") : "Ainda não foi dessa vez"}</h1><p>${F ? `A ${c.name} pede ${c.ok} acertos. Você levou ${min} min. ${isEx(R) ? `Nas árvores, fez ${tp} de 50 pontos; aqui só a melhor resposta conta como acerto.` : ""}` : D ? "É um retrato rápido, não uma nota. Seu plano já usa estes pontos." : `${R.les && R.kind === "l" ? `O mínimo é ${Math.ceil(PASS * n)} de ${n}. ` : ""}${pass ? (bad.length ? "Os erros abaixo valem uma leitura." : "Você acertou tudo.") : "Leia as explicações e tente de novo com outras questões."}`}</p>
  <div class="row"><button class="btn" id="again">${D ? "Ver meu plano" : F ? "Ver os simulados" : pass && R.kind === "l" && nx ? "Próxima lição" : "Continuar treinando"}</button>${bad.some(b => typeof b[0] === "string") && !D ? `<button class="btn sec" id="fix">Refazer os erros</button>` : ""}<a class="btn sec" href="#${R.les ? "trilha" : "inicio"}">${R.les ? "Trilha" : "Início"}</a></div></section>
  ${R.les ? "" : `<section class="pan"><h2>Acertos por tema</h2>${c.themes.filter(t => by[t[0]]).map(t => { const v = by[t[0]]; return `<div class="th"><span>${t[0]}</span><small>${v[0]} de ${v[1]}, ${pc(v[0] / v[1])}</small>${bar(v[0] / v[1])}</div>`; }).join("")}</section>
  ${wk.length ? `<section class="pan"><h2>Estude isto primeiro</h2>${wk.map(([id, v]) => `<a class="go" href="#l-${id}"><span>${esc(LES[id].title)}</span><b>${v[0]}/${v[1]}</b></a>`).join("")}<p class="note">Ordenado pelo peso do tema e pelo número de erros.</p></section>` : ""}`}
  ${bad.length ? `<section class="pan"><h2>O que revisar</h2>${bad.map(([r, a, b]) => { if (typeof r !== "string") { const s = r.s[a], o = b == null ? null : s.o[b], m = s.o.find(x => x[1] === 5); return `<div class="rev"><b>${esc(r.n)}: ${esc(s.c)}</b><p>${o ? `Você: ${esc(o[0])} <b>${pl(o[1], "ponto", "pontos")}.</b> ${esc(o[2])}` : "Você não respondeu."}</p><p><b>Melhor:</b> ${esc(m[0])} ${esc(m[2])}</p></div>`; } const q = Q(r); return `<div class="rev"><b>${fmt(q.q)}</b><p>${a == null ? "Você deixou em branco." : `Você marcou: ${fmt(q.o[a])}. ${fmt(q.e[a])}`}</p><p><b>Certa:</b> ${fmt(q.o[0])}. ${fmt(q.x)}</p><details><summary>Por que as outras estão erradas</summary>${[1, 2, 3].filter(k => k !== a && q.e[k]).map(k => `<p>${fmt(q.o[k])}: ${fmt(q.e[k])}</p>`).join("")}</details><a href="#l-${q.les}">${esc(LES[q.les].title)}</a></div>`; }).join("")}</section>` : ""}`, c.id);
  if ($("#fix")) $("#fix").onclick = () => run("e", shuf(bad.map(b => b[0]).filter(x => typeof x === "string")).slice(0, 15));
  $("#again").onclick = () => { if (D) go("inicio"); else if (F) go("simulado"); else if (R.kind === "l") { if (pass && nx) go((L(nx).story ? "p-" : "s-") + nx); else go("p-" + R.les), route(); } else if (R.kind === "r") { drill(R.les); } else go("simulado"); };
}
function sims() {
  const c = cur(), cpa = c.id === "cpa", wr = Object.keys(S.wrong).filter(r => certOf(Q(r).les) === c), R = S.run && /[fqe]/.test(S.run.kind) ? S.run : null, hist = S.sims.filter(s => s.c === c.id && s.full).slice(-8), rc = R && CERTS.find(x => x.id === R.c), fr = freeEx();
  paint(`${pickCert()}<header class="hd">${face(c, 84, "hm")}<div><h1>Simulados da ${c.name}</h1><p>${cpa ? "Cinco provas fixas, sem questão repetida entre elas." : "Provas com o banco atual, que ainda é pequeno."}</p></div></header>
  ${R ? `<section class="pan on"><h2>Você tem uma prova aberta</h2><p>${rc.name}, questão ${R.i + 1} de ${total(R)}.${R.kind === "f" ? " O relógio continua correndo." : ""}</p><div class="row"><a class="btn" href="#prova">Continuar</a><button class="btn sec" id="drop">Descartar</button></div></section>` : ""}
  ${cpa ? `<section class="pan"><h2>Completos e inéditos</h2><p>40 questões e 2 atendimentos em árvore, na proporção oficial. As questões ficam trancadas até você fazer a prova.</p><div class="exs">${SIMS.map((_, k) => { const d = examDone(k); return `<button data-ex="${k}" class="${d ? "f" : ""}"><b>${k + 1}</b><small>${d ? `${d[0]} de 50` : "Inédito"}</small></button>`; }).join("")}</div>${fr.length ? "" : `<p>Você fez todos. Novas tentativas repetem questões, então a nota tende a subir pela memória.</p>`}<p id="exm" role="status"></p></section>` : `<section class="pan"><h2>Completo</h2><p>${c.n} questões com o peso oficial de cada tema, relógio de 2h30 e correção só no fim. Passa com ${c.ok}. As questões se repetem entre tentativas.</p><button class="btn" id="sf">Começar o completo</button></section>`}
  <section class="two"><div class="pan"><h2>Rápido</h2><p>10 questões do treino, com explicação na hora.</p><button class="btn sec" id="sq">Começar</button></div>
  <div class="pan"><h2>Só o que errei</h2><p>${wr.length ? `${pl(wr.length, "questão espera", "questões esperam")} por você. Acertou, sai da lista.` : "Nenhum erro guardado."}</p><button class="btn sec" id="se" ${wr.length ? "" : "disabled"}>Treinar erros</button></div></section>
  ${hist.length ? `<section class="pan"><h2>Sua evolução</h2>${hist.map(s => `<div class="th"><span>${s.d.split("-").reverse().join("/")}${s.ex != null ? `, simulado ${s.ex + 1}` : ""}</span><small>${s.ok} de ${s.n}${s.ok >= c.ok ? ", passaria" : ""}</small>${bar(s.ok / s.n)}</div>`).join("")}</section>` : ""}
  ${cpa ? `<a class="tool wide" href="#arvores">${spot("talk")}<b>Treinar árvores de decisão</b></a>` : ""}`);
  bindCert(); let ask = null;
  $$("[data-ex]").forEach(b => b.onclick = () => { const k = +b.dataset.ex; if ((examDone(k) || R) && ask !== k) { ask = k; $("#exm").textContent = R ? "Há uma prova aberta, e ela será descartada. Toque de novo para começar esta." : "Você já fez este simulado. Toque de novo para refazer com as mesmas questões."; return; } run("f", shuf(SIMS[k].q), { ex: k }); });
  if ($("#sf")) $("#sf").onclick = () => run("f", draw(c, true)); $("#sq").onclick = () => run("q", draw(c, false)); $("#se").onclick = () => run("e", shuf(wr).slice(0, 15));
  if (R) $("#drop").onclick = () => { S.run = null; save(); sims(); };
}

// ---------- revisão espaçada ----------
const STEP = [1, 2, 4, 8, 16, 32, 64];
function dueCards() { return CARDS.filter(k => S.cards[k.id] && S.cards[k.id].d <= today()); }
const seen1 = () => { did("cn"); if (S.did.cn >= 15) did("cards"); };
const know = (id, ok) => { const b = (S.cards[id] || { b: 0 }).b; S.cards[id] = ok ? { d: plus(STEP[Math.min(b, 6)]), b: b + 1 } : { d: today(), b: 0 }; };
function cards() {
  const dq = dueCards(), k = dq[0], c = k ? certOf(k.les) : cur(), nw = CARDS.filter(x => !S.cards[x.id] && certOf(x.les) === cur());
  if (!k) { did("cards"); const w = weak(cur()); paint(`${pickCert()}<section class="res"><div class="mst">${disc(cur(), "ok")}</div><h1>Revisão em dia</h1><p>Os cards entram aqui quando você faz uma prova, erra uma questão ou joga, e voltam em intervalos cada vez maiores.</p><button class="btn" id="add" ${nw.length ? "" : "disabled"}>${nw.length ? "Adiantar 8 cards da " + cur().name : "Você já abriu todos"}</button></section>${w.length ? `<section class="pan"><h2>Pontos fracos</h2>${w.slice(0, 5).map(id => `<a class="go" href="#r-${id}"><span>${esc(LES[id].title)}</span><b>Treinar</b></a>`).join("")}</section>` : ""}`); bindCert(); $("#add").onclick = () => { shuf(nw).slice(0, 8).forEach(x => due(x.id)); save(); route(); }; return; }
  const b = (S.cards[k.id] || {}).b || 0, st = STEP[Math.min(b, 6)];
  paint(`<div class="ask"><h1>${pl(dq.length, "card", "cards")} para hoje</h1></div><section class="flash">${spot(k.les)}<p>${esc(LES[k.les].title)}</p><h2>${esc(k.f)}</h2><p id="ans" hidden>${esc(k.b)}</p></section><div class="row" id="act"><button class="btn" id="see">Mostrar resposta</button></div>`, c.id);
  $("#see").onclick = () => { $("#ans").hidden = false; $("#act").innerHTML = `<button class="btn sec" id="no">Não lembrei</button><button class="btn" id="yes">Lembrei, volta em ${pl(st, "dia", "dias")}</button>`; $("#yes").focus({ preventScroll: true });
    $("#yes").onclick = () => { know(k.id, true); gain(2); seen1(); cards(); tabs("cards"); }; $("#no").onclick = () => { S.cards[k.id] = { d: plus(1), b: 0 }; gain(1); seen1(); cards(); tabs("cards"); }; };
}
// ---------- jogos ----------
const GAMES = [["pares", "Ligue os pares", "Produto e característica", "box"], ["frase", "Complete a frase", "Escolha a palavra que falta", "talk"], ["raio", "Verdadeiro ou falso relâmpago", "60 segundos", "aim"], ["ordem", "Ponha em ordem", "Etapas e sequências", "doc"], ["caca", "Caça-palavras", "Ache o termo pela pista", "shield"]];
SPOT.box = SPOT.chain;
// grupos de conceitos: na CPA vêm do banco; nas outras, dos resumos das lições
const groups = c => c.id === "cpa" ? Object.keys(CON).map(g => CONLIST.filter(x => x.g === g)) : lessons(c).map(id => CARDS.filter(k => k.les === id && k.id.startsWith(id + ".")));
// prefere o que o aluno já estudou ou está fraco
const studied = les => L(les).story || S.m[les] ? 1 : 0;
const prefer = (a, les) => shuf(a).sort((x, y) => studied(les(y)) - studied(les(x)));
const pickSt = (a, les) => { const p = prefer(a, les), n = p.filter(x => studied(les(x))).length; return p[Math.floor(Math.random() * (n || p.length))]; };
function games() {
  const c = cur(), cpa = c.id === "cpa";
  paint(`${pickCert()}<header class="hd">${face(c, 84, "ok")}<div><h1>Jogos de fixação</h1><p>Valem pontos, e o que você errar vai para a revisão.</p></div></header>
  <section class="gms">${GAMES.map(([id, n, s, p]) => { const off = !cpa && !/pares|raio/.test(id); return `<a class="tool ${off ? "off" : ""}" ${off ? 'aria-disabled="true"' : `href="#j-${id}"`}>${spot(p)}<b>${n}</b><small>${off ? "Por enquanto só na CPA" : s}${S.gm[id] ? `. Recorde: ${S.gm[id]}` : ""}</small></a>`; }).join("")}${cpa ? `<a class="tool" href="#arvores">${spot("talk")}<b>Atender clientes</b><small>Árvores de decisão</small></a>` : ""}</section>`);
  bindCert();
}
const gtop = (t, p, r) => `<div class="top2"><div class="bar2"><a href="#jogos" aria-label="Sair">${IC.x}</a><span class="bar"><i id="gb" style="width:${p}%"></i></span></div><p class="sub"><span>${t}</span><span id="gs">${r}</span></p></div>`;
function gend(id, pts, max, xp, miss) {
  clearInterval(tick); const best = pts > (S.gm[id] || 0); if (best) S.gm[id] = pts; did("game"); gain(xp); const good = pts >= max * .7;
  paint(`<section class="res">${good ? conf() : ""}<div class="mst">${disc(cur(), good ? "ok" : "hm")}</div><strong class="big">${pts}${max < 900 ? " de " + max : ""}</strong><h1>${good ? "Mandou bem!" : "Vale jogar de novo"}</h1><p>Você ganhou ${xp} pontos.${best ? " É seu novo recorde." : ""}</p><div class="row"><button class="btn" id="again">Jogar de novo</button><a class="btn sec" href="#jogos">Outros jogos</a></div></section>
  ${miss.length ? `<section class="pan"><h2>Foi para a sua revisão</h2>${miss.map(([a, b, l]) => `<div class="rev"><b>${esc(a)}</b><p>${esc(b)}</p><a href="#l-${l}">${esc(LES[l].title)}</a></div>`).join("")}</section>` : ""}`);
  $("#again").onclick = () => play(id);
}
const lesCards = l => LES[l].k.slice(0, 1).forEach((_, i) => due(l + "." + i));
const play = id => ({ pares: gPairs, frase: gFill, raio: gFlash, ordem: gOrder, caca: gSoup })[id]();

function gPairs() {
  const c = cur(), used = []; let round = 0, hits = 0, miss = new Map();
  const go1 = () => {
    let g; do g = pickSt(groups(c).filter(x => x.length >= 4), x => x[0].les); while (used.includes(g[0].id) && used.length < 6); used.push(g[0].id);
    const it = shuf(g).slice(0, 4), R = shuf(it); let sel = null, left = 4;
    paint(`<div class="st">${gtop("Ligue os pares", round / 3 * 100, `Rodada ${round + 1} de 3`)}<article><div class="ask">${face(c, 64, "hm")}<h1>Toque no termo e na definição dele</h1></div><div class="pair"><div>${it.map(x => `<button data-a="${x.id}">${esc(x.f)}</button>`).join("")}</div><div>${R.map(x => `<button data-b="${x.id}">${esc(x.b)}</button>`).join("")}</div></div><p id="pm" class="note" role="status"></p></article></div>`, c.id, true);
    const hit = b => { if (!sel) { sel = b; b.classList.add("sel"); return; } if (sel === b || !!sel.dataset.a === !!b.dataset.a) { sel.classList.remove("sel"); sel = sel === b ? null : b; if (sel) b.classList.add("sel"); return; }
      const A = sel.dataset.a || b.dataset.a, B = sel.dataset.b || b.dataset.b, s = sel; s.classList.remove("sel"); sel = null;
      if (A === B) { [s, b].forEach(x => { x.classList.add("r"); x.disabled = true; }); if (!miss.has(A)) { hits++; know(A, true); } left--; if (!left) { round++; setTimeout(round < 3 ? go1 : () => gend("pares", hits, 12, 6 + hits, [...miss.values()]), 650); } }
      else { const x = it.find(z => z.id === A); miss.set(A, [x.f, x.b, x.les]); due(A); [s, b].forEach(x => { x.classList.add("w"); setTimeout(() => x.classList.remove("w"), 500); }); $("#pm").textContent = "Esse par não combina. Tente outro."; } };
    $$(".pair button").forEach(b => b.onclick = () => hit(b));
  }; go1();
}
function gFill() {
  const it = prefer(FILL, x => x[3]).slice(0, 16), q = shuf(it).slice(0, 8), miss = []; let i = 0, ok = 0;
  const step = () => { const [f, a, w, les, why] = q[i], [x, y] = f.split("___");
    paint(`<div class="st">${gtop("Complete a frase", i / 8 * 100, `${i + 1} de 8`)}<article><div class="ask">${face(cur(), 84, "hm")}</div><h1 class="fill">${esc(x)}<u id="gap">?</u>${esc(y)}</h1><div class="chip2">${shuf([a, ...w]).map(o => `<button>${esc(o)}</button>`).join("")}</div></article>${foot(0, i === 7 ? "Terminar" : "Próxima", true)}</div>`, "cpa", true); $("#pv").hidden = true;
    $$(".chip2 button").forEach(b => b.onclick = () => { const g = b.textContent === a; $$(".chip2 button").forEach(z => { z.disabled = true; if (z.textContent === a) z.classList.add("r"); }); $("#gap").textContent = a; if (g) ok++; else { b.classList.add("w"); miss.push([f.replace("___", a), why, les]); lesCards(les); } tell(g, why); });
    $("#nx").onclick = () => { if (++i < 8) step(); else gend("frase", ok, 8, 4 + ok * 2, miss); }; }; step();
}
function gFlash() {
  const c = cur(), G = groups(c).filter(g => g.length > 2), miss = []; let t = 60, ok = 0, no = 0, last = "";
  paint(`<div class="st">${gtop("Relâmpago", 100, "60 s")}<article><div class="ask">${face(c, 72, "hm")}<h1 id="ft1"></h1></div><p class="say up" id="ft2"></p><p id="fr" class="fr" role="status"></p></article><div class="foot"><nav><button class="btn no" data-v="0">Falso</button><button class="btn yes" data-v="1">Verdadeiro</button></nav></div></div>`, c.id, true);
  let cur1; const next = () => { let g, x; do { g = pickSt(G, z => z[0].les); x = shuf(g)[0]; } while (x.id === last); last = x.id; const v = Math.random() < .5, y = v ? x : shuf(g.filter(z => z !== x))[0]; cur1 = { x, v }; $("#ft1").textContent = x.f; $("#ft2").textContent = y.b; };
  $$("[data-v]").forEach(b => b.onclick = () => { const g = (b.dataset.v === "1") === cur1.v, x = cur1.x; if (g) { ok++; know(x.id, true); } else { no++; due(x.id); miss.push([x.f, x.b, x.les]); } $("#fr").textContent = g ? "Certo!" : `Não. ${x.f}: ${x.b}`; $("#fr").className = "fr " + (g ? "g" : "b"); next(); });
  next(); clearInterval(tick); tick = setInterval(() => { if (!$("#ft2")) return clearInterval(tick); t--; $("#gs").textContent = t + " s"; $("#gb").style.width = t / 60 * 100 + "%"; if (t <= 0) gend("raio", Math.max(0, ok - no), 999, Math.min(20, 4 + ok), miss); }, 1000);
}
function gOrder() {
  const q = shuf(prefer(ORDER, x => x[2]).slice(0, 7)).slice(0, 3), miss = []; let i = 0, ok = 0;
  const step = () => { const [t, s, les, why] = q[i]; let a; do a = shuf(s); while (a.join() === s.join()); let done = false;
    const draw1 = () => { $("#ord").innerHTML = a.map((x, k) => `<li class="${done ? (x === s[k] ? "r" : "w") : ""}"><span>${esc(x)}</span>${done ? "" : `<button data-k="${k}" data-d="-1" ${k ? "" : "disabled"} aria-label="Subir ${esc(x)}">${I('<path d="M6 15l6-6 6 6"/>')}</button><button data-k="${k}" data-d="1" ${k < a.length - 1 ? "" : "disabled"} aria-label="Descer ${esc(x)}">${I('<path d="M6 9l6 6 6-6"/>')}</button>`}</li>`).join(""); $$("#ord button").forEach(b => b.onclick = () => { const k = +b.dataset.k, d = +b.dataset.d; [a[k], a[k + d]] = [a[k + d], a[k]]; draw1(); const f = $(`#ord [data-k="${k + d}"][data-d="${d}"]`); if (f && !f.disabled) f.focus(); }); };
    paint(`<div class="st">${gtop("Ponha em ordem", i / 3 * 100, `${i + 1} de 3`)}<article><div class="ask">${face(cur(), 64, "hm")}<h1>${esc(t)}</h1></div><p>Use as setas. O primeiro fica em cima.</p><ol id="ord"></ol></article>${foot(0, "Conferir", false)}</div>`, "cpa", true); $("#pv").hidden = true; draw1();
    $("#nx").onclick = () => { if (!done) { done = true; const g = a.join() === s.join(); if (g) ok++; else { miss.push([t, s.join(" → "), les]); lesCards(les); } draw1(); tell(g, g ? why : `A ordem é: ${s.join(", ")}. ${why}`); $("#nx").textContent = i === 2 ? "Terminar" : "Próxima"; } else if (++i < 3) step(); else gend("ordem", ok, 3, 5 + ok * 4, miss); }; }; step();
}
function gSoup() {
  const N = 10, w = shuf(prefer(WORDS.filter(x => x[0].length <= N), x => x[2]).slice(0, 14)).slice(0, 5), D = [[0, 1], [1, 0], [1, 1]]; let g, pos;
  build: for (;;) { g = Array.from({ length: N }, () => Array(N).fill("")); pos = []; for (const [t] of [...w].sort((a, b) => b[0].length - a[0].length)) { let ok = false; for (let k = 0; k < 200 && !ok; k++) { const [dy, dx] = D[Math.floor(Math.random() * 3)], y = Math.floor(Math.random() * (N - dy * (t.length - 1))), x = Math.floor(Math.random() * (N - dx * (t.length - 1))); if ([...t].every((c, i) => !g[y + dy * i][x + dx * i] || g[y + dy * i][x + dx * i] === c)) { [...t].forEach((c, i) => g[y + dy * i][x + dx * i] = c); pos.push([t, y, x, dy, dx]); ok = true; } } if (!ok) continue build; } break; }
  const ab = "AAEEIOOURSTLNCDMP"; g = g.map(r => r.map(c => c || ab[Math.floor(Math.random() * ab.length)]));
  const found = new Set(), hint = new Set(); let start = null;
  paint(`<div class="st">${gtop("Caça-palavras", 0, "0 de 5")}<article><p>Toque na primeira e na última letra do termo, ou arraste.</p><div class="soup" id="soup">${g.map((r, y) => r.map((c, x) => `<button data-p="${y},${x}" aria-label="${c}, linha ${y + 1}, coluna ${x + 1}">${c}</button>`).join("")).join("")}</div><ul class="clue">${w.map(([t, h]) => `<li data-w="${t}"><span>${esc(h)}</span> <small>${t.length} letras</small></li>`).join("")}</ul><button class="btn sec" id="hint">Mostrar uma palavra</button></article></div>`, "cpa", true);
  const cell = (y, x) => $(`[data-p="${y},${x}"]`), mark = (p, cls) => [...p[0]].forEach((_, i) => cell(p[1] + p[3] * i, p[2] + p[4] * i).classList.add(cls));
  const got = p => { found.add(p[0]); mark(p, "r"); $(`[data-w="${p[0]}"]`).classList.add("r"); $(`[data-w="${p[0]}"]`).insertAdjacentHTML("afterbegin", `<b>${p[0]}</b> `); $("#gs").textContent = `${found.size} de 5`; $("#gb").style.width = found.size * 20 + "%"; if (found.size === 5) { const n = 5 - hint.size, miss = w.filter(x => hint.has(x[0])); miss.forEach(x => lesCards(x[2])); setTimeout(() => gend("caca", n, 5, 5 + n * 2, miss), 900); } };
  const tryIt = (a, b) => { const p = pos.find(([t, y, x, dy, dx]) => { const e = [y + dy * (t.length - 1), x + dx * (t.length - 1)].join(), s = [y, x].join(); return !found.has(t) && (a === s && b === e || a === e && b === s); }); if (p) got(p); else $$("#soup .no").forEach(x => x.classList.remove("no")); return !!p; };
  const S0 = $("#soup"), clr = () => { if (start) { cell(...start.split(",")).classList.remove("sel"); start = null; } };
  let down = null; S0.onpointerdown = e => { const b = e.target.closest("[data-p]"); down = b && b.dataset.p; };
  S0.onpointerup = e => { const el = document.elementFromPoint(e.clientX, e.clientY), b = el && el.closest("[data-p]"); if (b && down && b.dataset.p !== down) { clr(); tryIt(down, b.dataset.p); down = null; S0.dataset.drag = "1"; setTimeout(() => S0.dataset.drag = "", 50); } };
  S0.onclick = e => { const b = e.target.closest("[data-p]"); if (!b || S0.dataset.drag) return; const p = b.dataset.p; if (!start) { start = p; b.classList.add("sel"); } else if (start === p) clr(); else { const s = start; clr(); if (!tryIt(s, p)) { start = p; b.classList.add("sel"); } } };
  $("#hint").onclick = () => { const p = pos.find(p => !found.has(p[0])); if (p) { hint.add(p[0]); clr(); got(p); } };
}

// ---------- calculadora ----------
function calc() {
  paint(`<a class="bk" href="#inicio">${IC.back} Início</a><header class="lh">${spot("calc")}<h1>CDB ou LCI: quem paga mais?</h1></header><p>A conta que o cliente sempre pede, já com o IR de cada um.</p>
  <section class="pan form"><div><label for="v">Valor aplicado (R$)</label><input id="v" type="number" inputmode="decimal" min="1" value="10000"></div><div><label for="d">Prazo em dias corridos</label><input id="d" type="number" inputmode="numeric" min="30" value="400"></div><div><label for="r">Taxa DI ao ano (%)</label><input id="r" type="number" inputmode="decimal" step="0.05" value="12"></div><div><label for="b">CDB paga (% do DI)</label><input id="b" type="number" inputmode="decimal" value="110"></div><div><label for="i">LCI ou LCA paga (% do DI)</label><input id="i" type="number" inputmode="decimal" value="92"></div><div><label for="e">LCI ou LCA emitida</label><select id="e"><option value="0">até 31/12/2026, isenta</option><option value="5">a partir de 2027, 5% de IR</option></select></div></section>
  <section class="pan" id="o" role="status"></section><p class="note">Taxa DI de 12% é só exemplo: troque pela atual. A conta supõe DI constante e prazo a partir de 30 dias, sem IOF.</p>`);
  const f = () => { const [v, d, r, b, i, e] = ["v", "d", "r", "b", "i", "e"].map(x => parseFloat($("#" + x).value)), o = $("#o");
    if (![v, d, r, b, i].every(x => x > 0) || d < 30) { o.innerHTML = "<p>Preencha todos os campos com valores positivos e prazo de pelo menos 30 dias.</p>"; return; }
    const day = Math.pow(1 + r / 100, 1 / 252) - 1, du = d * 252 / 365, g = p => v * (Math.pow(1 + day * p / 100, du) - 1), ir = d <= 180 ? 22.5 : d <= 360 ? 20 : d <= 720 ? 17.5 : 15;
    const A = g(b) * (1 - ir / 100), B = g(i) * (1 - e / 100), m = Math.max(A, B), pct = x => x.toLocaleString("pt-BR") + "%", want = B / (1 - ir / 100) / v, eq = (Math.pow(1 + want, 1 / du) - 1) / day * 100;
    o.innerHTML = `<h2>${Math.abs(A - B) < .01 ? "Empate" : A > B ? "O CDB rende mais" : "A LCI ou LCA rende mais"}: ${money(Math.abs(A - B))} de diferença</h2><div class="th"><span>CDB, IR de ${pct(ir)}</span><small>${money(A)} líquidos</small>${bar(A / m)}</div><div class="th"><span>LCI ou LCA, ${e ? "IR de 5%" : "isenta"}</span><small>${money(B)} líquidos</small>${bar(B / m)}</div><p>Para empatar com essa LCI ou LCA, o CDB teria de pagar <b>${eq.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}% do DI</b>.</p>`; };
  $$(".form input,.form select").forEach(x => x.oninput = f); f();
}

// ---------- rotas ----------
function route() {
  clearInterval(tick); const h = location.hash.slice(1) || "inicio", m = h.match(/^([slprja])-(\w+)$/), V = { trilha: trail, simulado: sims, jogos: games, cards, calculadora: calc, mapa, arvores: treeList, diagnostico: diag };
  let on = "trilha";
  if (m && /[slpr]/.test(m[1]) && LES[m[2]]) ({ s: story, l: lesson, p: quiz, r: drill })[m[1]](m[2]);
  else if (m && m[1] === "j" && GAMES.some(g => g[0] === m[2])) { on = "jogos"; if (!/pares|raio/.test(m[2])) S.cert = "cpa"; play(m[2]); }
  else if (m && m[1] === "a" && TREE[m[2]]) { on = "jogos"; treePlay(m[2]); }
  else if (h === "prova" && S.run) { on = "simulado"; question(); }
  else { on = V[h] ? h : h === "prova" ? "simulado" : "inicio"; (V[h] || (h === "prova" ? sims : home))(); }
  tabs(on); head();
}
addEventListener("hashchange", route); route();
if ("serviceWorker" in navigator && location.hostname.endsWith("github.io")) navigator.serviceWorker.register("sw.js").catch(() => {});
}
