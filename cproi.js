// Conteúdo da C-Pro I (investimentos). Mesmo formato do cpa.js.
"use strict";
LES.i1 = { title: "Fundos por dentro", sub: "Resolução CVM 175, FIDC, FIP, FII, ETF e tributação",
 s: [
  ["m", "Eu sou **Salomão**. Escrevi: “Reparte com sete, e ainda até com oito, porque não sabes que mal haverá sobre a terra” (Eclesiastes 11.2). Diversificação com três mil anos. Agora vamos à parte técnica."],
  ["t", "A Resolução CVM 175", "Um fundo pode ter várias **classes**, cada uma com **patrimônio separado**, e dentro delas **subclasses**, com prazos, taxas ou públicos diferentes. O prejuízo de uma classe não contamina a outra."],
  ["t", "Responsabilidade limitada", "O regulamento pode limitar a perda do cotista ao valor das suas cotas. Se o patrimônio ficar **negativo**, há plano de resolução e a classe pode ir à **insolvência**.\n\nNa responsabilidade ilimitada, o cotista pode ser chamado a aportar."],
  ["tb", "Fundos estruturados", ["Fundo", "Investe em", "Lembre"], [["FIDC", "Recebíveis", "Subordinação protege a cota sênior"], ["FIP", "Empresas", "Participa da gestão"], ["FII", "Imóveis e papéis", "Fechado, cota em bolsa"], ["ETF", "Um índice", "Cota em bolsa"]]],
  ["l", "FIDC: quem perde primeiro", ["**Subordinada júnior**: absorve as primeiras perdas, busca mais retorno", "**Mezanino**: no meio", "**Sênior**: última a perder. É a que o varejo pode comprar, cumpridas as exigências da norma"]],
  ["tb", "IR dos fundos", ["Fundo", "Alíquota no resgate"], [["Longo prazo", "22,5% a 15%"], ["Curto prazo", "22,5% ou 20%"], ["Ações (67% ou mais)", "15%, sem come-cotas"], ["ETF de renda fixa", "25%, 20% ou 15%, pelo prazo médio da carteira"]]],
  ["tf", "Perdas em um fundo podem ser compensadas com ganhos em outro fundo da mesma classificação tributária e do mesmo administrador.", true, "Vale dentro da mesma classificação. Não mistura, por exemplo, fundo de ações com fundo de longo prazo."],
  ["t", "Ativa, passiva e taxas", "**Passiva** replica o índice, com taxa menor. **Ativa** tenta superar. A **taxa de performance** só é cobrada sobre o que excede a referência e respeita a **linha d'água**: não se paga duas vezes pelo mesmo ganho."]
 ],
 q: [
  ["Na estrutura da Resolução CVM 175, o patrimônio segregado existe entre:", ["Classes do mesmo fundo", "Subclasses da mesma classe", "Cotistas da mesma subclasse", "Fundos do mesmo administrador, apenas se houver previsão contratual"], "Subclasses dividem o mesmo patrimônio da classe."],
  ["Em um FIDC com inadimplência inesperada, a primeira cota a absorver perdas é a:", ["Subordinada júnior", "Sênior", "Mezanino", "Todas, na proporção do valor investido"], "A subordinação protege as seniores."],
  ["Um fundo de ações, para fins de IR, deve manter no mínimo:", ["67% em ações e ativos equiparados", "51% em ações e ativos equiparados", "80% em ações e ativos equiparados", "95% em ações e ativos equiparados"], "Cumprido o mínimo, 15% no resgate, sem come-cotas."],
  ["A linha d'água serve para:", ["Impedir cobrança de performance sobre recuperação de perdas já cobradas", "Definir o valor mínimo de aplicação inicial", "Limitar o resgate diário dos cotistas", "Fixar o prazo de liquidação"], "Só há performance acima da última cota em que houve cobrança."],
  ["Um cotista de fundo com responsabilidade ilimitada e patrimônio líquido negativo:", ["Pode ser chamado a aportar recursos", "Perde no máximo o que investiu", "É indenizado pelo FGC", "Recebe do administrador o valor investido"], "A limitação precisa estar no regulamento."],
  ["Um ETF de ações e um fundo ativo de ações diferem porque o ETF:", ["Busca replicar um índice e tem cotas negociadas em bolsa", "Cobra sempre performance sobre o Ibovespa", "É isento de IR em vendas até R$ 20 mil por mês", "Não tem risco de mercado"], "A isenção dos R$ 20 mil é de ações, não de ETF."]
 ],
 k: [["Classe x subclasse", "Classe tem patrimônio segregado. Subclasse divide o patrimônio da classe."], ["Subordinação no FIDC", "Júnior perde primeiro, sênior por último."], ["Linha d'água", "Evita cobrar performance duas vezes pelo mesmo ganho."], ["Fundo de ações", "Mínimo de 67% em ações. IR de 15% no resgate, sem come-cotas."]] };

