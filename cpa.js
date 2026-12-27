// Conteúdo da CPA. Slides: t=texto, l=lista, b=número grande, tb=tabela, tf=verdadeiro/falso, c=conversa com cliente.
// Questões (q): [pergunta, [certa, erradas...], explicação]. A certa vem sempre primeiro; o app embaralha.
"use strict";
const LES = {};
LES.a1 = { title: "Quem manda no sistema financeiro", sub: "CMN, Banco Central, CVM, Susep, Previc, B3 e FGC",
 s: [
  ["m", "Eu sou **José**. No Egito, guardei trigo nos sete anos de fartura para o povo atravessar sete anos de fome (Gênesis 41). Dinheiro também precisa de regra e de quem fiscalize. Vamos ver quem é quem."],
  ["t", "Quem cria a regra e quem fiscaliza", "O sistema tem dois andares. No de cima, **órgãos normativos** definem as regras gerais. No de baixo, **supervisores** detalham, autorizam e punem.\n\nNa prova, quase sempre a pegadinha é trocar um andar pelo outro."],
  ["tb", "Os três ramos", ["Mercado", "Normativo", "Supervisor"], [["Moeda, crédito, câmbio e capitais", "CMN", "Banco Central e CVM"], ["Seguros e previdência aberta", "CNSP", "Susep"], ["Previdência fechada", "CNPC", "Previc"]]],
  ["l", "Memorize assim", ["**CMN**: fixa a meta de inflação e as diretrizes. Não atende cliente nem executa", "**Banco Central**: executa, supervisiona bancos e emite dinheiro. O **Copom**, dentro dele, define a Selic", "**CVM**: protege o investidor em ações, fundos, debêntures e ofertas"]],
  ["tf", "O CMN define a taxa Selic a cada 45 dias.", false, "Quem define a Selic é o Copom, do Banco Central. O CMN define a meta de inflação que o Copom persegue."],
  ["l", "A infraestrutura", ["**Selic**: sistema do BC que registra e custodia títulos públicos federais", "**B3**: bolsa, balcão, câmara de compensação e depositária", "**BSM**: braço de autorregulação que fiscaliza o mercado da B3", "**Anbima**: autorregulação voluntária, com códigos próprios. Não é órgão do governo"]],
  ["b", "R$ 250 mil", "É o que o **FGC** garante por CPF e por **conglomerado** financeiro, com teto de R$ 1 milhão a cada 4 anos. Cobre conta, poupança, CDB, RDB, LC, LCI e LCA. **Não cobre** fundos, ações, debêntures, CRI, CRA nem Tesouro."],
  ["c", "Dona Célia", "Tenho R$ 200 mil em CDB e R$ 100 mil em LCI no mesmo banco. Se ele quebrar, recebo tudo?", [["O FGC cobre até R$ 250 mil somando tudo nesse conglomerado. R$ 50 mil ficariam descobertos.", true, "Certo. O limite soma todos os produtos do mesmo grupo."], ["Sim, porque são produtos diferentes e cada um tem seu próprio limite.", false, "O limite é por CPF e por conglomerado, não por produto."]]]
 ],
 q: [
  ["Qual órgão fixa a meta de inflação no Brasil?", ["CMN", "Copom", "CVM", "Ministério da Fazenda, sozinho"], "O CMN fixa a meta; o Copom usa a Selic para persegui-la."],
  ["Uma seguradora que vende previdência aberta é supervisionada por:", ["Susep", "Previc", "Banco Central", "CNSP"], "Previdência aberta e seguros: Susep. A Previc cuida da fechada (fundos de pensão). O CNSP é normativo."],
  ["Um investidor suspeita de irregularidade na oferta pública de ações de uma empresa. O órgão competente é:", ["CVM", "Susep", "Previc", "FGC"], "Valores mobiliários e ofertas públicas são da CVM."],
  ["Marcos tem R$ 180 mil em CDB do Banco X e R$ 120 mil em LCA do Banco Y, do mesmo conglomerado. Quanto o FGC cobre?", ["R$ 250 mil", "R$ 300 mil", "R$ 180 mil", "R$ 1 milhão"], "O limite é por conglomerado: a soma de R$ 300 mil passa do teto de R$ 250 mil."],
  ["Onde ficam registrados e custodiados os títulos públicos federais?", ["No Selic", "Na Susep", "No FGC", "Na BSM"], "O Selic é o sistema do Banco Central para títulos públicos federais."],
  ["Sobre a Anbima, é correto dizer que:", ["É uma associação que faz autorregulação por códigos aos quais as instituições aderem", "É uma autarquia federal ligada ao Ministério da Fazenda que fiscaliza os bancos", "Substitui a CVM na punição de crimes financeiros", "Garante os investimentos em fundos até o limite de R$ 250 mil por investidor e por gestora"], "É entidade privada. Sua autorregulação complementa a regulação oficial, não a substitui."]
 ],
 k: [["CMN", "Órgão normativo máximo do sistema financeiro. Fixa a meta de inflação e as diretrizes de moeda e crédito."], ["Copom", "Comitê do Banco Central que define a meta da taxa Selic."], ["Susep x Previc", "Susep: seguros e previdência aberta. Previc: previdência fechada (fundos de pensão)."], ["FGC", "R$ 250 mil por CPF e conglomerado, teto de R$ 1 milhão a cada 4 anos. Não cobre fundos, ações, debêntures, CRI e CRA."]] };

