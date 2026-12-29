// Tourinho: motor do app. Estado no aparelho (localStorage talentos.v1), telas por #hash.
"use strict";
{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], app = $("#app");
const KEY = "talentos.v1", PASS = .7, DAY = 864e5;
const CERTS = [
  { id: "cpa", name: "CPA", n: 50, ok: 35, fee: "R$ 225", pre: "Sem pré-requisito", what: "Porta de entrada: atendimento e suporte comercial.",
    themes: [["Sistema financeiro", 20, 10, ["a1", "a3", "a9", "a2", "a6", "a7", "a4", "a5", "a10", "a8", "a11"]], ["Produtos", 40, 20, ["b1", "b5", "b15", "b6", "b16", "b2", "b13", "b7", "b17", "b8", "b3", "b9", "b4", "b10", "b18", "b11", "b14", "b12", "b19"]], ["Relacionamento com o cliente", 30, 15, ["c1", "c4", "c11", "c5", "c2", "c10", "c6", "c13", "c7", "c12", "c3", "c8", "c9", "c14"]], ["Inovação", 10, 5, ["d1", "d2", "d3", "d4", "d5"]]] },
  { id: "r", name: "C‑Pro R", n: 45, ok: 32, fee: "R$ 500", pre: "Exige a CPA", what: "Para quem recomenda investimentos a clientes.",
    themes: [["Prospecção e relacionamento", 20, 9, ["e1", "e2"]], ["Análise do cliente", 20, 9, ["f1", "f2"]], ["Indicação de investimentos", 40, 18, ["g1", "g2", "g3"]], ["Portfólio e monitoramento", 20, 9, ["h1", "h2"]]] },
  { id: "i", name: "C‑Pro I", n: 40, ok: 28, fee: "R$ 500", pre: "Exige a CPA", what: "A mais técnica: produtos, previdência e risco.",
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
const fresh = () => ({ v: 1, xp: 0, days: {}, les: {}, cards: {}, wrong: {}, sims: [], run: null, cert: "cpa", date: {}, seen: {}, m: {}, diag: {}, ex: {}, tr: {}, did: {}, gm: {},
  // v5: memória por item (fs), habilidade por lição (ab), partes feitas (pt), baús, corações, moedas, congelamentos, liga
  mig: 0, fs: {}, ab: {}, pt: {}, bau: {}, hp: { n: 5, t: 0 }, co: 0, fz: 1, froz: {}, goal: 40, lg: { w: "", tier: 0 }, cfg: { som: 1, vib: 1, inf: 0, ari: 1 }, stk: "", oi: 0 });
let S = fresh();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const dk = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const today = () => dk(new Date()), plus = n => { const d = new Date(); d.setDate(d.getDate() + n); return dk(d); };
function gain(n) { const a = S.days[today()] || 0; S.xp += n; S.days[today()] = a + n; if (a < S.goal && a + n >= S.goal && !isDid("goal")) { did("goal"); S.co += 5; } save(); ari.guarda(); head(); }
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

// ---------- motor adaptativo ----------
const { IT, BY } = montaItens(POOL), cid = id => id[1] === ":" ? id : "d:" + id;
const lp = Loop({ S: () => S, save, today, plus, dk }), som = Sons({ on: () => S.cfg.som }), snd = som.toca, vib = lp.vib, streak = lp.streak;
const ari = Arisco({ S: () => S, save, today, plus, lp, corte: c => CERTS.find(x => x.id === c).ok, falta: () => daysTo(cur()), passo: () => { const x = nextOf(cur()); return x ? stepOf(x) : "s-treino"; }, fraco: () => { const w = weak(cur())[0]; return w ? "r-" + w : "s-treino"; } });
// uma parte tem umas três telas de conceito; o resto da lição vira exercício
const CONC = /^(t|l|b|tb|g|x|m)$/, partsOf = id => { const c = LES[id].s.map((s, i) => CONC.test(s[0]) ? i : -1).filter(i => i >= 0), n = Math.max(2, Math.round(c.length / 3)), out = Array.from({ length: n }, () => []); c.forEach((x, k) => out[Math.floor(k * n / c.length)].push(x)); return out; };
const PT = Object.fromEntries(ALL.map(id => [id, partsOf(id)])), ptN = id => PT[id].length, ptDone = id => Math.min(ptN(id), S.pt[id] || 0);
const capOf = les => { const n = daysTo(certOf(les)); return n > 0 ? Math.max(1, Math.round(n / 2)) : 0; }; // nada fica agendado para depois da prova
const learn = (id, f, ok, sec) => { const it = IT[id]; if (it) Motor.answer(S, it, f, ok, sec, { cap: capOf(it.les), slow: f === "num" ? 120 : 45 }); };
function score(ref, ok, sec) { if (!Q(ref)) return; S.seen[ref] = (S.seen[ref] || 0) + 1; if (ok) delete S.wrong[ref]; else S.wrong[ref] = 1; learn(ref, "mcq", ok, sec); }
const lv1 = id => { const m = Motor.mastery(S, id, BY[id]); return m && m.v; };
const level = ids => { const a = ids.map(lv1).filter(v => v != null); return a.length ? a.reduce((t, v) => t + v, 0) / a.length : null; };
// progresso da v1 à v4: vira memória e habilidade iniciais. Os campos antigos ficam como estavam.
function migrate() {
  if (S.mig >= 5) return; const t = Motor.day(), dn = s => { const [y, m, d] = s.split("-").map(Number); return Math.round(Date.UTC(y, m - 1, d) / DAY); };
  for (const l in S.m) if (LES[l] && S.m[l][1]) S.ab[l] = [+Motor.logit(Motor.clamp((S.m[l][0] - .25) / .75, .08, .93)).toFixed(3), Math.min(10, S.m[l][1])];
  for (const r in S.seen) if (IT[r] && !S.fs[r]) { let h = 0; for (const c of r) h = (h * 31 + c.charCodeAt(0)) % 97; S.fs[r] = [3, 5, t - 1, t + 1 + h % 6, 1, 0, "mcq"]; }
  for (const id in S.cards) if (IT[cid(id)] && S.cards[id].d) { const st = STEP[Math.min(Math.max(0, S.cards[id].b - 1), 6)], d = dn(S.cards[id].d); S.fs[cid(id)] = [Math.max(.4, S.cards[id].b ? st : .4), 5.5, Math.min(t, d - (S.cards[id].b ? st : 0)), d, S.cards[id].b || 1, S.cards[id].b ? 0 : 1, "def"]; }
  for (const r in S.wrong) if (IT[r]) S.fs[r] = [.4, 7, t - 1, t, 1, 1, "mcq"];
  for (const id of ALL) { const L0 = S.les[id] || {}; if (L0.story || L0.best >= PASS) S.pt[id] = ptN(id); else if (S.at && S.at.id === id) S.pt[id] = PT[id].filter(p => p[p.length - 1] < S.at.i).length; }
  S.at = null; S.mig = 5; save();
}
// v7: entraram lições no meio da trilha e as unidades mudaram de número. O baú já aberto segue aberto se todas as lições antigas da unidade nova vinham de baús abertos.
function migrate7() {
  if (S.mig >= 7) return; const cut = a => { const k = Math.max(1, Math.ceil(a.length / 5)), z = Array.from({ length: k }, () => []); a.forEach((x, i) => z[Math.floor(i * k / a.length)].push(x)); return z; };
  const old = [["a1", "a3", "a2", "a6", "a7", "a4", "a5", "a8"], ["b1", "b5", "b6", "b2", "b7", "b8", "b3", "b9", "b4", "b10", "b11", "b12"], ["c1", "c4", "c5", "c2", "c6", "c7", "c3", "c8", "c9"], ["d1", "d2", "d3", "d4"]].flatMap(cut), was = S.bau, from = id => old.findIndex(u => u.includes(id));
  S.bau = Object.fromEntries(Object.entries(was).filter(([k]) => !/^cpa-\d+$/.test(k)));
  CERTS[0].themes.flatMap(t => cut(t[3])).forEach((u, i) => { const o = u.map(from).filter(x => x >= 0); if (o.length && o.every(x => was["cpa-" + x])) S.bau["cpa-" + i] = 1; });
  S.mig = 7; save();
}
const load = r => { S = Object.assign(fresh(), r); S.cfg = Object.assign(fresh().cfg, S.cfg); if (S.run && (!S.run.qs || S.run.qs.some(([x]) => !Q(x)))) S.run = null; Object.keys(S.wrong).forEach(r => { if (!Q(r)) delete S.wrong[r]; }); Object.keys(S.fs).forEach(k => { if (!IT[k]) delete S.fs[k]; }); migrate(); migrate7(); };
const lvName = v => v == null ? "Sem dados" : v < .5 ? "Fraco" : v < .7 ? "Em construção" : v < .82 ? "Bom" : "Forte", lvCls = v => v == null ? "n" : v < .5 ? "w" : v < .7 ? "m" : "g";
// peso na prova × o que falta dominar
const weak = c => lessons(c).map(id => [id, lv1(id)]).filter(x => x[1] != null && x[1] < .7).map(([id, v]) => [id, (1 - v) * themeOf(id)[1] / themeOf(id)[3].length]).sort((a, b) => b[1] - a[1]).map(x => x[0]);

// ---------- reserva: o que está em simulado ainda não feito não aparece em lugar nenhum ----------
const examDone = k => S.ex[k];
const held = () => new Set(SIMS.flatMap((s, k) => examDone(k) ? [] : s.q)), heldT = () => new Set(SIMS.flatMap((s, k) => examDone(k) ? [] : s.t));
const train = id => { const h = held(); return POOL[id].filter(r => !h.has(r)); };
// itens que podem aparecer agora, com os formatos liberados: o caso reservado some, o conceito continua
function avail(les) { const h = held(), ht = heldT(); return les.flatMap(l => BY[l] || []).map(it => { if (it.id[0] === "t" && it.id[1] === ":") return ht.has(it.id.slice(2).split(".")[0]) ? null : it; if (!h.has(it.id)) return it; return it.id[0] === "k" && it.id[1] === ":" ? { ...it, f: it.f.filter(f => f !== "mcq") } : null; }).filter(Boolean); }
const begun = c => lessons(c).filter(id => ptDone(id) || L(id).best != null || (S.ab[id] && S.ab[id][1] > 2));
const dueItems = c => Motor.due(S, avail(lessons(c)));
// menos vistas primeiro
const pick = (refs, n) => shuf(refs).sort((a, b) => (S.seen[a] || 0) - (S.seen[b] || 0)).slice(0, n);

// ---------- desenho ----------
const I = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC = { home: I('<path d="M3 11l9-7 9 7v9H4z"/>'), path: I('<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7"/>'), sim: I('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>'), cards: I('<rect x="3" y="7" width="14" height="14" rx="2"/><path d="M7 3h14v14"/>'), calc: I('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 12h.01M15 12h.01M9 16h.01M15 16h.01"/>'), x: I('<path d="M6 6l12 12M18 6L6 18"/>'), back: I('<path d="M15 5l-7 7 7 7"/>'), ok: I('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  fire: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#ff8a1f" d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-2 2-5 1-9z"/><path fill="#ffd23e" d="M12 12c2 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5z"/></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#ffc42e" stroke="#d99a00" stroke-width="1.4" stroke-linejoin="round" d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.2-5.9 3.2 1.2-6.5L2.500 9.400l6.600-.9z"/></svg>' };
const PIC = { bank: '<path d="M3 9l9-6 9 6zM5 9v9M10 9v9M14 9v9M19 9v9M3 20h18"/>', pct: '<path d="M19 5L5 19"/><circle cx="7" cy="7" r="3"/><circle cx="17" cy="17" r="3"/>', doc: '<path d="M6 3h9l4 4v14H6zM9 12h7M9 16h7M9 8h3"/>', chart: '<path d="M4 20V4M4 20h16M7 15l4-5 3 3 5-7"/>', umb: '<path d="M3 12a9 9 0 0 1 18 0zM12 12v6a2.500 2.500 0 0 1-5 0M12 3V2"/>', card: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h4"/>', home: '<path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/>', aim: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>', shield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5"/>', bulb: '<path d="M9 18h6M10 21h4M8 15a7 7 0 1 1 8 0v0H8z"/>', head: '<path d="M8 21v-4H6a2 2 0 0 1-2-2v-2l-1-1 2-4a7 7 0 1 1 11 6v7M10 8.500c0-2 4-2 4 .5 0 1.500-2 1.500-2 3"/>', chat: '<path d="M4 4h16v12H10l-5 4v-4H4zM8 9h8M8 12h5"/>', look: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', pie: '<path d="M11 4a8.500 8.500 0 1 0 9 9h-9z"/><path d="M15 3a7 7 0 0 1 6 6h-6z"/>', box: '<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9"/>', turn: '<path d="M20 11a8 8 0 0 0-14-4L3 10M3 4v6h6M4 13a8 8 0 0 0 14 4l3-3M21 20v-6h-6"/>', wave: '<path d="M2 12h4l3-8 5 16 3-8h5"/>', layer: '<path d="M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>', curve: '<path d="M4 4v16h16M7 17c1-8 5-10 12-11"/>', bars: '<path d="M6 3v4M6 15v5M12 5v3M12 17v3M18 3v2M18 12v5"/><rect x="4" y="7" width="4" height="8"/><rect x="10" y="8" width="4" height="9"/><rect x="16" y="5" width="4" height="7"/>', city: '<path d="M4 21V5l8-2v18M12 9h8v12M3 21h18M7.500 8h1M7.500 12h1M7.500 16h1M16 13h.5M16 17h.5"/>', cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M8 15h3"/>', dial: '<path d="M4 18a9 9 0 1 1 16 0M12 14l4-5"/><circle cx="12" cy="14" r="1.500"/>' };
const PICS = { a1: "bank", a2: "pct", a3: "bank", a4: "curve", a5: "wave", a6: "pct", a7: "home", a8: "shield", b1: "doc", b2: "chart", b3: "umb", b4: "card", b5: "pct", b6: "layer", b7: "bars", b8: "pie", b9: "umb", b10: "card", b11: "turn", b12: "shield", a9: "turn", a10: "shield", a11: "doc", b13: "city", b14: "turn", b15: "curve", b16: "look", b17: "bars", b18: "home", b19: "umb", c10: "user", c11: "umb", c12: "chat", c13: "dial", c14: "home", d5: "umb", c1: "home", c2: "aim", c3: "shield", c4: "look", c5: "cal", c6: "dial", c7: "chat", c8: "user", c9: "look", d1: "bulb", d2: "bulb", d3: "box", d4: "card", e1: "head", e2: "chat", f1: "look", f2: "user", g1: "pie", g2: "box", g3: "umb", h1: "turn", h2: "wave", i1: "layer", i2: "curve", i3: "bars", j1: "city", l1: "umb", l2: "cal", n1: "curve", n2: "dial" };
IC.game = I('<rect x="2" y="7" width="20" height="11" rx="5.500"/><path d="M7 10.500v4M5 12.500h4M15.500 11h.01M18 14h.01"/>'); IC.map = I('<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/>'); IC.go = I('<path d="M9 5l7 7-7 7"/>');
const HM = { ok: "oi", sad: "triste", hm: "pensa" }, bull = (m, z) => `<span class="bull" style="width:${z}px">${touro(HM[m] || m || "calmo")}</span>`;
const disc = (c, mood) => bull(mood === "ok" ? "festa" : mood, 190), face = (c, z, mood) => `<span class="face" style="width:${z}px;height:${z}px">${touro(HM[mood] || mood || "calmo", { head: 1 })}</span>`;
const fala = (k, m, z = 120) => `<div class="fala">${bull(m, z)}<p class="bub">${esc(FALAS[k] ? diz(k) : k)}</p></div>`;
const heart = f => `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="${f ? "#ff4b5c" : "#d3d8de"}" d="M12 21S2.500 15 2.500 8.500A5 5 0 0 1 12 6a5 5 0 0 1 9.500 2.500C21.500 15 12 21 12 21z"/>${f ? '<path d="M6.500 7.500Q7.500 5.500 9.500 6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>' : ""}</svg>`;
const moeda = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="9.500" fill="#d99a00"/><circle cx="12" cy="11.500" r="9.500" fill="#ffc42e"/><path d="M12 6.500v10M15 8.500q-3-2-5.200-.4-1.500 2 2.200 3.300 3.800 1.200 2.500 3.400-2.300 1.900-5.500 0" fill="none" stroke="#a87400" stroke-width="1.900" stroke-linecap="round"/></svg>';
const gelo = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M3.500 7l17 10M20.500 7l-17 10M9 3.500l3 2.500 3-2.500M9 20.500l3-2.500 3 2.500" fill="none" stroke="#1899d6" stroke-width="2.400" stroke-linecap="round"/></svg>';
const who = (n, z, age, mood) => `<span class="face" style="width:${z}px;height:${z}px">${clientS(n, age, mood, true)}</span>`;
const bar = p => `<span class="bar"><i style="width:${pc(p)}"></i></span>`;
const go = h => { if (location.hash === "#" + h) route(); else location.hash = h; };
// depois da resposta: sequência longa ganha brilho e mugido; chute ganha bufada
const eco = (ok, combo, tom, em = .32) => { if (ok && combo > 4 && combo % 5 === 0) snd("serie", { em }); else if (tom && tom.m === "bufa") snd("bufada", { em }); };
const fx = (ok, em) => { snd(ok ? "acerto" : "erro", { em }); vib(ok ? 25 : [40, 50, 40]); };
const conf = () => `<div class="conf" aria-hidden="true">${Array.from({ length: 26 }, (_, k) => `<i style="left:${(k * 37 + 5) % 100}%;background:${["#1cb0f6", "#a560e8", "#ff6b6b", "#ffc42e", "#2fae4e"][k % 5]};animation-delay:${(k * 7 % 12) / 14}s"></i>`).join("")}</div>`;

function head() { const n = streak(), on = S.days[today()]; $("#stats").innerHTML = `<a href="#perfil" class="${on ? "" : "off"}" aria-label="Ofensiva: ${pl(n, "dia", "dias")}">${IC.fire}${n}</a><a href="#perfil" aria-label="${S.co} moedas">${moeda}${S.co}</a><a href="#coracoes" aria-label="${S.cfg.inf ? "Corações desligados" : pl(lp.hearts(), "coração", "corações")}">${heart(S.cfg.inf || lp.hearts())}${S.cfg.inf ? "∞" : lp.hearts()}</a>`; }
IC.dumb = I('<path d="M6 7v10M3 9.500v5M18 7v10M21 9.500v5M6 12h12"/>'); IC.cup = I('<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H3.500c0 3 1.500 4.500 4 4.500M17 6h3.500c0 3-1.500 4.500-4 4.500M12 14v4M8 20.500h8"/>'); IC.me = I('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>');
function tabs(on) {
  const n = dueItems(cur()).length;
  $("#tabs").innerHTML = [["inicio", "Trilha", IC.home], ["treino", "Treino", IC.dumb], ["simulado", "Prova", IC.sim], ["liga", "Liga", IC.cup], ["perfil", "Perfil", IC.me]]
    .map(([h, t, i]) => `<a href="#${h}" ${on === h ? 'aria-current="page"' : ""}>${i}<span>${t}</span>${h === "treino" && n > 4 ? `<em>${n > 99 ? "99+" : n}</em>` : ""}</a>`).join("");
}
function paint(html, c, full) { document.body.dataset.c = c || cur().id; document.body.classList.toggle("full", !!full); app.innerHTML = html; scrollTo(0, 0); }
const pickCert = () => `<div class="seg" role="group" aria-label="Certificação">${CERTS.map(c => `<button data-cert="${c.id}" aria-pressed="${c === cur()}">${c.name}</button>`).join("")}</div>`;
function bindCert() { $$("[data-cert]").forEach(b => b.onclick = () => { S.cert = b.dataset.cert; save(); route(); }); }

// ---------- plano de estudos ----------
const daysTo = c => { const d = S.date[c.id]; if (!d) return null; const [y, m, x] = d.split("-").map(Number); return Math.round((new Date(y, m - 1, x) - new Date(new Date().setHours(0, 0, 0, 0))) / DAY); };
const freeEx = () => SIMS.map((_, k) => k).filter(k => !examDone(k));
function plan(c) {
  const n = daysTo(c), left = lessons(c).filter(x => !passed(x)), w = weak(c), t = [], cpa = c.id === "cpa", d = dueItems(c).length, steps = left.reduce((q, id) => q + ptN(id) + 1 - ptDone(id), 0);
  // trilha até cerca de 70% do prazo; o resto é simulado e revisão
  const span = n > 0 ? Math.max(1, Math.ceil(n * .7)) : 0, per = steps ? (span ? Math.max(1, Math.min(12, Math.ceil(steps / span))) : 2) : 0;
  if (cpa && !S.diag.cpa) t.push(["diag", "Fazer o diagnóstico", "16 questões para achar seus pontos fracos", "diagnostico", 12, S.diag.cpa]);
  const dn = isDid("pt") || 0; if (left.length || dn) { const id = left[0]; t.push(["pt", dn >= Math.max(1, per) ? "Etapas da trilha" : `Fazer ${pl(Math.max(1, per - dn), "etapa", "etapas")} da trilha`, id ? LES[id].title : "Trilha completa", id ? stepOf(id) : "inicio", 3 * Math.max(1, per - dn), dn >= Math.max(1, per)]); }
  if (d > 4 || isDid("tr")) t.push(["tr", isDid("tr") ? "Treino do Touro" : `Treinar ${pl(Math.min(d, 99), "item que está vencendo", "itens que estão vencendo")}`, "Antes que você esqueça", "s-treino", 3, isDid("tr")]);
  if (w.length || isDid("weak")) t.push(["weak", "Reforçar um ponto fraco", w[0] ? LES[w[0]].title : "Feito por hoje", w[0] ? "r-" + w[0] : "mapa", 3, isDid("weak")]);
  t.push(["game", "Um jogo rápido", "Fixa conceitos", "treino", 4, isDid("game")]);
  const last = S.sims.filter(s => s.c === c.id && s.full).slice(-1)[0], rest = last ? Math.round((new Date() - new Date(last.d + "T12:00")) / DAY) : 99;
  if ((prog(c) > .5 || (n != null && n >= 0 && n <= 21)) && (rest >= 5 || isDid("sim"))) t.push(["sim", "Fazer um simulado completo", cpa && freeEx().length ? `${pl(freeEx().length, "inédito disponível", "inéditos disponíveis")}` : "Com questões já vistas", "simulado", 90, isDid("sim")]);
  let msg = "Escolha a data da prova e eu calculo o ritmo.";
  if (n != null) msg = n < 0 ? "Essa data já passou. Marque a próxima." : n === 0 ? "A prova é hoje. Confie no que estudou." : !left.length ? `Faltam <b>${pl(n, "dia", "dias")}</b>. Trilha completa: agora é simulado, atendimento e revisão.` : `Faltam <b>${pl(n, "dia", "dias")}</b> e ${pl(steps, "etapa", "etapas")} de uns 3 minutos. Ritmo: <b>${per} por dia</b> até ${pl(span, "dia", "dias")} daqui, e o resto para simulados.${steps / span > 12 ? " O prazo está muito curto para a trilha inteira: comece pelos temas de maior peso." : ""}`;
  return { t, msg };
}

// ---------- unidades da trilha: temas grandes viram unidades de até 5 lições, com baú no fim ----------
const UNITS = Object.fromEntries(CERTS.map(c => [c.id, c.themes.flatMap(([n, w, , ids], ti) => { const k = Math.max(1, Math.ceil(ids.length / 5)), z = Array.from({ length: k }, () => []); ids.forEach((x, i) => z[Math.floor(i * k / ids.length)].push(x)); return z.map((l, i) => ({ n, w, ti, l, p: k > 1 ? `Parte ${i + 1} de ${k}` : "" })); }).map((u, i) => ({ ...u, key: c.id + "-" + i, i }))]));
const unitOf = id => UNITS[certOf(id).id].find(u => u.l.includes(id)), unitDone = u => u.l.every(passed), chestFor = id => { const u = unitOf(id); return unitDone(u) && !S.bau[u.key] ? u.key : null; };
const stepOf = id => (ptDone(id) < ptN(id) ? "s-" : "p-") + id;
let news = [];

// ---------- trilha (tela inicial) ----------
const ringS = (id) => { const n = ptN(id) + 1, k = ptDone(id) + (passed(id) ? 1 : 0), C = 2 * Math.PI * 45, g = 9; return `<svg class="rg" viewBox="0 0 100 100" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<circle class="${i < k ? "f" : ""}" cx="50" cy="50" r="45" stroke-dasharray="${C / n - g} ${C}" stroke-dashoffset="${-(i * C / n + g / 2)}"/>`).join("")}</svg>`; };
const OFF = [0, -56, -84, -56, 0, 56, 84, 56], bauS = open => `<svg viewBox="0 0 100 84" aria-hidden="true"><g class="${open ? "lidop" : ""}"><path d="M12 40V28Q12 10 32 10H68Q88 10 88 28V40Z" fill="#c98048"/><path d="M12 40V28Q12 10 32 10H42V40Z" fill="#b36c36"/><path d="M12 33H88V40H12Z" fill="#ffc42e"/></g>${open ? '<ellipse cx="50" cy="42" rx="34" ry="9" fill="#ffe08a"/>' : ""}<path d="M12 42H88V70Q88 78 80 78H20Q12 78 12 70Z" fill="#c98048"/><path d="M12 42H42V78H20Q12 78 12 70Z" fill="#b36c36"/><path d="M12 42H88V49H12Z" fill="#ffc42e"/><rect x="41" y="38" width="18" height="22" rx="5" fill="#ffc42e" stroke="#a87400" stroke-width="3"/><circle cx="50" cy="48" r="3.500" fill="#a87400"/></svg>`;
// som de chegada do Tourinho: uma vez por recado, a cada abertura do app
const ouviu = new Set();
function cena(rc, fst) { const nv = news.map(x => x[2]).filter(Boolean).pop(), k = news.length ? "aviso" : rc ? rc.k : fst ? "oi" : "", n = news.length ? nv || "muu" : rc ? (rc.k === "cumpriu" ? "muu" : "bufada") : "muu"; if (!k || ouviu.has(k)) return; ouviu.add(k); som.entra(n, () => /^(#inicio)?$/.test(location.hash) && !!$(".nws,.hi .fala")); }
function home() {
  const c = cur(), nx = nextOf(c), xp = S.days[today()] || 0, due = dueItems(c).length, U = UNITS[c.id], n = daysTo(c), fst = !S.xp && !S.diag.cpa && c.id === "cpa", cu = nx ? unitOf(nx) : null, rc = fst || news.length ? null : ari.recado(); let g = 0;
  const node = (id, k) => { const l = LES[id], done = passed(id), now = id === nx, some = ptDone(id) > 0 || L(id).best != null, x = OFF[k % 8]; return `${now && due >= 6 ? `<div class="node tre" style="--x:${OFF[(k + 7) % 8]}px"><a href="#s-treino" aria-label="Treino do Touro, ${due} itens"><i>${I('<path d="M6 7v10M3 9.500v5M18 7v10M21 9.500v5M6 12h12"/>')}</i></a><b>Treino do Touro</b><small>${pl(due, "item vencendo", "itens vencendo")}</small></div>` : ""}<div class="node ${done ? "done" : now ? "now" : some ? "some" : "new"}" style="--x:${x}px" data-id="${id}">${now ? `<span class="go1">${some ? "CONTINUAR" : "COMEÇAR"}</span>` : ""}<button data-n="${id}" aria-expanded="false" aria-label="${esc(l.title)}${done ? ", concluída" : ""}">${ringS(id)}<i>${done ? IC.ok : I(PIC[PICS[id]])}</i></button><b>${esc(l.title)}</b></div>`; };
  paint(`${pickCert()}${news.map(x => `<section class="nws">${bull(x[0], 84)}<p>${x[1]}</p><button class="xs" data-nw aria-label="Fechar">${IC.x}</button></section>`).join("")}
  ${rc ? `<section class="nws ari" data-k="${rc.k}">${bull(rc.pose, 104)}<div><p>${esc(rc.t)}</p>${rc.bt ? `<a class="btn" href="#${rc.href}">${rc.bt}</a>` : ""}</div><button class="xs" data-ar="${rc.k}" aria-label="Fechar recado">${IC.x}</button></section>` : ""}
  ${fst ? `<section class="hi">${fala("Oi! Eu sou o Touro CPA. Bora descobrir de onde você parte?", "oi", 150)}<a class="btn" href="#diagnostico">Fazer o diagnóstico</a><a class="btn sec" href="#s-${nx}">Começar do zero</a><small>São 16 questões, sem nota. O app se ajusta ao que você já sabe.</small><a class="hwl" href="#como">Como funciona e quanto tempo leva</a></section>` : `<a class="meta" href="#perfil"><span><b>${xp >= S.goal ? "Meta de hoje batida!" : "Meta de hoje"}</b><small>${xp} de ${S.goal} XP${n > 0 ? `, prova em ${pl(n, "dia", "dias")}` : ""}</small></span>${bar(Math.min(1, xp / S.goal))}</a>`}
  ${U.map(u => { const a = g; g += u.l.length; const dn = unitDone(u), op = S.bau[u.key], isC = u === cu, spots = u.l.map((_, k) => a + k).filter(k => Math.abs(OFF[k % 8]) === 84);
    return `<section class="unit u${c.id === "cpa" ? u.ti : 9}" data-u="${u.key}"><div class="uh"><div><h2>${u.n}</h2><small>${[u.p, u.w + "% da prova"].filter(Boolean).join(", ")}</small></div><small>${u.l.filter(passed).length}/${u.l.length}</small></div><div class="way">${u.l.map((id, k) => node(id, a + k)).join("")}
    ${spots.slice(0, 1).map(k => `<div class="tw ${OFF[k % 8] < 0 ? "rt" : "lt"}" style="top:${(k - a) * 148 + (isC && due >= 6 && u.l.indexOf(nx) <= k - a ? 148 : 0) + 6}px">${bull(isC ? "calmo" : dn ? "moeda" : "dorme", 116)}</div>`).join("")}
    <div class="node bau ${op ? "open" : dn ? "ready" : ""}" style="--x:${OFF[g % 8]}px"><button data-bau="${u.key}" aria-label="Baú da unidade${op ? ", já aberto" : dn ? ", pronto para abrir" : ", fechado"}">${bauS(op)}</button><small>${op ? "Aberto" : dn ? "Toque para abrir" : "Baú da unidade"}</small></div></div></section>`; }).join("")}
  <p class="note">Material de estudo próprio, sem vínculo com a Anbima e sem garantia de aprovação. Regras conferidas em 29/12/2026. Antes da prova, confira o edital e o programa em vigor no site da Anbima.</p>`);
  bindCert(); $$("[data-nw]").forEach(b => b.onclick = () => { news = []; home(); }); cena(rc, fst); $$("[data-ar]").forEach(b => b.onclick = () => { ari.fecha(b.dataset.ar); const x = b.closest(".ari"); x.remove(); });
  const shut = () => { $$(".pop").forEach(x => x.remove()); $$("[data-n]").forEach(b => b.setAttribute("aria-expanded", "false")); };
  $$("[data-n]").forEach(b => b.onclick = () => { const id = b.dataset.n, was = b.getAttribute("aria-expanded") === "true"; shut(); if (was) return; snd("clique"); b.setAttribute("aria-expanded", "true"); const d = ptDone(id), N = ptN(id), done = passed(id), ahead = !done && id !== nx && !d && L(id).best == null, v = lv1(id), pw = d >= N;
    b.parentNode.insertAdjacentHTML("beforeend", `<div class="pop" role="dialog" aria-label="${esc(LES[id].title)}"><b>${esc(LES[id].title)}</b><p>${done ? `Prova: ${pc(L(id).best)}${v != null ? `. Domínio: ${lvName(v).toLowerCase()}` : ""}` : pw ? "Só falta a prova da lição: 8 questões." : `Etapa ${d + 1} de ${N}, uns 3 minutos`}</p><a class="btn w" href="#${done ? "r-" + id : stepOf(id)}">${done ? "Praticar de novo" : pw ? "Fazer a prova" : ahead ? "Começar mesmo assim" : d ? "Continuar" : "Começar"}</a><div class="lk"><a href="#l-${id}">Resumo</a>${done ? `<a href="#p-${id}">Refazer a prova</a>` : pw ? "" : `<a href="#p-${id}">Já sei, ir para a prova</a>`}</div></div>`); const p = $(".pop"); p.scrollIntoView({ block: "nearest", behavior: "smooth" }); });
  $$("[data-bau]").forEach(b => b.onclick = () => { const k = b.dataset.bau, u = U.find(x => x.key === k); if (S.bau[k]) return; if (unitDone(u)) go("u-" + k); else { snd("clique"); b.classList.remove("no"); void b.offsetWidth; b.classList.add("no"); b.nextElementSibling.textContent = `Faltam ${pl(u.l.filter(x => !passed(x)).length, "lição", "lições")}`; } });
  const m = $(".node.now"); if (m && !rc && lessons(c).indexOf(nx) > 1) scrollTo(0, m.getBoundingClientRect().top + scrollY - innerHeight * .42);
}
// ---------- ofensiva, baú, corações ----------
const wkRow = () => { const wd = (new Date().getDay() + 6) % 7; return `<div class="week" role="img" aria-label="Dias estudados nesta semana">${["S", "T", "Q", "Q", "S", "S", "D"].map((x, k) => { const d = plus(k - wd), y = S.days[d], f = S.froz[d]; return `<span class="${y ? "on" : f ? "ice" : ""} ${k === wd ? "now" : ""}"><i>${y ? IC.ok : f ? gelo : ""}</i>${x}</span>`; }).join("")}</div>`; };
function after(cb) { if (!S.days[today()] || S.stk === today()) return cb(); S.stk = today(); save(); snd("fogo"); snd("muu", { em: 1.05, d: .38, tom: 1.08 }); vib([30, 60, 30]); const n = streak();
  paint(`<section class="res full1"><div class="fire">${IC.fire}<strong>${n}</strong></div><h1>${n === 1 ? "Ofensiva acesa!" : `${n} dias de ofensiva!`}</h1>${wkRow()}${fala("ofensiva", "festa", 130)}<button class="btn" id="nx">Continuar</button></section>`, null, true); $("#nx").onclick = cb; }
function chest(key) {
  const u = Object.values(UNITS).flat().find(x => x.key === key); if (!u || !unitDone(u) || S.bau[key]) return go("inicio");
  paint(`<section class="res full1"><h1>Unidade completa!</h1><p>${esc(u.n)}${u.p ? ", " + u.p.toLowerCase() : ""}</p><button class="chest" id="ch" aria-label="Abrir o baú">${bauS(false)}</button><p id="rw" role="status">Toque no baú para abrir</p>${fala("bau", "oi", 130)}<button class="btn" id="nx" hidden>Continuar</button></section>`, null, true);
  $("#ch").onclick = () => { if (S.bau[key]) return; const co = 30 + Math.floor(Math.random() * 5) * 5, ice = S.fz < 2; S.bau[key] = 1; S.co += co; if (ice) S.fz++; save(); head(); snd("bau"); vib([20, 40, 20, 40, 60]); $("#ch").innerHTML = bauS(true) + conf(); $("#ch").classList.add("op"); $("#rw").innerHTML = `<b class="rw">${moeda} ${co} moedas</b>${ice ? `<b class="rw">${gelo} 1 congelamento</b>` : ""}`; humor($(".fala"), "festa", "pula"); $("#nx").hidden = false; };
  $("#nx").onclick = () => go("inicio");
}
function hearts() {
  const n = lp.hearts(), inf = S.cfg.inf, w = lp.wait(), full = inf || n >= lp.HP;
  paint(`<section class="res"><h1>${inf ? "Corações desligados" : n ? pl(n, "coração", "corações") : "Sem corações"}</h1><div class="hs">${Array.from({ length: lp.HP }, (_, i) => heart(inf || i < n)).join("")}</div>${fala(full ? "Tudo cheio. Pode errar sem medo." : "semvida", full ? "oi" : n ? "calmo" : "triste", 140)}
  <p>${inf ? "Você estuda sem limite de erros." : full ? "Cada erro numa etapa da trilha custa um. Treino, revisão e provas não gastam." : `Volta 1 em ${w} min. Treino, revisão e provas não gastam corações.`}</p>
  <div class="row col">${paused ? `<button class="btn" id="bk1" ${n || inf ? "" : "disabled"}>Voltar para a lição</button>` : ""}${full ? "" : `<a class="btn ${paused && n ? "sec" : ""}" href="#s-cura">Treinar e ganhar 1 coração</a><button class="btn sec" id="buy" ${S.co >= 30 ? "" : "disabled"}>${moeda} Encher por 30 moedas</button>`}<a class="btn sec" href="#inicio">Trilha</a></div></section>
  <section class="pan"><label class="sw"><span><b>Estudar sem corações</b><small>Para quem está com a prova perto</small></span><input type="checkbox" id="inf" ${inf ? "checked" : ""}></label></section>`);
  if ($("#buy")) $("#buy").onclick = () => { if (S.co < 30) return; S.co -= 30; lp.heal(5); snd("moeda"); snd("cura", { em: .2 }); hearts(); head(); };
  if ($("#bk1")) $("#bk1").onclick = resume; $("#inf").onchange = e => { S.cfg.inf = e.target.checked ? 1 : 0; save(); hearts(); head(); };
}
// ---------- liga ----------
const badge = t => { const [, a, b] = lp.TIER[t]; return `<svg class="tier" viewBox="0 0 80 88" aria-hidden="true"><path d="M40 4L74 16V44Q74 70 40 84Q6 70 6 44V16Z" fill="${b}"/><path d="M40 11L67 21V44Q67 64 40 76Q13 64 13 44V21Z" fill="${a}"/><path d="M40 24l6 12 13 2-9.500 9 2.500 13-12-6.500-12 6.500 2.500-13-9.500-9 13-2z" fill="#fff" opacity=".9"/></svg>`; };
function league() {
  const g = S.lg, T = lp.table(g.w, g.tier, lp.now()), me = T.findIndex(x => x.me), left = 7 - ((new Date().getDay() + 6) % 7), CL = ["#1cb0f6", "#a560e8", "#ff8a5c", "#2fae4e", "#ef6a9b", "#ffc42e"], x0 = T[me].xp;
  paint(`<header class="lg">${badge(g.tier)}<h1>Liga ${lp.TIER[g.tier][0]}</h1><p>${left === 1 ? "Termina hoje à meia-noite" : `Faltam ${left} dias`}. ${g.tier < 4 ? "Os 5 primeiros sobem." : "Você está no topo."}</p></header>
  ${x0 ? "" : fala("Faça uma etapa hoje para entrar na disputa.", "oi", 110)}
  <ol class="rank">${T.map((x, i) => `${i === lp.Liga.up && g.tier < 4 ? '<li class="zn up">Zona de subida</li>' : ""}${i === lp.Liga.size - lp.Liga.down && g.tier ? '<li class="zn dn">Zona de queda</li>' : ""}<li class="${x.me ? "me" : ""}"><b class="po">${i + 1}</b>${x.me ? face(cur(), 44, "ok") : `<span class="av" style="background:${CL[x.n.length % 6]}">${x.n[0]}</span>`}<span><b>${esc(x.n)}</b>${x.bot ? "<small>robô</small>" : ""}</span><b>${x.xp} XP</b></li>`).join("")}</ol>
  <p class="note">Por enquanto os adversários são robôs. Disputar com outras pessoas depende de contas e de um servidor.</p>`);
}
// ---------- perfil ----------
let mon = 0;
function calM() { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + mon); const y = d.getFullYear(), m = d.getMonth(), n = new Date(y, m + 1, 0).getDate(), s = (d.getDay() + 6) % 7; return `<div class="ch"><button class="ib" id="m0" aria-label="Mês anterior">${IC.back}</button><b>${d.toLocaleDateString("pt-BR", { month: "long", year: "numeric" })}</b><button class="ib" id="m1" aria-label="Próximo mês" ${mon ? "" : "disabled"}>${IC.go}</button></div><div class="cal">${"STQQSSD".split("").map(x => `<small>${x}</small>`).join("")}${"<i></i>".repeat(s)}${Array.from({ length: n }, (_, i) => { const k = dk(new Date(y, m, i + 1)), on = S.days[k], f = S.froz[k]; return `<span class="${on ? "on" : f ? "ice" : ""} ${k === today() ? "td" : ""}" ${on ? `title="${on} XP"` : ""}>${i + 1}</span>`; }).join("")}</div>`; }
function perfil() {
  const c = cur(), p = plan(c), d = S.date[c.id], ls = lessons(c), kn = ls.filter(x => lv1(x) != null), est = kn.length >= ls.length * .4 ? c.themes.reduce((t, th) => t + th[2] * th[3].reduce((q, x) => q + (lv1(x) == null ? .35 : lv1(x)), 0) / th[3].length, 0) : null, st1 = streak();
  paint(`${pickCert()}<section class="pf">${bull(st1 > 2 ? "moeda" : "oi", 130)}<div class="stt"><div>${IC.fire}<b>${st1}</b><small>ofensiva</small></div><div>${IC.star}<b>${S.xp}</b><small>XP</small></div><div>${moeda}<b>${S.co}</b><small>moedas</small></div><div>${gelo}<b>${S.fz}</b><small>gelo</small></div></div></section>
  <a class="btn sec" href="#como">Como funciona</a>
  <section class="pan"><h2>Ofensiva</h2><div id="cal">${calM()}</div><p>Recorde: <b>${pl(lp.best(), "dia", "dias")}</b>. ${S.fz ? `Você tem ${pl(S.fz, "congelamento guardado", "congelamentos guardados")}: se faltar um dia, ele segura a ofensiva sozinho.` : "Sem congelamento guardado: se faltar um dia, a ofensiva zera."}</p><button class="btn sec" id="ice" ${S.fz < 2 && S.co >= 50 ? "" : "disabled"}>${gelo} ${S.fz >= 2 ? "Máximo de 2 guardados" : "Comprar por 50 moedas"}</button></section>
  <section class="pan"><h2>Meta diária</h2><div class="gls">${[[20, "Leve"], [40, "Regular"], [80, "Forte"], [120, "Intensa"]].map(([v, n]) => `<button data-g="${v}" aria-pressed="${S.goal === v}"><b>${n}</b><small>${v} XP</small></button>`).join("")}</div></section>
  <section class="pan"><h2>Plano de hoje</h2><div class="todo">${p.t.map(([k, t, s, href, min, ok]) => `<a href="#${href}" class="${ok ? "ok" : ""}"><i>${ok ? IC.ok : ""}</i><span><b>${t}</b><small>${esc(s)}</small></span><small>${ok ? "Feito" : min + " min"}</small></a>`).join("")}</div><label for="exam">Data da sua prova</label><input type="date" id="exam" value="${esc(d || "")}"><p>${p.msg}</p></section>
  <section class="pan"><h2>Domínio por tema</h2>${est != null ? `<p>Pelo que você respondeu até aqui, a estimativa para uma prova hoje é de <b>${Math.round(est)} de ${c.n}</b>. Passa com ${c.ok}. É uma conta do app, não uma garantia.</p>` : "<p>Responda mais um pouco e eu estimo sua nota.</p>"}${c.themes.map(t => { const v = level(t[3]); return `<div class="th"><span>${t[0]}</span><small>${t[1]}% da prova</small>${bar(v || 0)}<small class="full">Trilha ${pc(part(t[3]))} <em class="lv ${lvCls(v)}">${lvName(v)}</em></small></div>`; }).join("")}${c.id === "cpa" ? `<a class="btn sec" href="#mapa">Ver os 87 assuntos do programa</a>` : ""}<p class="note">${c.n} questões, ${c.ok} acertos para passar, 2h30, ${c.fee}. ${c.pre}.</p></section>
  <section class="pan"><h2>Ajustes</h2>${[["som", "Sons", "Efeitos e a voz do Tourinho"], ["vib", "Vibração", navigator.vibrate ? "A cada resposta" : "Este aparelho não permite pelo navegador"], ["inf", "Estudar sem corações", "Para quem está com a prova perto"], ["ari", "Tourinho arisco", "Provoca quando seu ritmo cai"]].map(([k, a, b]) => `<label class="sw"><span><b>${a}</b><small>${b}</small></span><input type="checkbox" data-cf="${k}" ${S.cfg[k] ? "checked" : ""} ${k === "vib" && !navigator.vibrate ? "disabled" : ""}></label>`).join("")}</section>
  <details class="pan"><summary>Guardar ou recuperar meu progresso</summary><p>O progresso fica só neste aparelho. Copie o código abaixo para levar a outro, ou cole um código salvo e toque em recuperar.</p><label for="bk">Código do progresso</label><textarea id="bk" rows="3"></textarea><div class="row"><button class="btn sec" id="bkc">Copiar</button><button class="btn sec" id="bkr">Recuperar</button></div><p id="bkm" role="status"></p></details>`);
  bindCert(); const again = () => { const y = scrollY; perfil(); head(); scrollTo(0, y); };
  const bc = () => { $("#m0").onclick = () => { mon--; $("#cal").innerHTML = calM(); bc(); }; $("#m1").onclick = () => { mon++; $("#cal").innerHTML = calM(); bc(); }; }; bc();
  $("#ice").onclick = () => { if (S.co < 50 || S.fz > 1) return; S.co -= 50; S.fz++; save(); snd("bau"); again(); };
  $$("[data-g]").forEach(b => b.onclick = () => { S.goal = +b.dataset.g; save(); snd("clique"); again(); }); $$("[data-cf]").forEach(b => b.onchange = () => { S.cfg[b.dataset.cf] = b.checked ? 1 : 0; save(); head(); if (b.dataset.cf === "som") { if (S.cfg.som) som.entra("muu", () => 1); else som.cala(); } });
  $("#exam").onchange = e => { S.date[c.id] = e.target.value; save(); again(); };
  $("#bk").value = JSON.stringify(S);
  $("#bkc").onclick = async () => { try { await navigator.clipboard.writeText(JSON.stringify(S)); $("#bkm").textContent = "Código copiado."; } catch (e) { $("#bk").select(); $("#bkm").textContent = "Selecionei o código. Copie pelo menu do aparelho."; } };
  $("#bkr").onclick = () => { try { const r = JSON.parse($("#bk").value); if (!r || r.v !== 1 || typeof r.les !== "object" || typeof r.xp !== "number") throw 0; load(r); save(); route(); } catch (e) { $("#bkm").textContent = "Esse código não parece válido. Cole o texto inteiro."; } };
}

// ---------- como funciona ----------
// Os números saem do próprio banco. O tempo é conta: 3 min por etapa e 4 min por prova de lição (8 questões), sem revisão nem simulados.
function como() {
  const c = CERTS[0], ls = lessons(c), et = ls.reduce((n, id) => n + ptN(id), 0), mn = et * 3 + ls.length * 4, h = Math.round(mn / 60), nq = id => lessons(CERTS.find(x => x.id === id)).reduce((n, l) => n + POOL[l].length, 0);
  const lk = new Set(SIMS.flatMap(s => s.t)).size, novo = !S.xp && !S.diag.cpa, wk = m => { const d = Math.ceil(mn / m); return d > 14 ? `umas ${Math.round(d / 7)} semanas` : `uns ${d} dias`; }, li = a => `<ul class="hw">${a.map(x => `<li>${fmt(x)}</li>`).join("")}</ul>`;
  const sec = (t, p, body, cls = "") => `<section class="pan ${cls}"><div class="hwt"><h2>${t}</h2>${bull(p, 76)}</div>${body}</section>`;
  paint(`<a class="bk" href="#${novo ? "inicio" : "perfil"}">${IC.back} ${novo ? "Trilha" : "Perfil"}</a><header class="hi"><h1>Como funciona</h1>${fala("Antes de você gastar seu tempo, vou ser sincero: quanto leva, o que eu faço bem e o que eu não prometo.", "oi", 130)}</header>
  ${sec("Tempo de estudo, sem enrolar", "pensa", `<p>A primeira volta na CPA tem <b>${ls.length} lições curtas</b> e leva <b>umas ${h} horas</b>. São ${et} etapas de uns 3 minutos e uma prova rápida no fim de cada lição.</p>
  <table class="hwr"><caption>Tempo para terminar a trilha</caption><tbody>${[[15, "15 min por dia"], [30, "30 min por dia"], [60, "1 hora por dia"]].map(([m, t]) => `<tr><td>${t}</td><td>${wk(m)}</td></tr>`).join("")}</tbody></table>
  <p>Depois, reserve mais 1 a 2 semanas para revisão e simulados. Cada simulado completo leva até 2h30.</p><p class="note">É uma estimativa pelo tamanho das lições. Seu ritmo pode ser outro.</p><p class="hwq">Quem não abre o app não aprende com ele. Eu só faço seus minutos renderem.</p>`)}
  ${sec("Eficiência", "estuda", li([`**O que você erra volta, o que domina espaça.** Uso o FSRS, método de repetição espaçada que também existe no Anki.`, `**Nem fácil, nem impossível.** Procuro exercícios que você tenha uns ${Math.round(Motor.TARGET * 100)}% de chance de acertar.`, `**${nq("cpa")} questões na CPA**, com explicação de cada alternativa. Entram perguntas autorais, casos de clientes e contas com números variados.`]))}
  ${sec("Programa de desenvolvimento", "moeda", li([`**Diagnóstico** de 16 questões para saber de onde você parte.`, `**Plano do dia** que se ajusta à data da sua prova.`, `**Mapa dos ${PROG.length} assuntos** do programa da CPA, para ver o que falta.`, `**${SIMS.length} simulados inéditos** com 50 itens, relógio de 2h30 e a mesma nota de corte da prova: ${c.ok} acertos.`, `**${TREES.length} atendimentos a clientes** em árvore de decisão. ${TREES.length - lk} já estão abertos e ${lk} abrem quando você faz os simulados.`]))}
  ${sec("Diversão, nosso diferencial", "festa", li([`**${GAMES.length} jogos na CPA**: ${GAMES.map(g => g[1].toLowerCase()).join(", ")}. Errou no jogo, o assunto volta na revisão.`, `**11 formatos de exercício**: arrastar, ordenar, ligar, calcular, atender e outros.`, `**Ofensiva, corações, baús e liga semanal** para dar vontade de voltar amanhã. Na liga, por enquanto, os adversários são robôs.`, `**Tourinho arisco**: eu provoco quando seu ritmo cai. Só uso os seus números e os da liga, e dá para desligar no Perfil.`]))}
  ${sec("O que a gente não promete", "calmo", li([`**Aprovação.** Ninguém pode garantir, nem eu. A estimativa de nota é uma conta do app.`, `**Questões oficiais.** As nossas são autorais. Não temos vínculo com a Anbima.`, `**Aula.** Não há videoaula nem professor ao vivo. É treino diário no celular.`, `**C‑Pro R e C‑Pro I no mesmo nível.** Elas ainda são menores: ${nq("r")} e ${nq("i")} questões.`, `**Cópia na nuvem.** Seu progresso fica só neste aparelho. No Perfil, dá para copiar um código e levar a outro.`]), "hwn")}
  <section class="hi">${fala(novo ? "Combinado? Então vamos ver de onde você parte." : "Combinado? Então bora para a próxima.", "oi", 110)}${novo ? `<a class="btn" href="#diagnostico">Fazer o diagnóstico</a><a class="btn sec" href="#inicio">Ir para a trilha</a>` : `<a class="btn" href="#inicio">Voltar para a trilha</a>`}</section>`, "cpa");
}

// ---------- mapa do programa ----------
function mapa() {
  S.cert = "cpa"; const T = { 1: "Sistema financeiro", 2: "Produtos", 3: "Relacionamento com o cliente", 4: "Inovação" }, cov = PROG.filter(p => !p[3]).length;
  paint(`<a class="bk" href="#perfil">${IC.back} Perfil</a><header class="hd">${face(CERTS[0], 84, "estuda")}<div><h1>Mapa do programa</h1><p>Programa detalhado da CPA, versão 1.2, item por item.</p></div></header>
  <section class="pan on"><p><b>${PROG.length} assuntos</b> do programa: ${cov} com lição, exemplos e questões${PROG.length - cov ? ` e ${PROG.length - cov} com <b>visão básica</b>, que ainda vamos aprofundar.` : " e nenhum só com visão básica."} O próprio edital avisa que o programa orienta, mas não é lista fechada.</p></section>
  ${[1, 2, 3, 4].map(k => `<section class="unit"><div class="uh"><h2>${T[k]}</h2><small>${CERTS[0].themes[k - 1][1]}% da prova</small></div><div class="prog">${PROG.filter(p => +p[0][0] === k).map(p => { const v = level(p[2]), done = p[2].every(passed); return `<div><small>${p[0]}</small><span><b>${p[1]}</b>${p[3] ? " <small>visão básica</small>" : ""}<span class="chips">${p[2].map(id => `<a href="#l-${id}">${esc(LES[id].title)}</a>`).join("")}</span></span><em class="lv ${done && v == null ? "g" : lvCls(v)}">${done && v == null ? "Feito" : lvName(v)}</em></div>`; }).join("")}</div></section>`).join("")}`, "cpa");
}


// ---------- resumo da lição ----------
function lesson(id) {
  const c = certOf(id), l = LES[id], t = themeOf(id), v = lv1(id), d = ptDone(id), N = ptN(id);
  paint(`<a class="bk" href="#inicio">${IC.back} Trilha</a><header class="lh">${spot(id)}<p>${c.name}, ${t[0]}</p><h1>${esc(l.title)}</h1><p>${esc(l.sub)}</p><em class="lv ${lvCls(v)}">${lvName(v)}</em></header>
  <div class="row"><a class="btn" href="#${d < N ? "s-" + id : passed(id) ? "r-" + id : "p-" + id}">${d < N ? `Fazer a etapa ${d + 1} de ${N}` : passed(id) ? "Praticar" : "Fazer a prova da lição"}</a>${d ? Array.from({ length: d }, (_, k) => `<a class="btn sec" href="#s-${id}-${k + 1}">Etapa ${k + 1}</a>`).join("") : ""}${d >= N && !passed(id) ? "" : `<a class="btn sec" href="#p-${id}">Prova da lição${L(id).best != null ? ", " + pc(L(id).best) : ""}</a>`}</div>
  <section class="stack"><h2>Resumo para decorar</h2><dl>${l.k.map(k => `<div><dt>${esc(k[0])}</dt><dd>${esc(k[1])}</dd></div>`).join("")}</dl></section>`, c.id);
}

// ---------- sessão adaptativa: conceito curto, exercício, conceito, jogo ----------
const EX = Exerc({ esc, fmt, shuf, Q, IT, face: (z, m) => face(cur(), z, m), who, I, bull, snd });
const GAME = ["pares", "raio", "ordem", "arrasta", "lacuna", "erro"];
let ses = null, paused = null;
const foot = (prev, label, off) => `<div class="foot" id="ft"><div class="fb" id="fb" role="status"></div><nav><button class="btn sec" id="pv" ${prev ? "" : "disabled"} aria-label="Voltar">${IC.back}</button><button class="btn" id="nx" ${off ? "disabled" : ""}>${label}</button></nav></div>`;
function tell(ok, why, combo, tom) { $("#fb").innerHTML = `${face(cur(), 56, tom ? tom.m : ok ? "festa" : "sad")}<div><b>${tom ? tom.t : (combo > 4 && combo % 5 === 0 ? S.cfg.ari ? ari.frase("sequencia", { n: combo }) : `${combo} seguidas! ${diz("combo")}` : diz(ok ? "acerto" : "erro"))}</b>${fmt(String(why).replace(/^Certo\. /, ""))}</div>`; $("#ft").className = "foot " + (ok ? "r" : "w"); $("#nx").disabled = false; }
function graph(k, d) {
  const W = 340, H = 190;
  if (k === "bars") { const mx = Math.max(...d.map(x => x[1])), mn = Math.min(...d.map(x => x[1])), z = mn / mx > .8 ? mn - (mx - mn) * 1.2 : 0, w = W / d.length; return `<svg class="gr" viewBox="0 0 ${W} ${H}" role="img" aria-label="${d.map(x => esc(x[0]) + ": " + x[1].toLocaleString("pt-BR")).join("; ")}">${d.map(([n, v], i) => { const h = (v - z) / (mx - z) * 125; return `<rect x="${i * w + 6}" y="${155 - h}" width="${w - 12}" height="${h}" rx="7"/><text x="${i * w + w / 2}" y="${148 - h}">${v.toLocaleString("pt-BR")}</text><text class="s" x="${i * w + w / 2}" y="178">${esc(n)}</text>`; }).join("")}</svg>`; }
  const all = d.s.flatMap(x => x[1]), mx = Math.max(...all), px = i => 14 + i * (W - 74) / (d.x.length - 1), py = v => 160 - v / mx * 140;
  return `<svg class="gr" viewBox="0 0 ${W} ${H}" role="img" aria-label="${d.s.map(([n, v]) => esc(n) + ": " + v.join(", ")).join("; ")}"><path class="ax" d="M10 160H${W - 50}"/>${d.x.map((t, i) => `<text class="s" x="${px(i)}" y="182">${esc(t)}</text>`).join("")}${d.s.map(([n, v], j) => `<path class="l${j}" d="M${v.map((y, i) => px(i) + " " + py(y)).join("L")}"/><text class="e t${j}" x="${W - 56}" y="${py(v[v.length - 1]) + 4}">${esc(n)}</text>`).join("")}</svg>`;
}
function session(kind, les, part) {
  const c = les ? certOf(les) : cur(); S.cert = c.id; save(); const bg = begun(c), slots = [];
  if (kind === "part") { if (!S.cfg.inf && !lp.hearts()) { paused = null; return hearts(); }
    part = part != null ? Math.min(part, ptN(les) - 1) : Math.min(ptDone(les), ptN(les) - 1); const con = PT[les][part];
    // cada conceito é seguido de um exercício sobre ele; depois alterna novidade, revisão disfarçada e jogo
    con.forEach((i, k) => { slots.push({ c: i }); if (LES[les].s[i][0] !== "m") slots.push({ e: "new", at: i }); if (con.length < 4 || k % 2) slots.push({ e: k % 2 ? "jogo" : "due", at: i }); });
    while (slots.filter(s => s.e).length < 7) slots.push({ e: slots.length % 2 ? "new" : "due" }); slots.push({ e: "jogo" }); }
  else for (let i = 0; i < (kind === "cura" ? 6 : 10); i++) slots.push({ e: i % 4 === 3 ? "jogo" : les ? "new" : "due" });
  const rest = avail(bg.length ? bg : [nextOf(c) || lessons(c)[0]]);
  ses = { kind, les, part, c, slots, i: 0, redo: [], used: new Set(), count: {}, last: "", top: kind === "part" ? PT[les][part][0] : 99, own: les ? avail([les]) : rest, rest, ok: 0, n: 0, combo: 0, best: 0, t0: Date.now(), done: 0 };
  ari.zera(); som.zera(); step();
}
function choose(sl) {
  const s = ses, ctx = { used: s.used, last: s.last, count: s.count }, tau = s.own.filter(x => x.sl <= s.top).map(x => sl.at != null && x.sl === sl.at ? { ...x, w: .55 } : x), only = a => a.map(x => ({ ...x, f: x.f.filter(f => GAME.includes(f)) })).filter(x => x.f.length), go2 = (a, o) => a.length ? Motor.pick(S, a, { ...ctx, ...o }) : null;
  const wk = () => s.rest.map(x => { const v = lv1(x.les); return { ...x, w: v == null ? 0 : (.75 - v) * .9 }; });
  if (sl.e === "due") return go2(s.rest, { want: "due" }) || (s.kind === "part" ? go2(tau) : go2(wk()));
  if (sl.e === "jogo") return go2(only(tau)) || go2(only(s.rest)) || go2(tau);
  return go2(tau) || go2(s.own.filter(x => x.sl < 99)) || go2(wk());
}
function step() {
  const s = ses; if (!s) return go("inicio"); if (s.i < s.slots.length) { const sl = s.slots[s.i]; if (sl.c != null) { s.top = Math.max(s.top, sl.c); return concept(sl.c); } const p = choose(sl); if (!p) { s.i++; return step(); } return exer(p.it, p.f); }
  const r = s.redo.shift(); if (r) { const fs = r.it.f.filter(f => f !== r.f), f = fs.length ? fs.map(f => [Math.abs(Motor.predict(S, r.it, f) - .8), f]).sort((a, b) => a[0] - b[0])[0][1] : r.f; return exer(r.it, f, true); }
  endSes();
}
const frame = (body, ft, cls = "") => { const s = ses, tot = s.slots.length + s.redo.length + (s.extra || 0); return `<div class="st"><div class="top2"><div class="bar2"><button class="ib" id="quit" aria-label="Sair">${IC.x}</button><span class="bar"><i style="width:${pc(s.done / Math.max(tot, 1))}"></i></span>${s.kind === "part" && !S.cfg.inf ? `<span class="hp" id="hp">${heart(1)}${lp.hearts()}</span>` : ""}</div></div><article class="${cls}">${body}</article>${ft}</div>`; };
const ft1 = (label, off) => `<div class="foot" id="ft"><div class="fb" id="fb" role="status"></div><nav><button class="btn" id="nx" ${off ? "disabled" : ""}>${label}</button></nav></div>`;
function quit() { $("#quit").onclick = () => { document.body.insertAdjacentHTML("beforeend", `<div class="ov" id="ov" role="dialog" aria-modal="true" aria-label="Sair"><div>${bull("triste", 130)}<h2>Já vai?</h2><p>Você perde o avanço desta ${ses.kind === "part" ? "etapa" : "sessão"}. O que respondeu fica guardado.</p><button class="btn" id="stay">Continuar aqui</button><button class="btn sec" id="leave">Sair</button></div></div>`); $("#stay").focus(); $("#stay").onclick = () => $("#ov").remove(); $("#leave").onclick = () => { $("#ov").remove(); ses = null; go("inicio"); }; }; }
function next() { ses.done++; if (ses.i < ses.slots.length) ses.i++; step(); }
function concept(i) {
  const s = LES[ses.les].s[i], k = s[0], N = LES[ses.les]; let h = "", rev = null, lab = "Continuar";
  if (k === "m") h = `<div class="fala big1">${bull("oi", 190)}<p class="bub">${fmt(s[1])}</p></div>`;
  if (k === "t") { const P = s[2].split("\n\n"); h = `<h1>${esc(s[1])}</h1><div class="fala">${bull("calmo", 104)}<div class="bubs">${P.map((x, j) => `<p class="bub" ${j ? "hidden" : ""}>${fmt(x)}</p>`).join("")}</div></div>`; if (P.length > 1) rev = () => { const b = $(".bubs [hidden]"); if (b) b.hidden = false; return !$(".bubs [hidden]"); }; }
  if (k === "b") h = `<div class="bg1">${bull("moeda", 120)}<strong class="big">${esc(s[1])}</strong><p>${fmt(s[2])}</p></div>`;
  if (k === "l") { const R = s[2].map(x => x.match(/^\*\*(.+?)\*\*(?::|,)? ?(.*)$/)), flip = R.every(m => m && m[2].length > 3); h = `<div class="ask">${bull("estuda", 92)}<h1 class="bub">${esc(s[1])}</h1></div>${flip ? `<div class="flips">${R.map((m, j) => `<button class="flip ${j ? "" : "on"}" aria-expanded="${!j}"><b>${esc(m[1])}</b><span>${fmt(m[2][0].toUpperCase() + m[2].slice(1))}</span></button>`).join("")}</div>` : `<ul>${s[2].map(x => `<li>${fmt(x)}</li>`).join("")}</ul>`}`; if (flip) { lab = "Abrir todos"; rev = () => { $$(".flip").forEach(b => { b.classList.add("on"); b.setAttribute("aria-expanded", "true"); }); return true; }; } }
  if (k === "tb") { h = `<div class="ask">${bull("pensa", 92)}<h1 class="bub">${esc(s[1])}</h1></div><p class="note">Tente adivinhar e toque para conferir.</p><div class="scroll"><table><thead><tr>${s[2].map(x => `<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>${s[3].map((r, a) => `<tr>${r.map((x, j) => `<td>${j === r.length - 1 && a ? `<button class="tap" aria-label="Mostrar">?</button><span hidden>${fmt(x)}</span>` : fmt(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`; lab = "Mostrar tudo"; rev = () => { $$(".tap").forEach(b => { b.nextElementSibling.hidden = false; b.remove(); }); return true; }; }
  if (k === "g") h = `<h1>${esc(s[1])}</h1>${graph(s[2], s[3])}<p class="note">${esc(s[4])}</p>`;
  if (k === "x") { let x = 0; h = `<p class="kind">Exemplo resolvido</p><h1 class="qq">${esc(s[1])}</h1><div class="fala">${bull("estuda", 92)}<p class="bub">${fmt(s[2])}</p></div><ol class="steps">${s[3].map(z => `<li hidden>${fmt(z)}</li>`).join("")}</ol><p class="ans" hidden>${fmt(s[4])}</p>`; lab = "Primeiro passo"; rev = () => { const e = $(".steps li[hidden]") || $(".ans"); e.hidden = false; e.scrollIntoView({ block: "nearest", behavior: "smooth" }); $("#nx").textContent = $(".steps li[hidden]") ? "Próximo passo" : "Ver a resposta"; return e.className === "ans"; }; }
  paint(frame(h, ft1(lab), "k-" + k), ses.c.id, true); quit();
  const free = () => { rev = null; $("#nx").textContent = "Continuar"; };
  $("#nx").onclick = () => { snd("clique"); if (rev) { if (rev()) free(); return; } next(); };
  $$(".flip").forEach(b => b.onclick = () => { snd("clique"); b.classList.toggle("on"); b.setAttribute("aria-expanded", b.classList.contains("on")); if ($$(".flip").every(x => x.classList.contains("on"))) free(); });
  $$(".tap").forEach(b => b.onclick = () => { snd("par"); b.nextElementSibling.hidden = false; b.remove(); if (!$(".tap")) free(); });
}
function exer(it, f, redo) {
  const s = ses, x = EX.make(f, it), t0 = Date.now(); let chk = null, end = false; s.used.add(it.id); s.last = f; s.count[f] = (s.count[f] || 0) + 1;
  paint(frame(`<p class="kind">${redo ? '<em class="lv m">Mais uma chance</em> ' : ""}${x.kind}</p>${x.html}`, ft1("Verificar", true), "ex f-" + f), s.c.id, true); quit(); $("article").dataset.it = it.id; if (x.auto) $("#ft").classList.add("mute");
  const done = r => { if (end) return; end = true; let perdeu = 0; const sec = (Date.now() - t0) / 1000; s.n++;
    if (r.parts) r.parts.forEach(([id, ok]) => { learn(id, f, ok, sec / r.parts.length); s.used.add(id); }); else learn(it.id, f, r.ok, sec);
    if (Q(it.id) && /^(mcq|num|julga)$/.test(f)) { S.seen[it.id] = (S.seen[it.id] || 0) + 1; if (!r.ok) S.wrong[it.id] = 1; else if (f !== "julga") delete S.wrong[it.id]; }
    if (r.ok) { s.ok++; s.combo++; s.best = Math.max(s.best, s.combo); } else { s.combo = 0; if (!redo && s.redo.length < 4) s.redo.push({ it, f }); if (s.kind === "part" && !redo && !S.cfg.inf) { lp.lose(); perdeu = 1; $("#hp").innerHTML = heart(1) + lp.hearts(); $("#hp").classList.add("hit"); } }
    save(); fx(r.ok, x.auto ? .22 : 0); const tom = r.parts ? null : ari.resposta(r.ok, sec); if (perdeu) snd("coracao", { em: .42 }); eco(r.ok, s.combo, tom, perdeu ? 1.05 : .32); humor($("article"), r.ok ? "festa" : tom && tom.m === "bufa" ? "bufa" : "triste", r.ok ? "pula" : "treme"); $("#ft").classList.remove("mute");
    tell(r.ok, `${!r.ok && r.sol ? `**Certo:** ${r.sol}\n` : ""}${r.why || ""}${r.more ? "\n" + r.more : ""}`, s.combo, tom); $("#nx").textContent = "Continuar"; $("#nx").onclick = () => { if (s.kind === "part" && !redo && !r.ok && !S.cfg.inf && !lp.hearts()) { s.done++; s.i++; paused = s; ses = null; return hearts(); } next(); }; };
  $("#nx").onclick = () => chk && done(chk());
  x.start($("article"), { ready: fn => { if (end) return; chk = fn; $("#nx").disabled = !fn; }, done });
}
function resume() { ses = paused; paused = null; if (ses) step(); else go("inicio"); }
function endSes() {
  const s = ses, min = (Date.now() - s.t0) / 1000, p = s.n ? s.ok / s.n : 1, perf = s.ok === s.n && s.n > 3, xp = (s.kind === "cura" ? 5 : 10) + Math.min(5, Math.floor(s.best / 2)) + (perf ? 5 : 0), g0 = S.days[today()] || 0; ses = null; let nxp = null; const cur0 = s.kind === "cura";
  if (s.kind === "part") { const nova = s.part >= ptDone(s.les); if (nova) { S.pt[s.les] = s.part + 1; did("pt"); } if (ptDone(s.les) >= ptN(s.les) && !L(s.les).story) setL(s.les, { story: 1 }); if (!passed(s.les)) nxp = stepOf(s.les); } else if (s.les) did("weak"); else did("tr");
  if (s.kind === "cura") lp.heal(1); if (perf) S.co += 2; gain(xp); vib([30, 40, 80]);
  const hit = g0 < S.goal && S.days[today()] >= S.goal; snd(cur0 ? "cura" : "fim", { perf }); snd("xp", { em: cur0 ? .85 : 1.25 }); if (hit || perf) snd("moeda", { em: cur0 ? 1.25 : 1.65 });
  paint(`<section class="res full1">${conf()}${hit && S.cfg.ari ? fala(ari.frase("cumpriu", { x: S.days[today()] }), "arisco", 190) : fala(perf ? "perfeito" : "fim", "festa", 190)}<h1>${s.kind === "cura" ? "Coração recuperado!" : s.kind === "part" ? "Etapa completa!" : "Treino completo!"}</h1><div class="cds"><div class="c1"><small>XP</small><b>+${xp}</b></div><div class="c2"><small>Acertos</small><b>${pc(p)}</b></div><div class="c3"><small>Tempo</small><b>${Math.floor(min / 60)}:${String(Math.floor(min % 60)).padStart(2, "0")}</b></div></div>${hit ? `<p class="hit1">${moeda} Meta do dia batida: +5 moedas</p>` : perf ? `<p class="hit1">${moeda} Sem erros: +2 moedas</p>` : ""}<div class="row col"><button class="btn" id="nx">Continuar</button>${nxp && s.kind !== "cura" ? `<button class="btn sec" id="n2">${nxp[0] === "p" ? "Fazer a prova da lição" : "Emendar a próxima etapa"}</button>` : ""}</div></section>`, s.c.id, true);
  $("#nx").onclick = () => after(() => s.kind === "cura" && paused ? resume() : go("inicio")); if ($("#n2")) $("#n2").onclick = () => after(() => go(nxp));
}

// ---------- provas: l lição, r treino livre, q rápido, e erros, d diagnóstico, f completo ----------
const mix = refs => refs.map(r => [r, shuf([0, 1, 2, 3])]);
let tick = 0;
function startRun(kind, c, refs, extra) { ari.zera(); som.zera(); S.run = Object.assign({ kind, c: c.id, qs: mix(refs), ans: {}, i: 0, t0: Date.now() }, extra || {}); save(); }
const run = (k, refs, extra) => { startRun(k, cur(), refs, extra); go("prova"); };
function draw(c, full) {
  const out = []; c.themes.forEach(t => out.push(...pick(t[3].flatMap(train), full ? t[2] : Math.max(1, Math.round(t[1] / 10)))));
  return full ? shuf(out) : shuf(out).slice(0, 10);
}
function diag() { S.cert = "cpa"; const c = CERTS[0], n = [3, 6, 5, 2], refs = c.themes.flatMap((t, i) => pick(shuf(t[3]).slice(0, n[i]).map(id => { const a = train(id), b = a.filter(r => r[0] !== "m" || Math.random() < .4); return pick(b.length ? b : a, 1)[0]; }), n[i])); if (!S.run || S.run.kind !== "d") startRun("d", c, shuf(refs)); question(); }
function quiz(id) { if (!S.run || S.run.kind !== "l" || S.run.les !== id) startRun("l", certOf(id), shuf(pick(train(id), 8)), { les: id }); question(); }
const isEx = R => R.ex != null, total = R => R.qs.length + (isEx(R) ? 10 : 0);
function question() {
  const R = S.run; if (!R) return go("simulado");
  if (R.i >= R.qs.length) return examTree();
  const c = CERTS.find(x => x.id === R.c), full = R.kind === "f", [ref, ord] = R.qs[R.i], q = Q(ref), a = R.ans[R.i], n = total(R), last = R.i === n - 1, out = R.les || R.kind === "d" ? "inicio" : "simulado", name = { f: R.kind === "f" && isEx(R) ? "Simulado " + (R.ex + 1) : "Simulado completo", d: "Diagnóstico" }[R.kind] || themeOf(q.les)[0];
  paint(`<div class="st"><div class="top2"><div class="bar2"><a href="#${out}" aria-label="Sair">${IC.x}</a><span class="bar"><i style="width:${(R.i + 1) / n * 100}%"></i></span></div><p class="sub"><span>Questão ${R.i + 1} de ${n}</span>${full ? `<b id="clk"></b>` : ""}</p></div>
  <article><p class="kind">${name}</p><h1 class="qq">${fmt(q.q)}</h1><div class="ops">${ord.map((k, j) => `<button data-k="${k}" ${full && a === k ? 'class="sel" aria-pressed="true"' : ""}><i>${"ABCD"[j]}</i><span>${fmt(q.o[k])}<small hidden>${k ? fmt(q.e[k]) : ""}</small></span></button>`).join("")}</div></article>
  ${foot(full && R.i, last ? "Entregar" : full && a == null ? "Pular" : "Próxima", !full && a == null)}${full ? `<div class="map">${R.qs.map((_, j) => `<button data-j="${j}" class="${R.ans[j] != null ? "f" : ""}" ${j === R.i ? 'aria-current="true"' : ""} aria-label="Questão ${j + 1}">${j + 1}</button>`).join("")}</div>${isEx(R) ? `<p class="note">As questões 41 a 50 são dois atendimentos em árvore de decisão.</p>` : ""}` : ""}</div>`, c.id, true);
  const show = (k, tom) => { const ok = k === 0; $$(".ops button").forEach(o => { o.disabled = true; o.querySelector("small").hidden = o.dataset.k === "0" || !o.querySelector("small").textContent; if (o.dataset.k === "0") o.classList.add("r"); else if (+o.dataset.k === k) o.classList.add("w"); }); let cb = 0; for (let j = R.i; j >= 0 && R.ans[j] === 0; j--) cb++; tell(ok, q.x, cb, tom); };
  if (a == null) R.tq = Date.now();
  if (!full && a != null) show(a);
  $$(".ops button").forEach(b => b.onclick = () => { const k = +b.dataset.k; R.ans[R.i] = k; if (!full) { score(ref, k === 0, (Date.now() - (R.tq || Date.now())) / 1000); R.tom = ari.resposta(k === 0, (Date.now() - (R.tq || Date.now())) / 1000); fx(k === 0); let cb = 0; for (let j = R.i; j >= 0 && R.ans[j] === 0; j--) cb++; eco(k === 0, cb, R.tom); } else snd("clique"); save(); if (full) { $$(".ops button").forEach(o => { o.classList.toggle("sel", o === b); o.setAttribute("aria-pressed", o === b); }); $("#nx").textContent = last ? "Entregar" : "Próxima"; const m = $(`[data-j="${R.i}"]`); if (m) m.classList.add("f"); } else { show(k, R.tom); delete R.tom; } });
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
  paint(`<a class="bk" href="#treino">${IC.back} Treino</a><header class="lh">${spot("talk")}<h1>Atender clientes</h1><p>Árvores de decisão no formato da prova: cinco falas, quatro respostas, e a conversa muda conforme o que você diz.</p></header>
  <section class="stack">${free.map(t => { const b = S.tr[t.id]; return `<a class="cl card" href="#a-${t.id}">${who(t.n, 76, t.age, b == null ? "" : b > 19 ? "ok" : "sad")}<div><b>${esc(t.n)}, ${t.age} anos</b><small>${esc(t.goal)}</small><small>${b == null ? "Ainda não atendido" : `Melhor resultado: ${b} de 25`}</small></div>${IC.go}</a>`; }).join("")}</section>
  <p class="note">${TREES.length - free.length ? `Outros ${TREES.length - free.length} atendimentos estão guardados para os simulados inéditos e aparecem aqui depois que você fizer cada um.` : "Todos os atendimentos estão liberados."}</p>`, "cpa");
}
function treePlay(id) { if (heldT().has(id)) return go("arvores"); tv = { id, k: 0, path: [], ans: false }; treeStep(); }
function treeStep() {
  const t = TREE[tv.id], k = tv.k, sum = tv.path.reduce((a, o, i) => a + t.s[i].o[o][1], 0);
  paint(`<div class="st"><div class="top2"><div class="bar2"><a href="#arvores" aria-label="Sair">${IC.x}</a><span class="bar"><i style="width:${(k + 1) / 5 * 100}%"></i></span></div><p class="sub"><span>Fala ${k + 1} de 5</span><span>${sum} pontos</span></p></div><article>${talk(t, k, tv.path)}</article>${foot(0, k === 4 ? "Ver o desfecho" : "Continuar", true)}</div>`, "cpa", true);
  $$(".ops button").forEach(b => b.onclick = () => { const o = t.s[k].o, me = +b.dataset.k, p = o[me][1]; tv.path[k] = me; $$(".ops button").forEach(x => { x.disabled = true; const y = o[+x.dataset.k], m = x.querySelector("small"); m.hidden = false; m.textContent = `${pl(y[1], "ponto", "pontos")}. ${y[2]}`; if (y[1] === 5) x.classList.add("r"); else if (x === b) x.classList.add(p === 3 ? "mid" : "w"); });
    $(".cl .face").outerHTML = who(t.n, 92, t.age, mood(p)); fx(p >= 3); tell(p >= 3, o[me][2]); $("#fb b").textContent = p === 5 ? "Melhor resposta" : p === 3 ? "Boa, mas dava para ir além" : p === 1 ? "Resposta fraca" : "Resposta incorreta"; });
  $("#nx").onclick = () => { if (k < 4) { tv.k++; treeStep(); } else treeEnd(); };
}
function treeEnd() {
  const t = TREE[tv.id], sum = tv.path.reduce((a, o, i) => a + t.s[i].o[o][1], 0), e = sum >= 20 ? 0 : sum >= 11 ? 1 : 2; S.tr[t.id] = Math.max(S.tr[t.id] || 0, sum); did("weak"); gain(5 + sum);
  t.s.forEach((s, i) => learn(`t:${t.id}.${i}`, "atende", s.o[tv.path[i]][1] >= 3)); save(); snd(e ? "quase" : "fim", { perf: sum === 25 }); snd("xp", { em: e ? .7 : 1.25 });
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
  if (R.kind === "l") { first = !passed(R.les) && pass; setL(R.les, { best: Math.max(L(R.les).best || 0, p) }); if (pass) { did("les"); if (first) did("pt"); if (!L(R.les).story) setL(R.les, { story: 1 }); S.pt[R.les] = ptN(R.les); }}
  else if (R.kind === "d") S.diag.cpa = { d: today(), ok, n }; else if (R.kind === "r" || R.kind === "e") did("weak");
  else { S.sims.push({ c: c.id, full: R.kind === "f", ok, n, d: today(), ex: R.ex, by, tp: isEx(R) ? tp : undefined }); S.sims = S.sims.slice(-60); if (R.kind === "f") did("sim"); if (isEx(R)) S.ex[R.ex] = [ok, today()]; }
  const min = Math.max(1, Math.round((Date.now() - R.t0) / 6e4)); S.run = null; gain(ok * 2 + (first ? 20 : 0)); const rico = R.kind === "f" && pass; if (rico) S.co += 20; snd(R.kind === "d" ? "fim" : pass ? "licao" : "quase"); snd("xp", { em: R.kind === "d" ? 1.25 : pass ? 1.85 : .7 }); if (rico) snd("moeda", { em: 2.25 }); save();
  const nx = nextOf(c), F = R.kind === "f", D = R.kind === "d", wk = Object.entries(ls).filter(([, v]) => v[0] / v[1] < .7).sort((a, b) => (b[1][1] - b[1][0]) * themeOf(b[0])[1] - (a[1][1] - a[1][0]) * themeOf(a[0])[1]).slice(0, 4);
  paint(`<section class="res">${pass ? conf() : ""}${fala(D ? "Anotei tudo. Sua trilha já está ajustada." : pass ? (ok === n ? "perfeito" : "fim") : "erro", D ? "estuda" : pass ? "festa" : "pensa", 150)}<strong class="big">${ok} de ${n}</strong><h1>${D ? "Diagnóstico pronto" : pass ? (F ? "Você passaria neste simulado" : R.kind === "l" ? "Lição dominada!" : "Muito bem!") : "Ainda não foi dessa vez"}</h1><p>${F ? `A ${c.name} pede ${c.ok} acertos. Você levou ${min} min. ${isEx(R) ? `Nas árvores, fez ${tp} de 50 pontos; aqui só a melhor resposta conta como acerto.` : ""}` : D ? "É um retrato rápido, não uma nota. Seu plano já usa estes pontos." : `${R.les && R.kind === "l" ? `O mínimo é ${Math.ceil(PASS * n)} de ${n}. ` : ""}${pass ? (bad.length ? "Os erros abaixo valem uma leitura." : "Você acertou tudo.") : "Leia as explicações. O Touro vai treinar esses pontos com você."}`}</p>
  <div class="row"><button class="btn" id="again">${D ? "Ver meu plano" : F ? "Ver os simulados" : R.kind === "l" ? (pass ? "Continuar" : "Tentar de novo") : "Continuar treinando"}</button>${bad.some(b => typeof b[0] === "string") && !D ? `<button class="btn sec" id="fix">Refazer os erros</button>` : ""}<a class="btn sec" href="#inicio">Trilha</a></div></section>
  ${R.les ? "" : `<section class="pan"><h2>Acertos por tema</h2>${c.themes.filter(t => by[t[0]]).map(t => { const v = by[t[0]]; return `<div class="th"><span>${t[0]}</span><small>${v[0]} de ${v[1]}, ${pc(v[0] / v[1])}</small>${bar(v[0] / v[1])}</div>`; }).join("")}</section>
  ${wk.length ? `<section class="pan"><h2>Estude isto primeiro</h2>${wk.map(([id, v]) => `<a class="go" href="#l-${id}"><span>${esc(LES[id].title)}</span><b>${v[0]}/${v[1]}</b></a>`).join("")}<p class="note">Ordenado pelo peso do tema e pelo número de erros.</p></section>` : ""}`}
  ${bad.length ? `<section class="pan"><h2>O que revisar</h2>${bad.map(([r, a, b]) => { if (typeof r !== "string") { const s = r.s[a], o = b == null ? null : s.o[b], m = s.o.find(x => x[1] === 5); return `<div class="rev"><b>${esc(r.n)}: ${esc(s.c)}</b><p>${o ? `Você: ${esc(o[0])} <b>${pl(o[1], "ponto", "pontos")}.</b> ${esc(o[2])}` : "Você não respondeu."}</p><p><b>Melhor:</b> ${esc(m[0])} ${esc(m[2])}</p></div>`; } const q = Q(r); return `<div class="rev"><b>${fmt(q.q)}</b><p>${a == null ? "Você deixou em branco." : `Você marcou: ${fmt(q.o[a])}. ${fmt(q.e[a])}`}</p><p><b>Certa:</b> ${fmt(q.o[0])}. ${fmt(q.x)}</p><details><summary>Por que as outras estão erradas</summary>${[1, 2, 3].filter(k => k !== a && q.e[k]).map(k => `<p>${fmt(q.o[k])}: ${fmt(q.e[k])}</p>`).join("")}</details><a href="#l-${q.les}">${esc(LES[q.les].title)}</a></div>`; }).join("")}</section>` : ""}`, c.id);
  if ($("#fix")) $("#fix").onclick = () => run("e", shuf(bad.map(b => b[0]).filter(x => typeof x === "string")).slice(0, 15));
  $("#again").onclick = () => { if (D) go("inicio"); else if (F) go("simulado"); else if (R.kind === "l" && pass) after(() => { const u = chestFor(R.les); go(u ? "u-" + u : "inicio"); }); else if (R.kind === "l") { go("s-" + R.les); } else go("simulado"); };
}
function sims() {
  const c = cur(), cpa = c.id === "cpa", wr = Object.keys(S.wrong).filter(r => certOf(Q(r).les) === c), R = S.run && /[fqe]/.test(S.run.kind) ? S.run : null, hist = S.sims.filter(s => s.c === c.id && s.full).slice(-8), rc = R && CERTS.find(x => x.id === R.c), fr = freeEx();
  paint(`${pickCert()}<header class="hd">${face(c, 84, "hm")}<div><h1>Simulados da ${c.name}</h1><p>${cpa ? "Oito provas fixas, sem questão repetida entre elas." : "Provas com o banco atual, que ainda é pequeno."}</p></div></header>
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


// ---------- cards: a revisão clássica, agora com a mesma memória do motor ----------
const STEP = [1, 2, 4, 8, 16, 32, 64];
const dueCards = () => CARDS.filter(k => certOf(k.les) === cur() && Motor.isDue(S, cid(k.id)));
let extra1 = [];
function cards() {
  const dq = extra1.length ? extra1 : dueCards(), k = dq[0], nw = CARDS.filter(x => !S.fs[cid(x.id)] && certOf(x.les) === cur());
  if (!k) { paint(`<a class="bk" href="#treino">${IC.back} Treino</a><section class="res">${fala("vazio", "dorme", 170)}<h1>Cards em dia</h1><p>Eles entram aqui conforme você estuda, e voltam na hora em que você estaria prestes a esquecer.</p><button class="btn" id="add" ${nw.length ? "" : "disabled"}>${nw.length ? "Adiantar 8 cards da " + cur().name : "Você já abriu todos"}</button></section>`); $("#add").onclick = () => { extra1 = shuf(nw).slice(0, 8); cards(); }; return; }
  paint(`<a class="bk" href="#treino">${IC.back} Treino</a><div class="ask">${bull("pensa", 84)}<h1 class="bub">${pl(dq.length, "card", "cards")} para agora</h1></div><section class="flash"><p>${esc(LES[k.les].title)}</p><h2>${esc(k.f)}</h2><p id="ans" hidden>${esc(k.b)}</p></section><div class="row" id="act"><button class="btn" id="see">Mostrar resposta</button></div>`, cur().id);
  $("#see").onclick = () => { $("#ans").hidden = false; $("#act").innerHTML = `<button class="btn sec" id="no">Não lembrei</button><button class="btn" id="yes">Lembrei</button>`; const f = ok => { learn(cid(k.id), "flash", ok); if (extra1.length) extra1.shift(); else if (!ok) S.fs[cid(k.id)][3] = Motor.day() + 1; gain(ok ? 2 : 1); did("cards"); snd(ok ? "par" : "clique"); cards(); tabs("treino"); }; $("#yes").onclick = () => f(true); $("#no").onclick = () => f(false); };
}
// ---------- jogos ----------
const GAMES = [["pares", "Ligue os pares", "Produto e característica", "box"], ["frase", "Complete a frase", "Escolha a palavra que falta", "talk"], ["raio", "Verdadeiro ou falso relâmpago", "60 segundos", "aim"], ["ordem", "Ponha em ordem", "Etapas e sequências", "doc"], ["caca", "Caça-palavras", "Ache o termo pela pista", "shield"]];
SPOT.box = SPOT.chain;
// grupos de conceitos: na CPA vêm do banco; nas outras, dos resumos das lições
const groups = c => c.id === "cpa" ? Object.keys(CON).map(g => CONLIST.filter(x => x.g === g)) : lessons(c).map(id => CARDS.filter(k => k.les === id && k.id.startsWith(id + ".")));
// prefere o que o aluno já estudou ou está fraco
const studied = les => ptDone(les) || S.ab[les] ? 1 : 0;
const prefer = (a, les) => shuf(a).sort((x, y) => studied(les(y)) - studied(les(x)));
const pickSt = (a, les) => { const p = prefer(a, les), n = p.filter(x => studied(les(x))).length; return p[Math.floor(Math.random() * (n || p.length))]; };

function treino() {
  const c = cur(), cpa = c.id === "cpa", n = dueItems(c).length, w = weak(c), bg = begun(c).length, wr = Object.keys(S.wrong).filter(r => certOf(Q(r).les) === c).length;
  paint(`${pickCert()}<section class="hi">${fala(n > 4 ? `${pl(n, "item está vencendo", "itens estão vencendo")} na sua memória. Vamos segurar?` : bg ? "Escolho os exercícios no ponto certo: nem fácil, nem impossível." : "Faça uma etapa da trilha e eu monto seu treino.", n > 4 ? "pensa" : "calmo", 130)}<a class="btn" href="#s-treino">Treino do Touro</a><small>10 exercícios, uns 3 minutos, sem gastar corações</small></section>
  ${w.length ? `<section class="pan"><h2>Seus pontos fracos</h2>${w.slice(0, 4).map(id => `<a class="go" href="#r-${id}"><span>${esc(LES[id].title)}</span><b>Treinar</b></a>`).join("")}</section>` : ""}
  <section class="two dd">${cpa ? `<a class="tool" href="#arvores">${spot("talk")}<b>Atender clientes</b><small>Árvores de decisão</small></a>` : ""}<a class="tool" href="#cards">${spot("doc")}<b>Cards</b><small>${dueCards().length ? pl(dueCards().length, "para agora", "para agora") : "Em dia"}</small></a><a class="tool ${wr ? "" : "off"}" ${wr ? 'href="#simulado"' : 'aria-disabled="true"'}>${spot("shield")}<b>Só o que errei</b><small>${wr ? pl(wr, "questão", "questões") : "Nenhum erro guardado"}</small></a><a class="tool" href="#calculadora">${spot("calc")}<b>CDB x LCI</b><small>Calculadora</small></a></section>
  <h2>Jogos</h2><section class="gms">${GAMES.map(([id, n, s, p]) => { const off = !cpa && !/pares|raio/.test(id); return `<a class="tool ${off ? "off" : ""}" ${off ? 'aria-disabled="true"' : `href="#j-${id}"`}>${spot(p)}<b>${n}</b><small>${off ? "Por enquanto só na CPA" : s}${S.gm[id] ? `. Recorde: ${S.gm[id]}` : ""}</small></a>`; }).join("")}</section>`);
  bindCert();
}
const gtop = (t, p, r) => `<div class="top2"><div class="bar2"><a href="#treino" aria-label="Sair">${IC.x}</a><span class="bar"><i id="gb" style="width:${p}%"></i></span></div><p class="sub"><span>${t}</span><span id="gs">${r}</span></p></div>`;
function gend(id, pts, max, xp, miss) {
  clearInterval(tick); const best = pts > (S.gm[id] || 0); if (best) S.gm[id] = pts; did("game"); gain(xp); snd(pts >= max * .7 ? "fim" : "quase", { perf: pts >= max }); snd("xp", { em: pts >= max * .7 ? 1.25 : .7 }); const good = pts >= max * .7;
  paint(`<section class="res">${good ? conf() : ""}${fala(good ? "fim" : "erro", good ? "festa" : "pensa", 140)}<strong class="big">${pts}${max < 900 ? " de " + max : ""}</strong><h1>${good ? "Mandou bem!" : "Vale jogar de novo"}</h1><p>Você ganhou ${xp} pontos.${best ? " É seu novo recorde." : ""}</p><div class="row"><button class="btn" id="again">Jogar de novo</button><a class="btn sec" href="#treino">Outros jogos</a></div></section>
  ${miss.length ? `<section class="pan"><h2>Foi para a sua revisão</h2>${miss.map(([a, b, l]) => `<div class="rev"><b>${esc(a)}</b><p>${esc(b)}</p><a href="#l-${l}">${esc(LES[l].title)}</a></div>`).join("")}</section>` : ""}`);
  $("#again").onclick = () => play(id);
}
const lesCards = l => LES[l].k.slice(0, 1).forEach((_, i) => due(l + "." + i));
const due = id => learn(cid(id), "def", false), know = (id, ok) => learn(cid(id), "def", ok);
const play = id => (som.zera(), { pares: gPairs, frase: gFill, raio: gFlash, ordem: gOrder, caca: gSoup }[id]());

function gPairs() {
  const c = cur(), used = []; let round = 0, hits = 0, miss = new Map();
  const go1 = () => {
    const G = groups(c).filter(x => x.length >= 4), nv = G.filter(x => !used.includes(x[0].id)), g = pickSt(nv.length ? nv : G, x => x[0].les); used.push(g[0].id);
    const it = shuf(g).slice(0, 4), R = shuf(it); let sel = null, left = 4;
    paint(`<div class="st">${gtop("Ligue os pares", round / 3 * 100, `Rodada ${round + 1} de 3`)}<article><div class="ask">${face(c, 64, "hm")}<h1>Toque no termo e na definição dele</h1></div><div class="pair"><div>${it.map(x => `<button data-a="${x.id}">${esc(x.f)}</button>`).join("")}</div><div>${R.map(x => `<button data-b="${x.id}">${esc(x.b)}</button>`).join("")}</div></div><p id="pm" class="note" role="status"></p></article></div>`, c.id, true);
    const hit = b => { if (!sel) { snd("clique"); sel = b; b.classList.add("sel"); return; } if (sel === b || !!sel.dataset.a === !!b.dataset.a) { snd("clique"); sel.classList.remove("sel"); sel = sel === b ? null : b; if (sel) b.classList.add("sel"); return; }
      const A = sel.dataset.a || b.dataset.a, B = sel.dataset.b || b.dataset.b, s = sel; s.classList.remove("sel"); sel = null;
      snd(A === B ? "par" : "naopar"); if (A === B) { [s, b].forEach(x => { x.classList.add("r"); x.disabled = true; }); if (!miss.has(A)) { hits++; know(A, true); } left--; if (!left) { round++; setTimeout(round < 3 ? go1 : () => gend("pares", hits, 12, 6 + hits, [...miss.values()]), 650); } }
      else { const x = it.find(z => z.id === A); miss.set(A, [x.f, x.b, x.les]); due(A); [s, b].forEach(x => { x.classList.add("w"); setTimeout(() => x.classList.remove("w"), 500); }); $("#pm").textContent = "Esse par não combina. Tente outro."; } };
    $$(".pair button").forEach(b => b.onclick = () => hit(b));
  }; go1();
}
function gFill() {
  const it = prefer(FILL, x => x[3]).slice(0, 16), q = shuf(it).slice(0, 8), miss = []; let i = 0, ok = 0;
  const step = () => { const [f, a, w, les, why] = q[i], [x, y] = f.split("___");
    paint(`<div class="st">${gtop("Complete a frase", i / 8 * 100, `${i + 1} de 8`)}<article><div class="ask">${face(cur(), 84, "hm")}</div><h1 class="fill">${esc(x)}<u id="gap">?</u>${esc(y)}</h1><div class="chip2">${shuf([a, ...w]).map(o => `<button>${esc(o)}</button>`).join("")}</div></article>${foot(0, i === 7 ? "Terminar" : "Próxima", true)}</div>`, "cpa", true); $("#pv").hidden = true;
    $$(".chip2 button").forEach(b => b.onclick = () => { const g = b.textContent === a; $$(".chip2 button").forEach(z => { z.disabled = true; if (z.textContent === a) z.classList.add("r"); }); $("#gap").textContent = a; if (g) ok++; else { b.classList.add("w"); miss.push([f.replace("___", a), why, les]); lesCards(les); } fx(g); tell(g, why); });
    $("#nx").onclick = () => { if (++i < 8) step(); else gend("frase", ok, 8, 4 + ok * 2, miss); }; }; step();
}
function gFlash() {
  const c = cur(), G = groups(c).filter(g => g.length > 2), miss = []; let t = 60, ok = 0, no = 0, last = "";
  paint(`<div class="st">${gtop("Relâmpago", 100, "60 s")}<article><div class="ask">${face(c, 72, "hm")}<h1 id="ft1"></h1></div><p class="say up" id="ft2"></p><p id="fr" class="fr" role="status"></p></article><div class="foot"><nav><button class="btn no" data-v="0">Falso</button><button class="btn yes" data-v="1">Verdadeiro</button></nav></div></div>`, c.id, true);
  let cur1; const next = () => { let g, x; do { g = pickSt(G, z => z[0].les); x = shuf(g)[0]; } while (x.id === last); last = x.id; const v = Math.random() < .5, y = v ? x : shuf(g.filter(z => z !== x))[0]; cur1 = { x, v }; $("#ft1").textContent = x.f; $("#ft2").textContent = y.b; };
  $$("[data-v]").forEach(b => b.onclick = () => { const g = (b.dataset.v === "1") === cur1.v, x = cur1.x; snd(g ? "par" : "naopar"); if (g) { ok++; know(x.id, true); } else { no++; due(x.id); miss.push([x.f, x.b, x.les]); } $("#fr").textContent = g ? "Certo!" : `Não. ${x.f}: ${x.b}`; $("#fr").className = "fr " + (g ? "g" : "b"); next(); });
  next(); clearInterval(tick); tick = setInterval(() => { if (!$("#ft2")) return clearInterval(tick); t--; if (t > 0 && t < 6) snd("tique"); $("#gs").textContent = t + " s"; $("#gb").style.width = t / 60 * 100 + "%"; if (t <= 0) gend("raio", Math.max(0, ok - no), 999, Math.min(20, 4 + ok), miss); }, 1000);
}
function gOrder() {
  const q = shuf(prefer(ORDER, x => x[2]).slice(0, 7)).slice(0, 3), miss = []; let i = 0, ok = 0;
  const step = () => { const [t, s, les, why] = q[i]; let a; do a = shuf(s); while (a.join() === s.join()); let done = false;
    const draw1 = () => { $("#ord").innerHTML = a.map((x, k) => `<li class="${done ? (x === s[k] ? "r" : "w") : ""}"><span>${esc(x)}</span>${done ? "" : `<button data-k="${k}" data-d="-1" ${k ? "" : "disabled"} aria-label="Subir ${esc(x)}">${I('<path d="M6 15l6-6 6 6"/>')}</button><button data-k="${k}" data-d="1" ${k < a.length - 1 ? "" : "disabled"} aria-label="Descer ${esc(x)}">${I('<path d="M6 9l6 6 6-6"/>')}</button>`}</li>`).join(""); $$("#ord button").forEach(b => b.onclick = () => { const k = +b.dataset.k, d = +b.dataset.d; [a[k], a[k + d]] = [a[k + d], a[k]]; snd("encaixe"); draw1(); const f = $(`#ord [data-k="${k + d}"][data-d="${d}"]`); if (f && !f.disabled) f.focus(); }); };
    paint(`<div class="st">${gtop("Ponha em ordem", i / 3 * 100, `${i + 1} de 3`)}<article><div class="ask">${face(cur(), 64, "hm")}<h1>${esc(t)}</h1></div><p>Use as setas. O primeiro fica em cima.</p><ol id="ord"></ol></article>${foot(0, "Conferir", false)}</div>`, "cpa", true); $("#pv").hidden = true; draw1();
    $("#nx").onclick = () => { if (!done) { done = true; const g = a.join() === s.join(); if (g) ok++; else { miss.push([t, s.join(" → "), les]); lesCards(les); } draw1(); fx(g); tell(g, g ? why : `A ordem é: ${s.join(", ")}. ${why}`); $("#nx").textContent = i === 2 ? "Terminar" : "Próxima"; } else if (++i < 3) step(); else gend("ordem", ok, 3, 5 + ok * 4, miss); }; }; step();
}
function gSoup() {
  const N = 10, w = shuf(prefer(WORDS.filter(x => x[0].length <= N), x => x[2]).slice(0, 14)).slice(0, 5), D = [[0, 1], [1, 0], [1, 1]]; let g, pos;
  build: for (;;) { g = Array.from({ length: N }, () => Array(N).fill("")); pos = []; for (const [t] of [...w].sort((a, b) => b[0].length - a[0].length)) { let ok = false; for (let k = 0; k < 200 && !ok; k++) { const [dy, dx] = D[Math.floor(Math.random() * 3)], y = Math.floor(Math.random() * (N - dy * (t.length - 1))), x = Math.floor(Math.random() * (N - dx * (t.length - 1))); if ([...t].every((c, i) => !g[y + dy * i][x + dx * i] || g[y + dy * i][x + dx * i] === c)) { [...t].forEach((c, i) => g[y + dy * i][x + dx * i] = c); pos.push([t, y, x, dy, dx]); ok = true; } } if (!ok) continue build; } break; }
  const ab = "AAEEIOOURSTLNCDMP"; g = g.map(r => r.map(c => c || ab[Math.floor(Math.random() * ab.length)]));
  const found = new Set(), hint = new Set(); let start = null;
  paint(`<div class="st">${gtop("Caça-palavras", 0, "0 de 5")}<article><p>Toque na primeira e na última letra do termo, ou arraste.</p><div class="soup" id="soup">${g.map((r, y) => r.map((c, x) => `<button data-p="${y},${x}" aria-label="${c}, linha ${y + 1}, coluna ${x + 1}">${c}</button>`).join("")).join("")}</div><ul class="clue">${w.map(([t, h]) => `<li data-w="${t}"><span>${esc(h)}</span> <small>${t.length} letras</small></li>`).join("")}</ul><button class="btn sec" id="hint">Mostrar uma palavra</button></article></div>`, "cpa", true);
  const cell = (y, x) => $(`[data-p="${y},${x}"]`), mark = (p, cls) => [...p[0]].forEach((_, i) => cell(p[1] + p[3] * i, p[2] + p[4] * i).classList.add(cls));
  const got = p => { snd("palavra", { seq: found.size + 1 }); found.add(p[0]); mark(p, "r"); $(`[data-w="${p[0]}"]`).classList.add("r"); $(`[data-w="${p[0]}"]`).insertAdjacentHTML("afterbegin", `<b>${p[0]}</b> `); $("#gs").textContent = `${found.size} de 5`; $("#gb").style.width = found.size * 20 + "%"; if (found.size === 5) { const n = 5 - hint.size, miss = w.filter(x => hint.has(x[0])); miss.forEach(x => lesCards(x[2])); setTimeout(() => gend("caca", n, 5, 5 + n * 2, miss), 900); } };
  const tryIt = (a, b) => { const p = pos.find(([t, y, x, dy, dx]) => { const e = [y + dy * (t.length - 1), x + dx * (t.length - 1)].join(), s = [y, x].join(); return !found.has(t) && (a === s && b === e || a === e && b === s); }); if (p) got(p); else $$("#soup .no").forEach(x => x.classList.remove("no")); return !!p; };
  const S0 = $("#soup"), clr = () => { if (start) { cell(...start.split(",")).classList.remove("sel"); start = null; } };
  let down = null; S0.onpointerdown = e => { const b = e.target.closest("[data-p]"); down = b && b.dataset.p; };
  S0.onpointerup = e => { const el = document.elementFromPoint(e.clientX, e.clientY), b = el && el.closest("[data-p]"); if (b && down && b.dataset.p !== down) { clr(); tryIt(down, b.dataset.p); down = null; S0.dataset.drag = "1"; setTimeout(() => S0.dataset.drag = "", 50); } };
  S0.onclick = e => { const b = e.target.closest("[data-p]"); if (!b || S0.dataset.drag) return; const p = b.dataset.p; if (!start) { start = p; b.classList.add("sel"); } else if (start === p) clr(); else { const s = start; clr(); if (!tryIt(s, p)) { start = p; b.classList.add("sel"); } } };
  $("#hint").onclick = () => { const p = pos.find(p => !found.has(p[0])); if (p) { hint.add(p[0]); clr(); got(p); } };
}

// ---------- calculadora ----------
function calc() {
  paint(`<a class="bk" href="#treino">${IC.back} Treino</a><header class="lh">${spot("calc")}<h1>CDB ou LCI: quem paga mais?</h1></header><p>A conta que o cliente sempre pede, já com o IR de cada um.</p>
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
let eye = null;
function route() {
  clearInterval(tick); if ($("#ov")) $("#ov").remove(); const h = location.hash.slice(1) || "inicio", m = h.match(/^([slprjau])-([\w]+)(?:-(\d+))?$/), V = { inicio: home, trilha: home, treino, jogos: treino, simulado: sims, liga: league, perfil, coracoes: hearts, cards, calculadora: calc, mapa, como, arvores: treeList, diagnostico: diag };
  let on = "inicio"; ses = null; if (h !== "coracoes" && h !== "s-cura") paused = null;
  if (m && m[1] === "s" && /^(treino|cura)$/.test(m[2])) session(m[2]);
  else if (m && /[slpr]/.test(m[1]) && LES[m[2]]) ({ s: id => session("part", id, m[3] ? m[3] - 1 : null), l: lesson, p: id => { S.cert = certOf(id).id; quiz(id); }, r: id => session("les", id) })[m[1]](m[2]);
  else if (m && m[1] === "u") chest(m[2] + "-" + m[3]);
  else if (m && m[1] === "j" && GAMES.some(g => g[0] === m[2])) { on = "treino"; if (!/pares|raio/.test(m[2])) S.cert = "cpa"; play(m[2]); }
  else if (m && m[1] === "a" && TREE[m[2]]) { on = "treino"; treePlay(m[2]); }
  else if (h === "prova" && S.run) { on = "simulado"; question(); }
  else { const k = V[h] ? h : h === "prova" ? "simulado" : "inicio"; on = { trilha: "inicio", jogos: "treino", cards: "treino", calculadora: "treino", arvores: "treino", mapa: "perfil", como: "perfil", coracoes: "inicio" }[k] || k; V[k](); }
  tabs(on); head();
}
try { const r = JSON.parse(localStorage.getItem(KEY)); if (r && r.v === 1) load(r); else S.mig = 7; } catch (e) { S.mig = 7; }
{ const old = S.xp && S.oi < 2, z = lp.thaw(), g = lp.roll();
  if (old) news.push(["oi", `<b>O app agora se chama Tourinho!</b> ${S.oi ? "" : "A trilha se adapta ao que você acerta e erra. "}Seu progresso está todo aqui.`]);
  if (z) news.push(["dorme", `<b>Ofensiva salva!</b> Usei ${pl(z, "congelamento", "congelamentos")} para cobrir ${z === 1 ? "o dia" : "os dias"} sem estudo.`, "muu"]);
  if (g) news.push([g.mv > 0 ? "festa" : g.mv < 0 ? "triste" : "calmo", `<b>A liga da semana fechou.</b> Você ficou em ${g.pos}º. ${g.mv > 0 ? "Subiu para" : g.mv < 0 ? "Desceu para" : "Segue na"} ${g.mv ? "a " : ""}Liga ${lp.TIER[g.tier][0]}.`, g.mv > 0 ? "sobe" : g.mv < 0 ? "desce" : "segue"]);
  S.oi = 2; save(); ari.abre(); }
// relógio de estudo: a cada 5 s, só com tela de estudo à vista e toque no último minuto
let toque = Date.now(); ["pointerdown", "keydown"].forEach(e => addEventListener(e, () => { toque = Date.now(); }, { passive: true }));
let pulso = 0; setInterval(() => { if (document.hidden || Date.now() - toque > 60000 || !(document.body.classList.contains("full") || location.hash === "#cards")) return; ari.conta(5); if (++pulso % 3 === 0) save(); }, 5000);
addEventListener("hashchange", route); route();
// mascote fora da tela não gasta bateria
if ("IntersectionObserver" in window) { eye = new IntersectionObserver(a => a.forEach(e => e.target.classList.toggle("off", !e.isIntersecting))); new MutationObserver(() => $$(".touro:not([data-o])").forEach(t => { t.dataset.o = 1; eye.observe(t); })).observe(app, { childList: true, subtree: true }); $$(".touro").forEach(t => { t.dataset.o = 1; eye.observe(t); }); }
setInterval(() => { if (!document.body.classList.contains("full")) { head(); if (location.hash === "#coracoes") hearts(); } }, 60000);
if ("serviceWorker" in navigator && location.hostname.endsWith("github.io")) navigator.serviceWorker.register("sw.js").catch(() => {});
}