LES.i2 = { title: "Renda fixa avançada", sub: "Preço, curva de juros, garantias e títulos privados",
 s: [
  ["b", "R$ 826,45", "Preço de um título que paga R$ 1.000 em 2 anos com taxa de 10% ao ano. Conta: 1.000 ÷ 1,10². Se a taxa sobe para 12%, vai a R$ 797,19. Taxa e preço andam em sentidos opostos."],
  ["tb", "Nomes técnicos do Tesouro", ["Nome antigo", "Tesouro Direto", "Cupom"], [["LFT", "Selic", "Não"], ["LTN", "Prefixado", "Não"], ["NTN-F", "Prefixado com juros", "Semestral"], ["NTN-B Principal", "IPCA+", "Não"], ["NTN-B", "IPCA+ com juros", "Semestral"]]],
  ["t", "O que a curva conta", "**Curva normal**: prazo maior, taxa maior. **Invertida**: o curto paga mais que o longo, em geral porque se espera queda de juros à frente. **Achatada**: quase igual."],
  ["l", "Garantias da debênture, da mais forte à mais fraca", ["**Real**: um bem específico garante", "**Flutuante**: preferência sobre o ativo geral da empresa", "**Quirografária**: sem preferência", "**Subordinada**: recebe só antes dos acionistas"]],
  ["tb", "Títulos privados", ["Título", "Emissor", "FGC"], [["CDB", "Banco", "Sim"], ["Letra Financeira", "Banco, 2 anos ou mais", "Não"], ["Debênture", "Empresa", "Não"], ["CRI e CRA", "Securitizadora", "Não"]]],
  ["t", "Índices", "**IMA-B**: títulos ligados ao IPCA. **IRF-M**: prefixados. **IMA-S**: Tesouro Selic. O **IMA Geral** junta tudo. O **IDkA** mede carteiras de prazo constante."],
  ["tf", "Um título sem cupom tem duration igual ao seu prazo até o vencimento.", true, "Há um fluxo só, no fim. Com cupons, a duration fica menor do que o prazo."],
  ["t", "Compromissada", "O banco vende um título com o compromisso de recomprar em data e preço combinados. Na prática é um empréstimo com título em garantia."]
 ],
 q: [
  ["Um título paga R$ 1.000 em 3 anos, com taxa de 10% ao ano. Seu preço hoje é cerca de:", ["R$ 751,31", "R$ 700,00", "R$ 826,45", "R$ 769,23"], "1.000 ÷ 1,10³. R$ 769,23 seria juro simples."],
  ["Qual garantia de debênture oferece mais segurança ao credor?", ["Real", "Flutuante", "Quirografária", "Subordinada"], "Há bem específico vinculado."],
  ["A curva de juros invertida costuma indicar:", ["Expectativa de queda dos juros no futuro", "Expectativa de alta contínua dos juros no futuro", "Ausência de risco de crédito", "Inflação zero"], "O curto paga mais do que o longo."],
  ["A Letra Financeira:", ["Tem prazo mínimo de 2 anos e não conta com o FGC", "Tem liquidez diária e conta com o FGC", "É emitida por empresas não financeiras de grande porte", "É isenta de IR"], "Captação longa de bancos."],
  ["Um investidor quer acompanhar uma carteira de títulos públicos atrelados ao IPCA. O índice é:", ["IMA-B", "IRF-M", "IMA-S", "Ibovespa"], "IRF-M: prefixados. IMA-S: Selic."],
  ["Dois títulos vencem em 5 anos: um sem cupom e outro com cupom semestral. A duration:", ["É maior no título sem cupom", "É maior no título com cupom", "É igual nos dois", "Não pode ser calculada em título sem cupom"], "Cupons antecipam recebimentos e reduzem a duration."]
 ],
 k: [["Preço do título sem cupom", "Valor de face ÷ (1 + taxa)^prazo"], ["Garantias da debênture", "Real, flutuante, quirografária, subordinada."], ["LTN e LFT", "LTN: prefixado sem cupom. LFT: Tesouro Selic."], ["Letra Financeira", "Banco, prazo mínimo de 2 anos, sem FGC."]] };