LES.a2 = { title: "Economia e matemática do dinheiro", sub: "Selic, inflação, juro real, juros compostos, SAC e Price",
 s: [
  ["t", "Três alavancas do governo", "**Política monetária** (Banco Central): mexe no juro e na quantidade de dinheiro.\n**Política fiscal** (governo): arrecada e gasta.\n**Política cambial**: lida com o dólar e as reservas."],
  ["l", "Como o BC mexe no dinheiro", ["**Open market**: vende títulos para tirar dinheiro de circulação; compra para injetar", "**Compulsório**: parte dos depósitos que o banco deixa no BC. Subiu, sobra menos para emprestar", "**Redesconto**: empréstimo do BC ao banco. Mais caro, crédito mais apertado"]],
  ["t", "O caminho da Selic", "Selic sobe, crédito encarece, consumo esfria, inflação tende a cair. Dólar tende a cair também, porque o juro atrai capital de fora.\n\nE o preço de um título prefixado que já existe **cai**, porque os novos pagam mais."],
  ["b", "5,77%", "Juro **real** de quem ganhou 10% com inflação de 4%. A conta é divisão, não subtração: 1,10 ÷ 1,04 − 1 = 5,77%. Subtrair daria 6%, e essa costuma ser a alternativa errada da prova."],
  ["tf", "R$ 1.000 a 1% ao mês, em juros compostos, viram R$ 1.020,10 em dois meses.", true, "1.000 × 1,01 × 1,01 = 1.020,10. Nos juros simples seriam R$ 1.020,00."],
  ["tb", "SAC ou Price?", ["", "SAC", "Price"], [["Parcela", "Começa maior e cai", "Fixa"], ["Amortização", "Constante", "Começa baixa e cresce"], ["Total de juros", "Menor", "Maior"]]],
  ["l", "Indicadores que caem", ["**IPCA**: inflação oficial, medida pelo IBGE", "**IGP-M**: calculado pela FGV, sente mais o atacado", "**PIB**: consumo + investimento + gasto do governo + exportação − importação", "**DI**: taxa dos empréstimos entre bancos, referência dos CDBs"]]
 ],
 q: [
  ["Um investimento rendeu 12% no ano e a inflação foi de 5%. O ganho real foi de aproximadamente:", ["6,67%", "7,00%", "17,00%", "2,40%"], "1,12 ÷ 1,05 − 1 = 6,67%. Subtrair dá só uma aproximação."],
  ["Para conter a inflação, o Banco Central pode:", ["Vender títulos públicos e elevar o compulsório", "Comprar títulos públicos e reduzir o compulsório", "Reduzir a taxa de redesconto", "Baixar a meta da Selic"], "As duas medidas tiram dinheiro de circulação. As demais injetam."],
  ["No sistema SAC, ao longo do contrato:", ["As parcelas diminuem", "As parcelas são iguais", "As amortizações diminuem", "Os juros de cada parcela aumentam"], "Amortização constante sobre saldo decrescente: juros caem e a parcela também."],
  ["R$ 10.000 aplicados a 2% ao mês, juros compostos, por 3 meses resultam em:", ["R$ 10.612,08", "R$ 10.600,00", "R$ 10.200,00", "R$ 10.824,32"], "10.000 × 1,02³ = 10.612,08. O valor de R$ 10.600 é o de juros simples."],
  ["Um título de R$ 1.000 é descontado 3 meses antes do vencimento, com desconto comercial simples de 2% ao mês. O valor recebido é:", ["R$ 940,00", "R$ 942,32", "R$ 980,00", "R$ 1.060,00"], "Desconto = 1.000 × 2% × 3 = 60. Recebe 940."],
  ["A Selic subiu de forma inesperada. O preço de um título prefixado já emitido tende a:", ["Cair", "Subir", "Ficar igual até o vencimento", "Acompanhar o IPCA"], "Juro sobe, preço do prefixado cai. É a marcação a mercado."]
 ],
 k: [["Juro real", "(1 + nominal) ÷ (1 + inflação) − 1"], ["SAC", "Amortização constante, parcela decrescente, menos juros no total."], ["Price", "Parcela fixa, amortização crescente, mais juros no total."], ["Open market", "BC vende título: tira dinheiro. BC compra título: injeta dinheiro."]] };

