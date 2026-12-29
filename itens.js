// Itens de estudo: tudo que o motor adaptativo sabe perguntar, com os formatos possíveis de cada um.
// a1.0 questão · k:grupo.i conceito · m:família.v cálculo · d:lição.i card · f:i lacuna · o:i ordem · b:i caixas · v:lição.i afirmação · c:lição.i conversa · t:árvore.i fala
"use strict";
// caixas para arrastar: [lição, pergunta, [caixas], [[ficha, caixa]], por quê]
const CAIXAS = [
  ["a1", "Quem cria a norma e quem fiscaliza?", ["Cria a norma geral", "Fiscaliza"], [["CMN", 0], ["CNSP", 0], ["CNPC", 0], ["CVM", 1], ["Susep", 1], ["Previc", 1]], "Os conselhos (CMN, CNSP, CNPC) são normativos. CVM, Susep e Previc supervisionam."],
  ["a1", "O FGC garante?", ["Garante", "Não garante"], [["CDB", 0], ["Poupança", 0], ["LCI", 0], ["Fundo de investimento", 1], ["Debênture", 1], ["Ação", 1]], "O FGC cobre depósitos e títulos bancários, até R$ 250 mil por CPF e conglomerado."],
  ["a2", "A Selic subiu. O que tende a acontecer?", ["Sobe", "Cai"], [["Custo do crédito", 0], ["Rendimento do pós-fixado", 0], ["Preço do prefixado já comprado", 1], ["Consumo das famílias", 1]], "Juro maior encarece o crédito, esfria o consumo e derruba o preço dos prefixados antigos."],
  ["a3", "Órgão público ou entidade privada?", ["Público", "Privada"], [["Banco Central", 0], ["CVM", 0], ["Susep", 0], ["Anbima", 1], ["BSM", 1], ["FGC", 1]], "Anbima e BSM são autorreguladoras privadas. O FGC é uma associação privada."],
  ["a4", "Injeta ou retira dinheiro da economia?", ["Injeta", "Retira"], [["BC compra títulos", 0], ["Compulsório menor", 0], ["Redesconto mais barato", 0], ["BC vende títulos", 1], ["Compulsório maior", 1], ["Redesconto mais caro", 1]], "Quando o BC compra títulos, paga em dinheiro. Quando vende, recolhe."],
  ["a5", "Que risco é esse?", ["Crédito", "Mercado", "Liquidez"], [["Emissor não paga a debênture", 0], ["Alta do juro derruba o preço", 1], ["Ninguém compra o imóvel", 2], ["Empresa em recuperação judicial", 0], ["O dólar cai e a cota cai junto", 1]], "Crédito é calote, mercado é oscilação de preço e liquidez é dificuldade de vender."],
  ["a6", "Juros simples ou compostos?", ["Simples", "Compostos"], [["Só sobre o capital inicial", 0], ["Cresce em linha reta", 0], ["Juro sobre juro", 1], ["Curva cada vez mais inclinada", 1], ["O regime usual dos investimentos", 1]], "No composto, o juro de cada período entra na base do seguinte."],
  ["a7", "SAC ou Price?", ["SAC", "Price"], [["Parcela que diminui", 0], ["Amortização constante", 0], ["Menos juros no total", 0], ["Parcela igual", 1], ["Amortização que cresce", 1], ["Primeira parcela menor", 1]], "Na SAC a dívida cai mais rápido, então o juro total é menor."],
  ["a8", "Copom ou Comef?", ["Copom", "Comef"], [["Meta da Selic", 0], ["Controle da inflação", 0], ["Estabilidade financeira", 1], ["Risco sistêmico", 1]], "Copom cuida do juro. Comef cuida da saúde do sistema."],
  ["b1", "Título público ou privado?", ["Público", "Privado"], [["Tesouro Selic", 0], ["Tesouro Prefixado", 0], ["Tesouro IPCA+", 0], ["CDB", 1], ["Debênture", 1], ["CRI", 1]], "Público é emitido pelo Tesouro Nacional. O resto é de banco, empresa ou securitizadora."],
  ["b5", "Emitido em 2026: paga IR para pessoa física?", ["Isento", "Paga IR"], [["LCI", 0], ["LCA", 0], ["CRA", 0], ["CDB", 1], ["Tesouro Selic", 1], ["Debênture comum", 1]], "LCI, LCA, CRI e CRA emitidos até 31/12/2026 seguem isentos. A partir de 2027, os novos pagam 5%."],
  ["b2", "Tem come-cotas?", ["Tem", "Não tem"], [["Fundo de renda fixa", 0], ["Fundo multimercado", 0], ["Fundo cambial", 0], ["Fundo de ações", 1], ["Fundo imobiliário", 1], ["CDB", 1]], "Come-cotas é antecipação semestral em fundos abertos. Ações, imobiliários e títulos diretos ficam fora."],
  ["b7", "Ação ON ou PN?", ["ON", "PN"], [["Direito a voto", 0], ["Código termina em 3", 0], ["Preferência no dividendo", 1], ["Código termina em 4", 1]], "Ordinária vota. Preferencial tem prioridade nos proventos."],
  ["b8", "Quem faz o quê no fundo?", ["Administrador", "Gestor", "Custodiante"], [["Responde pelo funcionamento", 0], ["Presta informações à CVM", 0], ["Decide comprar e vender", 1], ["Segue a política de investimento", 1], ["Guarda os ativos", 2]], "Administrador responde, gestor decide e custodiante guarda."],
  ["b3", "PGBL ou VGBL?", ["PGBL", "VGBL"], [["Deduz até 12% da renda", 0], ["Declaração completa", 0], ["IR sobre todo o resgate", 0], ["IR só sobre o rendimento", 1], ["Declaração simplificada", 1], ["Quem já usou os 12%", 1]], "O PGBL adia o imposto, e por isso ele incide sobre tudo no resgate."],
  ["b9", "Tabela progressiva ou regressiva?", ["Progressiva", "Regressiva"], [["Vai sacar em 2 anos", 0], ["Entra no ajuste anual", 0], ["Vai deixar mais de 10 anos", 1], ["Pode chegar a 10%", 1], ["Tributação definitiva", 1]], "A regressiva começa em 35% e premia quem fica muito tempo."],
  ["b10", "Onde o juro costuma ser menor?", ["Juro menor", "Juro maior"], [["Consignado", 0], ["Financiamento imobiliário", 0], ["Rotativo do cartão", 1], ["Cheque especial", 1]], "Garantia e desconto em folha reduzem o risco, e o juro cai junto."],
  ["b11", "Dólar comercial ou turismo?", ["Comercial", "Turismo"], [["Importar máquinas", 0], ["Exportar soja", 0], ["Viagem de férias", 1], ["Comprar notas para viajar", 1]], "Comercial é do comércio exterior e das grandes operações. Turismo é do viajante."],
  ["b12", "O segurado paga ou recebe?", ["Paga", "Recebe"], [["Prêmio", 0], ["Franquia", 0], ["Indenização", 1], ["Assistência 24 horas", 1]], "Prêmio é o preço do seguro. Quem recebe prêmio é a seguradora."],
  ["c1", "Monte o balanço da família", ["Ativo", "Passivo"], [["Apartamento", 0], ["Saldo em CDB", 0], ["Carro quitado", 0], ["Dívida do financiamento", 1], ["Fatura do cartão", 1], ["Consignado", 1]], "Ativo é o que se tem. Passivo é o que se deve. A diferença é o patrimônio líquido."],
  ["c4", "Despesa fixa ou variável?", ["Fixa", "Variável"], [["Aluguel", 0], ["Mensalidade escolar", 0], ["Plano de saúde", 0], ["Restaurante", 1], ["Presentes", 1], ["Passeios", 1]], "Fixa se repete todo mês com valor parecido. A variável é onde se corta primeiro."],
  ["c2", "Antes do questionário de perfil, pode?", ["Pode", "Não pode"], [["Perguntar objetivo e prazo", 0], ["Explicar como o perfil funciona", 0], ["Recomendar um fundo de ações", 1], ["Responder pelo cliente", 1]], "Conhecer vem antes de recomendar, e quem responde é o cliente."],
  ["c6", "Combina com qual perfil?", ["Conservador", "Arrojado"], [["Preservar o capital primeiro", 0], ["Pouca tolerância a perdas", 0], ["Aceita oscilação forte", 1], ["Prazo longo e experiência", 1]], "Perfil junta objetivo, situação financeira e conhecimento."],
  ["c3", "Que fase da lavagem é essa?", ["Colocação", "Ocultação", "Integração"], [["Depósitos picados em várias contas", 0], ["Dinheiro vivo no caixa de fachada", 0], ["Transferências em cadeia", 1], ["Compra de hotel com dinheiro já limpo", 2]], "Entra, perde o rastro e volta com cara de legal."],
  ["c8", "Dado comum ou sensível na LGPD?", ["Comum", "Sensível"], [["Nome", 0], ["E-mail", 0], ["Endereço", 0], ["Biometria", 1], ["Religião", 1], ["Saúde", 1]], "Sensível é o dado que pode gerar discriminação. Dado financeiro é sigiloso, mas não é sensível na lei."],
  ["d1", "Qual letra do ESG?", ["E", "S", "G"], [["Emissão de carbono", 0], ["Uso de água", 0], ["Segurança no trabalho", 1], ["Diversidade", 1], ["Conselho independente", 2], ["Combate à corrupção", 2]], "Ambiental, social e governança."],
  ["d3", "Finanças tradicionais ou DeFi?", ["Tradicionais", "DeFi"], [["Banco no meio", 0], ["Supervisão do Banco Central", 0], ["Contrato inteligente executa", 1], ["Corretora descentralizada", 1]], "DeFi troca o intermediário por código em blockchain."],
  ["d4", "Quem faz o quê no cartão?", ["Emissor", "Credenciadora", "Bandeira"], [["Dá o cartão e o limite", 0], ["Aprova a compra", 0], ["Credencia o lojista", 1], ["Repassa a venda ao lojista", 1], ["Define as regras do arranjo", 2]], "Emissor cuida do cliente, credenciadora do lojista e bandeira das regras."]
];
if (typeof CAIXAS2 !== "undefined") CAIXAS.push(...CAIXAS2, ...CAIXASR);
const NUMR = /^(R\$ )?-?[\d.]+(,\d+)?%?$/, numPt = s => parseFloat(s.replace(/R\$ |%/g, "").replace(/\./g, "").replace(",", "."));
function montaItens(pool) {
  const IT = {}, BY = {}, STOP = new Set("sobre entre quando porque qualquer pode cliente deve como para mais menos cada pelo pela sem com uma essa esse isso".split(" "));
  const add = (id, les, b, f, x, extra) => { if (!LES[les]) return; const it = IT[id] = Object.assign({ id, les, th: les[0], b, f, x }, extra); (BY[les] = BY[les] || []).push(it); };
  for (const les in pool) for (const r of pool[les]) {
    if (r[0] === "k" && r[1] === ":") { const [g, i] = r.slice(2).split("."), it = CON[g][2][+i], n = CON[g][2].length; add(r, les, -.1, ["mcq", "def", "pares", "raio", ...(n > 4 ? ["erro"] : [])], it.join(" "), { g }); }
    else if (r[0] === "m" && r[1] === ":") { const q = CALCQ[r.slice(2)]; add(r, les, .5, ["mcq", "julga", ...(NUMR.test(q.o[0]) ? ["num"] : [])], q.q + " " + q.x); }
    else { const q = LES[les].q[+r.split(".")[1]]; add(r, les, q[4] ? .6 : .2, ["mcq", "julga"], q[0] + " " + q[1][0] + " " + q[2]); }
  }
  for (const les in LES) {
    LES[les].k.forEach((k, i) => add(`d:${les}.${i}`, les, -.2, ["def", "pares", "raio"], k.join(" "), { d: 1 }));
    LES[les].s.forEach((s, i) => { if (s[0] === "tf") add(`v:${les}.${i}`, les, 0, ["julga"], s[1] + " " + s[3]); if (s[0] === "c") add(`c:${les}.${i}`, les, 0, ["atende"], s[2] + " " + s[3].map(o => o[0]).join(" ")); });
  }
  FILL.forEach((f, i) => add("f:" + i, f[3], 0, ["lacuna"], f[0] + " " + f[1] + " " + f[4]));
  ORDER.forEach((o, i) => add("o:" + i, o[2], .2, ["ordem"], o[0] + " " + o[1].join(" ")));
  CAIXAS.forEach((c, i) => add("b:" + i, c[0], 0, ["arrasta"], c[1] + " " + c[3].map(x => x[0]).join(" ") + " " + c[4]));
  TREES.forEach(t => t.s.forEach((s, i) => add(`t:${t.id}.${i}`, s.l, .1, ["atende"], s.c + " " + s.o[0][0])));
  // em que tela da lição o item é ensinado: só se cobra o que já apareceu
  const words = s => new Set((s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").match(/[a-z0-9]{4,}|\d+/g) || []).filter(w => !STOP.has(w)).map(w => w.slice(0, 7)));
  for (const les in BY) {
    const sl = LES[les].s.map((s, i) => /^(t|l|b|tb|g|x|m)$/.test(s[0]) ? [i, words(JSON.stringify(s.slice(1)))] : null).filter(Boolean), df = {}; sl.forEach(([, w]) => w.forEach(x => df[x] = (df[x] || 0) + 1));
    for (const it of BY[les]) { const w = words(it.x); let bi = -1, bs = 0; for (const [i, z] of sl) { let v = 0; w.forEach(x => { if (z.has(x)) v += 1 / df[x]; }); if (v > bs + 1e-9) { bs = v; bi = i; } } it.sl = bs >= .5 ? bi : 99; delete it.x; }
  }
  return { IT, BY };
}
if (typeof module !== "undefined") module.exports = { montaItens, CAIXAS };
