const englishNames = names.slice();
if (pt) {
  const modelsBR = {
    tsp: [
      "Caixeiro viajante",
      "Paradas",
      "unidades de distância",
      "Encontre o circuito mais curto que visita todas as paradas.",
      "Uma equipe inspeciona cada estação e volta à origem. Exigir duas arestas por estação ainda permite ciclos separados.",
      "V reúne as paradas. A variável binária xₑ indica o uso da aresta de distância arredondada dₑ. δ(i) contém as arestas incidentes em i e E(S), as internas a S.",
    ],
    knapsack: [
      "Mochila 0–1",
      "Limite de peso (kg)",
      "pontos de valor",
      "Escolha os itens de maior valor sem ultrapassar o peso permitido.",
      "Um técnico escolhe peças indivisíveis. Duas peças leves podem valer mais que uma peça pesada.",
      "Cada item i tem peso wᵢ e valor vᵢ. A variável xᵢ vale 1 se o item entrar na mochila de capacidade B.",
    ],
    "parallel-machines": [
      "Máquinas paralelas",
      "Tarefas",
      "horas",
      "Distribua tarefas entre duas máquinas para terminar mais cedo.",
      "Duas prensas idênticas recebem todas as tarefas no instante zero, sem interrupções nem preparação. A maior carga define o término.",
      "A tarefa i dura pᵢ horas. Se xᵢ vale 1, usamos a prensa A. Caso contrário, usamos B. T limita as duas cargas e é codificado em binário no exemplo.",
    ],
    "facility-location": [
      "Localização de instalações",
      "Custo de abertura",
      "unidades de custo",
      "Equilibre os custos de abrir depósitos e fazer entregas.",
      "Uma distribuidora pode abrir quatro depósitos sem limite de capacidade. Custos fixos altos podem justificar entregas mais longas.",
      "yⱼ abre o depósito j por F. xᵢⱼ associa o cliente i ao depósito j. O custo cᵢⱼ é a distância arredondada, dividida por quatro e arredondada novamente.",
    ],
    "bin-packing": [
      "Empacotamento",
      "Capacidade da caixa",
      "caixas",
      "Acomode todos os itens no menor número de caixas iguais.",
      "Seis pedidos são indivisíveis. Mesmo que o peso total caiba em duas caixas, os pedidos podem não se encaixar.",
      "xᵢⱼ coloca o item i de peso wᵢ na caixa j. yⱼ ativa a caixa de capacidade B. Usar j ≤ i evita rótulos equivalentes.",
    ],
    assignment: [
      "Designação",
      "Técnicos",
      "horas de trabalho",
      "Atribua uma tarefa a cada técnico com o menor custo total.",
      "Uma oficina tem tantas tarefas quanto técnicos. Reservar um especialista para o reparo difícil pode reduzir a carga total.",
      "cᵢⱼ mede as horas do técnico i na tarefa j. A variável binária xᵢⱼ registra a atribuição.",
    ],
    "shortest-path": [
      "Caminho mínimo",
      "Custo da via direta",
      "unidades de custo",
      "Ligue dois pontos pelo caminho de menor custo.",
      "Um caminhão pode pagar pedágio ou usar vias alternativas. As vias têm direção e custo positivo.",
      "xᵢⱼ indica o uso do arco de custo cᵢⱼ. O saldo de saída bᵢ vale 1 na origem, −1 no destino e zero nos demais pontos.",
    ],
    "set-cover": [
      "Cobertura de conjuntos",
      "Raio de atendimento",
      "bases",
      "Atenda todos os pontos com o menor número de bases.",
      "Uma concessionária precisa alcançar cada cliente. Se algum ficar fora do raio das quatro bases candidatas, o problema é inviável.",
      "Nᵢ contém as bases ao alcance do cliente i pelas distâncias arredondadas. yⱼ indica a abertura da base j.",
    ],
    "maximum-coverage": [
      "Cobertura máxima",
      "Bases",
      "de 11 clientes",
      "Atenda o maior número de clientes com poucas bases.",
      "Áreas de atendimento podem se sobrepor. Cada cliente conta apenas uma vez.",
      "Nᵢ reúne locais a até 43 unidades de i. yⱼ abre uma base, vᵢ indica cobertura e P limita o número de bases.",
    ],
    "capacitated-vehicle-routing": [
      "Roteamento de veículos com capacidade",
      "Capacidade do caminhão",
      "km",
      "Agrupe entregas em rotas que respeitam a capacidade dos caminhões.",
      "Caminhões iguais saem do depósito e voltam vazios. Cada loja recebe uma entrega.",
      "Cada cliente pertence a uma única rota. xᵣ ativa a rota de distância dᵣ e carga de até Q.",
    ],
    "vehicle-routing-with-time-windows": [
      "Roteamento com janelas de tempo",
      "Chegada máxima em C",
      "km",
      "Faça entregas dentro dos horários permitidos.",
      "A frota parte no instante zero. Cada quilômetro leva um minuto, a descarga leva dois e é permitido esperar.",
      "xᵣ ativa a rota de distância dᵣ. Cada rota respeita as janelas e leva até sete unidades. O índice i percorre os clientes.",
    ],
    "open-vehicle-routing": [
      "Roteamento aberto",
      "Capacidade da van",
      "km",
      "Planeje entregas sem exigir retorno ao depósito.",
      "Uma van contratada pode encerrar o serviço na última entrega.",
      "Cada rota r parte do depósito, leva até Q e termina em um cliente. xᵣ indica sua seleção.",
    ],
    "pickup-and-delivery": [
      "Coleta e entrega",
      "Capacidade do veículo",
      "km",
      "Visite cada ponto de coleta antes da entrega correspondente.",
      "Um veículo recolhe pedidos e libera espaço a cada entrega.",
      "A carga deve permanecer entre zero e a capacidade durante todo o trajeto. Lₚ mede a distância da rota p.",
    ],
    orienteering: [
      "Orienteering",
      "Distância disponível",
      "pontos de recompensa",
      "Escolha as visitas de maior recompensa dentro do limite de distância.",
      "Um roteiro turístico tem tempo para apenas parte das atrações.",
      "P reúne circuitos dentro do limite. Cada local visitado rende rᵢ uma vez.",
    ],
    "prize-collecting-tsp": [
      "Caixeiro viajante com penalidades",
      "Multa por ponto",
      "unidades de custo",
      "Equilibre a distância e a penalidade por visitas omitidas.",
      "Uma equipe pode deixar de visitar clientes menos prioritários pagando uma multa.",
      "Lₚ mede o percurso, λ é a penalidade por ponto e rᵢ é a prioridade do cliente i.",
    ],
    "bottleneck-tsp": [
      "Caixeiro viajante com gargalo",
      "Paradas",
      "km no maior trecho",
      "Minimize o comprimento do maior trecho da viagem.",
      "Um veículo precisa de autonomia suficiente para o trecho mais longo.",
      "Cada circuito visita todas as paradas ativas e retorna. A aresta e tem distância dₑ.",
    ],
    "minimum-latency": [
      "Latência mínima",
      "Prioridade de E",
      "minutos ponderados",
      "Reduza a espera total considerando prioridades.",
      "Uma equipe de reparos visita todos os clientes. A espera em E tem peso especial e o serviço é instantâneo.",
      "tᵢₚ é o tempo acumulado até i no circuito p. Todos os pesos wᵢ valem 1, exceto em E.",
    ],
    "job-shop-scheduling": [
      "Sequenciamento job shop",
      "Primeira operação de A",
      "horas",
      "Ordene operações com roteiros diferentes por máquina.",
      "Cada pedido passa por máquinas em uma ordem própria. Uma máquina só executa uma operação por vez.",
      "Cᵢₚ é o término da tarefa i no cronograma mais cedo possível para as ordens p.",
    ],
    "permutation-flow-shop": [
      "Flow shop permutacional",
      "Tarefa B na máquina 2",
      "horas",
      "Use a mesma sequência de tarefas em duas máquinas.",
      "Todos os pedidos passam pelas duas máquinas na mesma ordem. A segunda pode precisar esperar pela primeira.",
      "Cᵢₚ é o término na segunda máquina para a permutação comum p.",
    ],
    "total-weighted-tardiness": [
      "Atraso total ponderado",
      "Prioridade de C",
      "horas ponderadas de atraso",
      "Minimize a soma dos atrasos com multas diferentes.",
      "Alguns pedidos custam mais por hora de atraso. Terminar antes do prazo não gera crédito.",
      "Cᵢₚ representa o término, dᵢ o prazo e wᵢ a penalidade por hora.",
    ],
    "sequence-dependent-setups": [
      "Preparações dependentes da sequência",
      "Limpeza de B para C",
      "horas de preparação",
      "Escolha a sequência que exige menos tempo de preparação.",
      "A limpeza entre lotes depende tanto do produto anterior quanto do próximo.",
      "sᵢⱼ mede a preparação na transição dirigida de i para j na sequência p.",
    ],
    "maximum-lateness": [
      "Desvio máximo de prazo",
      "Prazo da tarefa D",
      "horas de desvio máximo",
      "Minimize o maior desvio entre término e prazo.",
      "Uma fábrica deseja proteger o pedido com o pior desvio. Se todos terminam antes do prazo, o valor pode ser negativo.",
      "Calcule o término menos o prazo de cada tarefa e use o maior resultado.",
    ],
    "weighted-interval-scheduling": [
      "Seleção de intervalos ponderados",
      "Valor da reserva C",
      "unidades de receita",
      "Aceite reservas compatíveis para maximizar a receita.",
      "Uma sala só comporta uma reserva por vez. Uma reserva longa pode impedir várias curtas.",
      "xᵢ indica a aceitação da reserva de valor vᵢ. E reúne pares que se sobrepõem.",
    ],
    "shift-scheduling": [
      "Escala de turnos",
      "Pessoas necessárias ao meio-dia",
      "unidades de salário",
      "Cubra a demanda de pessoal ao menor custo.",
      "Uma operação precisa de equipes diferentes ao longo do dia. Turnos podem se sobrepor.",
      "O turno i cobre Hᵢ e custa wᵢ. xᵢ contrata a pessoa. A hora t exige bₜ pessoas.",
    ],
    "project-crashing": [
      "Aceleração de projetos",
      "Prazo do projeto",
      "custo de aceleração",
      "Escolha atividades para acelerar e cumprir o prazo.",
      "Acelerar uma tarefa pode deixar outro caminho como limitante do projeto.",
      "Nas atividades A a D, xᵢ compra redução rᵢ por cᵢ. Os dois caminhos devem terminar em até H dias.",
    ],
    "lot-sizing": [
      "Dimensionamento de lotes",
      "Custo de preparação",
      "unidades de custo",
      "Equilibre custos de preparação e estoque ao longo das semanas.",
      "Produzir antecipadamente evita preparações futuras, mas gera estoque.",
      "O plano atende a demanda no prazo. Rₚ conta preparações e Iₜₚ mede o estoque final de cada semana.",
    ],
    "capacitated-lot-sizing": [
      "Lotes com capacidade limitada",
      "Capacidade semanal",
      "unidades de custo",
      "Planeje lotes respeitando o limite de produção semanal.",
      "Uma semana de demanda alta pode exigir produção antecipada.",
      "O estoque começa e termina zerado. Rₚ conta preparações e Iₜₚ é o estoque ao fim da semana.",
    ],
    "cutting-stock": [
      "Corte de estoque",
      "Comprimento da barra",
      "barras",
      "Corte as peças pedidas usando o menor número de barras.",
      "Uma serraria combina comprimentos em padrões de corte e desconsidera a espessura da lâmina.",
      "O padrão r cabe em uma barra e gera aᵢᵣ peças de tipo i. xᵣₕ usa a cópia h do padrão.",
    ],
    "product-mix": [
      "Mix de produção",
      "Horas de trabalho",
      "unidades de lucro",
      "Escolha quantidades de dois produtos para maximizar o lucro.",
      "A fábrica divide horas de máquina e mão de obra entre dois produtos com limites de venda.",
      "As quantidades inteiras aₚ e bₚ respeitam os dois recursos. As margens unitárias são 7 e 9.",
    ],
    blending: [
      "Mistura de materiais",
      "Teor mínimo (%)",
      "custo de material",
      "Atinja o teor exigido com a mistura de menor custo.",
      "Uma formulação combina dez medidas de três matérias-primas de qualidades diferentes.",
      "As quantidades inteiras a, b e c somam dez. A expressão 40a + 65b + 90c deve atingir pelo menos dez vezes a meta.",
    ],
    newsvendor: [
      "Problema do jornaleiro",
      "Preço de venda",
      "lucro esperado × 4",
      "Decida quanto comprar antes de conhecer a demanda.",
      "O estoque que sobra vale menos que uma venda. A falta de produto reduz a receita.",
      "O pedido inteiro q varia de 0 a 10. Cada venda rende s e cada sobra rende 1. A soma dos quatro cenários equivale a quatro vezes a média.",
    ],
    "aggregate-planning": [
      "Planejamento agregado",
      "Adicional de hora extra",
      "custo incremental",
      "Combine produção regular, horas extras e terceirização.",
      "Uma fábrica cobre picos de demanda usando capacidade adicional ou estoque.",
      "O estoque inicial e final é zero. O, S e I medem produção extra, terceirização e estoque acumulado. h é o adicional.",
    ],
    "preventive-maintenance": [
      "Manutenção preventiva",
      "Custo de parada",
      "unidades de custo",
      "Programe intervenções para equilibrar paradas e desgaste.",
      "Fazer manutenção restaura o equipamento e exige uma parada.",
      "O plano de seis semanas tem Rₚ intervenções de custo h. A idade a começa em zero.",
    ],
    "assembly-line-balancing": [
      "Balanceamento de linha",
      "Tempo de ciclo",
      "postos",
      "Agrupe tarefas no menor número de postos possível.",
      "Uma linha segue uma ordem fixa. Cada posto precisa terminar dentro do ciclo.",
      "O plano divide a sequência em blocos contíguos de duração limitada. Gₚ reúne os blocos.",
    ],
    "supplier-selection": [
      "Seleção de fornecedores",
      "Quantidade pedida",
      "custo de compra",
      "Distribua o pedido considerando custos fixos e unitários.",
      "Três fornecedores têm capacidades, preços e taxas de ativação diferentes.",
      "As quantidades inteiras q somam o pedido e respeitam capacidades. O fornecedor i cobra taxa fᵢ e preço unitário uᵢ.",
    ],
    "minimum-spanning-tree": [
      "Árvore geradora mínima",
      "Custo de B–E",
      "unidades de custo",
      "Conecte todos os pontos ao menor custo.",
      "Uma rede precisa interligar seis locais sem pagar por conexões redundantes.",
      "Cada plano p conecta os seis vértices com cinco arestas de custos cₑ.",
    ],
    "maximum-flow": [
      "Fluxo máximo",
      "Capacidade de A–B",
      "unidades enviadas",
      "Envie o maior volume possível pela rede.",
      "Uma rede de transporte liga A a F por arcos de capacidade limitada.",
      "O fluxo inteiro f respeita a capacidade de cada arco e se conserva em B, C, D e E.",
    ],
    "minimum-cost-flow": [
      "Fluxo de custo mínimo",
      "Volume necessário",
      "custo de envio",
      "Transporte o volume exigido com o menor custo.",
      "Uma distribuidora combina rotas baratas e caras quando os caminhos baratos atingem o limite.",
      "Cada plano conserva o fluxo e respeita capacidades. O arco a custa cₐ por unidade.",
    ],
    "minimum-cut": [
      "Corte mínimo",
      "Capacidade de A–B",
      "capacidade do corte",
      "Identifique a menor capacidade que separa origem e destino.",
      "Um conjunto de arcos pode limitar toda a rede. Compare o valor do corte com o fluxo máximo.",
      "O conjunto S contém A e exclui F. Cada arco dirigido tem capacidade uᵢⱼ.",
    ],
    "maximum-weight-matching": [
      "Emparelhamento de peso máximo",
      "Valor de B–E",
      "unidades de benefício",
      "Forme pares sem repetir participantes e maximize o benefício.",
      "Cada participante só pode integrar uma dupla.",
      "xₑ seleciona uma aresta de peso wₑ. Arestas incidentes no mesmo vértice competem entre si.",
    ],
    "minimum-vertex-cover": [
      "Cobertura mínima de vértices",
      "Custo de B",
      "custo de monitoramento",
      "Monitore todas as ligações com o menor custo.",
      "Um sensor em um ponto monitora todas as conexões que passam por ele.",
      "xᵢ seleciona o vértice de custo wᵢ. Cada aresta precisa de pelo menos uma ponta selecionada.",
    ],
    "maximum-independent-set": [
      "Conjunto independente máximo",
      "Benefício de B",
      "unidades de benefício",
      "Escolha vértices sem conflitos para maximizar o benefício.",
      "Projetos incompatíveis não podem ser executados juntos.",
      "xᵢ ativa o vértice de peso wᵢ. Uma aresta representa conflito.",
    ],
    "maximum-weight-clique": [
      "Clique de peso máximo",
      "Benefício de B",
      "unidades de benefício",
      "Selecione um grupo em que todos os pares sejam compatíveis.",
      "Um conjunto de dispositivos exige comunicação direta entre todos os pares.",
      "xᵢ seleciona o dispositivo i. A ausência de ligação impede selecionar ambos.",
    ],
    "graph-coloring": [
      "Coloração de grafos",
      "Ligações ativas",
      "canais",
      "Use o menor número de cores sem repetir uma cor entre vizinhos.",
      "Antenas próximas precisam transmitir em canais diferentes.",
      "Cada plano p agrupa vértices independentes. Kₚ conta os canais distintos.",
    ],
    "maximum-cut": [
      "Corte máximo",
      "Peso de B–E",
      "peso do corte",
      "Separe a rede em dois grupos para maximizar o peso entre eles.",
      "Divida participantes para colocar interações valiosas em lados opostos.",
      "Fixe A no primeiro grupo. As ligações δ(p) entre os lados contribuem com peso wₑ.",
    ],
    "multidimensional-knapsack": [
      "Mochila multidimensional",
      "Limite de volume",
      "pontos de valor",
      "Selecione itens respeitando peso e volume.",
      "Uma carga leve ainda pode ocupar todo o espaço disponível.",
      "Cada item i tem peso wᵢ, volume aᵢ e valor vᵢ. xᵢ é uma decisão binária.",
    ],
    "multiple-choice-knapsack": [
      "Mochila de múltipla escolha",
      "Orçamento",
      "pontos de valor",
      "Escolha uma opção por categoria dentro do orçamento.",
      "Um comprador compara duas opções de cada categoria.",
      "Na categoria g, cada decisão binária xᵢ consome wᵢ e rende vᵢ.",
    ],
    "multiple-knapsack": [
      "Mochilas múltiplas",
      "Capacidade por mala",
      "pontos de valor",
      "Distribua os itens mais valiosos entre várias malas.",
      "Cada peça cabe em uma única mala e não pode ser dividida.",
      "A variável binária xᵢⱼ põe o item i na mala j. Cada mala suporta B.",
    ],
    "quadratic-knapsack": [
      "Mochila quadrática",
      "Bônus por A e D",
      "pontos de valor",
      "Considere o valor extra de escolher itens complementares.",
      "Duas peças juntas podem valer mais que a soma dos valores individuais.",
      "xᵢ seleciona um item. A variável binária y vale 1 exatamente quando A e D são selecionados.",
    ],
    "subset-sum": [
      "Soma de subconjuntos",
      "Peso alvo",
      "kg carregados",
      "Aproxime-se do peso desejado sem ultrapassá-lo.",
      "Escolha sacos fechados para preencher a carga disponível.",
      "Cada decisão binária inclui ou exclui o peso integral wᵢ de um saco.",
    ],
    "number-partitioning": [
      "Partição de números",
      "Peso de A",
      "kg de diferença",
      "Divida a carga em dois grupos com pesos semelhantes.",
      "Duas plataformas precisam de cargas equilibradas.",
      "O plano p envia o subconjunto S à esquerda e o restante à direita.",
    ],
    "set-packing": [
      "Empacotamento de conjuntos",
      "Lucro da proposta C",
      "unidades de lucro",
      "Escolha propostas lucrativas sem sobreposição.",
      "Cada recurso pode ser prometido a no máximo um comprador.",
      "xᵢ aceita a proposta de valor vᵢ pelo conjunto Sᵢ. Todas as decisões são binárias.",
    ],
    "set-partitioning": [
      "Particionamento de conjuntos",
      "Custo da equipe C",
      "unidades de custo",
      "Cubra cada trecho exatamente uma vez ao menor custo.",
      "Uma escala de tripulações combina jornadas sem duplicar trechos.",
      "A variável binária xᵢ contrata uma jornada de custo cᵢ para os trechos Sᵢ.",
    ],
    "p-median": [
      "P-medianas",
      "Depósitos a abrir",
      "distância total",
      "Minimize a soma das distâncias aos depósitos mais próximos.",
      "Uma rede escolhe locais para reduzir o deslocamento total dos clientes.",
      "O plano p abre P depósitos. dᵢₚ é a distância do cliente i ao depósito aberto mais próximo.",
    ],
    "p-center": [
      "P-centros",
      "Bases a abrir",
      "distância máxima",
      "Minimize a distância do cliente mais distante à base mais próxima.",
      "Uma rede de emergência busca limitar o pior tempo de acesso.",
      "O plano p abre P bases. dᵢₚ mede o deslocamento de i à base aberta mais próxima.",
    ],
    "capacitated-facility-location": [
      "Localização com capacidade",
      "Clientes por depósito",
      "unidades de custo",
      "Abra depósitos e distribua clientes sem exceder a capacidade.",
      "O depósito mais próximo pode não conseguir atender todas as lojas.",
      "yⱼ abre um depósito e xᵢⱼ atribui a loja i com custo dᵢⱼ. Cada depósito tem Q vagas.",
    ],
    "backup-coverage": [
      "Cobertura de reserva",
      "Raio de atendimento",
      "clientes com alternativa",
      "Maximize o número de clientes com uma segunda base ao alcance.",
      "Uma segunda base permite manter o atendimento durante uma indisponibilidade.",
      "O plano p abre três bases. Nᵢ contém os locais no raio do cliente i.",
    ],
    "obnoxious-facility-location": [
      "Localização de instalações indesejáveis",
      "Locais necessários",
      "distância mínima",
      "Afaste as instalações do morador mais próximo.",
      "Uma prefeitura quer reduzir a exposição dos moradores a instalações incômodas.",
      "I reúne os moradores. O plano p seleciona o número exigido de locais. dᵢⱼ mede a distância entre morador e instalação.",
    ],
    "hub-location": [
      "Localização de hubs",
      "Desconto entre hubs (%)",
      "custo de transporte",
      "Escolha dois centros de consolidação para reduzir o custo das remessas.",
      "O transporte entre centros recebe desconto por concentração de carga.",
      "hᵢⱼ é o menor custo entre i e j pelos dois hubs. A distância entre hubs recebe desconto e arredondamento antes da multiplicação pelo volume v.",
    ],
  };
  const labsBR = {
    simplex: [
      "Simplex",
      "Programação linear",
      "Horas de trabalho",
      "Percorra vértices da região viável para aumentar o lucro.",
      "Maximize 7A + 9B com 3A + B ≤ 15 e A + 3B limitado pelas horas de trabalho. Os lotes são divisíveis e não negativos.",
      "Escolha uma variável com ganho marginal positivo. A menor razão admissível identifica o recurso que se esgota primeiro.",
      "A linha laranja mostra os pivôs. Quando nenhum ganho reduzido é positivo, a solução é ótima.",
    ],
    "branch-and-bound": [
      "Branch and Bound",
      "Otimização inteira",
      "Capacidade (kg)",
      "Explore uma árvore de decisões e descarte ramos sem potencial.",
      "Os itens A a D pesam 6, 5, 3 e 2 kg e valem 13, 10, 5 e 3. 1 inclui, 0 exclui e × indica excesso de peso.",
      "Preencha a capacidade restante com frações em ordem de valor por kg para obter um limite superior. Explore em profundidade.",
      "Compare o limite de cada nó ao melhor valor viável. Ao encerrar todos os ramos, o melhor valor é ótimo.",
    ],
    benders: [
      "Decomposição de Benders",
      "Decomposição",
      "Demanda",
      "Use custos de transporte para decidir quais depósitos abrir.",
      "A custa 21 e envia até 5 unidades por 1 cada. B custa 23 e envia até 7 por 4 cada. A entrega externa custa 9 por unidade sem limite.",
      "Minimize 21a + 23b + θ com aberturas binárias e θ ≥ 0. Fixe as aberturas e calcule o frete mais barato. O dual fornece um corte.",
      "As barras verdes mostram estimativas do mestre. A linha laranja marca o custo avaliado. Quando os limites coincidem, a solução é ótima.",
    ],
    "simulated-annealing": [
      "Recozimento simulado",
      "Meta-heurísticas",
      "Temperatura inicial",
      "Aceite ocasionalmente uma rota pior para sair de um ótimo local.",
      "Cada proposta inverte um trecho aleatório. Temperaturas altas facilitam aceitar pioras.",
      "Aceite melhorias e aceite um aumento Δ com probabilidade exp(−Δ/T). Multiplique T por 0,87 a cada tentativa.",
      "Compare a melhor rota à atual. Uma execução curta não garante o ótimo.",
    ],
    "tabu-search": [
      "Busca tabu",
      "Meta-heurísticas",
      "Duração tabu",
      "Use memória de curto prazo para evitar desfazer movimentos.",
      "Avalie inversões de trechos mantendo A no início. A lista tabu guarda pares de posições invertidas recentemente.",
      "Escolha o vizinho permitido mais curto, mesmo se piorar. Aceite uma inversão tabu quando estabelecer um novo recorde.",
      "A memória muda a trajetória da busca. O melhor resultado não tem garantia de otimalidade.",
    ],
    "genetic-algorithm": [
      "Algoritmo genético",
      "Meta-heurísticas",
      "Taxa de mutação (%)",
      "Evolua uma população de rotas com seleção e mutação.",
      "Gere nove variantes da rota inicial invertendo um trecho de cada vez.",
      "Selecione pais entre os cinco melhores. Cruze preservando a ordem e aplique mutações por inversão. Preserve duas soluções de elite.",
      "O gráfico acompanha o melhor indivíduo de cada geração. Estabilidade não comprova otimalidade.",
    ],
    "random-key-optimizer": [
      "Otimizador de chaves aleatórias (RKO)",
      "Meta-heurísticas",
      "Tamanho da elite",
      "Compartilhe chaves promissoras entre dois operadores de busca.",
      "Associe uma chave a cada parada após A. Ordenar as chaves dá uma rota válida.",
      "Alterne novas amostras e trocas de chaves. Ambos os operadores usam o mesmo grupo de boas rotas distintas.",
      "As barras mostram as chaves propostas. Observe como a ordenação afeta a distância.",
    ],
    brkga: [
      "Algoritmo genético de chaves aleatórias enviesadas (BRKGA)",
      "Meta-heurísticas",
      "Viés da elite (%)",
      "Herde mais chaves das melhores rotas.",
      "Doze vetores codificam rotas. Ordene as chaves de B até H após a origem A.",
      "Cruze um membro da elite com outro de fora dela. Escolha cada chave com maior probabilidade de vir da elite. Preserve elites e introduza mutantes.",
      "Um viés alto favorece boas rotas existentes, mas pode reduzir a diversidade.",
    ],
    grasp: [
      "GRASP",
      "Meta-heurísticas",
      "Limiar de candidatos (%)",
      "Construa uma rota gulosa aleatória e melhore-a localmente.",
      "Cada iteração começa uma construção independente.",
      "Some à menor distância uma fração da amplitude para definir candidatos. Sorteie uma parada elegível e, ao fim, melhore a rota por inversões.",
      "Compare construções diferentes pela melhor distância encontrada.",
    ],
    "variable-neighborhood-search": [
      "Busca em vizinhança variável",
      "Meta-heurísticas",
      "Nível máximo de perturbação",
      "Varie a intensidade da perturbação quando a busca parar de melhorar.",
      "Cada nível define quantas inversões aleatórias precedem a busca local.",
      "Escolha a melhor inversão até não haver melhoria. Se superar o recorde, volte ao primeiro nível. Caso contrário, avance de forma cíclica.",
      "Um nível maior altera mais a rota, sem garantir ganho.",
    ],
    "large-neighborhood-search": [
      "Busca em grande vizinhança",
      "Meta-heurísticas",
      "Paradas removidas",
      "Remova parte da rota e reconstrua o percurso.",
      "Mantenha o início fixo e remova algumas paradas ao acaso.",
      "Reinsira cada parada onde a distância adicional for menor, inclusive no trecho de retorno. Guarde apenas melhorias.",
      "Compare o custo após a reconstrução com o melhor custo anterior.",
    ],
    "column-generation": [
      "Geração de colunas",
      "Decomposição",
      "Peças de quatro metros",
      "Adicione padrões de corte com custo reduzido negativo.",
      "Corte barras de 10 m para produzir peças de 4 m e cinco peças de 3 m. Sobras são permitidas. Comece com dois padrões homogêneos.",
      "Resolva o mestre contínuo pelo dual. Procure o padrão de maior valor dual e adicione-o se o valor superar o custo de uma barra.",
      "Ao terminar, obtém-se o ótimo da relaxação linear. Uma solução inteira pode exigir mais barras.",
    ],
    "branch-and-cut": [
      "Branch and Cut",
      "Otimização inteira",
      "Lucro por X",
      "Fortaleça a relaxação com uma desigualdade válida antes de ramificar.",
      "Maximize cX + 3Y com variáveis inteiras não negativas, 2X + 2Y ≤ 9, 3X + Y ≤ 9 e X + 2Y ≤ 7.",
      "Arredonde o limite de capacidade para obter um corte. Para X = 2,5, separe X ≤ 2 de X ≥ 3.",
      "Um corte válido remove pontos fracionários e preserva as soluções inteiras viáveis.",
    ],
    "lagrangian-relaxation": [
      "Relaxação lagrangiana",
      "Métodos de limitação",
      "Capacidade (kg)",
      "Atribua preço ao excesso de peso para obter um limite superior.",
      "Cinco itens pesam 4, 3, 5, 2 e 6 kg e valem 8, 7, 10, 5 e 11.",
      "Maximize o valor mais o multiplicador vezes a folga, permitindo excesso. Atualize o multiplicador não negativo com passos decrescentes.",
      "A linha tracejada marca o ótimo inteiro por enumeração. Compare-o ao menor limite superior.",
    ],
    "interior-point": [
      "Pontos interiores",
      "Otimização contínua",
      "Lucro por hora de A",
      "Aproxime-se da fronteira pelo caminho central.",
      "Divida dez horas entre dois produtos. B rende quatro por hora e A rende mais. Mantenha ambos positivos.",
      "Para cada peso μ, maximize cX + 4(10 − X) + μ log(X) + μ log(10 − X). Use bisseção na derivada.",
      "Quando μ diminui, a alocação se aproxima do extremo de maior lucro.",
    ],
    "dynamic-programming": [
      "Programação dinâmica",
      "Métodos exatos",
      "Capacidade (kg)",
      "Reaproveite soluções de mochilas menores para construir uma tabela.",
      "Quatro itens indivisíveis pesam 2, 3, 4 e 5 kg e valem 3, 5, 6 e 8. Comece com valor zero.",
      "Compare ignorar cada item com incluí-lo e somar o valor da linha anterior para a capacidade restante.",
      "Usar a linha anterior evita repetir itens. A última posição fornece o valor ótimo.",
    ],
  };
  const ruleBR = {
    9: "Para cada grupo de clientes, guarde a ordem mais curta com carga até Q. Some trechos consecutivos e inclua a volta ao depósito apenas em rotas fechadas.",
    10: "T marca o início do atendimento, a é a abertura e b é o prazo. Aplique a recorrência só nos clientes. O depósito começa em zero e cada descarga leva dois minutos.",
    12: "A carga varia pela quantidade com sinal q. As posições π garantem a coleta antes da entrega.",
    13: "A rota começa e termina no depósito, com tempo inicial zero. Visite cada cliente escolhido uma vez. Arredonde as distâncias euclidianas, divida por dez e arredonde novamente.",
    17: "Inicie a operação quando a tarefa e a máquina estiverem livres. Pred inclui a operação anterior do pedido e o uso anterior da máquina. Ciclos são inviáveis.",
    19: "A permutação π define a ordem. Some processamento e preparação entre tarefas consecutivas. Fora do exemplo de trocas, a preparação vale zero.",
    25: "O balanço de estoque conecta semanas. y ativa a produção inteira q. U representa a capacidade ou, na ausência dela, a demanda total.",
    28: "Os lotes devem respeitar horas de máquina, mão de obra H e os dois limites de venda.",
    29: "O teor mínimo g é percentual. As medidas são inteiras e não negativas.",
    30: "As vendas não ultrapassam a demanda d nem o estoque. As sobras têm valor residual.",
    31: "Produção regular r, extra o e terceirizada s atendem a demanda. Use primeiro a capacidade regular e depois a fonte adicional mais barata.",
    32: "A manutenção no início da semana t zera a idade. Sem intervenção, a idade aumenta após a semana anterior.",
    33: "Cada posto recebe tarefas consecutivas. A tarefa i dura pᵢ minutos e o conjunto deve caber no ciclo T.",
    34: "y ativa o fornecedor se e somente se o pedido for positivo. A soma dos pedidos inteiros é D.",
    35: "Uma árvore tem uma aresta a menos que o número de vértices. Todo subconjunto próprio não vazio deve ter ligação com o restante.",
    36: "O saldo de saída é a oferta. A envia Q, F recebe Q e os demais pontos têm saldo zero.",
    38: "y identifica o lado do vértice. No corte dirigido, conte apenas arcos que saem do lado da origem. No não dirigido, conte ambos os sentidos.",
    43: "Cada vértice recebe uma cor ativa. Vizinhos não podem compartilhar cor. As variáveis são binárias.",
    50: "x escolhe a plataforma esquerda. Limitar os dois sinais do desequilíbrio por D produz a diferença absoluta no ótimo.",
    53: "Escolha P locais e calcule a menor distância de cada morador a um local escolhido.",
    56: "Conte as bases abertas no raio R de cada cliente. São necessárias pelo menos duas para pontuar.",
    58: "Teste cada par de hubs abertos para cada remessa. Aplique a fração de desconto α antes de arredondar a distância intermediária.",
  };
  const ruleKeys = {};
  for (const [j, r] of Object.entries(rules)) {
    if (ruleBR[j]) ruleKeys[r.text] = ruleBR[j];
  }
  for (const r of Object.values(rules)) r.text = ruleKeys[r.text];
  ids.forEach((id, i) => {
    const [name, label, unit, desc, story, vars] = modelsBR[id];
    names[i] = name;
    settings[i][0] = label;
    copy[i] = [
      desc,
      story,
      (copy[i][2].startsWith("Each p in P")
        ? "Cada plano candidato p recebe uma pontuação antes da seleção. A variável binária zₚ escolhe um único plano. "
        : "") +
        vars +
        (i >= 53 ? " As distâncias são arredondadas para inteiros." : ""),
      copy[i][3],
      unit,
    ];
  });
  for (const lab of labs.catalog) {
    const [name, type, label, desc, setup, rule, limit] = labsBR[lab[1]];
    lab[0] = name;
    lab[2] = type;
    lab[4][0] = label;
    lab[3] = desc;
    lab[6] = setup;
    lab[7] = rule;
    lab[8] = limit;
  }
  finder.examples[0] =
    "Tenho 12 linhas de produção, tempos de preparação que dependem da sequência e pedidos com diferentes prazos de entrega.";
  finder.examples[2] =
    "Cortamos bobinas de papel em várias larguras e queremos minimizar as aparas.";
}