LES.i3 = { title: "Ações, derivativos e COE", sub: "Valuation, ofertas, governança, futuros, opções e swap",
 s: [
  ["l", "Quanto vale uma empresa", ["**P/L**: preço ÷ lucro por ação", "**P/VP**: preço ÷ valor patrimonial", "**EV/EBITDA**: valor da firma ÷ geração operacional", "**Fluxo descontado**: caixa futuro trazido a valor de hoje"]],
  ["b", "R$ 25", "Preço justo por **Gordon**: próximo dividendo de R$ 2, retorno exigido de 12% e crescimento de 4%. Conta: 2 ÷ (0,12 − 0,04)."],
  ["l", "Ofertas e governança", ["**Primária**: ações novas, dinheiro vai para a empresa", "**Secundária**: sócios vendem, dinheiro vai para eles", "**Novo Mercado**: só ações ON, tag along de 100%", "**Tag along** legal para ON: 80% do preço pago ao controlador"]],
  ["t", "Futuro e termo", "No **futuro** há contrato padronizado, margem de garantia e **ajuste diário**: ganhos e perdas caem na conta todo dia. No **termo**, a liquidação ocorre no vencimento, ou antes se o comprador quiser."],
  ["tb", "Opções", ["", "Titular (compra)", "Lançador (vende)"], [["Call", "Direito de comprar", "Obrigação de vender"], ["Put", "Direito de vender", "Obrigação de comprar"], ["Perda máxima", "O prêmio pago", "Pode ser muito alta"]]],
  ["t", "Swap", "Troca de rentabilidades. Uma empresa com dívida em dólar e receita em real pode trocar **dólar por DI** e tirar o câmbio do caminho. Não há troca do principal, só da diferença."],
  ["tf", "Quem tem ações e quer se proteger de queda pode comprar uma put.", true, "A put dá o direito de vender a um preço fixado. O custo dessa proteção é o prêmio."],
  ["t", "IR nos derivativos", "Operações comuns em bolsa: 15%. Day trade: 20%. A isenção de R$ 20 mil é só para **ações à vista**. Swap e COE seguem a tabela regressiva da renda fixa."]
 ],
 q: [
  ["Próximo dividendo de R$ 3, retorno exigido de 13% e crescimento de 3%. O valor por Gordon é:", ["R$ 30,00", "R$ 23,08", "R$ 100,00", "R$ 18,75"], "3 ÷ (0,13 − 0,03)."],
  ["Em uma oferta secundária de ações, os recursos vão para:", ["Os acionistas vendedores", "A empresa emissora, para investimento", "A B3", "O banco coordenador, como garantia firme"], "Na primária, o dinheiro entra na empresa."],
  ["A perda máxima do comprador de uma call é:", ["O prêmio pago", "O preço de exercício", "Ilimitada", "O valor da ação menos o prêmio"], "Se não for bom, ele não exerce."],
  ["Importador com dívida em dólar teme a alta da moeda. A proteção adequada é:", ["Comprar dólar futuro", "Vender dólar futuro", "Comprar put de dólar", "Vender call de dólar"], "Se o dólar sobe, o ganho no futuro compensa a dívida maior."],
  ["O ajuste diário é característica do mercado:", ["Futuro", "A termo de ações", "À vista", "De balcão de debêntures"], "Reduz o risco de contraparte."],
  ["Uma empresa no Novo Mercado:", ["Tem apenas ações ordinárias, com tag along de 100%", "Pode emitir preferenciais sem direito a voto, com tag along de 80%", "É dispensada de auditoria", "Tem garantia de dividendos crescentes"], "É o segmento de governança mais exigente da B3."]
 ],
 k: [["Gordon", "Preço = próximo dividendo ÷ (retorno exigido − crescimento)"], ["Call e put", "Call: direito de comprar. Put: direito de vender. Titular perde no máximo o prêmio."], ["Oferta primária x secundária", "Primária: dinheiro para a empresa. Secundária: para o acionista vendedor."], ["Tag along", "Direito do minoritário na venda do controle. ON: 80% por lei, 100% no Novo Mercado."]] };

