const finder = (() => {
  const dictionary = [
    "round trip|visit every|return to base|single route|all stops|caixeiro viajante|rota unica|visitar todos|voltar ao deposito|salesman|tsp",
    "backpack|weight limit|limited budget|mochila|limite de peso|itens de maior valor|select items|knapsack",
    "parallel machines|maquinas paralelas|maquinas identicas|identical machines|balance workload|parallel lines|linhas paralelas|duas maquinas",
    "open depots|distribution centers|distribution center|open warehouses|where to open|warehouse location|localizar|centros de distribuicao|abrir depositos|onde abrir|onde instalar|localizacao de fabrica",
    "fewest boxes|fewest bins|pack boxes|empacotar|embalar|menor numero de caixas|containers|caixas|bin packing",
    "assign workers|one to one|assign technicians|match workers|alocar tecnicos|atribuir tarefas|designar|alocar pessoas|atribuicao|one task each",
    "shortest path|shortest route|caminho minimo|menor caminho|rota mais curta|do ponto a|two points",
    "cover all|cover every|minimum stations|cobrir todos|cobrir toda|cobertura total|atender todos os bairros",
    "maximize coverage|maximum coverage|most customers|maximizar cobertura|maior cobertura|mais clientes|maximo de clientes",
    "trucks|truck|fleet|vehicles|vans|deliveries|vehicle routes|vehicle routing|delivery routes|caminhoes|caminhao|frota|veiculos|roteirizar|rotas|entregas|vrp|cvrp",
    "time windows|time window|delivery slots|appointment windows|delivery window|janelas|janela de entrega|horarios de entrega|vrptw",
    "open routes|no return|without returning|sem retornar|sem voltar|rota aberta",
    "pickup|pick up|collect and deliver|coleta|coletas|retiradas|pegar e entregar",
    "visit as many|travel budget|orienteering|limite de quilometragem|limite de distancia|pontos turisticos",
    "skip stops|missed visits|visit penalty|pular paradas|visitas opcionais|deixar de visitar",
    "longest leg|largest leg|maior trecho|autonomia|bottleneck tour",
    "waiting times|customer waiting|minimum latency|tempo de espera|tempo medio de atendimento",
    "job shop|jobshop|production lines|production line|machine routes|sequence jobs|sequence orders|schedule production|production scheduling|shop floor|linhas de producao|linha de producao|sequenciar|sequenciamento|programacao da producao|ordens de producao|varias maquinas|chao de fabrica|operacoes em maquinas",
    "flow shop|flowshop|same sequence|same order|same stages|mesma ordem|mesma sequencia|mesmas etapas|etapas em serie",
    "tardiness|late orders|late deliveries|delivery deadlines|deadlines|due dates|due date|delivery dates|atrasos|atraso|prazos|prazo|datas de entrega|multa por atraso|pedidos atrasados",
    "changeovers|changeover|setup|setups|color changes|trocas|troca de cor|troca de ferramenta|limpeza|tempo de preparacao|troca de produto",
    "maximum lateness|worst delay|worst lateness|maior atraso|atraso maximo|pior atraso",
    "reservations|bookings|overlapping intervals|reservas|intervalos|horarios sobrepostos",
    "shift|shifts|workforce|staffing|roster|turnos|turno|escala|escalas|plantao|dimensionar equipe|funcionarios",
    "project deadline|crashing|expedite|critical path|caminho critico|acelerar projeto|prazo do projeto|encurtar projeto",
    "lot sizing|order quantities|batch sizes|inventory|holding cost|stock levels|tamanho de lote|lotes|estoque|estoques|reposicao|quanto produzir|quanto comprar",
    "limited capacity|production capacity|capacity limits|weekly capacity|capacidade limitada|capacidade de producao|capacidade semanal|capacidade produtiva|capacidade da fabrica",
    "cutting stock|trim loss|cut bars|cut rolls|cut sheets|cutting patterns|corte|cortar|bobinas|aparas|retalhos|chapas|barras|perdas de corte",
    "product mix|profit margin|production mix|maximize profit|mix de produtos|mix de producao|maximizar lucro|maximizar margem|quais produtos",
    "blend|blending|ingredients|mixture|chemical composition|ore grade|receita de mistura|mistura|misturar|teor|composicao|ingredientes|minerios",
    "perishable|uncertain demand|unsold stock|demanda incerta|pereciveis|perecivel|sobras|produtos frescos",
    "overtime|subcontracting|aggregate planning|s op|sales and operations|horas extras|hora extra|terceirizacao|planejamento agregado|terceirizar|planejamento de producao",
    "maintenance|machine downtime|manutencao|paradas preventivas|parada de maquina",
    "assembly line|cycle time|workstations|linha de montagem|balanceamento de linha|tempo de ciclo|postos de trabalho",
    "suppliers|supplier|vendors|procurement|fornecedores|fornecedor|compras|cotacoes",
    "spanning tree|connect all|fiber network|arvore geradora|conectar todos|fibra otica",
    "maximum flow|max flow|throughput|pipeline|fluxo maximo|vazao maxima|escoamento maximo",
    "minimum cost flow|transportation cost|shipping cost|transshipment|fluxo de custo minimo|transbordo|custo de transporte|custo de frete|transportar|portos|terminais",
    "minimum cut|network bottleneck|corte minimo|gargalo da rede",
    "matching|pairing|form pairs|emparelhamento|formar pares|duplas",
    "vertex cover|monitor every|cobertura de vertices|monitorar conexoes",
    "independent set|conflicting sites|conjunto independente|incompativeis",
    "clique|pairwise compatible|mutuamente compativeis",
    "coloring|channels|frequency assignment|coloracao|frequencias|interferencia|canais",
    "maximum cut|max cut|corte maximo|arestas cruzadas",
    "weight and volume|volume and weight|multiple resources|peso e volume|volume e peso|multidimensional",
    "one per category|one in each|one option|uma opcao|um por categoria|uma por categoria",
    "two bags|multiple knapsacks|duas malas|varias mochilas|dois compartimentos",
    "pair bonus|synergy|synergies|sinergias|sinergia|bonus por par",
    "target weight|subset sum|peso alvo|soma de subconjuntos|peso exato",
    "two groups|balance loads|two sides|particao de numeros|dois grupos|equilibrar cargas|balancear cargas",
    "disjoint|non overlapping bids|bundle bids|bids|conjuntos disjuntos|leilao|lances",
    "crew pairing|exactly once|flight legs|tripulacao|exatamente uma vez|trechos de voo",
    "p median|total distance|average distance|p mediana|distancia total|distancia media",
    "p center|worst distance|farthest|maximum distance|p centro|cliente mais distante|distancia maxima",
    "depot capacity|warehouse capacity|capacitated facility|capacidade do deposito|capacidade dos centros|capacidade de armazenagem",
    "backup coverage|redundant coverage|two stations|cobertura dupla|redundancia|duas bases",
    "nuisance|noise|landfill|noisy|aterro|ruido|distancia minima de residencias",
    "hubs|hub|transfer centers|centros de transferencia|consolidar cargas",
  ];
  const normalize = (s) =>
    " " +
    s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim() +
    " ";
  const examples = [
    "I have 12 production lines, sequence-dependent setup times and orders with different delivery deadlines.",
    "Preciso roteirizar uma frota de caminhões com janelas de entrega e limites de carga.",
    "We cut rolls of paper into several widths and want to minimize trim loss.",
    "Quero definir lotes de produção com estoque, capacidade semanal e horas extras.",
  ];
  const examplesTitle = [
    "Production lines",
    "Delivery fleet",
    "Paper rolls",
    "Inventory planning",
  ];
  const methods = {
    Routing: [10, 9, 1],
    Packing: [1, 15, 11],
    Production: [15, 1, 0],
    Allocation: [1, 12],
    Location: [2, 6],
    Networks: [0, 12],
    Scheduling: [9, 6, 1],
  };
  function rank(s) {
    let input = normalize(s);
    let result = dictionary
      .map((line, i) => {
        let terms = [
          ...new Set([
            ...line.split("|"),
            normalize(names[i]).trim(),
            normalize(englishNames[i]).trim(),
            ...(series[i]?.aliases || "")
              .split(" ")
              .filter((a) => /^[A-Z]{3,}$/.test(a))
              .map((a) => a.toLowerCase()),
          ]),
        ];
        let hits = terms.filter((w) => input.includes(" " + w + " ")),
          score = hits.reduce((n, w) => n + (w.includes(" ") ? 4 : 2), 0);
        if (input === normalize(names[i])) score += 30;
        if (i === 10 && score) score += 7;
        if (i === 17 && score) score += 3;
        if (i === 27 && input.includes(" corte minimo ")) score = 0;
        if (i === 19 && input.includes(" atraso maximo ")) score = 0;
        if (i === 9 && input.includes(" rotas abertas ")) score = 0;
        return { i, hits, score };
      })
      .filter((a) => a.score > 0)
      .sort((a, b) => b.score - a.score);
    return result.slice(0, 4);
  }
  function methodNote(i, k) {
    if(pt) return labs.catalog[i][3];
    const general = [
      "Solve a continuous linear model by pivoting between feasible bases.",
      "Use relaxation bounds to eliminate unpromising integer choices.",
      "Separate high-level commitments from the cost of operating them.",
      "Allow occasional setbacks to escape a local optimum.",
      "Keep a short memory of recent moves to discourage cycles.",
      "Combine good candidates and introduce variation.",
      "Decode priority keys into feasible decisions and share promising candidates.",
      "Evolve key vectors with a bias toward elite parents.",
      "Construct randomized greedy candidates and improve each locally.",
      "Change the size of the search neighborhood when progress stalls.",
      "Remove and rebuild a subset of decisions while preserving the rest.",
      "Generate only the patterns or routes that improve the restricted linear model.",
      "Use valid inequalities and branching to solve a mixed-integer formulation.",
      "Relax shared limits and adjust their resource prices to obtain bounds.",
      "Follow a barrier path for the continuous formulation.",
      "Reuse partial solutions for smaller states of the decision process.",
    ];
    if (families[k] === "Scheduling")
      return (
        {
          6: "Decode priority keys into a feasible machine schedule while enforcing precedence.",
          10: "Unschedule a subset of jobs and reinsert them around the fixed operations.",
          12: "Use binary order decisions and constraints that prevent machine overlaps.",
        }[i] || general[i]
      );
    return general[i];
  }
  function show() {
    main.innerHTML = `<section class="hero fhero"><div class=wrap><h1>Problem Finder</h1><p>Describe the decision you need to make. Find the models and algorithms behind it.</p></div></section>
<div class="wrap finder"><section><form id=findform class=panel><label for=brief><h2>What are you trying to optimize?</h2></label><p>Include what you can change, what limits you and how you measure success.</p><textarea required maxlength=1800 id=brief rows=5 placeholder="We need to schedule orders across six machines, reduce changeovers and meet due dates…"></textarea><div class=flex><button class="btn on">Find models</button><button type=reset class=textlink>Clear</button></div><p class=muted>English or Portuguese · Keyword matching runs on this device.</p></form><div id=matches aria-live=polite></div></section><aside><h3>Try an example</h3>${examples.map((t, i) => `<button type=button class=try data-i="${i}"><strong>${examplesTitle[i]}</strong><span>${t}</span></button>`).join("")}<a class=textlink href="/">Browse all 59 problems</a></aside></div>`;
    let field = $("#brief"),
      box = $("#matches");
    function find() {
      let a = rank(field.value);
      if (!a.length) {
        box.innerHTML =
          "<h3>What decision can you change?</h3><p>Try naming an action such as opening depots, assigning shifts or cutting stock. Choose an example to see how matching works.</p>";
        return;
      }
      let mainId = a[0].i,
        algos = labs.catalog
          .map((v, i) => (v[9].includes(mainId) ? i : -1))
          .filter((i) => i >= 0);
      let picks = algos.length
        ? algos
            .sort((a, b) => {
              let order = [
                15, 0, 11, 12, 2, 6, 10, 9, 1, 14, 13, 7, 8, 4, 3, 5,
              ];
              return order.indexOf(a) - order.indexOf(b);
            })
            .slice(0, 3)
        : methods[families[mainId]];
      let note = a.some((v) => v.i === 17)
        ? "Can each operation run on more than one eligible machine? If so, consider flexible job shop scheduling. The Job Shop example uses fixed machine routes."
        : a.some((v) => v.i === 10)
          ? "Confirm whether delivery windows are strict or whether lateness can be priced as a penalty."
          : a.some((v) => v.i === 27)
            ? "Check whether offcuts can be reused and whether the blade consumes material. The example assumes negligible saw width."
            : "Check the units, time horizon and hard limits before using the sample formulation.";
      if(pt)note="Confira as unidades, o horizonte de planejamento e os limites obrigatórios antes de adaptar a formulação.";
      box.innerHTML = `<h2>Suggested models</h2><p>These examples match parts of your description. Combine their constraints where needed.</p>${a.map(({ i, hits }, j) => `<article class="match" ${theme(i)}><div class=tag>${j ? "Related decision" : "Closest match"} · ${families[i]}</div><h3><a class=textlink href="${routeURL(ids[i])}">${names[i]}</a></h3><p>${copy[i][0]}</p><span class=muted>Matched terms · ${hits.join(", ")}</span></article>`).join("")}<p class=fcheck>${note}</p><h3>Methods to explore</h3><p>${pt ? "Métodos relacionados a " + names[mainId] + "." : algos.length ? "Starting points for " + names[mainId] + ". The walkthroughs use small teaching examples." : "Related examples for the " + families[mainId].toLowerCase() + " family"}</p>${picks.map((i) => `<p><a class=textlink href="/algorithms/${labs.catalog[i][1]}/">${labs.catalog[i][0]}</a> · ${methodNote(i, mainId)}</p>`).join("")}`;
    }
    $("#findform").onsubmit = (e) => {
      e.preventDefault();
      find();
      localize(box);
      box.scrollIntoView({ block: "start" });
    };
    $("#findform").onreset = () => (box.innerHTML = "");
    field.oninput = () => (box.innerHTML = "");
    document.querySelectorAll(".try").forEach(
      (b) =>
        (b.onclick = () => {
          field.value = examples[b.dataset.i];
          find();
          localize(box);
      box.scrollIntoView({ block: "start" });
        }),
    );
  }
  return { show, rank, examples };
})();
