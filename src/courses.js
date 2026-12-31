// Existing course and lesson IDs remain stable so bookmarks and completion survive.
const lesson = (id, en, br, answer, solution) => [
  id,
  lang(en, br),
  lang(answer, solution),
];
tracks.push(
  [
    "linear",
    lang("Linear programming", "Programação linear"),
    lang(
      "Find optimal vertices, interpret a pivot and price an extra unit of capacity.",
      "Encontre vértices ótimos, interprete um pivô e calcule o valor de uma unidade extra de capacidade.",
    ),
    [
      lesson(
        linearLab.key,
        "At the default optimum, increase the first capacity from 8 to 11. Predict the gain before moving the line.",
        "No ótimo inicial, aumente a primeira capacidade de 8 para 11. Preveja o ganho antes de mover a reta.",
        "Its shadow price is 4/3 and 11 lies within [5, 14]. Margin rises by 4, from 14 to 18.",
        "O preço-sombra é 4/3 e 11 pertence a [5, 14]. A margem sobe 4, de 14 para 18.",
      ),
      lesson(
        "product-mix",
        "Why might an LP give a higher margin than the whole-batch model?",
        "Por que uma PL pode dar margem maior que o modelo com lotes inteiros?",
        "Relaxing integrality keeps every integer solution and may admit better fractional ones.",
        "Relaxar a integralidade preserva as soluções inteiras e pode admitir soluções fracionárias melhores.",
      ),
      lesson(
        "algorithms/simplex",
        "Which slack leaves first at the default setting?",
        "Qual folga sai primeiro na configuração inicial?",
        "Labor. Its ratio limits the increase in B to four units.",
        "A folga de mão de obra. Sua razão limita o aumento de B a quatro unidades.",
      ),
      lesson(
        "algorithms/interior-point",
        "Why does a positive logarithmic barrier keep the iterate away from the endpoints?",
        "Por que a barreira logarítmica positiva afasta o ponto dos extremos?",
        "A log term tends to negative infinity as its argument approaches zero.",
        "Um termo logarítmico tende a menos infinito quando seu argumento se aproxima de zero.",
      ),
      lesson(
        "minimum-cost-flow",
        "If shipment volume is fixed, what can still change?",
        "Se o volume é fixo, o que ainda pode variar?",
        "The split between routes, respecting capacity and flow conservation.",
        "A distribuição entre rotas, respeitando capacidade e conservação de fluxo.",
      ),
    ],
  ],
  [
    "integer",
    lang("Integer programming", "Programação inteira"),
    lang(
      "Use relaxations, branches and valid cuts to certify discrete decisions.",
      "Use relaxações, ramificações e cortes válidos para provar a otimalidade de decisões discretas.",
    ),
    [
      lesson(
        "knapsack",
        "Why not round every fractional choice up?",
        "Por que não arredondar toda escolha fracionária para cima?",
        "Rounding up can exceed capacity.",
        "Arredondar para cima pode exceder a capacidade.",
      ),
      lesson(
        "algorithms/branch-and-bound",
        "In maximization, can a node bounded by 18 improve an incumbent of 19?",
        "Na maximização, um nó com limite superior 18 melhora uma solução de valor 19?",
        "No. Prune it because no descendant can beat 19.",
        "Não. Descarte o nó, pois nenhum descendente supera 19.",
      ),
      lesson(
        "algorithms/branch-and-cut",
        "At the default setting, why is x + y ≤ 4 valid?",
        "No exemplo inicial, por que x + y ≤ 4 é válido?",
        "The original bound is 4.5 and the sum must be integral.",
        "O limite original é 4,5 e a soma precisa ser inteira.",
      ),
      lesson(
        "set-partitioning",
        "What changes when coverage must equal one?",
        "O que muda quando a cobertura precisa ser igual a um?",
        "Overlaps and omissions are both forbidden.",
        "Sobreposições e omissões ficam proibidas.",
      ),
      lesson(
        "algorithms/column-generation",
        "Does the LP bound alone guarantee a whole number of bars?",
        "O limite da PL garante um número inteiro de barras?",
        "No. An integer solution requires integer pattern counts.",
        "Não. É preciso impor quantidades inteiras de cada padrão.",
      ),
    ],
  ],
  [
    "networks",
    lang("Network optimization", "Otimização em redes"),
    lang(
      "Distinguish paths, trees, cuts and flows, then check a capacity bottleneck.",
      "Diferencie caminhos, árvores, cortes e fluxos e verifique um gargalo de capacidade.",
    ),
    [
      lesson(
        "shortest-path",
        "Must the cheapest route visit every node?",
        "A rota mais barata precisa visitar todos os nós?",
        "No. Only the endpoints must be connected.",
        "Não. Basta conectar os extremos.",
      ),
      lesson(
        "minimum-spanning-tree",
        "Count edges for n connected vertices. Why n − 1?",
        "Conte as arestas para n vértices conectados. Por que n − 1?",
        "Each edge joins two components until one remains.",
        "Cada aresta une dois componentes até restar um.",
      ),
      lesson(
        "maximum-flow",
        "Why can doubling one road fail to increase flow?",
        "Por que duplicar uma via pode não aumentar o fluxo?",
        "Another cut can still cap the flow.",
        "Outro corte ainda pode limitar o fluxo.",
      ),
      lesson(
        "minimum-cut",
        "Which arcs contribute to a directed cut?",
        "Quais arcos contribuem para um corte dirigido?",
        "Sum capacities from the source side to the sink side only.",
        "Some apenas capacidades do lado da origem para o lado do destino.",
      ),
      lesson(
        "minimum-cost-flow",
        "Should a cheap arc always be saturated?",
        "Um arco barato deve sempre ficar saturado?",
        "No. Downstream costs, demand and capacities also matter.",
        "Não. Custos posteriores, demanda e capacidades também importam.",
      ),
    ],
  ],
  [
    "combinatorial",
    lang("Combinatorial optimization", "Otimização combinatória"),
    lang(
      "Compare selection, packing, coverage and tours through their feasible sets.",
      "Compare seleção, empacotamento, cobertura e circuitos pelos conjuntos de soluções viáveis.",
    ),
    [
      lesson(
        "knapsack",
        "Can a heavier item be worth selecting?",
        "Vale escolher um item mais pesado?",
        "Yes, if its value compensates for displaced alternatives.",
        "Sim, se o valor compensar as alternativas excluídas.",
      ),
      lesson(
        "bin-packing",
        "Why can total weight divided by capacity underestimate the bins needed?",
        "Por que dividir o peso total pela capacidade pode subestimar o número de caixas?",
        "Indivisible items may leave unusable gaps.",
        "Itens indivisíveis podem deixar espaços inutilizáveis.",
      ),
      lesson(
        "set-cover",
        "Must selected sets be disjoint?",
        "Os conjuntos escolhidos precisam ser disjuntos?",
        "No. Each element must appear at least once.",
        "Não. Cada elemento deve aparecer pelo menos uma vez.",
      ),
      lesson(
        "maximum-weight-matching",
        "Why reject two lucrative pairs sharing a vertex?",
        "Por que rejeitar dois pares valiosos com um vértice em comum?",
        "Each vertex may participate at most once.",
        "Cada vértice participa no máximo uma vez.",
      ),
      lesson(
        "tsp",
        "Why eliminate subtours?",
        "Por que eliminar subciclos?",
        "Disconnected cycles can satisfy local degree rules.",
        "Ciclos desconectados podem satisfazer as regras locais de grau.",
      ),
    ],
  ],
  [
    "heuristics",
    lang("Heuristics and metaheuristics", "Heurísticas e meta-heurísticas"),
    lang(
      "Compare exploration and improvement using the same eight stops and seed.",
      "Compare exploração e melhoria com as mesmas oito paradas e a mesma semente.",
    ),
    [
      lesson(
        "algorithms/grasp",
        "Why vary the construction before local search?",
        "Por que variar a construção antes da busca local?",
        "Different starts can lead to different local optima.",
        "Inícios distintos podem levar a ótimos locais diferentes.",
      ),
      lesson(
        "algorithms/tabu-search",
        "What does short-term memory discourage?",
        "O que a memória de curto prazo desestimula?",
        "Recently reversed moves and short cycles.",
        "Desfazer movimentos recentes e repetir ciclos curtos.",
      ),
      lesson(
        "algorithms/simulated-annealing",
        "What happens to uphill acceptance as temperature falls?",
        "Como o resfriamento afeta a aceitação de pioras?",
        "For a fixed positive increase in distance, acceptance probability falls.",
        "Para o mesmo aumento positivo de distância, a probabilidade cai.",
      ),
      lesson(
        "algorithms/genetic-algorithm",
        "Why skip repeated stops during crossover?",
        "Por que ignorar paradas repetidas no cruzamento?",
        "Each offspring must be a permutation of the stops.",
        "Cada descendente precisa ser uma permutação das paradas.",
      ),
      lesson(
        "algorithms/variable-neighborhood-search",
        "Can a larger neighborhood help after a local optimum?",
        "Uma vizinhança maior pode ajudar após um ótimo local?",
        "Yes. It can reach moves outside the current neighborhood, without guaranteeing the global optimum.",
        "Sim. Ela permite movimentos antes inacessíveis, sem garantir o ótimo global.",
      ),
    ],
  ],
);
const courseOrder = [
  "foundations",
  "linear",
  "integer",
  "networks",
  "combinatorial",
  "heuristics",
  "production",
  "logistics",
  "location",
];
tracks.sort((a, b) => courseOrder.indexOf(a[0]) - courseOrder.indexOf(b[0]));
const courseTag = (i) =>
  i === 8
    ? lang("Elective", "Optativa")
    : lang("Course ", "Disciplina ") + String(i + 1).padStart(2, "0");