LES.j1 = { title: "Alternativos, imóveis e exterior", sub: "Private equity, FII, Fiagro, commodities, ADR e DeFi",
 s: [
  ["t", "O que é alternativo", "Tudo que foge de ações e renda fixa tradicionais. Em comum: menos liquidez, prazo longo, avaliação difícil e chance de retorno pouco correlacionado."],
  ["l", "Private equity", ["**GP** é o gestor; **LP** é o investidor que aporta", "**Curva J**: retorno negativo no começo, positivo na maturidade", "**Hurdle**: retorno mínimo antes de o gestor ganhar participação", "**Carry**: fatia do lucro que fica com o gestor"]],
  ["tb", "Lendo um FII", ["Indicador", "Diz"], [["P/VP abaixo de 1", "Cota vale menos que o patrimônio contábil"], ["Vacância", "Espaço sem inquilino"], ["Cap rate", "Aluguel anual ÷ valor do imóvel"], ["Dividend yield", "Rendimento ÷ preço da cota"]]],
  ["l", "Tipos de FII", ["**Tijolo**: imóveis de verdade", "**Papel**: CRI, LCI e outros títulos", "**Fundo de fundos**: cotas de outros FIIs", "**Fiagro**: a mesma lógica para o agronegócio"]],
  ["t", "Mudança a partir de 2027", "Pela Lei 15.588/2026, o **fundo** passa a pagar 5% sobre o que receber de LCI, LCA, CRI, CRA e LIG emitidos a partir de 2027. O rendimento distribuído à pessoa física continua isento, cumpridas as condições."],
  ["l", "Exterior", ["**T-Bill** até 1 ano, **T-Note** de 2 a 10, **T-Bond** 20 e 30", "**REIT**: parente americano do FII", "**ADR**: recibo nos EUA de empresa de fora", "Aplicação direta: IR de 15% ao ano, na declaração"]],
  ["l", "DeFi", ["**Staking**: travar cripto para validar a rede e receber por isso", "**AMM**: negociação contra um fundo de liquidez, sem livro de ofertas", "**Yield farming**: buscar rendimento emprestando ou dando liquidez", "Riscos: falha no código, volatilidade, golpe"]],
  ["tf", "P/VP de 0,80 significa que o FII está barato e deve ser comprado.", false, "Pode ser desconto ou problema: vacância, inquilino ruim, dívida. O indicador abre a investigação, não fecha."]
 ],
 q: [
  ["A curva J em private equity descreve:", ["Retornos negativos no início e positivos na maturidade", "Queda constante do valor das cotas até a liquidação do fundo", "Relação entre inflação e juros", "Distribuição de dividendos mensais"], "Primeiro vêm taxas e investimentos, depois as saídas."],
  ["Um imóvel vale R$ 10 milhões e gera R$ 900 mil de aluguel por ano. O cap rate é:", ["9%", "11%", "0,9%", "90%"], "900 mil ÷ 10 milhões."],
  ["Um FII de papel investe principalmente em:", ["CRI e outros títulos imobiliários", "Shoppings e galpões próprios", "Ações de construtoras negociadas em bolsa", "Terras agrícolas"], "Imóvel físico é tijolo."],
  ["No private equity, o hurdle rate é:", ["O retorno mínimo ao investidor antes da participação do gestor no lucro", "A taxa de administração cobrada todo ano sobre o capital comprometido", "O valor máximo que o LP pode aportar", "O imposto na saída"], "Alinha gestor e investidor."],
  ["O principal risco adicional de comprar um T-Note para um brasileiro é:", ["Cambial", "De crédito, por ser título de empresa", "De vacância", "De subordinação"], "O retorno em reais depende do dólar."],
  ["Staking é:", ["Bloquear criptoativos para participar da validação e receber recompensa", "Vender criptoativos a descoberto em corretora centralizada", "Emitir uma nova moeda em oferta inicial", "Converter cripto em real digital"], "Típico de redes com prova de participação."]
 ],
 k: [["GP x LP", "GP: gestor do fundo. LP: investidor que aporta."], ["Cap rate", "Aluguel anual ÷ valor do imóvel."], ["Curva J", "Negativo no início, positivo depois. Típica de private equity."], ["T-Bill, T-Note, T-Bond", "Até 1 ano · 2 a 10 anos · 20 e 30 anos."]] };