LES.b1 = { title: "Renda fixa sem segredo", sub: "Tesouro, CDB, LCI, LCA, debêntures, IR e a lei nova de 2027",
 s: [
  ["t", "Você empresta, alguém paga juros", "Renda fixa é empréstimo. O que muda é **para quem** você empresta: governo (Tesouro), banco (CDB, LCI, LCA) ou empresa (debênture). Quem deve define o **risco de crédito**."],
  ["l", "Três jeitos de render", ["**Prefixado**: a taxa já está escrita. Bom se você acha que o juro vai cair", "**Pós-fixado**: segue a Selic ou o DI. Oscila pouco", "**Híbrido**: IPCA + taxa. Protege o poder de compra no vencimento"]],
  ["tb", "Tesouro Direto", ["Título", "Rende", "Combina com"], [["Tesouro Selic", "Selic", "Reserva"], ["Prefixado", "Taxa fixa", "Data certa"], ["IPCA+", "Inflação + taxa", "Longo prazo"]]],
  ["tb", "IR da renda fixa", ["Prazo", "Alíquota"], [["Até 180 dias", "22,5%"], ["181 a 360 dias", "20%"], ["361 a 720 dias", "17,5%"], ["Acima de 720 dias", "15%"]]],
  ["t", "IOF nos primeiros 30 dias", "Resgatou antes de 30 dias, paga IOF **sobre o rendimento**, em tabela que cai a cada dia e zera no 30º. O IOF é cobrado primeiro e o IR incide sobre o que sobrou."],
  ["t", "Atenção: mudou agora", "LCI, LCA, CRI e CRA eram isentos de IR para pessoa física. A **Lei 15.588/2026** criou **5% na fonte** para títulos emitidos a partir de 1º/1/2027. Os emitidos e integralizados até 31/12/2026 seguem isentos até o vencimento.\n\nO programa da prova pode demorar a refletir isso: saiba **as duas regras**."],
  ["tf", "Quem leva um prefixado até o vencimento recebe a taxa combinada, mesmo que o preço tenha caído no meio do caminho.", true, "A marcação a mercado só vira perda para quem vende antes. Continua existindo o risco de crédito do emissor."],
  ["c", "Rafael", "Quero um lugar para minha reserva de emergência. Vi um prefixado de 5 anos pagando bem. Serve?", [["Para reserva, melhor algo pós-fixado com liquidez diária. O prefixado pode valer menos bem no dia em que você precisar.", true, "Liquidez e baixa oscilação vêm antes da taxa quando o dinheiro é de emergência."], ["Serve, renda fixa nunca dá prejuízo.", false, "Dá, sim: vender um prefixado antes do vencimento com juro em alta gera perda."]]]
 ],
 q: [
  ["Um CDB rendeu R$ 1.000 e foi resgatado após 400 dias. O IR devido é:", ["R$ 175", "R$ 150", "R$ 200", "R$ 225"], "De 361 a 720 dias a alíquota é 17,5%, só sobre o rendimento."],
  ["Qual título é o mais indicado para reserva de emergência?", ["Tesouro Selic", "Tesouro IPCA+ longo", "Debênture de 8 anos", "Tesouro Prefixado de 6 anos"], "Baixa oscilação e liquidez."],
  ["Uma debênture é:", ["Título de dívida de empresa, sem cobertura do FGC", "Título de dívida emitido por bancos comerciais, com cobertura do FGC", "Parte do capital social de uma empresa", "Título público federal"], "Quem compra é credor da empresa. O risco é o de crédito do emissor."],
  ["Um investidor acredita que os juros vão cair. Entre as opções, ele tende a se beneficiar mais com:", ["Prefixado longo", "Tesouro Selic", "CDB a 100% do DI", "Poupança"], "Juro cai, preço do prefixado sobe. Quanto mais longo, maior o efeito."],
  ["Uma LCI emitida e integralizada em novembro de 2026, com vencimento em 2028, para pessoa física:", ["Segue isenta de IR até o vencimento", "Paga 5% de IR a partir de janeiro de 2027", "Segue a tabela regressiva de 22,5% a 15%", "Paga 5% de IR se for vendida no mercado secundário"], "A Lei 15.588/2026 preservou os títulos emitidos e integralizados até 31/12/2026, inclusive no secundário."],
  ["Sobre o IOF no resgate de um CDB com 10 dias, é correto afirmar:", ["Incide sobre o rendimento e é descontado antes do IR", "Incide sobre o valor total aplicado, inclusive o principal", "Não existe em renda fixa", "É cobrado só depois de 30 dias"], "É regressivo até o 30º dia e só pega o rendimento."]
 ],
 k: [["Tabela regressiva de IR", "Até 180 dias 22,5% · até 360: 20% · até 720: 17,5% · acima: 15%"], ["Lei 15.588/2026", "LCI, LCA, CRI, CRA e LIG emitidos a partir de 1º/1/2027: 5% de IR na fonte para pessoa física. Os anteriores seguem isentos."], ["Marcação a mercado", "Atualização diária do preço do título. Juro sobe, preço do prefixado cai."], ["Debênture", "Dívida de empresa. Sem FGC."]] };