if (pt) {
  const linksBR = {
    "0-6":
      "Um caminho liga dois pontos. Um circuito do caixeiro-viajante visita todas as paradas e volta à origem.",
    "0-5":
      "No grafo dirigido, uma entrada e uma saída por parada formam uma designação. Eliminar subciclos garante um único circuito.",
    "1-4":
      "Cada recipiente tem uma restrição de mochila. Todos os itens precisam ser alocados.",
    "2-4":
      "Com duas máquinas idênticas e um prazo comum, basta verificar se as tarefas cabem em dois recipientes com essa capacidade.",
    "2-5":
      "Ambos alocam tarefas. O escalonamento admite várias tarefas por máquina e minimiza a maior carga.",
    "3-5":
      "Ambos atribuem demandas a recursos. Na localização, também se escolhem os depósitos a abrir, cada um com vários clientes.",
    "3-7":
      "Troque o custo de entrega por uma distância máxima e minimize o número de depósitos para obter um modelo de cobertura.",
    "7-8":
      "A cobertura de conjuntos fixa a meta de atendimento. A cobertura máxima fixa o orçamento de bases.",
    "1-8":
      "Com grupos de clientes disjuntos e bases de mesmo custo, a cobertura vira uma mochila com pesos unitários.",
    "9-0":
      "Um caminhão com capacidade suficiente pode seguir um circuito do caixeiro-viajante.",
    "10-9":
      "Mesmo com carga viável, o veículo pode chegar atrasado. As janelas de tempo restringem as rotas.",
    "11-9": "Dispensar a volta muda os custos e os agrupamentos de clientes.",
    "12-0":
      "A coleta antes da entrega e a capacidade a bordo restringem a ordem das visitas.",
    "13-1":
      "As visitas rendem recompensas como os itens de uma mochila, mas o custo da viagem depende da ordem.",
    "14-13":
      "Aqui há uma multa por parada omitida. Na orientação, há um limite rígido de distância.",
    "15-0":
      "Os mesmos circuitos são avaliados pelo maior trecho em vez da distância total.",
    "16-0":
      "Mesmo em um circuito curto, um cliente urgente pode ser o último atendido.",
    "17-2":
      "Agora cada tarefa passa por várias máquinas em uma ordem predefinida.",
    "18-17":
      "As tarefas seguem o mesmo percurso e as duas máquinas usam a mesma sequência.",
    "19-16": "Ambos penalizam a espera. Aqui a penalidade começa após o prazo.",
    "20-0":
      "A transição entre lotes equivale a um trecho dirigido em um caminho aberto.",
    "21-19":
      "O maior desvio em relação ao prazo, com sinal, substitui a soma ponderada dos atrasos.",
    "22-1": "Os conflitos de horário substituem o limite de peso.",
    "23-7":
      "Para atender à demanda de uma hora podem ser necessários vários turnos simultâneos.",
    "24-17":
      "Ambos respeitam precedências. A aceleração também altera as durações.",
    "25-20":
      "O tamanho dos lotes determina quantas preparações serão feitas. O sequenciamento define sua ordem.",
    "26-25":
      "A capacidade limitada pode exigir estoque antes de um pico de demanda.",
    "27-4":
      "No empacotamento, cada peça é individual. Os padrões de corte agrupam peças do mesmo tamanho.",
    "28-1": "Cada lote consome dois recursos e gera uma margem.",
    "29-28":
      "A mistura acrescenta uma exigência de qualidade média ao planejamento de produtos.",
    "30-25": "A demanda passa a ser incerta e pode haver perda de vendas.",
    "31-26":
      "Diferentes formas de suprimento flexibilizam a capacidade no dimensionamento de lotes.",
    "32-25":
      "A manutenção restaura a condição da máquina assim como a reposição recompõe o estoque.",
    "33-4":
      "As precedências limitam quais tarefas podem compartilhar o tempo disponível em um posto.",
    "34-3": "O custo de ativar um fornecedor equivale ao de abrir um depósito.",
    "35-6":
      "Uma árvore geradora conecta todos os locais. O caminho mínimo liga dois deles.",
    "36-6":
      "O fluxo pode usar vários caminhos se uma via atingir sua capacidade.",
    "37-36": "Fixar o volume permite minimizar seu custo de transporte.",
    "38-36":
      "Com as mesmas capacidades, o valor do corte mínimo é igual ao do fluxo máximo.",
    "39-5":
      "A designação é um emparelhamento bipartido em que todos participam.",
    "40-7": "Cada vértice cobre o conjunto das arestas incidentes nele.",
    "41-40":
      "Os vértices fora de uma cobertura de vértices formam um conjunto independente.",
    "42-41": "Uma clique vira um conjunto independente no grafo complementar.",
    "43-41": "Os vértices de cada cor formam um conjunto independente.",
    "44-38":
      "Esse corte maximiza o peso das arestas que atravessam a divisão, sem fixar origem e destino.",
    "45-1": "Um segundo recurso pode impedir a inclusão de um item valioso.",
    "46-1": "As restrições por categoria garantem uma configuração completa.",
    "47-4":
      "O número de recipientes é fixo e itens de baixo valor podem ficar de fora.",
    "48-1":
      "Com bônus por pares, o valor de um item depende dos demais itens selecionados.",
    "49-1": "O coeficiente de cada item na função objetivo é o próprio peso.",
    "50-2": "Com duas máquinas, equilibrar o trabalho minimiza a maior carga.",
    "51-41":
      "Lances incompatíveis viram vértices adjacentes no modelo de conjunto independente.",
    "52-9":
      "Selecionar rotas que atendam cada cliente uma única vez é um problema de particionamento de conjuntos.",
    "53-3": "Um número fixo de depósitos substitui a taxa de abertura.",
    "54-53":
      "Minimizar a maior distância em vez da soma prioriza clientes distantes.",
    "55-3":
      "Com capacidade limitada, a atribuição de um cliente afeta as opções dos demais.",
    "56-8":
      "Cada cliente precisa de duas bases próximas para entrar na contagem.",
    "57-54":
      "Ambos otimizam distâncias extremas. Uma instalação indesejável deve ficar longe dos moradores.",
    "58-53":
      "O modelo de hubs considera as duas pontas da remessa e a transferência entre instalações.",
    "9-11":
      "Veículos contratados podem encerrar a viagem no último cliente. Os regulares voltam ao depósito.",
    "10-12":
      "Horários marcados e precedências de coleta restringem a ordem de visita.",
    "15-54":
      "Ambos limitam a pior distância, em um trecho do circuito ou entre cliente e base.",
    "18-20":
      "Ambos escolhem uma ordem comum. No flow shop também se acompanha a disponibilidade de cada etapa.",
    "21-22":
      "Prazos avaliam a sequência escolhida. Intervalos fixos proíbem sobreposições.",
    "23-52":
      "Turnos cobrem pelo menos a demanda de pessoal. Cada trecho deve ter exatamente uma equipe.",
    "24-32":
      "Ambos comparam uma intervenção paga com o custo ou a duração da operação.",
    "27-33":
      "Barras e postos têm capacidade limitada. A montagem também exige uma ordem entre tarefas.",
    "29-34":
      "A compra de insumos pode incluir requisitos de qualidade e custos fixos de ativação.",
    "30-31":
      "Pedir com demanda incerta e planejar vários períodos tratam de riscos de estoque distintos.",
    "35-38": "Toda árvore geradora cruza cada corte que separa dois locais.",
    "37-58":
      "Um hub altera os caminhos disponíveis. O modelo de fluxo calcula o custo do volume em cada caminho.",
    "39-51": "Um emparelhamento seleciona pares sem repetir vértices.",
    "42-43":
      "Cada vértice de uma clique exige uma cor diferente. Seu tamanho dá um limite inferior para o número de cores.",
    "44-43":
      "É possível usar duas cores se e somente se existir um corte que atravesse todas as arestas.",
    "45-46":
      "Restrições sobre os itens de cada grupo permitem modelar escolhas múltiplas.",
    "47-48":
      "Ambos estendem a mochila, com vários recipientes ou interações entre os itens escolhidos.",
    "49-50":
      "O particionamento busca um subconjunto com peso próximo da metade do total.",
    "51-52":
      "Trocar “no máximo um” por “exatamente um” exige a cobertura de todos os recursos.",
    "55-53":
      "Com um número fixo de instalações, remover os limites de capacidade leva ao modelo de medianas.",
    "56-57":
      "Bases de atendimento devem ficar perto dos usuários. Instalações indesejáveis exigem distância.",
  };
  for (const link of relations)
    link[2] = linksBR[link[0] + "-" + link[1]] ?? link[2];
}
