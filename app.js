// Escola Talentos: motor do app. Estado no aparelho (localStorage), telas por #hash.
"use strict";
{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], app = $("#app");
const KEY = "talentos.v1", PASS = .7, DAY = 864e5;
const CERTS = [
  { id: "cpa", name: "CPA", full: "Certificado Profissional Anbima", m: "jose", mn: "José", n: 50, ok: 35, fee: "R$ 225", pre: "Sem pré-requisito", what: "Porta de entrada: atendimento e suporte comercial.",
    themes: [["Sistema financeiro", 20, 10, ["a1", "a2"]], ["Produtos", 40, 20, ["b1", "b2", "b3", "b4"]], ["Relacionamento com o cliente", 30, 15, ["c1", "c2", "c3"]], ["Inovação", 10, 5, ["d1"]]] },
  { id: "r", name: "C‑Pro R", full: "Relacionamento", m: "lidia", mn: "Lídia", n: 45, ok: 32, fee: "R$ 500", pre: "Exige a CPA", what: "Para quem recomenda investimentos a clientes.",
    themes: [["Prospecção e relacionamento", 20, 9, ["e1", "e2"]], ["Análise do cliente", 20, 9, ["f1", "f2"]], ["Indicação de investimentos", 40, 18, ["g1", "g2", "g3"]], ["Portfólio e monitoramento", 20, 9, ["h1", "h2"]]] },
  { id: "i", name: "C‑Pro I", full: "Investimentos", m: "salomao", mn: "Salomão", n: 40, ok: 28, fee: "R$ 500", pre: "Exige a CPA", what: "A mais técnica: produtos, previdência e risco.",
    themes: [["Produtos de investimento", 40, 16, ["i1", "i2", "i3"]], ["Alternativos e exterior", 15, 6, ["j1"]], ["Previdência complementar", 25, 10, ["l1", "l2"]], ["Risco e carteiras", 20, 8, ["n1", "n2"]]] }
];
const lessons = c => c.themes.flatMap(t => t[3]), ALL = CERTS.flatMap(lessons);
const certOf = id => CERTS.find(c => lessons(c).includes(id)), themeOf = id => certOf(id).themes.find(t => t[3].includes(id));
const CARDS = ALL.flatMap(id => LES[id].k.map((k, i) => ({ id: id + "." + i, les: id, f: k[0], b: k[1] })));