LES.b2 = { title: "Ações e fundos", sub: "ON e PN, proventos, cotas, taxas, come-cotas e FII",
 s: [
  ["t", "Ação é sociedade", "Quem compra ação vira sócio. **ON** (final 3) dá direito a voto. **PN** (final 4) dá preferência nos dividendos ou no reembolso de capital. Não há promessa de retorno nem FGC."],
  ["l", "O que a empresa pode distribuir", ["**Dividendo**: parte do lucro", "**JCP**: juros sobre capital próprio, com IR na fonte", "**Bonificação**: ações novas de graça", "**Subscrição**: preferência para comprar ações novas"]],
  ["t", "Desdobrar e agrupar", "**Desdobramento** (split): 1 ação de R$ 100 vira 10 de R$ 10. **Grupamento** (inplit) faz o contrário. Nos dois casos seu patrimônio não muda, só o número de fatias."],
  ["l", "Quem é quem no fundo", ["**Administrador**: responde pelo funcionamento do fundo", "**Gestor**: decide o que comprar e vender", "**Custodiante**: guarda os ativos", "**Cotista**: você, dono de cotas"]],
  ["t", "Come-cotas", "Duas vezes por ano, no último dia útil de **maio e novembro**, o IR é antecipado em cotas: **15%** nos fundos de longo prazo e **20%** nos de curto prazo. Fundos de ações ficam de fora: pagam 15% só no resgate."],
  ["tb", "IR em bolsa", ["Operação", "IR sobre o ganho"], [["Ações, operação comum", "15%, isento se vendas no mês até R$ 20 mil"], ["Day trade", "20%, sem isenção"], ["Venda de cotas de FII", "20%, sem isenção"]]],
  ["t", "Dividendos em 2026", "Seguem isentos para a maioria. Mas, se a **mesma empresa** pagar à mesma pessoa mais de **R$ 50 mil no mês**, há retenção de **10%** (Lei 15.270/2025)."],
  ["tf", "O rendimento mensal de um fundo imobiliário pode ser isento de IR para pessoa física.", true, "Desde que as condições legais sejam cumpridas, como ter pelo menos 100 cotistas e o investidor deter menos de 10% das cotas. Já o ganho na venda paga 20%."]
 ],
 q: [
  ["Ana vendeu R$ 18 mil em ações no mês, em operações comuns, com lucro de R$ 3 mil. O IR é:", ["Zero", "R$ 450", "R$ 600", "R$ 2.700"], "Vendas até R$ 20 mil no mês em operações comuns são isentas. O limite vale para o total vendido, não para o lucro."],
  ["A principal característica da ação ordinária (ON) é:", ["Direito a voto", "Garantia de dividendo mínimo superior ao da preferencial", "Cobertura do FGC", "Ausência de risco de mercado"], "ON vota. PN tem preferência em proventos."],
  ["Quem decide quais ativos o fundo compra e vende?", ["Gestor", "Administrador", "Custodiante", "Auditor independente"], "O administrador responde pelo funcionamento; o gestor toma as decisões de investimento."],
  ["O come-cotas de um fundo de renda fixa de longo prazo é cobrado:", ["Em maio e novembro, à alíquota de 15%", "Em junho e dezembro, à alíquota de 20%", "Todo mês, à alíquota de 22,5%", "Somente no resgate"], "Último dia útil de maio e novembro. Curto prazo: 20%."],
  ["Após um desdobramento de 1 para 5, quem tinha 100 ações de R$ 50 passa a ter:", ["500 ações de cerca de R$ 10", "500 ações de cerca de R$ 50", "20 ações de cerca de R$ 250", "100 ações de cerca de R$ 10"], "Muda a quantidade e o preço por ação. O patrimônio segue em R$ 5.000."],
  ["Carlos lucrou R$ 2.000 vendendo cotas de um FII na bolsa. O IR é:", ["R$ 400", "R$ 300", "Zero, porque FII é isento", "R$ 450"], "A isenção é do rendimento distribuído. O ganho de capital paga 20%."]
 ],
 k: [["Come-cotas", "IR antecipado em maio e novembro: 15% longo prazo, 20% curto prazo. Fundo de ações não tem."], ["Isenção de R$ 20 mil", "Vendas de ações no mês, em operação comum. Não vale para day trade nem FII."], ["Gestor x administrador", "Gestor decide a carteira. Administrador responde pelo funcionamento do fundo."], ["Dividendo acima de R$ 50 mil", "Mesma empresa, mesma pessoa, no mês: 10% retidos na fonte desde 2026."]] };

LES.b3 = { title: "Previdência e seguros", sub: "PGBL, VGBL, tabelas de IR e o vocabulário do seguro",
 s: [
  ["t", "A pergunta que decide", "A diferença central entre PGBL e VGBL é **o que o IR alcança** na saída.\n\n**PGBL**: IR sobre **tudo** que sair.\n**VGBL**: IR só sobre o **rendimento**."],
  ["b", "12%", "da renda bruta tributável do ano é o quanto a contribuição ao **PGBL** pode abater no IR. Vale para quem faz a declaração **completa** e contribui para a previdência oficial. É adiamento de imposto, não perdão."],
  ["tb", "Qual combina?", ["Cliente", "Tende a ser"], [["Declaração completa, quer deduzir", "PGBL até 12%"], ["Declaração simplificada", "VGBL"], ["Já usou os 12%", "VGBL no excedente"]]],
  ["tb", "Tabela regressiva", ["Tempo de cada aporte", "IR"], [["Até 2 anos", "35%"], ["2 a 4", "30%"], ["4 a 6", "25%"], ["6 a 8", "20%"], ["8 a 10", "15%"], ["Mais de 10", "10%"]]],
  ["t", "Progressiva ou regressiva?", "Na **progressiva**, o resgate sofre 15% na fonte e acerta na declaração anual. Desde a **Lei 14.803/2024**, a escolha pode ficar para o momento do **primeiro resgate ou do benefício**."],
  ["l", "Cuidados na venda", ["Não tem come-cotas nem FGC", "Portabilidade entre planos do mesmo tipo não paga IR. De PGBL para VGBL não pode", "VGBL: em 2026, IOF de 5% só sobre o que passar de R$ 600 mil no ano"]],
  ["l", "Vocabulário do seguro", ["**Prêmio**: o que o cliente paga", "**Sinistro**: o evento acontece", "**Indenização**: o que a seguradora paga", "**Franquia**: parte do prejuízo que fica com o segurado", "**Apólice**: o contrato"]],
  ["tf", "No seguro, prêmio é o valor que o cliente recebe quando ocorre o sinistro.", false, "Prêmio é o que o cliente paga. O que ele recebe é a indenização."]
 ],
 q: [
  ["Júlia declara no modelo simplificado e quer previdência. O plano mais adequado tende a ser:", ["VGBL", "PGBL", "PGBL limitado a 12% da renda", "Nenhum, pois simplificado não pode ter previdência"], "Sem declaração completa não há dedução. No PGBL ela pagaria IR sobre tudo sem ter tido o benefício."],
  ["Renda bruta tributável de R$ 150 mil no ano. O máximo dedutível com PGBL é:", ["R$ 18.000", "R$ 15.000", "R$ 41.250", "R$ 12.000"], "12% de 150 mil."],
  ["Um VGBL tem R$ 100 mil aportados e R$ 40 mil de rendimento. No resgate total, com alíquota de 10%, o IR é:", ["R$ 4.000", "R$ 14.000", "R$ 10.000", "Zero"], "No VGBL o IR pega só o rendimento: 10% de 40 mil."],
  ["Na tabela regressiva, a alíquota de 10% é alcançada:", ["Após mais de 10 anos de cada contribuição", "Após 5 anos da abertura do plano, qualquer que seja a contribuição", "Ao completar 65 anos", "Após 720 dias"], "O prazo conta por aporte."],
  ["Portabilidade de um PGBL de uma seguradora para outra:", ["Pode ser feita para outro PGBL, sem IR", "Pode ser feita para um VGBL, pagando 15% de IR", "Exige resgate e novo aporte", "É proibida"], "Entre planos do mesmo tipo, sem incidência de IR."],
  ["No seguro de automóvel, a parte do prejuízo que fica por conta do segurado chama-se:", ["Franquia", "Prêmio", "Carência", "Sinistro"], "Franquia é a participação obrigatória do segurado."]
 ],
 k: [["PGBL", "Deduz até 12% da renda bruta tributável na declaração completa. IR sobre o total na saída."], ["VGBL", "Não deduz. IR só sobre o rendimento."], ["Regressiva da previdência", "35% até 2 anos, cai 5 pontos a cada 2 anos, chega a 10% após 10 anos."], ["Prêmio x indenização", "Prêmio: o cliente paga. Indenização: a seguradora paga."]] };

