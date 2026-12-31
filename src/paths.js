// Each lesson links to a real model or lab. Keep IDs stable across languages.
const pt =
  typeof document !== "undefined" && document.documentElement.lang === "pt-BR";
const lang = (en, br) => (pt ? br : en);
const tracks = [
  [
    "foundations",
    lang("Modeling fundamentals", "Fundamentos de modelagem"),
    lang(
      "Turn a decision into variables, an objective and constraints.",
      "Transforme uma decisão em variáveis, objetivo e restrições.",
    ),
    [
      [
        "knapsack",
        lang(
          "Raise the limit by 1 kg. Must the best value increase?",
          "Aumente o limite em 1 kg. O valor ótimo precisa subir?",
        ),
        lang(
          "No. The old selection stays feasible. A better combination may still be too heavy.",
          "Não. A seleção anterior continua viável. Uma combinação melhor ainda pode ser pesada demais.",
        ),
      ],
      [
        "assignment",
        lang(
          "Why impose both row and column sums?",
          "Por que impor somas nas linhas e nas colunas?",
        ),
        lang(
          "Each technician needs one task and every task needs one technician. A single set of sums can leave tasks uncovered.",
          "Cada técnico recebe uma tarefa e cada tarefa exige um técnico. Só um dos conjuntos de somas pode deixar tarefas sem atendimento.",
        ),
      ],
      [
        "product-mix",
        lang(
          "Increase labor hours. What else can restrict output?",
          "Aumente as horas de trabalho. O que mais limita a produção?",
        ),
        lang(
          "Machine time and sales limits can bind. Whole batches may also leave unused hours.",
          "O tempo de máquina e os limites de venda podem restringir a produção. Lotes inteiros também podem deixar horas ociosas.",
        ),
      ],
      [
        "algorithms/simplex",
        lang(
          "Advance one pivot. Why can the solution have fractional quantities?",
          "Avance um pivô. Por que a solução pode ter quantidades fracionárias?",
        ),
        lang(
          "The lab allows divisible batches. The product mix model requires whole batches, so rounding can violate capacity.",
          "O laboratório admite lotes divisíveis. O modelo de mix exige lotes inteiros e arredondar pode violar a capacidade.",
        ),
      ],
      [
        "algorithms/branch-and-bound",
        lang(
          "Find a pruned branch. When is the upper bound enough to stop?",
          "Encontre um ramo podado. Quando o limite superior permite parar?",
        ),
        lang(
          "Once its bound cannot exceed the best feasible value, the branch cannot improve the answer.",
          "Quando o limite não supera o melhor valor viável, o ramo não consegue melhorar a resposta.",
        ),
      ],
    ],
  ],
  [
    "production",
    lang("Production planning", "Planejamento da produção"),
    lang(
      "Choose lot sizes, allocate machines and evaluate delivery delays.",
      "Dimensione lotes, distribua tarefas e avalie atrasos nas entregas.",
    ),
    [
      [
        "lot-sizing",
        lang(
          "Raise the setup cost. Why produce before demand?",
          "Aumente o custo de preparação. Por que antecipar a produção?",
        ),
        lang(
          "One larger lot can avoid a setup if the savings exceed the extra holding cost.",
          "Um lote maior pode evitar uma preparação quando a economia supera o custo extra de estoque.",
        ),
      ],
      [
        "capacitated-lot-sizing",
        lang(
          "Reduce weekly capacity. Why might an earlier week need stock?",
          "Reduza a capacidade semanal. Por que acumular estoque antes de um pico?",
        ),
        lang(
          "Demand above that week’s capacity must come from earlier production.",
          "A parcela da demanda que excede a capacidade da semana precisa vir de produção anterior.",
        ),
      ],
      [
        "parallel-machines",
        lang(
          "Compare the two loads. Which determines the finish time?",
          "Compare as duas cargas. Qual determina o fim da produção?",
        ),
        lang(
          "The larger load determines the makespan. The sum of processing times stays fixed for the same jobs.",
          "A maior carga determina o tempo total até a conclusão. Para as mesmas tarefas, a soma das durações é fixa.",
        ),
      ],
      [
        "sequence-dependent-setups",
        lang(
          "Change cleaning time from B to C. What about C to B?",
          "Mude a limpeza de B para C. E de C para B?",
        ),
        lang(
          "The transition has a direction. Only sequences with B immediately before C pay the changed cost.",
          "A transição tem direção. Só sequências com B imediatamente antes de C pagam o custo alterado.",
        ),
      ],
      [
        "total-weighted-tardiness",
        lang(
          "Increase C’s priority. Does C have to go first?",
          "Aumente a prioridade de C. C precisa vir primeiro?",
        ),
        lang(
          "Only hours past the due date incur a penalty. C may still finish on time after another job.",
          "Só as horas após o prazo geram multa. C ainda pode terminar no prazo depois de outra tarefa.",
        ),
      ],
    ],
  ],
  [
    "logistics",
    lang("Networks and logistics", "Redes e logística"),
    lang(
      "Follow a shipment from a single path to a fleet with time windows.",
      "Passe de um trajeto simples a uma frota com janelas de entrega.",
    ),
    [
      [
        "shortest-path",
        lang(
          "Raise the direct road cost. Why might a longer path win?",
          "Aumente o custo da via direta. Por que usar mais trechos?",
        ),
        lang(
          "The objective adds costs. Several cheap arcs can beat one expensive arc.",
          "O objetivo soma custos. Vários arcos baratos podem custar menos que um arco caro.",
        ),
      ],
      [
        "tsp",
        lang(
          "Why can two edges per stop still be insufficient?",
          "Por que duas arestas por parada podem ser insuficientes?",
        ),
        lang(
          "Separate cycles also satisfy degree two. Subtour constraints connect the whole tour.",
          "Ciclos separados também têm grau dois. Restrições de eliminação de subciclos mantêm uma única rota.",
        ),
      ],
      [
        "capacitated-vehicle-routing",
        lang(
          "Lower truck capacity. Can the best distance fall?",
          "Reduza a capacidade do caminhão. A distância ótima pode cair?",
        ),
        lang(
          "No. Every route feasible at the lower capacity was already available before.",
          "Não. Toda rota viável com a capacidade menor já estava disponível antes.",
        ),
      ],
      [
        "vehicle-routing-with-time-windows",
        lang(
          "Set the earliest available deadline for C. What fails?",
          "Escolha o menor prazo disponível para C. O que falha?",
        ),
        lang(
          "If no vehicle reaches C in time even directly, more vehicles alone cannot help.",
          "Se nem o trajeto direto chega a C a tempo, aumentar a frota por si só não resolve.",
        ),
      ],
      [
        "algorithms/tabu-search",
        lang(
          "Compare the current tour with the best one. Why keep both?",
          "Compare a rota atual com a melhor. Por que guardar as duas?",
        ),
        lang(
          "A temporary detour can escape a local optimum. The best route records the strongest solution found.",
          "Uma piora temporária pode ajudar a sair de um ótimo local. A melhor rota preserva o resultado já alcançado.",
        ),
      ],
    ],
  ],
  [
    "location",
    lang("Facility location", "Localização de instalações"),
    lang(
      "Compare cost, reach and fairness when opening a network of sites.",
      "Compare custo, alcance e equidade ao abrir uma rede de instalações.",
    ),
    [
      [
        "set-cover",
        lang(
          "Reduce the radius until coverage fails. Why?",
          "Reduza o raio até a cobertura falhar. Por quê?",
        ),
        lang(
          "A customer with no nearby candidate cannot be served even with all stations open.",
          "Um cliente sem local candidato no raio fica sem atendimento mesmo com todas as bases abertas.",
        ),
      ],
      [
        "maximum-coverage",
        lang(
          "Why can two stations cover fewer than twice as many people as one?",
          "Por que duas bases podem cobrir menos que o dobro de uma?",
        ),
        lang(
          "Coverage overlaps. A customer reached twice contributes only once.",
          "As áreas se sobrepõem. Um cliente alcançado duas vezes conta só uma vez.",
        ),
      ],
      [
        "p-median",
        lang(
          "Open two depots and record the total distance. Whose trip might remain long?",
          "Abra dois depósitos e anote a distância total. Quem pode ficar longe?",
        ),
        lang(
          "A remote customer may travel farther if many nearby customers save a little each.",
          "Um cliente isolado pode percorrer mais se muitos outros economizarem um pouco cada um.",
        ),
      ],
      [
        "p-center",
        lang(
          "Keep two sites. What changes in the objective?",
          "Mantenha duas unidades. O que muda no objetivo?",
        ),
        lang(
          "The longest individual trip determines the objective. The total distance may rise.",
          "O maior trajeto individual determina o objetivo. A soma das distâncias pode aumentar.",
        ),
      ],
      [
        "backup-coverage",
        lang(
          "What does a second nearby station add?",
          "O que uma segunda base próxima acrescenta?",
        ),
        lang(
          "A second option protects service if one site fails. Count customers with at least two sites in range.",
          "Uma alternativa mantém o atendimento se uma base falhar. Conte os clientes com pelo menos duas bases no raio.",
        ),
      ],
    ],
  ],
];
const pathRoot = "learning-paths";
function pathProgress(track) {
  try {
    const done = JSON.parse(
      localStorage.getItem("atlas-path-" + track[0]) || "[]",
    );
    return new Set(
      track[3]
        .map((s) => s[0])
        .filter((id) => Array.isArray(done) && done.includes(id)),
    );
  } catch {
    return new Set();
  }
}
function lessonName(id) {
  if(id===linearLab.key)return linearLab.title;
  return id.startsWith("algorithms/")
    ? labs.catalog.find((a) => a[1] === id.split("/")[1])[0]
    : names[slotFor(id)];
}
function progressLabel(track, done) {
  return (
    '<div class="progress-line"><progress max="' +
    track[3].length +
    '" value="' +
    done.size +
    '"></progress><span>' +
    done.size +
    " / " +
    track[3].length +
    " " +
    lang("completed", "concluídas") +
    "</span></div>"
  );
}
function pathsPage() {
  const track = tracks.find((t) => pathRoot + "/" + t[0] === page);
  const heading = lang("Learning paths", "Trilhas de aprendizagem");
  if (!track) {
    main.innerHTML = `<section class="hero"><div class="wrap"><h1>${heading}</h1><p>${lang("Choose a goal. Try each model, then check your reasoning. Progress stays in this browser.", "Escolha um objetivo, experimente cada modelo e confira seu raciocínio. O progresso fica neste navegador.")}</p></div></section><div class="wrap course-intro"><a class="btn on" href="${routeURL(linearLab.key)}">${linearLab.title} →</a></div><div class="wrap path-grid">${tracks
      .map((t, i) => {
        const done = pathProgress(t);
        return `<a class="path-card" style="--wash:var(--${["dew", "shell", "mist"][i%3]})" href="${routeURL(pathRoot + "/" + t[0])}"><small>${courseTag(i)}</small><h2>${t[1]}</h2><p>${t[2]}</p>${progressLabel(t, done)}<strong>${done.size === t[3].length ? lang("Review", "Revisar") : done.size ? lang("Continue", "Continuar") : lang("Start", "Começar")} →</strong></a>`;
      })
      .join("")}</div>`;
    return;
  }
  const done = pathProgress(track);
  main.innerHTML = `<div class="wrap page syllabus"><a class=textlink href="${routeURL(pathRoot)}">← ${heading}</a><h1>${track[1]}</h1><p class=lead>${track[2]}</p><div class=course-req><strong>${lang("Prerequisites","Pré-requisitos")}</strong> · ${courseInfo[track[0]][0]}</div><div id=progress aria-live=polite></div><ol>${track[3].map(([id, q, a], j) => `<li><h2><a href="${routeURL(id)}?path=${track[0]}">${lessonName(id)} ↗</a></h2><p>${q}</p><details><summary>${lang("Check your reasoning", "Conferir raciocínio")}</summary><p>${a}</p></details><label><input type=checkbox data-step="${j}" ${done.has(id) ? "checked" : ""}> ${lang("Completed", "Concluída")}</label></li>`).join("")}</ol><section id=course-test></section></div>`;
  courseTest(track);
  function refresh() {
    const next = track[3].find((s) => !done.has(s[0]));
    $("#progress").innerHTML =
      progressLabel(track, done) +
      (next
        ? `<a class="btn on" href="${routeURL(next[0])}?path=${track[0]}">${lang("Next", "Próxima")} · ${lessonName(next[0])} →</a>`
        : lang("Path complete!", "Trilha concluída!"));
  }
  refresh();
  document.querySelectorAll("[data-step]").forEach(
    (box) =>
      (box.onchange = () => {
        const id = track[3][+box.dataset.step][0];
        if (box.checked) done.add(id);
        else done.delete(id);
        refresh();
        try {
          localStorage.setItem(
            "atlas-path-" + track[0],
            JSON.stringify([...done]),
          );
        } catch {
          $("#progress").append(
            lang(
              " Storage unavailable. Progress lasts for this page only.",
              " Armazenamento indisponível. O progresso só vale nesta página.",
            ),
          );
        }
      }),
  );
}
function lessonBar(key) {
  const track = tracks.find(
    (t) => t[0] === new URLSearchParams(location.search).get("path"),
  );
  const step = track?.[3].find((s) => s[0] === key);
  if (!step) return;
  const done = pathProgress(track);
  main.insertAdjacentHTML(
    "afterbegin",
    `<aside class="wrap lesson-bar"><a class=textlink href="${routeURL(pathRoot + "/" + track[0])}">← ${track[1]}</a>
  <p>${step[1]}</p><details><summary>${lang("Check your reasoning", "Conferir raciocínio")}</summary><p>${step[2]}</p></details>
  <div class=flex><label><input type=checkbox id=complete-lesson ${done.has(key) ? "checked" : ""}> ${lang("Completed", "Concluída")}</label><span id=next-lesson aria-live=polite></span></div></aside>`,
  );
  const box = $("#complete-lesson"),
    target = $("#next-lesson");
  function displayNext() {
    target.replaceChildren();
    if (!done.has(key)) return;
    const next = track[3].find(([id]) => !done.has(id));
    target.innerHTML = next
      ? `<a class=textlink href="${routeURL(next[0])}?path=${track[0]}">${lang("Next", "Próxima")} · ${lessonName(next[0])} →</a>`
      : lang("Path complete!", "Trilha concluída!");
  }
  box.onchange = () => {
    const latest = pathProgress(track);
    if (box.checked) latest.add(key);
    else latest.delete(key);
    try {
      localStorage.setItem(
        "atlas-path-" + track[0],
        JSON.stringify([...latest]),
      );
      done.clear();
      latest.forEach((id) => done.add(id));
      displayNext();
    } catch {
      box.checked = done.has(key);
      target.textContent = lang(
        "Progress could not be saved.",
        "Não foi possível salvar o progresso.",
      );
    }
  };
  displayNext();
}