LES.l1 = { title: "Previdência: regras e impostos", sub: "LC 109, PGBL, VGBL, regimes e portabilidade",
 s: [
  ["tb", "Aberta x fechada", ["", "Aberta (EAPC)", "Fechada (EFPC)"], [["Quem entra", "Qualquer pessoa", "Grupo ligado a empresa ou entidade"], ["Fiscaliza", "Susep", "Previc"], ["Regra", "CNSP", "CNPC"]]],
  ["t", "A lei-mãe", "A **LC 109/2001** organiza a previdência complementar: facultativa, contratual e baseada em reservas. O dinheiro aplicado fica em um **FIE**, fundo exclusivo de planos de previdência."],
  ["tb", "Um mesmo saldo, dois impostos", ["Saldo de R$ 300 mil (200 aportados)", "PGBL", "VGBL"], [["Base do IR", "R$ 300 mil", "R$ 100 mil"], ["IR a 10%", "R$ 30 mil", "R$ 10 mil"]]],
  ["t", "Por que PGBL pode valer a pena", "Porque você investiu também o dinheiro do imposto adiado. A vantagem aparece se a alíquota da **saída** for menor que a da **entrada**: deduz a 27,5% e paga 10% depois de 10 anos."],
  ["l", "Regime progressivo", ["Resgate: 15% na fonte, como antecipação", "Renda mensal: tabela do IR", "Acerta na declaração anual, com restituição ou complemento"]],
  ["l", "Regime regressivo", ["De 35% a 10%, por tempo de cada aporte", "Tributação **definitiva**: não vai para o ajuste", "Os aportes mais antigos saem primeiro"]],
  ["l", "Portabilidade", ["Mesmo tipo de plano: PGBL para PGBL, VGBL para VGBL", "Sem IR, e o tempo acumulado é preservado", "O dinheiro vai direto entre as entidades, não passa pelo cliente"]],
  ["tf", "O imposto no regime regressivo é compensado na declaração anual.", false, "Ele é definitivo, exclusivo na fonte. Quem compensa é o progressivo."]
 ],
 q: [
  ["PGBL com saldo de R$ 500 mil, sendo R$ 300 mil de aportes, todos com mais de 10 anos, regime regressivo. O IR no resgate total é:", ["R$ 50 mil", "R$ 20 mil", "R$ 75 mil", "R$ 30 mil"], "PGBL tributa tudo: 10% de 500 mil."],
  ["O mesmo caso, mas em VGBL:", ["R$ 20 mil", "R$ 50 mil", "R$ 30 mil", "Zero"], "Só o rendimento: 10% de 200 mil."],
  ["Entidade fechada de previdência complementar é fiscalizada:", ["Pela Previc", "Pela Susep", "Pela CVM", "Pelo CNSP"], "Susep cuida das abertas."],
  ["No resgate pelo regime progressivo, o IR na fonte é de:", ["15%, como antecipação do ajuste anual", "15%, de forma definitiva", "35%, reduzido a cada dois anos", "27,5% sempre, sobre o rendimento"], "O acerto vem na declaração."],
  ["Dois aportes: um há 11 anos, outro há 1 ano. Em resgate parcial no regime regressivo:", ["O aporte mais antigo sai primeiro", "O aporte mais recente sai primeiro", "Aplica-se a alíquota média a tudo", "O cliente paga 35% sobre todo o valor"], "Primeiro que entra, primeiro que sai."],
  ["Um cliente quer mudar do PGBL para o VGBL por portabilidade. A resposta é:", ["Não é permitido entre tipos diferentes", "É permitido, com 15% de IR na transferência", "É permitido após 60 dias", "É permitido só na mesma seguradora"], "Portabilidade só entre planos da mesma natureza tributária."]
 ],
 k: [["EAPC x EFPC", "Aberta: Susep, qualquer pessoa. Fechada: Previc, grupo ligado a empresa ou entidade."], ["Progressivo", "15% na fonte no resgate, com ajuste na declaração."], ["Regressivo", "Definitivo, por tempo de cada aporte, de 35% a 10%."], ["FIE", "Fundo que recebe os recursos dos planos de previdência."]] };