const prerequisites = [
  lang("Basic algebra", "Álgebra básica"),
  0,
  1,
  0,
  0,
  4,
  1,
  3,
  4,
];
const courseInfo = Object.fromEntries(
  tracks.map(([id], i) => [
    id,
    [i === 0 ? prerequisites[0] : tracks[prerequisites[i]][1]],
  ]),
);
const logistics = tracks.find((t) => t[0] === "logistics");
logistics[1] = lang(
  "Logistics and supply chain",
  "Logística e cadeia de suprimentos",
);
logistics[2] = lang(
  "Route a fleet with time windows and weigh sourcing and depot decisions.",
  "Planeje rotas com janelas de tempo e avalie decisões de fornecimento e localização.",
);
// A short transfer assessment: two new numerical scenarios per course.
const examItems = {
  foundations: [
    [
      lang(
        "Each batch uses 3 hours. With 14 hours, how many whole batches fit?",
        "Cada lote usa 3 horas. Com 14 horas, quantos lotes inteiros cabem?",
      ),
      4,
      lang("4 × 3 = 12, while 5 × 3 = 15.", "4 × 3 = 12, mas 5 × 3 = 15."),
    ],
    [
      lang(
        "Three technicians each perform one task. How many assignment variables equal one?",
        "Três técnicos executam uma tarefa cada. Quantas variáveis de designação valem um?",
      ),
      3,
      lang(
        "One selected assignment per technician.",
        "Uma designação por técnico.",
      ),
    ],
  ],
  linear: [
    [
      lang(
        "Maximize 3x + 2y with 2x + y ≤ 8, x + 2y ≤ 10 and x, y ≥ 0. What is the optimal value?",
        "Maximize 3x + 2y com 2x + y ≤ 8, x + 2y ≤ 10 e x, y ≥ 0. Qual é o valor ótimo?",
      ),
      14,
      lang("The best vertex is (2, 4).", "O melhor vértice é (2, 4)."),
    ],
    [
      lang(
        "A shadow price is 1.5. How much does the objective gain from 4 extra units within the basis range?",
        "O preço-sombra é 1,5. Quanto o objetivo ganha com 4 unidades extras dentro da faixa da base?",
      ),
      6,
      lang(
        "Multiply the price by the change.",
        "Multiplique o preço pela variação.",
      ),
    ],
  ],
  integer: [
    [
      lang(
        "An LP upper bound is 12.8. What is the tightest integer upper bound from rounding alone?",
        "O limite superior da PL é 12,8. Qual o menor limite superior inteiro obtido só por arredondamento se o objetivo é inteiro?",
      ),
      12,
      lang(
        "An integer objective cannot exceed the floor of its upper bound.",
        "Um objetivo inteiro não supera a parte inteira desse limite positivo.",
      ),
    ],
    [
      lang(
        "A feasible value is 12. How many nodes with upper bounds 10, 12 and 15 could improve it?",
        "Uma solução vale 12. Quantos nós com limites superiores 10, 12 e 15 poderiam melhorá-la?",
      ),
      1,
      lang("Only the last bound exceeds 12.", "Só o último limite supera 12."),
    ],
  ],
  networks: [
    [
      lang(
        "How many edges does a spanning tree of 9 nodes have?",
        "Quantas arestas tem uma árvore geradora com 9 nós?",
      ),
      8,
      "n − 1 = 8.",
    ],
    [
      lang(
        "The minimum cut has outgoing capacities 4, 6 and an incoming arc of 2. What is the maximum flow?",
        "O corte mínimo tem capacidades de saída 4 e 6 e uma entrada de 2. Qual é o fluxo máximo?",
      ),
      10,
      lang(
        "Count outgoing capacities only.",
        "Some apenas as capacidades de saída.",
      ),
    ],
  ],
  combinatorial: [
    [
      lang(
        "How many bins of size 10 hold three indivisible items of size 6?",
        "Quantas caixas de capacidade 10 são necessárias para três itens indivisíveis de tamanho 6?",
      ),
      3,
      lang("Two items together exceed 10.", "Dois itens juntos excedem 10."),
    ],
    [
      lang(
        "How many pairs can a matching contain at most on the complete graph of 7 nodes?",
        "No grafo completo de 7 vértices, quantos pares cabem no maior emparelhamento?",
      ),
      3,
      lang(
        "Three disjoint pairs leave one node.",
        "Três pares disjuntos deixam um vértice livre.",
      ),
    ],
  ],
  heuristics: [
    [
      lang(
        "The best tour costs 110 and the optimum costs 100. What is the gap in percent?",
        "A melhor rota custa 110 e o ótimo custa 100. Qual é o desvio percentual?",
      ),
      10,
      "100 × (110 − 100) / 100 = 10.",
    ],
    [
      lang(
        "A search accepts tours of lengths 42, 36, 39. What length should the best-so-far record store?",
        "Uma busca aceita rotas de comprimento 42, 36 e 39. Qual comprimento deve guardar como melhor até agora?",
      ),
      36,
      lang("Keep the smallest value seen.", "Guarde o menor valor visto."),
    ],
  ],
  production: [
    [
      lang(
        "Two machines finish at hours 8 and 11. What is the makespan from time zero?",
        "Duas máquinas terminam nas horas 8 e 11. Qual é a duração total desde a hora zero?",
      ),
      11,
      lang("Use the latest finish.", "Use o término mais tardio."),
    ],
    [
      lang(
        "Demand is 17, capacity is 12 and no shortage is allowed. Minimum opening stock?",
        "A demanda é 17, a capacidade é 12 e não se admite falta. Qual o estoque inicial mínimo?",
      ),
      5,
      "17 − 12 = 5.",
    ],
  ],
  logistics: [
    [
      lang(
        "With 23 units to ship and capacity 8 per trip, how many trips are needed at minimum if loads can be split?",
        "Com 23 unidades e capacidade 8 por viagem, quantas viagens são necessárias no mínimo se a carga pode ser dividida?",
      ),
      3,
      lang("Two trips carry only 16.", "Duas viagens levam apenas 16."),
    ],
    [
      lang(
        "A depot costs 50 to open and saves 4 per shipment. How many whole shipments first yield a net saving?",
        "Um depósito custa 50 e economiza 4 por remessa. A partir de quantas remessas inteiras há economia líquida positiva?",
      ),
      13,
      "13 × 4 > 50.",
    ],
  ],
  location: [
    [
      lang(
        "Distances are 2, 4 and 9. What is the p-center objective for this assignment?",
        "As distâncias são 2, 4 e 9. Qual o objetivo do p-centro para essa alocação?",
      ),
      9,
      lang("Take the maximum distance.", "Use a maior distância."),
    ],
    [
      lang(
        "For the same distances and unit weights, what is the p-median objective?",
        "Com as mesmas distâncias e pesos unitários, qual o objetivo da p-mediana?",
      ),
      15,
      "2 + 4 + 9 = 15.",
    ],
  ],
};
function courseTest(track) {
  const id = track[0],
    questions = examItems[id],
    target = $("#course-test");
  const more =
    id === "logistics"
      ? "<p>" +
        lang("Supply chain examples", "Exemplos de cadeia de suprimentos") +
        " · " +
        ["supplier-selection", "facility-location"]
          .map(
            (k) =>
              '<a class=textlink href="' +
              routeURL(k) +
              '">' +
              lessonName(k) +
              "</a>",
          )
          .join(" · ") +
        "</p>"
      : "";
  target.innerHTML =
    more +
    `<h2>${lang("Final assessment", "Avaliação final")}</h2><p>${lang("Enter a number for each question. You can retry without changing your lesson progress.", "Responda com um número por questão. Você pode tentar de novo sem alterar seu progresso nas aulas.")}</p><form>${questions.map(([q], i) => `<label>${i + 1}. ${q}<input type=text inputmode=decimal required autocomplete=off name="answer${i}"></label><div class=course-feedback></div>`).join("")}<button class="btn on">${lang("Check answers", "Corrigir respostas")}</button><strong role=status></strong></form>`;
  const form = target.querySelector("form");
  form.onsubmit = (e) => {
    e.preventDefault();
    let score = 0;
    questions.forEach(([, answer, why], i) => {
      const input = form.elements["answer" + i],
        v = input.value.trim().replace(",", ".");
      const right = /^\d+(\.\d+)?$/.test(v) && Number(v) === answer;
      score += Number(right);
      input.setAttribute("aria-invalid", String(!right));
      input.parentElement.nextElementSibling.textContent = right
        ? lang("Correct. ", "Correto. ") + why
        : lang("Review this step. ", "Revise esta etapa. ") + why;
    });
    target.querySelector("[role=status]").textContent =
      lang("Score ", "Nota ") + score + " / " + questions.length;
  };
}