LES.b4 = { title: "Crédito e serviços do banco", sub: "CET, consignado, cartão, consórcio, câmbio e capital de giro",
 s: [
  ["t", "Olhe o CET, não a taxa", "O **Custo Efetivo Total** junta juros, IOF, tarifas e seguros. Dois empréstimos com a mesma taxa podem ter custos bem diferentes. É o número que compara de verdade."],
  ["l", "Do mais caro ao mais barato, em geral", ["Rotativo do cartão e cheque especial: sem garantia, uso imediato", "Crédito pessoal", "CDC: o bem financiado costuma ser a garantia", "Consignado: desconto em folha", "Imobiliário: imóvel em garantia, prazo longo"]],
  ["t", "Garantia baixa o juro", "Quanto mais certeza o banco tem de receber, menor tende a ser a taxa. Por isso o **consignado** e o **imobiliário** custam menos, e o dinheiro sem garantia custa mais."],
  ["t", "Consórcio não é empréstimo", "Um grupo paga parcelas e, todo mês, alguém recebe a carta de crédito por **sorteio ou lance**. Não há juros, mas há **taxa de administração** e reajuste. Quem supervisiona é o **Banco Central**."],
  ["l", "Para empresas", ["**Capital de giro**: cobre o dia a dia entre pagar e receber", "**Desconto de duplicatas**: antecipa vendas a prazo", "**Conta garantida**: limite rotativo da empresa"]],
  ["t", "Câmbio", "Real mais fraco (dólar sobe) ajuda quem **exporta** e pesa para quem **importa** ou tem dívida em dólar. A operação só pode ser feita com instituição autorizada pelo BC."],
  ["c", "Seu Antônio", "Estou há três meses no rotativo do cartão. Tenho margem no consignado. O que o senhor acha?", [["Trocar uma dívida cara por uma mais barata costuma fazer sentido. Vamos comparar o CET e ver se a parcela cabe no orçamento.", true, "Trocar a dívida só resolve se couber no orçamento e o cartão não voltar a acumular."], ["Continue pagando o mínimo, assim não compromete seu salário.", false, "O mínimo mantém a dívida na linha mais cara."]]],
  ["tf", "Oferecer o empréstimo só se o cliente contratar um seguro é prática permitida.", false, "É venda casada, proibida pelo Código de Defesa do Consumidor."]
 ],
 q: [
  ["Para comparar o custo de dois empréstimos, o melhor indicador é:", ["CET", "Taxa nominal de juros", "Valor da parcela", "IOF"], "O CET reúne todos os custos."],
  ["Um cliente quer trocar de carro sem pressa e não quer pagar juros. A opção mais aderente é:", ["Consórcio", "CDC", "Cheque especial", "Crédito pessoal com débito automático em conta"], "Sem juros, mas com taxa de administração e sem data certa de contemplação."],
  ["O consignado costuma ter juros menores porque:", ["As parcelas são descontadas direto do salário ou benefício", "É subsidiado integralmente pelo Tesouro Nacional", "Não sofre incidência de IOF, de tarifas nem de imposto de renda", "Tem cobertura do FGC"], "O desconto em folha reduz o risco de inadimplência."],
  ["O real se desvalorizou frente ao dólar. Tende a se beneficiar:", ["O exportador", "O importador", "Quem tem dívida em dólar", "Quem vai viajar para fora"], "Recebe em dólar e converte por mais reais."],
  ["Uma padaria recebe em 30 dias, mas paga fornecedores em 10. A linha adequada é:", ["Capital de giro", "Financiamento imobiliário", "Consórcio", "Consignado do proprietário"], "É descasamento de caixa do dia a dia."],
  ["As administradoras de consórcio são supervisionadas:", ["Pelo Banco Central", "Pela Susep", "Pela CVM", "Pela Previc"], "Consórcio é autorizado e supervisionado pelo Banco Central."]
 ],
 k: [["CET", "Custo Efetivo Total: juros + IOF + tarifas + seguros."], ["Consórcio", "Sem juros, com taxa de administração. Contemplação por sorteio ou lance. Supervisão do BC."], ["Venda casada", "Condicionar um produto à compra de outro. Proibida."], ["Dólar em alta", "Ajuda o exportador, pesa para o importador."]] };