LES.l2 = { title: "Previdência: renda e empresas", sub: "Tipos de renda, tábua, desacumulação e planos corporativos",
 s: [
  ["tb", "Tipos de renda", ["Renda", "Paga até"], [["Vitalícia", "A morte do participante"], ["Vitalícia com prazo mínimo", "A morte, com garantia de um período"], ["Reversível ao cônjuge ou beneficiário", "A morte dos dois"], ["Temporária", "O fim do prazo ou a morte"], ["Prazo certo", "O fim do prazo, mesmo com morte"]]],
  ["t", "A tábua biométrica", "Estima quanto as pessoas vivem. Expectativa **maior** significa mais meses para pagar, então a renda mensal fica **menor** para o mesmo saldo. A taxa de juros do plano também entra na conta."],
  ["t", "Excedente financeiro", "Se o plano rende acima da taxa garantida durante o pagamento da renda, parte do excedente pode voltar ao participante. O contrato diz se existe e qual o percentual."],
  ["t", "Resoluções CNSP 463 e 464", "As normas de 2024 modernizaram a fase de renda: a escolha do tipo de benefício pode ser feita **mais perto do momento de receber**, com as condições daquela época, em vez de travada na contratação."],
  ["l", "Desacumular sem errar", ["Resgates programados: flexíveis, mas o dinheiro pode acabar", "Renda vitalícia: não acaba, mas em geral não volta para a família", "Combinar as duas é comum"]],
  ["l", "Planos de empresa", ["**Instituído**: a empresa também contribui", "**Averbado**: a empresa facilita, só o funcionário paga", "**Vesting**: regra de tempo para o funcionário ter direito à parte da empresa"]],
  ["tf", "Na renda por prazo certo, se o participante morre antes do fim, os pagamentos param.", false, "Eles seguem para os beneficiários até o fim do prazo. Quem para com a morte é a temporária."],
  ["c", "Ivone, 65 anos", "Quero receber todo mês enquanto viver, mas tenho medo de morrer cedo e a família ficar sem nada.", [["Uma renda vitalícia com prazo mínimo garantido trata os dois medos. O valor mensal fica um pouco menor.", true, "Cada proteção extra reduz a renda mensal."], ["A vitalícia simples resolve, a família recebe o saldo que sobrar.", false, "Na vitalícia simples, o pagamento termina com a morte e o saldo fica com a seguradora."]]]
 ],
 q: [
  ["O casal quer que a esposa continue recebendo se o marido falecer. A renda indicada é:", ["Vitalícia reversível ao cônjuge", "Vitalícia simples", "Temporária de 10 anos", "Prazo certo de 5 anos"], "Passa ao cônjuge no percentual contratado."],
  ["Se a tábua biométrica passa a considerar que as pessoas vivem mais, a renda vitalícia para o mesmo saldo:", ["Diminui", "Aumenta", "Não muda", "Deixa de ter IR"], "Mais tempo pagando, menor valor mensal."],
  ["Em um plano corporativo averbado:", ["Só o funcionário contribui", "A empresa contribui com valor igual ao do funcionário", "Só a empresa contribui", "O governo complementa"], "Instituído é o que tem contribuição da empresa."],
  ["Vesting é:", ["A regra que define quando o funcionário tem direito às contribuições da empresa", "A taxa cobrada na entrada de cada contribuição ao plano", "A conversão do saldo em renda", "O IR sobre o rendimento"], "Ajuda a reter funcionários."],
  ["Participante com renda temporária de 15 anos falece no 6º ano. Os pagamentos:", ["Cessam", "Continuam até o 15º ano para os beneficiários", "Dobram", "Viram renda vitalícia do cônjuge"], "Termina no fim do prazo ou com a morte, o que vier antes."],
  ["Excedente financeiro é:", ["O ganho acima da taxa garantida pelo plano", "O valor aportado acima do limite de 12% no PGBL", "A multa por resgate antecipado", "O IR pago a mais na fonte"], "A reversão depende do contrato."]
 ],
 k: [["Prazo certo x temporária", "Prazo certo segue para os beneficiários. Temporária para com a morte."], ["Instituído x averbado", "Instituído: empresa contribui. Averbado: só o funcionário."], ["Vesting", "Tempo e condições para ter direito à parte da empresa."], ["Tábua biométrica", "Vida mais longa na tábua, renda mensal menor."]] };

