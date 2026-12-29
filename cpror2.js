// C-Pro R v7: explicação de cada alternativa das 54 questões, contas geradas, conceitos com caso e jogos.
"use strict";
const WHYR = {
 e1: [["Ancoragem é prender-se a um número de referência.", "Status quo é não mexer em nada; aqui ele vende.", "Disponibilidade é julgar pelo que vem fácil à memória."], ["Não há um número de referência no caso.", "Ela não separou o dinheiro em caixinhas.", "Confirmação seria buscar só o que concorda com ela."], ["Trata da dor de perder, e ele está otimista.", "Ele não está evitando mudança.", "Não há separação do dinheiro por etiquetas."], ["Está invertido: a perda pesa cerca do dobro.", "O ponto de referência é central na teoria.", "Diante de perdas, ele pode até arriscar mais."], ["Olhar toda hora aumenta reações impulsivas.", "Isso é manada.", "Isso é ancoragem."], ["Seria evitar perdas, não girar muito.", "Ele age por conta própria, não segue os outros.", "Não há número de referência no caso."]],
 e2: [["Isso é classificação da CVM, outro assunto.", "Fechar é uma etapa seguinte.", "O contrato vem depois de apresentar e fechar."], ["Responde-se com sim ou não.", "Limita a duas opções.", "Também se responde com sim ou não."], ["Fundos são tratados pela Resolução CVM 175.", "Tributação vem de leis e da Receita.", "Oferta pública é tema da CVM."], ["A remuneração deve ser transparente.", "Fugir da pergunta esconde o conflito.", "É mentira, e destrói a confiança."], ["Renda é só uma parte da situação financeira.", "É dado sensível e não define perfil.", "Ajuda, mas falta o resto do quadro."], ["Quem prepara a fala não está ouvindo.", "Falar pouco não garante que ouviu.", "Gravar sem avisar fere a transparência."]],
 f1: [["Dividiu a sobra pelas despesas, não pela renda.", "Essa é a parte gasta.", "Não corresponde aos valores dados."], ["Contou o carro, que não é líquido.", "Usou só o carro: 60 ÷ 5.", "Confundiu o gasto mensal com o prazo."], ["Dividiu a dívida pelo patrimônio líquido.", "Dividiu ao contrário.", "Essa é a parte própria do patrimônio."], ["Tem oscilação e não serve como reserva.", "Prazo longo e 35% de IR na saída cedo.", "Prende o dinheiro por 5 anos."], ["Pode levar meses para vender.", "Sem negociação, não há comprador.", "É difícil achar quem compre."], ["Renda variável não torna ninguém tolerante a risco.", "Nos meses bons é que se forma a reserva.", "Parcela fixa com renda incerta é perigosa."]],
 f2: [["Vontade sem fôlego vira prejuízo real.", "Média esconde o limite mais apertado.", "O perfil é individual."], ["Isso é tolerância, o lado emocional.", "Não mede condição financeira.", "Interesse não é capacidade de perder."], ["O prazo médio não serve a nenhum dos dois.", "A entrada da casa pode cair na data errada.", "Os dois objetivos podem andar juntos."], ["O questionário é ponto de partida, não sentença.", "Aumenta a inadequação.", "Ele precisa de orientação, não de abandono."], ["Isso é mais próximo do conservador.", "Isso é do arrojado.", "Moderado aceita outras classes."], ["Protege demais e deixa de crescer.", "Renda vitalícia é para a fase de usufruto.", "Aportes são o motor da acumulação."]],
 g1: [["Isso orienta a alocação tática.", "Campanha interessa ao distribuidor, não ao cliente.", "Olhar o passado recente é representatividade."], ["Isso só ocorre com correlação −1, em proporção certa.", "Isso é correlação negativa.", "Podem render diferente e andar juntos."], ["A estratégica é a meta de longo prazo, que não mudou.", "Passiva é seguir um índice.", "O termo não se aplica ao caso."], ["O sistemático permanece.", "É outro nome do sistemático.", "Atinge o mercado todo."], ["Número de empresas não basta.", "Toda carteira de ações tem risco sistemático.", "Bancos tendem a andar juntos."], ["Ninguém garante isso.", "Investimento no exterior é tributado.", "FGC não cobre ativos no exterior."]],
 g2: [["Duration curta oscila pouco.", "Pós-fixado quase não reage ao juro.", "Também acompanha a taxa."], ["Especulador não tem a soja para vender.", "Arbitragem explora diferença entre mercados.", "Day trade abre e fecha no mesmo dia."], ["COE não está na lista do FGC.", "Paga IR pela tabela regressiva.", "Só banco emite COE."], ["Esse é o ADR, no sentido inverso.", "É lastreado em ações e outros ativos, não em título público.", "Fundo cambial é outro produto."], ["A técnica estuda gráficos.", "Correlação mede a relação entre ativos.", "Suitability trata do cliente."], ["A proteção só vale no vencimento.", "Recompra depende do mercado e do banco.", "Ser qualificado não muda a necessidade de liquidez."]],
 g3: [["R$ 16 mil passariam do limite e pagariam IR sobre tudo.", "Perde a dedução de R$ 24 mil.", "Trocou os valores."], ["Os 10% só vêm depois de 10 anos.", "Não há isenção por tempo.", "A escolha do regime é do cliente."], ["Existe um limite no código.", "Número errado.", "Nenhum banco central controla o bitcoin."], ["Usou até 2022; o bitcoin ainda usa.", "CVM não valida transações.", "B3 não participa da rede."], ["O IR continua devido, conforme o plano.", "Previdência não tem FGC.", "A lei protege a parte dos herdeiros necessários."], ["O ETF oscila junto com a moeda.", "Stablecoin não tem FGC.", "Perfil não se altera para caber o produto."]],
 h1: [["Passaria do alvo: ficaria 50/70.", "Aumentaria o desvio.", "A carteira segue mais arriscada que o combinado."], ["Rebalancear controla risco, não garante retorno.", "O sistemático permanece.", "É preciso acompanhar para saber o desvio."], ["Transferir não é vender.", "É possível levar sem vender.", "O custo original é mantido."], ["O produto antigo pode não servir à nova situação.", "Partes iguais ignoram o objetivo.", "Mudança grande pede revisão já."], ["Day trade só compensa com day trade.", "Renda fixa não compensa bolsa.", "Poupança é isenta e não entra."], ["Essa mudança é depois de 360 dias.", "Essa é depois de 720 dias.", "Não existe alíquota zero no CDB."]],
 h2: [["Dividiu 16 por 12, sem tirar a taxa livre.", "Dividiu a taxa livre pelo desvio.", "Só subtraiu, sem dividir pelo risco."], ["Isso seria beta 1.", "Confundiu o beta com percentual.", "Dividiu por 1,3."], ["B arrisca mais para o mesmo retorno.", "Com retorno igual, o menor risco domina.", "O risco é diferente."], ["O desvio é do Sharpe.", "VaR estima perda máxima provável.", "Duration é de renda fixa."], ["Esse some com a diversificação.", "É outro nome do não sistemático.", "Também se dilui na carteira."], ["Desvio maior reduziria o Sharpe.", "Beta é usado no Treynor.", "A taxa não entra na fórmula."]]
};
Object.entries(WHYR).forEach(([l, a]) => a.forEach((w, i) => LES[l].q[i][3] = w));
{
const N2 = x => x.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const CR = {
 rpoup: ["f1", [[8000, 6000], [15000, 12600], [10000, 6500]], ([r, d]) => { const p = (r - d) / r * 100; return [`Renda líquida de ${R$(r)} e despesas de ${R$(d)}. A capacidade de poupança é:`, P(p, 1), [[P((r - d) / d * 100, 1), "Dividiu pelas despesas, e não pela renda."], [P(d / r * 100, 1), "Essa é a parte gasta."], [P(p / 2, 1), "Não corresponde a sobra ÷ renda."]], `(${R$(r)} − ${R$(d)}) ÷ ${R$(r)} = ${P(p, 1)}.`]; }],
 rend: ["f1", [[800, 200], [1500, 450], [600, 90]], ([a, d]) => [`Um cliente tem ativos de R$ ${a.toLocaleString("pt-BR")} mil e dívidas de R$ ${d} mil. O endividamento sobre o ativo é:`, P(d / a * 100, 1), [[P(d / (a - d) * 100, 1), "Dividiu pelo patrimônio líquido."], [P((a - d) / a * 100, 1), "Essa é a parte própria."], [P(a / d * 100, 1), "Dividiu ao contrário."]], `${d} ÷ ${a.toLocaleString("pt-BR")} = ${P(d / a * 100, 1)}.`]],
 rsha: ["h2", [[14, 10, 8], [18, 12, 15], [13, 10, 4]], ([r, f, s]) => { const v = (r - f) / s; return [`Um fundo rende ${r}%, com desvio padrão de ${s}%. A taxa livre de risco é ${f}%. O índice de Sharpe é:`, N2(v), [[N2(r / s), "Esqueceu de tirar a taxa livre."], [N2(s / (r - f)), "Dividiu ao contrário."], [N2(r - f), "Esse é só o prêmio, sem dividir pelo risco."]], `(${r} − ${f}) ÷ ${s} = ${N2(v)}.`]; }],
 rtre: ["h2", [[16, 10, 1.5], [15, 11, .8], [19, 10, 1.2]], ([r, f, b]) => { const v = (r - f) / b, B = b.toLocaleString("pt-BR"); return [`Um fundo rende ${r}%, com beta de ${B}. A taxa livre de risco é ${f}%. O índice de Treynor é:`, N2(v), [[N2(r / b), "Esqueceu de tirar a taxa livre."], [N2((r - f) * b), "Multiplicou pelo beta em vez de dividir."], [N2(r - f), "Esse é só o prêmio."]], `(${r} − ${f}) ÷ ${B} = ${N2(v)}.`]; }],
 rbet: ["h2", [[1.5, -10], [.6, 15], [1.2, -20]], ([b, m]) => { const v = b * m, S = x => (x < 0 ? "Cair " : "Subir ") + P(Math.abs(x), 1); return [`Uma ação tem beta ${b.toLocaleString("pt-BR")}. Se o mercado ${m < 0 ? "cair" : "subir"} ${Math.abs(m)}%, ela tende a:`, S(v), [[S(m), "Isso seria beta 1."], [S(-v), "O beta é positivo: anda na mesma direção."], [S(m / b), "Dividiu pelo beta em vez de multiplicar."]], `${b.toLocaleString("pt-BR")} × ${m < 0 ? "−" : ""}${Math.abs(m)}% = ${v < 0 ? "−" : ""}${P(Math.abs(v), 1)}.`]; }],
 rreb: ["h1", [[60, 60, 40], [80, 70, 40], [30, 90, 40]], ([a, f, w]) => { const t = a + f, al = t * w / 100, d = a - al, k = Math.abs(d); return [`Hoje há R$ ${a} mil em ações e R$ ${f} mil em renda fixa. O alvo é ${w}% em ações. Para rebalancear sem dinheiro novo, deve-se:`, `${d > 0 ? "Vender" : "Comprar"} R$ ${k} mil de ações`, [[`${d > 0 ? "Comprar" : "Vender"} R$ ${k} mil de ações`, "Aumentaria o desvio."], [`${d > 0 ? "Vender" : "Comprar"} R$ ${k * 2} mil de ações`, "Passaria do alvo."], [`${d > 0 ? "Vender" : "Comprar"} R$ ${al} mil de ações`, "Esse é o valor-alvo, não o ajuste."]], `Total ${t} mil. Alvo ${al} mil. Diferença de ${k} mil.`]; }],
 rpg: ["g3", [[200000, 40000], [150000, 25000], [90000, 15000]], ([r, a]) => { const l = r * .12; return [`Renda tributável de ${R$(r)}, declaração completa e INSS. O cliente vai aportar ${R$(a)} em previdência. A parte que faz sentido em VGBL é de:`, R$(a - l), [[R$(l), "Essa é a parte do PGBL: 12% da renda."], [R$(a), "Perderia toda a dedução."], [R$(a * .12), "Os 12% são da renda, não do aporte."]], `Limite do PGBL: 12% × ${R$(r)} = ${R$(l)}. O excedente, ${R$(a - l)}, vai para VGBL.`]; }]
};
Object.entries(CR).forEach(([f, [les, vs, fn]]) => vs.forEach((v, i) => { const [q, a, w, x] = fn(v); CALCQ[f + "." + i] = { les, q, o: [a, ...w.map(z => z[0])], e: [x, ...w.map(z => z[1])], x }; }));
}
const CONR = {
 rvies: ["e1", "Que viés ou atalho aparece?", [
  ["Ancoragem", "Ficar preso a um número de referência", "Só vendo quando a ação voltar aos R$ 40 que paguei."],
  ["Disponibilidade", "Julgar pelo que está fresco na memória", "Vi três notícias de golpe esta semana. Todo investimento é golpe."],
  ["Representatividade", "Concluir demais a partir de poucos casos", "Esse fundo ganhou por dois anos, então o gestor nunca erra."],
  ["Efeito disposição", "Vender o que ganha e segurar o que perde", "Realizei logo o lucro de uma e estou esperando a outra se recuperar."],
  ["Manada", "Fazer porque todos fazem", "Todo mundo no trabalho comprou, eu também vou comprar."],
  ["Confirmação", "Buscar só o que concorda com a própria ideia", "Só leio os analistas que recomendam a ação que eu tenho."],
  ["Status quo", "Preferir deixar tudo como está", "Sei que a taxa é alta, mas sempre deixei nesse fundo."],
  ["Contabilidade mental", "Separar o dinheiro em caixinhas e decidir mal no todo", "Não mexo na poupança da viagem, mesmo devendo no cartão."]]],
 rfuni: ["e2", "Em que etapa do funil está?", [
  ["Identificar", "Encontrar possíveis clientes", "A equipe listou comerciantes do bairro que ainda não têm conta."],
  ["Qualificar", "Ver se há necessidade e condição", "Na ligação, ela descobriu que o contato tem dinheiro parado e quer orientação."],
  ["Apresentar", "Mostrar uma solução ligada à necessidade", "Com o perfil em mãos, ele explicou duas opções, com riscos e custos."],
  ["Fechar", "Concluir a contratação", "A cliente entendeu, decidiu e assinou."],
  ["Acompanhar", "Manter contato depois da venda", "Três meses depois, ele ligou para revisar a carteira."]]],
 rdiag: ["f1", "Qual é o diagnóstico?", [
  ["Baixa capacidade de poupança", "Quase nada sobra da renda", "Ganha R$ 10 mil e gasta R$ 9.700, sem dívidas."],
  ["Baixa liquidez", "Pouco dinheiro disponível para emergências", "Tem fazenda e prédio, e R$ 5 mil na conta."],
  ["Comprometimento alto", "Parcelas tomam muito da renda", "Paga 48% do salário em prestações."],
  ["Endividamento alto", "Dívidas grandes em relação aos bens", "Tem R$ 500 mil em bens e deve R$ 420 mil."],
  ["Base pronta", "Sobra, reserva e pouca dívida", "Poupa 25%, tem 8 meses de reserva e nenhuma parcela."]]],
 rperf: ["f2", "O que explica o caso?", [
  ["Tolerância baixa", "Limite emocional para ver oscilar", "É rico, mas perde o sono com queda de 2%."],
  ["Capacidade baixa", "Limite financeiro para perder", "Adora risco, mas vive com o salário contado."],
  ["Horizonte curto", "O objetivo tem data próxima", "O dinheiro é para a reforma, daqui a 5 meses."],
  ["Fase de acumulação", "Renda em alta e prazo longo", "Tem 32 anos, boa reserva e investe todo mês para a aposentadoria."],
  ["Fase de usufruto", "Hora de viver do que juntou", "Parou de trabalhar e retira uma renda mensal da carteira."]]],
 raloc: ["g1", "Que conceito de carteira é esse?", [
  ["Alocação estratégica", "Divisão de longo prazo por perfil e objetivos", "Definiram 60% em renda fixa e 40% em ações para os próximos 15 anos."],
  ["Alocação tática", "Desvio curto por causa do cenário", "Por 4 meses, subiram ações de 40% para 44%, dentro do limite."],
  ["Correlação negativa", "Ativos que andam em sentidos opostos", "Quando um sobe, o outro costuma cair."],
  ["Risco sistemático", "Atinge o mercado inteiro", "Uma crise derrubou quase todas as ações do país."],
  ["Risco não sistemático", "Atinge um ativo ou setor", "Um incêndio na fábrica derrubou só a ação daquela empresa."],
  ["Concentração", "Peso demais em um só fator", "A carteira tem oito ações, todas de bancos."]]],
 rprod: ["g2", "Que produto ou operação é essa?", [
  ["Hedge", "Protege uma posição que já existe", "O exportador travou o dólar que vai receber em 90 dias."],
  ["Especulação", "Busca ganho com a direção do preço", "Comprou dólar futuro só porque acha que vai subir."],
  ["Arbitragem", "Ganha com diferença de preço entre mercados", "Comprou em uma praça e vendeu na outra, mais cara, no mesmo instante."],
  ["COE", "Estruturado de banco, com cenários definidos", "Devolve o valor aplicado no vencimento e paga parte da alta de um índice."],
  ["BDR", "Recibo na B3 com lastro em ativo de fora", "Quer ter uma empresa americana sem abrir conta no exterior."],
  ["ETF internacional", "Fundo de índice com carteira de fora", "Quer, em uma compra na B3, acompanhar 500 empresas estrangeiras."]]],
 rprev: ["g3", "O que se encaixa melhor?", [
  ["PGBL", "Deduz até 12%, com IR sobre tudo na saída", "Declara no completo, contribui ao INSS e quer pagar menos IR agora."],
  ["VGBL", "Sem dedução, com IR só sobre o rendimento", "Declara no simplificado e quer previdência."],
  ["Regime regressivo", "De 35% a 10% com o tempo", "Tem certeza de que só usará o dinheiro daqui a 15 anos."],
  ["Regime progressivo", "Segue a tabela do IR, com ajuste anual", "Pode precisar antes e terá renda baixa ao se aposentar."],
  ["Portabilidade", "Troca de plano do mesmo tipo, sem IR", "Gosta do plano, mas achou o mesmo tipo com taxa menor."]]],
 rmoni: ["h1", "Que ação de acompanhamento é essa?", [
  ["Rebalancear por faixa", "Agir quando o desvio passa de um limite", "Combinaram mexer só se ações passarem de 45% ou caírem de 35%."],
  ["Rebalancear por calendário", "Agir em datas marcadas", "Toda primeira semana de janeiro e julho, voltam ao alvo."],
  ["Rebalancear com aportes", "Pôr dinheiro novo no que ficou para trás", "Em vez de vender, ela direcionou os depósitos do mês à classe defasada."],
  ["Revisar o perfil", "Reavaliar depois de mudança de vida", "O cliente teve gêmeos, e a carteira foi rediscutida."],
  ["Transferir custódia", "Mudar de instituição sem vender", "Levou as ações para outra corretora, mantendo o preço de compra."]]],
 rmedi: ["h2", "Que medida responde à dúvida?", [
  ["Desvio padrão", "Oscilação total em torno da média", "Quanto esse fundo costuma balançar?"],
  ["Beta", "Sensibilidade ao mercado", "Se a bolsa cair 10%, quanto essa ação tende a cair?"],
  ["Sharpe", "Prêmio por unidade de risco total", "Qual fundo pagou melhor cada ponto de oscilação?"],
  ["Treynor", "Prêmio por unidade de beta", "Em uma carteira já diversificada, qual fundo pagou melhor o risco de mercado?"],
  ["Dominância", "Mais retorno com o mesmo risco, ou menos risco com o mesmo retorno", "Os dois renderam 12%, e um oscilou bem menos. Qual escolher?"],
  ["VaR", "Perda máxima provável, com certa confiança", "Em um dia ruim comum, quanto posso perder no máximo?"]]]
};
Object.entries(CONR).forEach(([g, [les, ask, it]]) => it.forEach(([t, d, c], i) => {
  const n = it.length, low = s => /^[A-Z]{2}/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1), w = [...new Set([1, 2, 3, n - 1].map(k => (i + k) % n))].filter(j => j !== i).slice(0, 3).map(j => it[j]);
  CONQ[g + "." + i] = { les, q: c + " " + ask, o: [t, ...w.map(x => x[0])], e: [`${t}: ${low(d)}.`, ...w.map(x => `${x[0]}: ${low(x[1])}. Não é o caso.`)], x: `A pista leva a ${t}: ${low(d)}.` };
  CONLIST.push({ id: "k:" + g + "." + i, g, les, f: t, b: d + "." });
}));
Object.assign(CON, CONR);
FILL.push(
 ["Perder pesa cerca de ___ vezes mais do que ganhar o mesmo valor.", "duas", ["cinco", "dez"], "e1", "É a aversão à perda, da Teoria do Prospecto."],
 ["Vender o que ganha e segurar o que perde é o efeito ___.", "disposição", ["manada", "ancoragem"], "e1", "O cliente adia a dor de realizar a perda."],
 ["Pergunta ___ convida o cliente a contar, não a escolher.", "aberta", ["fechada", "técnica"], "e2", "Começa com o quê, como, por quê."],
 ["A capacidade de poupança usa a renda ___.", "líquida", ["bruta", "presumida"], "f1", "É o dinheiro que de fato entra."],
 ["Entre tolerância e capacidade, vale a ___.", "menor", ["maior", "média"], "f2", "O limite mais apertado protege o cliente."],
 ["Ativos com correlação ___ são os que mais diversificam.", "negativa", ["positiva", "perfeita"], "g1", "Um compensa o movimento do outro."],
 ["O COE é emitido por ___ e não tem FGC.", "banco", ["empresa de varejo", "governo"], "g2", "Há risco de crédito do emissor."],
 ["Acima de 12% da renda tributável, o aporte faz mais sentido em ___.", "VGBL", ["PGBL", "FAPI"], "g3", "O excedente não deduz."],
 ["Transferir ações para outra corretora, com o mesmo titular, ___ IR.", "não gera", ["gera 15% de", "gera 20% de"], "h1", "Transferir não é vender."],
 ["O Sharpe divide o prêmio pelo ___.", "desvio padrão", ["beta", "prazo"], "h2", "O Treynor é que usa o beta."]
);
ORDER.push(
 ["O funil de prospecção", ["Identificar", "Qualificar", "Apresentar", "Fechar", "Acompanhar"], "e2", "Cada etapa filtra a seguinte."],
 ["Do diagnóstico ao investimento", ["Rever o orçamento", "Quitar dívida cara", "Formar reserva", "Investir por objetivo"], "f1", "Sem base, o investimento é resgatado na hora errada."],
 ["Montando a carteira", ["Definir perfil e objetivos", "Definir peso de cada classe", "Escolher os produtos", "Acompanhar e rebalancear"], "g1", "Primeiro a receita, depois os ingredientes."],
 ["Rebalanceamento por faixa", ["Definir alvo e limite", "Medir os pesos atuais", "Ver impostos e custos", "Voltar ao alvo"], "h1", "O imposto entra na conta antes da venda."]
);
const CAIXASR = [
 ["e1", "Ajuda ou alimenta o viés?", ["Ajuda", "Alimenta"], [["Escrever regras de venda antes", 0], ["Perguntar: compraria hoje?", 0], ["Olhar a cotação toda hora", 1], ["Esperar voltar ao preço de compra", 1]], "Regra decidida com calma vence impulso."],
 ["e2", "Pergunta aberta ou fechada?", ["Aberta", "Fechada"], [["Como foi sua última experiência?", 0], ["O que mais preocupa a senhora?", 0], ["Já investe em ações?", 1], ["Prefere CDB ou LCI?", 1]], "A aberta revela comportamento."],
 ["f1", "É líquido?", ["Líquido", "Ilíquido"], [["Tesouro Selic", 0], ["CDB com liquidez diária", 0], ["Imóvel", 1], ["Cota de empresa familiar", 1], ["Fundo com resgate em 2 anos", 1]], "Líquido vira dinheiro rápido e sem grande perda."],
 ["f2", "Tolerância ou capacidade?", ["Tolerância", "Capacidade"], [["Perde o sono com quedas", 0], ["Gosta de emoção", 0], ["Tem 12 meses de reserva", 1], ["Renda estável e sem dívidas", 1]], "Uma é emocional, a outra é financeira."],
 ["g1", "Estratégica ou tática?", ["Estratégica", "Tática"], [["Baseada em perfil", 0], ["Longo prazo", 0], ["Baseada em cenário", 1], ["Desvio temporário", 1]], "A tática gira em torno da estratégica."],
 ["g2", "Tem FGC?", ["Tem", "Não tem"], [["CDB", 0], ["LCI", 0], ["COE", 1], ["BDR", 1], ["ETF", 1]], "COE é de banco, mas fica fora do FGC."],
 ["g3", "Regressivo ou progressivo?", ["Regressivo", "Progressivo"], [["Vai ficar 15 anos", 0], ["10% na saída longa", 0], ["Pode precisar em 2 anos", 1], ["Terá renda baixa na aposentadoria", 1]], "O prazo e a renda futura decidem."],
 ["h1", "Pede revisão imediata?", ["Pede", "Pode esperar"], [["Demissão", 0], ["Herança", 0], ["Nascimento de filho", 0], ["Bolsa caiu 1% hoje", 1], ["Notícia sobre um setor", 1]], "O que muda a vida muda a carteira. Barulho de mercado, não."],
 ["h2", "Risco total ou só de mercado?", ["Total", "Só de mercado"], [["Desvio padrão", 0], ["Sharpe", 0], ["Beta", 1], ["Treynor", 1]], "Sharpe usa desvio; Treynor usa beta."]
];