LES.c1 = { title: "Finanças da família", sub: "Orçamento, balanço patrimonial, ciclo de vida e IR da pessoa física",
 s: [
  ["t", "Duas fotos da vida financeira", "**Fluxo de caixa** é o filme: o que entra e sai no mês.\n**Balanço patrimonial** é a foto: o que você tem menos o que você deve, hoje.\n\nDá para ter renda alta e patrimônio negativo."],
  ["b", "R$ 220 mil", "Patrimônio líquido de quem tem casa de R$ 400 mil, carro de R$ 50 mil e R$ 10 mil guardados, mas deve R$ 240 mil. Ativos de 460 menos passivos de 240."],
  ["l", "Fases do ciclo de vida", ["**Acumulação**: renda cresce, prazo longo, cabe mais risco", "**Consolidação**: patrimônio maior, equilíbrio entre crescer e proteger", "**Distribuição**: hora de usar o que juntou, com foco em renda e liquidez"]],
  ["t", "A ordem certa", "1. Organizar o orçamento. 2. Quitar dívida cara. 3. Montar a reserva, em geral de 3 a 6 meses de despesas. 4. Investir para os objetivos.\n\nQuem tem renda variável costuma precisar de uma reserva maior."],
  ["tf", "Vale a pena manter dinheiro investido a 1% ao mês enquanto se paga dívida a 8% ao mês.", false, "Em regra, quitar a dívida cara é o melhor uso do dinheiro. Quase nenhum investimento rende o que ela cobra."],
  ["l", "IR da pessoa física", ["Tabela **progressiva**, com alíquota máxima de 27,5%", "Desde 2026, renda mensal até R$ 5 mil fica sem IR (Lei 15.270/2025)", "**Completa**: deduz saúde, educação, dependentes e PGBL", "**Simplificada**: desconto padrão de 20%, com teto"]],
  ["c", "Bruna", "Ganho R$ 5 mil, gasto R$ 5.400 e quero começar a investir em ações. Por onde começo?", [["Primeiro vamos fechar o buraco de R$ 400 por mês e montar uma reserva. Depois falamos de ações.", true, "Sem sobra no orçamento, qualquer aplicação acaba resgatada na hora errada."], ["Comece com R$ 200 em ações para se acostumar com o risco.", false, "Com o mês no vermelho, esse dinheiro sairia de dívida."]]]
 ],
 q: [
  ["Um casal tem ativos de R$ 500 mil e dívidas de R$ 320 mil. O patrimônio líquido é:", ["R$ 180 mil", "R$ 820 mil", "R$ 500 mil", "R$ 320 mil"], "Ativos menos passivos."],
  ["Um autônomo com renda irregular gasta R$ 4 mil por mês. A reserva mais prudente é:", ["R$ 24 mil ou mais, com liquidez diária", "R$ 4 mil na conta corrente", "R$ 24 mil em um imóvel para alugar", "R$ 12 mil em ações de empresas sólidas"], "Renda irregular pede reserva maior, em aplicação líquida e estável."],
  ["Quem tem muitas despesas médicas e dependentes tende a se beneficiar:", ["Da declaração completa", "Da declaração simplificada", "De não declarar", "Da simplificada somada às deduções médicas"], "Só a completa aproveita as deduções reais. As duas não se somam."],
  ["Na fase de distribuição do ciclo de vida, a prioridade costuma ser:", ["Renda e liquidez", "Alavancar para crescer mais rápido", "Concentrar em ações de empresas pequenas", "Aumentar o prazo de todos os ativos"], "É hora de usar o patrimônio com segurança."],
  ["Um cliente tem R$ 20 mil na poupança e R$ 15 mil no cheque especial. A orientação inicial mais adequada é:", ["Quitar a dívida e recompor a reserva", "Manter os dois, pois poupança é segura", "Aplicar os R$ 20 mil em um CDB de longo prazo para pagar os juros", "Contratar previdência"], "O custo da dívida é muito maior que o rendimento da poupança."],
  ["O documento que mostra entradas e saídas de dinheiro em um período é:", ["O fluxo de caixa", "O balanço patrimonial", "A apólice", "O extrato de custódia"], "O balanço é uma foto em uma data; o fluxo cobre um período."]
 ],
 k: [["Patrimônio líquido", "Ativos menos passivos."], ["Reserva de emergência", "Em geral 3 a 6 meses de despesas, com liquidez diária. Mais para quem tem renda irregular."], ["Completa x simplificada", "Completa usa deduções reais. Simplificada dá desconto padrão de 20%, com teto."], ["Fluxo de caixa x balanço", "Fluxo: período. Balanço: foto de uma data."]] };