LES.n1 = { title: "Markowitz e CAPM", sub: "Fronteira eficiente, beta, alfa, CML e SML",
 s: [
  ["t", "Mercado eficiente", "**Fraca**: preços já refletem o passado. **Semiforte**: também toda informação pública. **Forte**: até a privilegiada.\n\nSe a forma semiforte vale, análise de dados públicos não gera ganho extra consistente."],
  ["t", "A ideia de Markowitz", "O retorno da carteira é a **média ponderada** dos retornos. O risco, em geral, é **menor** do que a média ponderada dos riscos, porque os ativos não andam juntos o tempo todo. É o único almoço grátis das finanças."],
  ["t", "Fronteira eficiente", "O conjunto de carteiras com o **maior retorno para cada nível de risco**. Abaixo dela, dá para melhorar. Acima, não existe com os ativos disponíveis."],
  ["b", "16%", "Retorno exigido pelo **CAPM**: taxa livre de 10%, beta de 1,2 e retorno de mercado de 15%. Conta: 10 + 1,2 × (15 − 10). O investidor só é pago pelo risco sistemático."],
  ["t", "Alfa", "É o que veio **além** do CAPM. O ativo exigia 16% e entregou 18%? Alfa de +2. Positivo: rendeu mais do que o risco pedia."],
  ["tb", "CML x SML", ["", "CML", "SML"], [["Risco usado", "Desvio padrão", "Beta"], ["Vale para", "Carteiras eficientes", "Qualquer ativo"]]],
  ["t", "APT", "O CAPM tem um fator, o mercado. A **APT** aceita vários: juros, inflação, câmbio, atividade."],
  ["tf", "Um ativo acima da SML está barato.", true, "Oferece mais retorno do que o beta exige. A compra tende a elevar o preço e reduzir o retorno esperado."]
 ],
 q: [
  ["Taxa livre de 8%, retorno de mercado de 14%, beta de 1,5. Pelo CAPM, o retorno exigido é:", ["17%", "21%", "14%", "29%"], "8 + 1,5 × 6."],
  ["Um fundo rendeu 15%; pelo CAPM deveria render 13%. O alfa é:", ["+2 pontos", "−2 pontos", "+15 pontos", "Zero"], "Entregou mais do que o risco pedia."],
  ["Carteira com 50% em A (retorno 10%, risco 8%) e 50% em B (retorno 20%, risco 16%), correlação menor que 1. O risco da carteira é:", ["Menor que 12%", "Exatamente 12%", "Maior que 16%", "Exatamente 24%"], "Doze seria a média ponderada, que só ocorre com correlação +1."],
  ["A SML relaciona retorno esperado com:", ["Beta", "Desvio padrão", "Duration", "Tracking error"], "O desvio padrão é da CML."],
  ["Uma carteira abaixo da fronteira eficiente:", ["Pode ter retorno maior com o mesmo risco", "Oferece o maior retorno possível para seu risco", "É impossível de montar", "Tem beta zero"], "É ineficiente."],
  ["Na forma semiforte de eficiência, os preços refletem:", ["Toda a informação pública disponível", "Apenas os preços e volumes passados", "Também as informações privilegiadas", "Apenas balanços auditados"], "Fraca: passado. Forte: tudo."]
 ],
 k: [["CAPM", "Taxa livre + beta × (mercado − taxa livre)"], ["Alfa", "Retorno obtido menos o exigido pelo CAPM."], ["CML x SML", "CML usa desvio padrão. SML usa beta."], ["Fronteira eficiente", "Maior retorno para cada nível de risco."]] };