// ---------- estado ----------
const fresh = () => ({ v: 1, xp: 0, days: {}, les: {}, cards: {}, wrong: {}, sims: [], run: null, cert: "cpa", date: {} });
let S = fresh();
try { const r = JSON.parse(localStorage.getItem(KEY)); if (r && r.v === 1) S = Object.assign(fresh(), r); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const dk = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const today = () => dk(new Date()), plus = n => { const d = new Date(); d.setDate(d.getDate() + n); return dk(d); };
function gain(n) { S.xp += n; S.days[today()] = (S.days[today()] || 0) + n; save(); head(); }
function streak() { let i = S.days[today()] ? 0 : -1, c = 0; while (S.days[plus(i)]) { c++; i--; } return c; }
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const L = id => S.les[id] || {}, setL = (id, o) => { S.les[id] = Object.assign({}, L(id), o); save(); };
const passed = id => (L(id).best || 0) >= PASS;
const prog = c => { const a = lessons(c); return a.reduce((t, id) => t + (L(id).story ? .5 : 0) + (passed(id) ? .5 : 0), 0) / a.length; };
const stage = c => { const p = prog(c); return p >= 1 ? 3 : p >= .6 ? 2 : p >= .2 ? 1 : 0; };
const nextOf = c => lessons(c).find(id => !passed(id));
const cur = () => CERTS.find(c => c.id === S.cert) || CERTS[0];
const pc = x => Math.round(x * 100) + "%";
const money = n => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const Q = ref => { const [id, i] = ref.split("."); return LES[id].q[+i]; };
const I = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC = { home: I('<path d="M3 11l9-7 9 7v9H4z"/>'), path: I('<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7"/>'), sim: I('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>'), cards: I('<rect x="3" y="7" width="14" height="14" rx="2"/><path d="M7 3h14v14"/>'), calc: I('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 12h.01M15 12h.01M9 16h.01M15 16h.01"/>'), x: I('<path d="M6 6l12 12M18 6L6 18"/>'), back: I('<path d="M15 5l-7 7 7 7"/>'), ok: I('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  fire: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#ff8a1f" d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-2 2-5 1-9z"/><path fill="#ffd23e" d="M12 12c2 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5z"/></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#ffc42e" stroke="#d99a00" stroke-width="1.4" stroke-linejoin="round" d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.2-5.9 3.2 1.2-6.5L2.500 9.400l6.600-.9z"/></svg>' };
// desenho de cada lição na trilha
const PIC = { bank: '<path d="M3 9l9-6 9 6zM5 9v9M10 9v9M14 9v9M19 9v9M3 20h18"/>', pct: '<path d="M19 5L5 19"/><circle cx="7" cy="7" r="3"/><circle cx="17" cy="17" r="3"/>', doc: '<path d="M6 3h9l4 4v14H6zM9 12h7M9 16h7M9 8h3"/>', chart: '<path d="M4 20V4M4 20h16M7 15l4-5 3 3 5-7"/>', umb: '<path d="M3 12a9 9 0 0 1 18 0zM12 12v6a2.500 2.500 0 0 1-5 0M12 3V2"/>', card: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h4"/>', home: '<path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/>', aim: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>', shield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5"/>', bulb: '<path d="M9 18h6M10 21h4M8 15a7 7 0 1 1 8 0v0H8z"/>', head: '<path d="M8 21v-4H6a2 2 0 0 1-2-2v-2l-1-1 2-4a7 7 0 1 1 11 6v7M10 8.500c0-2 4-2 4 .5 0 1.500-2 1.500-2 3"/>', chat: '<path d="M4 4h16v12H10l-5 4v-4H4zM8 9h8M8 12h5"/>', look: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', pie: '<path d="M11 4a8.500 8.500 0 1 0 9 9h-9z"/><path d="M15 3a7 7 0 0 1 6 6h-6z"/>', box: '<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9"/>', turn: '<path d="M20 11a8 8 0 0 0-14-4L3 10M3 4v6h6M4 13a8 8 0 0 0 14 4l3-3M21 20v-6h-6"/>', wave: '<path d="M2 12h4l3-8 5 16 3-8h5"/>', layer: '<path d="M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>', curve: '<path d="M4 4v16h16M7 17c1-8 5-10 12-11"/>', bars: '<path d="M6 3v4M6 15v5M12 5v3M12 17v3M18 3v2M18 12v5"/><rect x="4" y="7" width="4" height="8"/><rect x="10" y="8" width="4" height="9"/><rect x="16" y="5" width="4" height="7"/>', city: '<path d="M4 21V5l8-2v18M12 9h8v12M3 21h18M7.500 8h1M7.500 12h1M7.500 16h1M16 13h.5M16 17h.5"/>', cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M8 15h3"/>', dial: '<path d="M4 18a9 9 0 1 1 16 0M12 14l4-5"/><circle cx="12" cy="14" r="1.500"/>' };
const PICS = { a1: "bank", a2: "pct", b1: "doc", b2: "chart", b3: "umb", b4: "card", c1: "home", c2: "aim", c3: "shield", d1: "bulb", e1: "head", e2: "chat", f1: "look", f2: "user", g1: "pie", g2: "box", g3: "umb", h1: "turn", h2: "wave", i1: "layer", i2: "curve", i3: "bars", j1: "city", l1: "umb", l2: "cal", n1: "curve", n2: "dial" };
const disc = c => `<div class="disc">${mArt(c.m, stage(c))}</div>`, GOAL = 40;
const face = (c, z) => `<span class="face" style="width:${z}px;height:${z}px">${mArt(c.m, stage(c), true)}</span>`;
const bar = p => `<span class="bar"><i style="width:${pc(p)}"></i></span>`;
const go = h => { if (location.hash === "#" + h) route(); else location.hash = h; };

function head() { const n = streak(); $("#stats").innerHTML = `<span role="img" aria-label="${n} ${n === 1 ? "dia seguido" : "dias seguidos"}">${IC.fire}${n}</span><span role="img" aria-label="${S.xp} pontos">${IC.star}${S.xp}</span>`; }
function tabs(on) {
  const due = dueCards().length;
  $("#tabs").innerHTML = [["inicio", "Início", IC.home], ["trilha", "Trilha", IC.path], ["simulado", "Simulado", IC.sim], ["cards", "Cards", IC.cards], ["calculadora", "Contas", IC.calc]]
    .map(([h, n, i]) => `<a href="#${h}" ${on === h ? 'aria-current="page"' : ""}>${i}<span>${n}</span>${h === "cards" && due ? `<em>${due}</em>` : ""}</a>`).join("");
}
function paint(html, c, full) { document.body.dataset.c = c || cur().id; document.body.classList.toggle("full", !!full); app.innerHTML = html; scrollTo(0, 0); }
const pickCert = () => `<div class="seg" role="group" aria-label="Certificação">${CERTS.map(c => `<button data-cert="${c.id}" aria-pressed="${c === cur()}">${c.name}</button>`).join("")}</div>`;
function bindCert() { $$("[data-cert]").forEach(b => b.onclick = () => { S.cert = b.dataset.cert; save(); route(); }); }

// ---------- início ----------
function home() {
  const c = cur(), id = nextOf(c), l = id && LES[id], h = new Date().getHours(), left = lessons(c).filter(x => !passed(x)).length, d = S.date[c.id];
  let plan = "Escolha a data da prova e eu calculo o ritmo.";
  if (d) { const [y, m, dd] = d.split("-").map(Number), n = Math.round((new Date(y, m - 1, dd) - new Date(new Date().setHours(0, 0, 0, 0))) / DAY);
    plan = n < 0 ? "Essa data já passou. Marque a próxima." : n === 0 ? "A prova é hoje. Confie no que estudou." : left ? `Faltam <b>${n} ${n === 1 ? "dia" : "dias"}</b> e ${left} ${left === 1 ? "lição" : "lições"}: ${n >= left ? `uma lição a cada ${Math.max(1, Math.floor(n / left))} ${Math.floor(n / left) > 1 ? "dias" : "dia"}` : `cerca de ${Math.ceil(left / n)} lições por dia`}.` : `Faltam <b>${n} ${n === 1 ? "dia" : "dias"}</b>. Trilha completa: agora é simulado e cards.`; }
  const lastSim = S.sims.filter(s => s.c === c.id && s.full).slice(-1)[0], wr = Object.keys(S.wrong).filter(r => certOf(r.split(".")[0]) === c).length;
  const xp = S.days[today()] || 0, gp = Math.min(1, xp / GOAL), wd = (new Date().getDay() + 6) % 7, on = !!(l && S.at && S.at.id === id && S.at.i), CIR = 2 * Math.PI * 38;
  paint(`${pickCert()}
  <section class="hero"><div><p>${h < 5 ? "Boa madrugada" : h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite"}! ${c.mn} te espera na ${c.name}.</p>
    <h1>${l ? esc(l.title) : "Trilha da " + c.name + " completa"}</h1><p>${l ? esc(l.sub) : "Faça o simulado inteiro para medir se está pronto."}</p></div>${disc(c)}
    <a class="btn" href="#${l ? (L(id).story ? "p-" : "s-") + id : "simulado"}">${l ? (L(id).story ? "Fazer a prova da lição" : on ? "Continuar de onde parei" : "Começar a lição") : "Ir para o simulado"}</a></section>
  <section class="two"><div class="goal"><svg class="ring" viewBox="0 0 90 90" role="img" aria-label="${xp} de ${GOAL} pontos hoje"><circle cx="45" cy="45" r="38"/>${xp ? `<circle class="p" cx="45" cy="45" r="38" stroke-dasharray="${gp * CIR} ${CIR}"/>` : ""}<text x="45" y="52">${xp}</text></svg><h2>${gp >= 1 ? "Meta de hoje batida!" : "Meta de hoje"}</h2><p>${gp >= 1 ? "O resto do dia é bônus." : `Faltam ${GOAL - xp} pontos. Uma lição com a prova já resolve.`}</p></div>
  <div class="week" role="img" aria-label="Dias estudados nesta semana">${["S", "T", "Q", "Q", "S", "S", "D"].map((x, k) => { const y = S.days[plus(k - wd)]; return `<span class="${y ? "on" : ""} ${k === wd ? "now" : ""}"><i>${y ? IC.ok : ""}</i>${x}</span>`; }).join("")}</div></section>
  <section class="pan"><h2>O que cai na ${c.name}</h2>
    ${c.themes.map(t => { const p = t[3].reduce((a, x) => a + (L(x).story ? .5 : 0) + (passed(x) ? .5 : 0), 0) / t[3].length; return `<div class="th"><span>${t[0]}</span><small>${t[1]}% da prova</small>${bar(p)}</div>`; }).join("")}
    <p class="note">${c.n} questões, ${c.ok} acertos para passar, 2h30, ${c.fee}. ${c.pre}.</p></section>
  <section class="two"><div class="pan"><h2>Data da prova</h2><label for="exam">Quando você pretende fazer?</label><input type="date" id="exam" value="${esc(d || "")}"><p>${plan}</p></div>
  <div class="pan"><h2>Para treinar hoje</h2><a class="go" href="#cards"><span>Cards para revisar</span><b>${dueCards().length}</b></a><a class="go" href="#simulado"><span>Questões que você errou</span><b>${wr}</b></a><a class="go" href="#simulado"><span>Último simulado completo</span><b>${lastSim ? lastSim.ok + "/" + lastSim.n : "nenhum"}</b></a></div></section>
  <details class="pan"><summary>Guardar ou recuperar meu progresso</summary><p>O progresso fica só neste aparelho. Copie o código abaixo para levar a outro, ou cole um código salvo e toque em recuperar.</p><label for="bk">Código do progresso</label><textarea id="bk" rows="3"></textarea><div class="row"><button class="btn sec" id="bkc">Copiar</button><button class="btn sec" id="bkr">Recuperar</button></div><p id="bkm" role="status"></p></details>
  <p class="note">Material de estudo próprio, sem vínculo com a Anbima. Regras conferidas em 27/12/2026. Antes da prova, confira o edital e o programa em vigor no site da Anbima.</p>`);
  bindCert();
  $("#exam").onchange = e => { S.date[c.id] = e.target.value; save(); home(); };
  $("#bk").value = JSON.stringify(S);
  $("#bkc").onclick = async () => { try { await navigator.clipboard.writeText(JSON.stringify(S)); $("#bkm").textContent = "Código copiado."; } catch (e) { $("#bk").select(); $("#bkm").textContent = "Selecionei o código. Copie pelo menu do aparelho."; } };
  $("#bkr").onclick = () => { try { const r = JSON.parse($("#bk").value); if (!r || r.v !== 1 || typeof r.les !== "object" || typeof r.xp !== "number") throw 0; S = Object.assign(fresh(), r); save(); route(); } catch (e) { $("#bkm").textContent = "Esse código não parece válido. Cole o texto inteiro."; } };
}

// ---------- trilha ----------
function trail() {
  const c = cur(), nx = nextOf(c), H = 112, off = [0, 1, 2, 1], X = k => 36 + off[k % 4] * 38; let n = 0;
  const way = (a, b, y) => { let d = `M${X(a)} ${y(a)}`; for (let k = a; k < b; k++) d += `C${X(k)} ${y(k) + H * .5} ${X(k + 1)} ${y(k + 1) - H * .5} ${X(k + 1)} ${y(k + 1)}`; return d; };
  paint(`${pickCert()}<header class="hd">${face(c, 84)}<div><h1>${c.name}</h1><p>${c.what}</p></div></header>
  ${c.themes.map(t => { const a = n, m = t[3].length, y = k => (k - a) * H + H / 2, dn = t[3].findIndex(x => !passed(x)), last = dn < 0 ? m - 1 : dn; n += m;
    return `<section class="unit"><div class="uh"><h2>${t[0]}</h2><small>${t[1]}% da prova</small></div><div class="way"><svg width="150" height="${m * H}" aria-hidden="true"><path d="${way(a, a + m - 1, y)}"/>${last > 0 ? `<path class="f" d="${way(a, a + last, y)}"/>` : ""}</svg>${t[3].map((id, k) => { const l = LES[id], b = L(id).best; return `<a class="les ${passed(id) ? "done" : ""} ${id === nx ? "nx" : ""}" style="padding-left:${X(a + k) - 36}px" href="#l-${id}"><i>${passed(id) ? IC.ok : I(PIC[PICS[id]])}</i><span><b>${esc(l.title)}</b><small>${passed(id) ? `Prova: ${pc(b)}` : b != null ? `Prova: ${pc(b)}, tente de novo` : L(id).story ? "Falta a prova" : id === nx ? "Sua próxima lição" : ""}</small></span></a>`; }).join("")}</div></section>`; }).join("")}`);
  bindCert();
}
function lesson(id) {
  const c = certOf(id), l = LES[id], t = themeOf(id);
  paint(`<a class="bk" href="#trilha">${IC.back} Trilha</a><header class="hd">${face(c, 76)}<div><p>${c.name}, ${t[0]}</p><h1>${esc(l.title)}</h1><p>${esc(l.sub)}</p></div></header>
  <div class="row"><a class="btn" href="#s-${id}">${L(id).story ? "Rever a lição" : "Começar"}</a><a class="btn sec" href="#p-${id}">Prova da lição${L(id).best != null ? ", " + pc(L(id).best) : ""}</a></div>
  <section class="stack"><h2 style="margin-bottom:12px">Resumo para decorar</h2><dl>${l.k.map(k => `<div><dt>${esc(k[0])}</dt><dd>${esc(k[1])}</dd></div>`).join("")}</dl></section>`, c.id);
}

// ---------- lição em telas ----------
let st = null;
// rodapé fixo: o retorno da resposta aparece colado no botão, sem precisar rolar
const foot = (prev, label, off) => `<div class="foot" id="ft"><div class="fb" id="fb" role="status"></div><nav><button class="btn sec" id="pv" ${prev ? "" : "disabled"} aria-label="Voltar">${IC.back}</button><button class="btn" id="nx" ${off ? "disabled" : ""}>${label}</button></nav></div>`;
function tell(ok, why, combo) { $("#fb").innerHTML = `<b>${ok ? (combo > 2 ? combo + " seguidas!" : "Certo!") : "Ainda não"}</b>${fmt(why.replace(/^Certo\. /, ""))}`; $("#ft").className = "foot " + (ok ? "r" : "w"); $("#nx").disabled = false; }
function story(id) { S.cert = certOf(id).id; save(); st = { id, i: (S.at && S.at.id === id && S.at.i < LES[id].s.length) ? S.at.i : 0 }; slide(); }
function slide() {
  const { id, i } = st, l = LES[id], c = certOf(id), s = l.s[i], N = l.s.length, gate = s[0] === "tf" || s[0] === "c";
  S.at = { id, i }; save();
  const opts = a => `<div class="ops">${a.map(([x, k]) => `<button data-k="${k}">${fmt(x)}</button>`).join("")}</div>`;
  let h = "";
  if (s[0] === "m") h = `<div class="mst">${disc(c)}</div><p class="say">${fmt(s[1])}</p>`;
  if (s[0] === "t") h = `<h1>${esc(s[1])}</h1><p>${fmt(s[2])}</p>`;
  if (s[0] === "b") h = `<strong class="big">${esc(s[1])}</strong><p>${fmt(s[2])}</p>`;
  if (s[0] === "l") h = `<h1>${esc(s[1])}</h1><ul>${s[2].map(x => `<li>${fmt(x)}</li>`).join("")}</ul>`;
  if (s[0] === "tb") h = `<h1>${esc(s[1])}</h1><div class="scroll"><table><thead><tr>${s[2].map(x => `<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>${s[3].map(r => `<tr>${r.map(x => `<td>${fmt(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  if (s[0] === "tf") h = `<p class="kind">Verdadeiro ou falso?</p><h1>${fmt(s[1])}</h1>` + opts([["Verdadeiro", 1], ["Falso", 0]]);
  if (s[0] === "c") h = `<p class="kind">${esc(s[1])}</p><p class="say">${fmt(s[2])}</p><p class="kind">Como você responde?</p>` + opts(shuf(s[3].map((o, k) => [o[0], k])));
  paint(`<div class="st"><div class="top2"><div class="bar2"><a href="#l-${id}" aria-label="Fechar">${IC.x}</a><span class="bar"><i style="width:${(i + 1) / N * 100}%"></i></span></div><p class="sub"><span>${esc(l.title)}</span><span>${i + 1} de ${N}</span></p></div>
  <article class="k-${s[0]}">${h}</article>${foot(i, i === N - 1 ? "Ir para a prova" : "Continuar", gate)}</div>`, c.id, true);
  $("#pv").onclick = () => { st.i--; slide(); };
  $("#nx").onclick = () => { if (st.i < N - 1) { st.i++; slide(); return; } if (!L(id).story) { setL(id, { story: 1 }); gain(20); } S.at = null; save(); go("p-" + id); };
  $$(".ops button").forEach(b => b.onclick = () => {
    const ok = s[0] === "tf" ? (b.dataset.k === "1") === s[2] : s[3][+b.dataset.k][1], why = s[0] === "tf" ? s[3] : s[3][+b.dataset.k][2];
    $$(".ops button").forEach(o => { o.disabled = true; if (s[0] === "tf" ? (o.dataset.k === "1") === s[2] : s[3][+o.dataset.k][1]) o.classList.add("r"); }); if (!ok) b.classList.add("w");
    tell(ok, why);
  });
}

// ---------- provas: lição, rápido, completo e erros ----------
const mix = refs => refs.map(r => [r, shuf([0, 1, 2, 3])]);
let tick = 0;
function startRun(kind, c, refs, extra) { S.run = Object.assign({ kind, c: c.id, qs: mix(refs), ans: {}, i: 0, t0: Date.now() }, extra || {}); save(); }
function draw(c, full) {
  const out = []; c.themes.forEach(t => { const pool = shuf(t[3].flatMap(id => LES[id].q.map((_, i) => id + "." + i))); out.push(...pool.slice(0, full ? t[2] : Math.max(1, Math.round(t[1] / 10)))); });
  return shuf(full ? out : out.slice(0, 10));
}
function quiz(id) { if (!S.run || S.run.kind !== "l" || S.run.les !== id) startRun("l", certOf(id), shuf(LES[id].q.map((_, i) => id + "." + i)), { les: id }); question(); }
function question() {
  const R = S.run; if (!R) return go("simulado");
  const c = CERTS.find(x => x.id === R.c), full = R.kind === "f", [ref, ord] = R.qs[R.i], q = Q(ref), a = R.ans[R.i], n = R.qs.length, out = R.kind === "l" ? "l-" + R.les : "simulado";
  paint(`<div class="st"><div class="top2"><div class="bar2"><a href="#${out}" aria-label="Sair">${IC.x}</a><span class="bar"><i style="width:${(R.i + 1) / n * 100}%"></i></span></div><p class="sub"><span>Questão ${R.i + 1} de ${n}</span>${full ? `<b id="clk"></b>` : ""}</p></div>
  <article><p class="kind">${full ? "Simulado completo da " + c.name : themeOf(ref.split(".")[0])[0]}</p><h1>${fmt(q[0])}</h1><div class="ops">${ord.map((k, j) => `<button data-k="${k}" ${full && a === k ? 'class="sel" aria-pressed="true"' : ""}><i>${"ABCD"[j]}</i><span>${fmt(q[1][k])}</span></button>`).join("")}</div></article>
  ${foot(full && R.i, R.i === n - 1 ? "Entregar" : full && a == null ? "Pular" : "Próxima", !full && a == null)}${full ? `<div class="map">${R.qs.map((_, j) => `<button data-j="${j}" class="${R.ans[j] != null ? "f" : ""}" ${j === R.i ? 'aria-current="true"' : ""} aria-label="Questão ${j + 1}">${j + 1}</button>`).join("")}</div>` : ""}</div>`, c.id, true);
  const show = k => { const ok = k === 0; $$(".ops button").forEach(o => { o.disabled = true; if (o.dataset.k === "0") o.classList.add("r"); else if (+o.dataset.k === k) o.classList.add("w"); }); let cb = 0; for (let j = R.i; j >= 0 && R.ans[j] === 0; j--) cb++; tell(ok, q[2], cb); };
  if (!full && a != null) show(a);
  $$(".ops button").forEach(b => b.onclick = () => { const k = +b.dataset.k; R.ans[R.i] = k; save(); if (full) { $$(".ops button").forEach(o => { o.classList.toggle("sel", o === b); o.setAttribute("aria-pressed", o === b); }); $("#nx").textContent = R.i === n - 1 ? "Entregar" : "Próxima"; const m = $(`[data-j="${R.i}"]`); if (m) m.classList.add("f"); } else show(k); });
  $("#pv").onclick = () => { R.i--; save(); question(); };
  $("#nx").onclick = () => { if (R.i < n - 1) { R.i++; save(); question(); return; }
    const miss = n - Object.keys(R.ans).length; if (full && miss && !R.warn) { R.warn = 1; $("#fb").textContent = `Você deixou ${miss} em branco. Toque em Entregar de novo para encerrar assim mesmo.`; $("#ft").className = "foot w"; return; } finish(); };
  $$("[data-j]").forEach(b => b.onclick = () => { R.i = +b.dataset.j; save(); question(); });
  clearInterval(tick);
  if (full) { const f = () => { const e = $("#clk"); if (!e) return clearInterval(tick); const s = Math.max(0, 9000 - Math.floor((Date.now() - R.t0) / 1000)); e.textContent = `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; if (!s) { clearInterval(tick); finish(); } }; f(); if (S.run) tick = setInterval(f, 1000); }
}
function finish() {
  clearInterval(tick);
  const R = S.run, c = CERTS.find(x => x.id === R.c), n = R.qs.length, by = {}; let ok = 0; const bad = [];
  R.qs.forEach(([ref], i) => { const t = themeOf(ref.split(".")[0])[0], g = R.ans[i] === 0; by[t] = by[t] || [0, 0]; by[t][1]++; if (g) { ok++; by[t][0]++; delete S.wrong[ref]; } else { bad.push([ref, R.ans[i]]); S.wrong[ref] = 1; } });
  const p = ok / n, pass = R.kind === "f" ? ok >= c.ok : p >= PASS;
  let first = false; if (R.kind === "l") { first = !passed(R.les) && pass; setL(R.les, { best: Math.max(L(R.les).best || 0, p) }); LES[R.les].k.forEach((_, i) => { const k = R.les + "." + i; if (!S.cards[k]) S.cards[k] = { d: today(), b: 0 }; }); }
  else { S.sims.push({ c: c.id, full: R.kind === "f", ok, n, d: today() }); S.sims = S.sims.slice(-60); }
  S.run = null; gain(ok * 2 + (first ? 20 : 0));
  const nx = nextOf(c);
  paint(`<section class="res">${pass ? `<div class="conf" aria-hidden="true">${Array.from({ length: 26 }, (_, k) => `<i style="left:${(k * 37 + 5) % 100}%;background:${["#1cb0f6", "#a560e8", "#ff6b6b", "#ffc42e", "#2fae4e"][k % 5]};animation-delay:${(k * 7 % 12) / 14}s"></i>`).join("")}</div>` : ""}<div class="mst">${disc(c)}</div><strong class="big">${ok} de ${n}</strong><h1>${pass ? (R.kind === "f" ? "Você passaria na prova" : "Aprovado") : "Ainda não foi dessa vez"}</h1><p>${R.kind === "f" ? `A ${c.name} pede ${c.ok} acertos.` : `O mínimo é ${Math.ceil(PASS * n)} de ${n}.`} ${pass ? (bad.length ? "Os erros abaixo valem uma leitura." : "Você acertou tudo.") : "Leia as explicações e tente de novo: a ordem das questões muda."}</p>
  <div class="row"><button class="btn" id="again">${pass && R.kind === "l" && nx ? "Próxima lição" : "Tentar de novo"}</button>${bad.length ? `<button class="btn sec" id="fix">Refazer só ${bad.length === 1 ? "a que errei" : "as " + bad.length + " que errei"}</button>` : ""}<a class="btn sec" href="#${R.kind === "l" ? "trilha" : "simulado"}">${R.kind === "l" ? "Trilha" : "Simulados"}</a></div></section>
  ${R.kind !== "l" ? `<section class="pan"><h2>Acertos por tema</h2>${Object.entries(by).map(([t, v]) => `<div class="th"><span>${t}</span><small>${v[0]} de ${v[1]}</small>${bar(v[0] / v[1])}</div>`).join("")}</section>` : ""}
  ${bad.length ? `<section class="pan"><h2>O que revisar</h2>${bad.map(([r, a]) => { const q = Q(r); return `<div class="rev"><b>${fmt(q[0])}</b><p>${a == null ? "Você deixou em branco." : "Você marcou: " + fmt(q[1][a])}</p><p><b>Certa:</b> ${fmt(q[1][0])}</p><p>${fmt(q[2])}</p><a href="#l-${r.split(".")[0]}">${esc(LES[r.split(".")[0]].title)}</a></div>`; }).join("")}</section>` : ""}`, c.id);
  if (bad.length) $("#fix").onclick = () => { startRun("e", c, shuf(bad.map(b => b[0]))); go("prova"); };
  $("#again").onclick = () => { if (R.kind === "l") { if (pass && nx) go((L(nx).story ? "p-" : "s-") + nx); else quiz(R.les); } else if (R.kind === "e") { go("simulado"); } else { startRun(R.kind, c, draw(c, R.kind === "f")); go("prova"); route(); } };
}
function sims() {
  const c = cur(), wr = Object.keys(S.wrong).filter(r => certOf(r.split(".")[0]) === c), R = S.run && S.run.kind !== "l" ? S.run : null, hist = S.sims.filter(s => s.c === c.id && s.full).slice(-8), rc = R && CERTS.find(x => x.id === R.c);
  paint(`${pickCert()}<h1>Simulado da ${c.name}</h1>
  ${R ? `<section class="pan on"><h2>Você tem uma prova aberta</h2><p>${rc.name}, questão ${R.i + 1} de ${R.qs.length}.${R.kind === "f" ? " O relógio continua correndo." : ""}</p><div class="row"><a class="btn" href="#prova">Continuar</a><button class="btn sec" id="drop">Descartar</button></div></section>` : ""}
  <section class="pan"><h2>Completo</h2><p>${c.n} questões com o peso oficial de cada tema, relógio de 2h30 e correção só no fim. Passa com ${c.ok}.</p><button class="btn" id="sf">Começar o completo</button></section>
  <section class="two"><div class="pan"><h2>Rápido</h2><p>10 questões, com explicação na hora.</p><button class="btn sec" id="sq">Começar o rápido</button></div>
  <div class="pan"><h2>Só o que errei</h2><p>${wr.length ? `${wr.length} ${wr.length === 1 ? "questão espera" : "questões esperam"} por você. Acertou, sai da lista.` : "Nenhum erro guardado. Eles aparecem aqui depois das provas."}</p><button class="btn sec" id="se" ${wr.length ? "" : "disabled"}>Treinar erros</button></div></section>
  ${hist.length ? `<section class="pan"><h2>Seus completos</h2>${hist.map(s => `<div class="th"><span>${s.d.split("-").reverse().join("/")}</span><small>${s.ok} de ${s.n}${s.ok >= c.ok ? ", passaria" : ""}</small>${bar(s.ok / s.n)}</div>`).join("")}</section>` : ""}
  <p class="note">O banco tem ${lessons(c).length * 6} questões próprias da ${c.name}, então elas se repetem entre simulados. A prova real também traz casos e árvores de decisão.</p>`);
  bindCert();
  const run = (k, refs) => { startRun(k, c, refs); go("prova"); };
  $("#sf").onclick = () => run("f", draw(c, true)); $("#sq").onclick = () => run("q", draw(c, false)); $("#se").onclick = () => run("e", shuf(wr).slice(0, 15));
  if (R) $("#drop").onclick = () => { S.run = null; save(); sims(); };
}

// ---------- cards com revisão espaçada ----------
const STEP = [1, 2, 4, 8, 16, 32, 64];
function dueCards() { return CARDS.filter(k => S.cards[k.id] && S.cards[k.id].d <= today()); }
function cards() {
  const due = dueCards(), k = due[0], c = k ? certOf(k.les) : cur(), nw = CARDS.filter(x => !S.cards[x.id] && certOf(x.les) === cur());
  if (!k) { paint(`${pickCert()}<h1>Cards em dia</h1><section class="pan"><p>Nenhum card vence hoje. Eles entram na fila quando você faz a prova de uma lição, e voltam em intervalos cada vez maiores.</p><button class="btn" id="add" ${nw.length ? "" : "disabled"}>${nw.length ? "Adiantar 8 cards da " + cur().name : "Você já abriu todos"}</button></section>`); bindCert(); $("#add").onclick = () => { nw.slice(0, 8).forEach(x => S.cards[x.id] = { d: today(), b: 0 }); save(); route(); }; return; }
  paint(`<h1>${due.length} ${due.length === 1 ? "card" : "cards"} para hoje</h1><section class="flash"><p>${c.name}, ${esc(LES[k.les].title)}</p><h2>${esc(k.f)}</h2><p id="ans" hidden>${esc(k.b)}</p></section><div class="row" id="act"><button class="btn" id="see">Mostrar resposta</button></div>`, c.id);
  $("#see").onclick = () => { $("#ans").hidden = false; const b = S.cards[k.id].b; $("#act").innerHTML = `<button class="btn sec" id="no">Não lembrei</button><button class="btn" id="yes">Lembrei, volta em ${STEP[Math.min(b, 6)]} ${STEP[Math.min(b, 6)] === 1 ? "dia" : "dias"}</button>`; $("#yes").focus({ preventScroll: true });
    $("#yes").onclick = () => { S.cards[k.id] = { d: plus(STEP[Math.min(b, 6)]), b: b + 1 }; gain(2); cards(); tabs("cards"); };
    $("#no").onclick = () => { S.cards[k.id] = { d: plus(1), b: 0 }; gain(1); cards(); tabs("cards"); }; };
}

// ---------- calculadora ----------
function calc() {
  paint(`<h1>CDB ou LCI: quem paga mais?</h1><p>A conta que o cliente sempre pede, já com o IR de cada um.</p>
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
  clearInterval(tick); const h = location.hash.slice(1) || "inicio", m = h.match(/^([slp])-(\w+)$/);
  if (m && LES[m[2]]) ({ s: story, l: lesson, p: quiz })[m[1]](m[2]);
  else if (h === "prova" && S.run) question();
  else ({ trilha: trail, simulado: sims, prova: sims, cards, calculadora: calc })[h] ? ({ trilha: trail, simulado: sims, prova: sims, cards, calculadora: calc })[h]() : home();
  tabs(m ? "trilha" : h === "prova" ? "simulado" : h); head();
}
addEventListener("hashchange", route); route();
if ("serviceWorker" in navigator && location.hostname.endsWith("github.io")) navigator.serviceWorker.register("sw.js").catch(() => {});
}