LES.c2 = { title: "Suitability: o produto certo", sub: "Perfil do investidor, Resolução CVM 30, qualificado e profissional",
 s: [
  ["t", "Não existe produto bom para todo mundo", "**Suitability** é o dever de verificar se o produto combina com o cliente antes de recomendar. A regra central é a **Resolução CVM 30**."],
  ["l", "As três perguntas da CVM", ["O produto serve aos **objetivos** do cliente? (prazo, finalidade, tolerância a risco)", "A **situação financeira** dele comporta? (renda, patrimônio, necessidade do dinheiro)", "Ele tem **conhecimento** para entender o risco? (experiência, formação)"]],
  ["l", "Quando não se pode recomendar", ["O perfil não é compatível com o produto", "Faltam informações para traçar o perfil", "O perfil está desatualizado"]],
  ["t", "E se o cliente insistir?", "Ele pode comprar algo fora do perfil **por iniciativa própria**. Antes, a instituição precisa **alertar** sobre a inadequação e obter **declaração expressa** de que ele está ciente."],
  ["tb", "Quem é quem", ["Categoria", "Investimentos", "Exige"], [["Varejo", "Demais", "Suitability"], ["Qualificado", "Mais de R$ 1 milhão", "Atestado por escrito"], ["Profissional", "Mais de R$ 10 milhões", "Atestado por escrito"]]],
  ["tf", "Quem tem certificação aceita pela CVM pode ser investidor qualificado, em relação aos próprios recursos, mesmo sem R$ 1 milhão.", true, "A norma aceita certificações aprovadas pela CVM como critério para os recursos próprios da pessoa."],
  ["t", "Prazo do perfil", "A orientação da CVM é atualizar o perfil em até **5 anos**. Os códigos da Anbima e a política de cada instituição podem pedir prazo menor. Um novo Código de Distribuição da Anbima passa a valer em janeiro de 2027: confira o texto em vigor perto da prova."],
  ["c", "Marlene, conservadora", "Meu sobrinho ganhou muito com opções. Quero colocar tudo lá.", [["Esse produto não combina com seu perfil. Posso explicar o risco e mostrar opções adequadas.", true, "Recomendação só dentro do perfil. Se ela insistir por conta própria, há alerta e declaração."], ["Vamos refazer o questionário marcando que a senhora aceita mais risco.", false, "Manipular o questionário é falta grave: o perfil deve refletir o cliente."]]]
 ],
 q: [
  ["O dever de verificar a adequação do produto ao cliente está principalmente na:", ["Resolução CVM 30", "Resolução CVM 175", "Lei 15.588/2026", "Lei Geral de Proteção de Dados"], "A 175 trata de fundos."],
  ["Investidor com R$ 1,5 milhão aplicado, que atesta a condição por escrito, é:", ["Qualificado", "Profissional", "Institucional", "Varejo, por não ter R$ 10 milhões"], "Acima de R$ 1 milhão: qualificado. Acima de R$ 10 milhões: profissional."],
  ["Cliente conservador pede, por iniciativa própria, um fundo de ações. A instituição deve:", ["Alertar sobre a inadequação e obter declaração expressa de ciência", "Recusar sempre a operação, mesmo que ele insista por escrito", "Executar sem comentários", "Mudar o perfil dele para arrojado e só então executar a ordem"], "Primeiro o alerta, depois a declaração."],
  ["Não faz parte da análise de suitability:", ["A religião do cliente", "O horizonte de investimento", "O patrimônio", "A experiência com produtos financeiros"], "Objetivos, situação financeira e conhecimento são os três pilares."],
  ["O perfil do cliente está vencido. O profissional:", ["Não pode recomendar até atualizar as informações", "Pode recomendar somente produtos de renda variável", "Pode recomendar com base no perfil antigo por mais um ano", "Deve encerrar a conta"], "Sem perfil atualizado não há recomendação."],
  ["Cliente jovem, com alta tolerância a risco, vai usar o dinheiro em 4 meses para dar entrada em um imóvel. O mais adequado é:", ["Aplicação pós-fixada com liquidez", "Fundo de ações, pela alta tolerância", "Tesouro IPCA+ longo", "Criptoativos em pequena parte e o restante em ações"], "O prazo e o objetivo mandam, mesmo em perfil arrojado."]
 ],
 k: [["Três pilares do suitability", "Objetivos, situação financeira e conhecimento."], ["Investidor qualificado", "Mais de R$ 1 milhão investidos, com atestado por escrito (ou certificação aceita, para recursos próprios)."], ["Investidor profissional", "Mais de R$ 10 milhões investidos, com atestado por escrito."], ["Fora do perfil", "Só por iniciativa do cliente, com alerta e declaração expressa."]] };

LES.c3 = { title: "Ética, lavagem e dados", sub: "PLD, Coaf, insider, manipulação e LGPD",
 s: [
  ["t", "Lavagem em três passos", "**Colocação**: o dinheiro sujo entra no sistema.\n**Ocultação**: várias operações para apagar o rastro.\n**Integração**: volta com cara de limpo, em imóveis ou empresas."],
  ["l", "Sinais de alerta", ["Movimento incompatível com a renda", "Depósitos fracionados logo abaixo do limite de comunicação", "Resistência a informar a origem do dinheiro", "Uso de terceiros sem explicação"]],
  ["t", "O que fazer com a suspeita", "Informar a área responsável, que comunica ao **Coaf**. **Nunca avisar o cliente**: a comunicação é sigilosa. E não é preciso ter certeza do crime, basta haver indício."],
  ["b", "R$ 50 mil", "Operações **em espécie** a partir desse valor são comunicadas ao Coaf pelas instituições, mesmo sem suspeita."],
  ["t", "PEP", "Pessoa Exposta Politicamente é quem ocupa ou ocupou nos últimos 5 anos cargo público relevante, além de familiares e colaboradores próximos. Ela **pode** ser cliente, mas com atenção reforçada."],
  ["l", "Crimes contra o mercado", ["**Insider trading**: negociar com informação relevante ainda não divulgada", "**Manipulação**: operações para distorcer preço ou volume", "**Exercício irregular**: atuar no mercado sem autorização"]],
  ["t", "LGPD em uma linha", "Use só o dado **necessário**, para a **finalidade informada**, com base legal e segurança. O titular pode acessar, corrigir e, nos casos previstos, pedir a eliminação dos dados."],
  ["tf", "Ao desconfiar de um cliente, o gerente deve avisá-lo de que será comunicado ao Coaf.", false, "O aviso é proibido e pode atrapalhar a investigação."]
 ],
 q: [
  ["Várias transferências entre empresas de fachada para dificultar o rastreio correspondem à fase de:", ["Ocultação", "Colocação", "Integração", "Tributação"], "Ocultação é a fase de embaralhar o caminho do dinheiro."],
  ["Um cliente faz cinco depósitos em dinheiro de R$ 9.900 na mesma semana, sem justificar. O profissional deve:", ["Reportar internamente para análise, sem avisar o cliente", "Pedir ao cliente que concentre tudo em um só depósito", "Avisar o cliente que ele será investigado", "Ignorar, pois cada depósito está abaixo do limite de comunicação"], "Fracionamento é indício clássico."],
  ["Um diretor compra ações da empresa antes de divulgar um lucro recorde. Isso é:", ["Uso indevido de informação privilegiada", "Manipulação de mercado", "Operação legítima, por ser acionista", "Lavagem de dinheiro na fase de integração"], "Insider trading é crime e infração administrativa."],
  ["Sobre PEP, é correto afirmar:", ["Pode ser cliente, com monitoramento reforçado", "Não pode ter conta em banco privado", "Só inclui quem está no cargo hoje", "Está dispensada de informar a origem dos recursos"], "A condição alcança cinco anos após o cargo e pessoas próximas."],
  ["Um colega pede a lista de clientes para o irmão corretor de imóveis. Você:", ["Recusa, porque foge da finalidade informada aos clientes", "Envia só nome e telefone, pois não são dados sensíveis", "Envia, se o irmão assinar um termo de responsabilidade pelos dados", "Envia apenas os clientes de alta renda"], "Nome e telefone são dados pessoais. Outra finalidade exige base legal."],
  ["A comunicação ao Coaf exige:", ["Indícios de suspeita, sem necessidade de prova do crime", "Condenação judicial do cliente", "Autorização por escrito do cliente ou do seu representante legal", "Boletim de ocorrência"], "Basta haver indício fundamentado."]
 ],
 k: [["Fases da lavagem", "Colocação, ocultação e integração, nessa ordem."], ["Coaf", "Recebe comunicações de operações suspeitas. O cliente não pode ser avisado."], ["PEP", "Exposta politicamente: cargo atual ou nos últimos 5 anos, familiares e próximos. Atenção reforçada."], ["Insider trading", "Negociar com informação relevante ainda não pública."]] };