LES.n2 = { title: "Gestão de risco", sub: "VaR, stress, duration, convexidade, CPPI e crédito",
 s: [
  ["t", "VaR", "\"VaR de R$ 100 mil, 1 dia, 95%\": em 95% dos dias, a perda **não deve passar** de R$ 100 mil. Nos outros 5% pode passar, e o VaR não diz de quanto."],
  ["l", "O que completa o VaR", ["**Stress test**: e se vier uma crise?", "**Back testing**: o modelo acertou no passado?", "**Stop loss**: limite de perda que dispara a saída"]],
  ["b", "−4%", "Queda aproximada de um título com **duration modificada** de 4 quando o juro sobe 1 ponto. Variação do preço ≈ −4 × 1%."],
  ["t", "Convexidade e imunização", "A duration é uma reta; o preço real é uma curva. A **convexidade** corrige a diferença: em títulos comuns, faz cair um pouco menos e subir um pouco mais.\n\n**Imunizar** é casar a duration dos ativos com a das obrigações."],
  ["tb", "Índices de desempenho", ["Índice", "Risco usado"], [["Sharpe", "Desvio padrão"], ["Treynor", "Beta"], ["Sortino", "Só as quedas"], ["Modigliani (M²)", "Sharpe traduzido em % de retorno"]]],
  ["l", "Três formas de rebalancear", ["**Buy and hold**: não mexe", "**Constant mix**: volta ao alvo; vende o que subiu", "**CPPI**: protege um piso; compra mais na alta e vende na queda"]],
  ["b", "R$ 60 mil", "Em ações, pelo **CPPI**: carteira de R$ 100 mil, piso de R$ 80 mil, multiplicador 3. Conta: 3 × (100 − 80)."],
  ["l", "Outros riscos", ["**Crédito**: o emissor não paga. Grau de investimento vai até BBB− ou Baa3", "**Liquidez**: não achar comprador a preço justo", "**Operacional**: erro, fraude, sistema", "**Liquidação**: a outra parte não entrega"]],
  ["tf", "Tracking error alto em fundo passivo é sinal de boa gestão.", false, "Fundo passivo deve grudar no índice. Desvio alto indica que não está cumprindo o papel."]
 ],
 q: [
  ["VaR diário de R$ 50 mil com 99% de confiança significa que:", ["Em cerca de 1% dos dias a perda pode passar de R$ 50 mil", "A perda máxima possível em qualquer dia é de R$ 50 mil", "Há 99% de chance de perder R$ 50 mil", "O fundo perde R$ 50 mil por dia, em média"], "VaR não é perda máxima."],
  ["Duration modificada de 6 e alta de 0,5 ponto nos juros. O preço varia cerca de:", ["−3%", "+3%", "−6%", "−12%"], "−6 × 0,5%."],
  ["CPPI com carteira de R$ 200 mil, piso de R$ 170 mil e multiplicador 4. O valor em ativo de risco é:", ["R$ 120 mil", "R$ 30 mil", "R$ 170 mil", "R$ 80 mil"], "4 × (200 − 170)."],
  ["O índice de Sortino difere do Sharpe porque considera:", ["Apenas a volatilidade negativa", "Apenas o risco sistemático medido pelo beta", "A inflação do período", "A taxa de administração"], "Oscilar para cima não é tratado como risco."],
  ["Verificar se as perdas reais ultrapassaram o VaR com a frequência prevista é:", ["Back testing", "Stress test", "Stop loss", "Imunização"], "Compara modelo e realidade."],
  ["Um título rebaixado de BBB− para BB+ :", ["Perdeu o grau de investimento", "Ganhou o grau de investimento", "Continua no grau de investimento, com perspectiva negativa", "Entrou em default"], "BBB− é o último degrau do grau de investimento."]
 ],
 k: [["VaR", "Perda que não deve ser superada em um prazo, com dada confiança. Não é perda máxima."], ["Duration modificada", "Variação do preço ≈ −duration × variação do juro."], ["CPPI", "Risco = multiplicador × (carteira − piso)."], ["Grau de investimento", "Até BBB− (S&P e Fitch) ou Baa3 (Moody's)."]] };