LES.d1 = { title: "O mercado que está chegando", sub: "ESG, Open Finance, blockchain, tokens, IA e sandbox",
 s: [
  ["l", "ESG", ["**E**, ambiental: clima, água, resíduos", "**S**, social: trabalho, diversidade, comunidade", "**G**, governança: conselho, transparência, ética"]],
  ["t", "Fundo IS ou que integra ESG?", "Fundos com objetivo de investimento sustentável podem usar o sufixo **IS** pelas regras da Anbima. Os que só **consideram** ESG na análise não podem usar o sufixo.\n\nPropaganda verde sem prática por trás é **greenwashing**."],
  ["t", "Open Finance", "O cliente autoriza compartilhar seus dados entre instituições. O dado é **dele**: só circula com **consentimento**, para finalidade definida, e ele pode cancelar quando quiser."],
  ["l", "Blockchain sem mistério", ["**Blockchain**: registro distribuído, difícil de alterar", "**Token**: representação digital de um ativo ou direito", "**Stablecoin**: cripto que busca paridade com outro ativo, como o dólar", "**Smart contract**: contrato que se executa sozinho por código"]],
  ["t", "Quem cuida das criptos", "A **Lei 14.478/2022** é o marco dos ativos virtuais, e o **Banco Central** regula as prestadoras desse serviço. Se o token for **valor mobiliário**, entra a **CVM**. Cripto não tem FGC."],
  ["l", "Fintechs e IA", ["**Sandbox regulatório**: ambiente controlado para testar inovação com regras flexíveis e por tempo limitado", "**Robô de investimento**: recomendação automática também segue suitability", "**IA**: ajuda a detectar fraude e avaliar crédito, mas pode carregar viés"]],
  ["tf", "Com o Open Finance, os bancos passam a trocar dados do cliente automaticamente, sem pedir nada.", false, "Só com consentimento, que pode ser cancelado a qualquer momento."]
 ],
 q: [
  ["Um fundo usa critérios ESG na análise, mas não tem objetivo de investimento sustentável. Pelas regras da Anbima, ele:", ["Não pode usar o sufixo IS", "Deve usar o sufixo IS para informar o cotista", "Fica isento de IR", "Precisa investir só em energia limpa"], "O sufixo IS é para quem tem objetivo sustentável."],
  ["O compartilhamento de dados no Open Finance depende:", ["Do consentimento do cliente", "De decisão judicial", "Só de acordo comercial entre os bancos participantes", "Do saldo mínimo em conta"], "O dado pertence ao cliente."],
  ["Uma stablecoin é um criptoativo que:", ["Busca manter paridade com um ativo de referência", "Tem valor garantido pelo FGC até R$ 250 mil", "É emitido pelo Banco Central do Brasil com lastro em reais", "Não pode ser negociado"], "Paridade buscada não é garantia: há risco de emissor e de lastro."],
  ["O sandbox regulatório serve para:", ["Testar inovações em ambiente controlado, com regras específicas", "Isentar definitivamente as fintechs de toda a regulação", "Punir empresas irregulares", "Guardar criptoativos"], "É temporário e supervisionado."],
  ["Uma empresa anuncia um fundo como verde sem qualquer critério ambiental. Isso é:", ["Greenwashing", "Tokenização", "Suitability", "Hedge"], "Propaganda ambiental enganosa."],
  ["Um token que representa participação em lucros de um empreendimento, ofertado ao público, tende a ser tratado como:", ["Valor mobiliário, sob a CVM", "Moeda estrangeira, sob o Banco Central", "Depósito à vista", "Seguro, sob a Susep"], "O que define é a natureza econômica, não a tecnologia."]
 ],
 k: [["Sufixo IS", "Fundo com objetivo de investimento sustentável. Quem só integra ESG não pode usar."], ["Open Finance", "Compartilhamento de dados com consentimento do cliente, cancelável."], ["Stablecoin", "Cripto que busca paridade com um ativo, como o dólar."], ["Sandbox regulatório", "Teste de inovação em ambiente controlado e temporário."]] };
