// Two continuous variables. The bounded teaching family has a feasible slack basis.
const linearLab = (() => {
  const key = "linear-programming",
    title = lang("Linear programming lab", "Laboratório de programação linear");
  const defaults = [3, 2, 8, 10, 6],
    limits = [
      [1, 8],
      [1, 8],
      [2, 14],
      [2, 14],
      [1, 12],
    ];
  const matrix = [
    [2, 1],
    [1, 2],
    [1, 0],
  ];
  const symbols = ["x", "y", "s₁", "s₂", "s₃"];
  const eps = 1e-8;
  const dot = ([a, b], [x, y]) => a * x + b * y;
  const fmt = (n) =>
    Number.isFinite(n)
      ? Number(n.toFixed(3))
          .toString()
          .replace(".", pt ? "," : ".")
      : "∞";
  const pair = (v) => "(" + v.map(fmt).join(pt ? " | " : ", ") + ")";
  function intersection([a, b, c], [d, e, f]) {
    const det = a * e - b * d;
    return det ? [(c * e - b * f) / det, (a * f - c * d) / det] : null;
  }
  function corners(rows) {
    const lines = [...rows, [-1, 0, 0], [0, -1, 0]],
      points = [];
    for (const [i, line] of lines.entries())
      for (const other of lines.slice(i + 1)) {
        const v = intersection(line, other);
        if (
          v &&
          lines.every((r) => dot(r, v) <= r[2] + eps) &&
          !points.some((p) => Math.hypot(p[0] - v[0], p[1] - v[1]) < eps)
        )
          points.push(v);
      }
    const mean = [0, 1].map(
      (i) => points.reduce((s, p) => s + p[i], 0) / points.length,
    );
    return points.sort(
      (a, b) =>
        Math.atan2(a[1] - mean[1], a[0] - mean[0]) -
        Math.atan2(b[1] - mean[1], b[0] - mean[0]),
    );
  }
  function simplex([c, d, ...b]) {
    let table = matrix.map(([a, h], i) => [
      a,
      h,
      +!i,
      +(i === 1),
      +(i === 2),
      b[i],
    ]);
    table.push([-c, -d, 0, 0, 0, 0]);
    const basis = [2, 3, 4],
      frames = [];
    for (;;) {
      const enter = table[3].slice(0, 5).findIndex((v) => v < -eps);
      const ratios = basis.map((_, i) =>
        table[i][enter] > eps ? table[i][5] / table[i][enter] : Infinity,
      );
      const leave =
        enter < 0
          ? -1
          : ratios.reduce(
              (k, r, i) =>
                r < ratios[k] - eps ||
                (Math.abs(r - ratios[k]) < eps && basis[i] < basis[k])
                  ? i
                  : k,
              0,
            );
      const point = [0, 1].map((j) => table[basis.indexOf(j)]?.[5] ?? 0);
      frames.push({ table, basis: [...basis], enter, leave, ratios, point });
      if (enter < 0) break;
      const pivot = table[leave].map((x) => x / table[leave][enter]);
      table = table.map((r, i) =>
        i === leave ? pivot : r.map((x, j) => x - r[enter] * pivot[j]),
      );
      basis[leave] = enter;
    }
    const final = frames.at(-1).table;
    const sensitivity = b.map((v, i) => {
      let low = -Infinity,
        high = Infinity;
      for (const row of final.slice(0, 3)) {
        const slope = row[i + 2];
        if (slope > eps) low = Math.max(low, v - row[5] / slope);
        if (slope < -eps) high = Math.min(high, v - row[5] / slope);
      }
      return { price: final[3][i + 2], low, high };
    });
    return { frames, sensitivity };
  }
  function solve(values, mode = "model") {
    const c = values.slice(0, 2);
    if (mode === "empty")
      return {
        status: "empty",
        rows: [
          [1, 0, 2],
          [-1, 0, -4],
        ],
        c,
      };
    if (mode === "open") return { status: "open", rows: [[1, 0, 4]], c };
    const rows = matrix.map((r, i) => [...r, values[i + 2]]);
    const points = corners(rows),
      value = Math.max(...points.map((p) => dot(c, p)));
    const best = points.filter((p) => Math.abs(dot(c, p) - value) < eps);
    return {
      status: best.length > 1 ? "multiple" : "unique",
      c,
      rows,
      points,
      value,
      best,
      ...simplex(values),
    };
  }
  function graph(model, frame) {
    const { rows, c, status, best = [] } = model;
    const size = 16,
      X = (x) => 42 + 22 * x,
      Y = (y) => 382 - 22 * y;
    const polygon = (pts, fill) =>
      '<polygon points="' +
      pts.map(([x, y]) => X(x) + "," + Y(y)).join(" ") +
      '" fill="' +
      fill +
      '"/>';
    const colors = ["#195957", "#99441f", "#4b6092"];
    function line([a, b, h], color, width = 2, extra = "") {
      const ends = b
        ? [
            [0, h / b],
            [size, (h - a * size) / b],
          ]
        : [
            [h / a, 0],
            [h / a, size],
          ];
      return (
        '<line x1="' +
        X(ends[0][0]) +
        '" y1="' +
        Y(ends[0][1]) +
        '" x2="' +
        X(ends[1][0]) +
        '" y2="' +
        Y(ends[1][1]) +
        '" stroke="' +
        color +
        '" stroke-width="' +
        width +
        '" ' +
        extra +
        "/>"
      );
    }
    let s =
      '<defs><clipPath id="lp-box"><rect x="42" y="30" width="352" height="352"/></clipPath></defs>';
    for (let i = 0; i <= 16; i += 2)
      s +=
        '<path d="M42 ' +
        Y(i) +
        "h352 M" +
        X(i) +
        ' 30v352" stroke="#d5ddd7"/><text x="' +
        X(i) +
        '" y="401" text-anchor="middle">' +
        i +
        '</text><text x="34" y="' +
        (Y(i) + 5) +
        '" text-anchor="end">' +
        i +
        "</text>";
    s +=
      '<text x="410" y="387">x</text><text x="38" y="18">y</text><g clip-path="url(#lp-box)">';
    if (status === "empty")
      s +=
        polygon(
          [
            [0, 0],
            [2, 0],
            [2, 16],
            [0, 16],
          ],
          "#b6dad7",
        ) +
        polygon(
          [
            [4, 0],
            [16, 0],
            [16, 16],
            [4, 16],
          ],
          "#f8dec9",
        );
    else if (status === "open")
      s +=
        polygon(
          [
            [0, 0],
            [4, 0],
            [4, 16],
            [0, 16],
          ],
          "#bedfd1",
        ) +
        '<path stroke="#152f2b" stroke-width="3" fill="none" d="M86 330V50m-9 10 9-10 9 10"/>';
    else s += polygon(model.points, "#afdbca");
    rows.forEach((r, i) => (s += line(r, colors[i], 2.6)));
    if (best.length) {
      s += line([...c, model.value], "#232a2b", 2, 'stroke-dasharray="6 5"');
      if (best.length > 1)
        s +=
          '<path stroke="#cb671e" stroke-width="7" d="M' +
          X(best[0][0]) +
          " " +
          Y(best[0][1]) +
          "L" +
          X(best[1][0]) +
          " " +
          Y(best[1][1]) +
          '"/>';
    }
    if (model.frames)
      rows.forEach(
        (r, i) =>
          (s += line(
            r,
            "transparent",
            18,
            'class="lp-drag" data-row="' + i + '"',
          )),
      );
    s += "</g>";
    for (const [x, y] of best)
      s +=
        '<circle cx="' +
        X(x) +
        '" cy="' +
        Y(y) +
        '" r="6" fill="#99441f" stroke="white" stroke-width="2"/>';
    if (frame)
      s +=
        '<circle cx="' +
        X(frame.point[0]) +
        '" cy="' +
        Y(frame.point[1]) +
        '" r="9" fill="none" stroke="#112e27" stroke-width="3"/>';
    return s;
  }
  const phrases = {
    unique: lang("Unique optimum", "Ótimo único"),
    multiple: lang("Multiple optima", "Múltiplos ótimos"),
    empty: lang("Infeasible", "Inviável"),
    open: lang("Unbounded", "Ilimitado"),
  };
  const label = [
    lang("Margin on x", "Margem de x"),
    lang("Margin on y", "Margem de y"),
    "2x + y ≤",
    "x + 2y ≤",
    "x ≤",
  ];
  function view() {
    let values = defaults.slice(),
      mode = "model",
      frame = 0,
      model,
      drag = null;
    main.innerHTML = `<div class="wrap page lp"><a class=textlink href="${routeURL("learning-paths/linear")}">← ${lang("Linear programming course", "Trilha de programação linear")}</a>
  <h1>${title}</h1><p class=lead>${lang("Choose quantities of two products to maximize margin. Move a constraint and watch the best production plan change.", "Escolha as quantidades de dois produtos para maximizar a margem. Mova uma restrição e acompanhe a mudança no plano ótimo.")}</p>
  <div class="lp-cases">${[
    ["model", lang("Product mix", "Mix de produção")],
    ["tie", phrases.multiple],
    ["empty", phrases.empty],
    ["open", phrases.open],
  ]
    .map(
      ([id, t]) =>
        '<button class=btn data-case="' + id + '">' + t + "</button>",
    )
    .join("")}</div>
  <section class="lp-board">
  <div class=lp-edit><h2 id=lp-objective></h2><p>x, y ≥ 0 · ${lang("continuous", "contínuas")}</p>
  <div id=lp-controls>${label.map((t, i) => `<label><span>${t} <output for="lp${i}"></output></span><input id="lp${i}" type=range min="${limits[i][0]}" max="${limits[i][1]}" aria-label="${t}"></label>`).join("")}</div>
  <div id=lp-proof></div><button class=textlink id=lp-reset>${lang("Reset example", "Restaurar exemplo")} ↺</button></div>
  <div><svg id=lp-plot viewBox="0 0 430 412" role=img aria-label="${lang("Graphical solution", "Solução gráfica")}"></svg>
  <p class=muted id=lp-caption></p></div></section>
  <div id=lp-solution aria-live=polite></div>
  <section id=lp-method><h2>${lang("Simplex, pivot by pivot", "Simplex, pivô a pivô")}</h2>
  <div class=flex><button class=btn id=lp-back>← ${lang("Back", "Voltar")}</button><strong id=lp-step></strong><button class=btn id=lp-next>${lang("Next", "Avançar")} →</button></div>
  <div id=lp-table></div><p id=lp-note></p><div id=lp-dual></div></section></div>`;
    const inputs = Array.from(main.querySelectorAll("#lp-controls input")),
      svg = $("#lp-plot");
    function drawStep() {
      const f = model.frames[frame],
        { basis, leave, enter, table, ratios } = f;
      svg.innerHTML = graph(model, f);
      $("#lp-back").disabled = !frame;
      $("#lp-next").disabled = enter < 0;
      $("#lp-step").textContent =
        frame + 1 + " / " + model.frames.length + " · z = " + fmt(table[3][5]);
      const rows = table
        .map(
          (r, i) =>
            "<tr><th scope=row>" +
            (i === 3 ? "z" : symbols[basis[i]]) +
            "</th>" +
            r
              .map(
                (v, j) =>
                  "<td" +
                  (i === leave && j === enter
                    ? ' class="lp-pivot"'
                    : j === enter
                      ? ' class="lp-col"'
                      : "") +
                  ">" +
                  fmt(v) +
                  "</td>",
              )
              .join("") +
            "<td>" +
            (i === 3 || !Number.isFinite(ratios[i]) ? "—" : fmt(ratios[i])) +
            "</td></tr>",
        )
        .join("");
      $("#lp-table").innerHTML = grid(
        [lang("Basis", "Base"), ...symbols, "b", lang("Ratio", "Razão")],
        rows,
      );
      $("#lp-note").textContent =
        pair(f.point) +
        " · " +
        (enter < 0
          ? lang(
              "The objective row has no negative coefficient. This basis is optimal.",
              "A linha do objetivo não tem coeficientes negativos. Esta base é ótima.",
            )
          : lang("Enter ", "Entra ") +
            symbols[enter] +
            lang(
              " (first negative column). Leave ",
              " (primeira coluna negativa). Sai ",
            ) +
            symbols[basis[leave]] +
            lang(
              " by the minimum ratio over positive entries. Divide the pivot row by ",
              " pela menor razão entre as linhas com entrada positiva. Divida a linha do pivô por ",
            ) +
            fmt(table[leave][enter]) +
            lang(
              " and eliminate the other entries in this column.",
              " e zere as demais entradas da coluna.",
            ));
    }
    function grid(head, rows) {
      return (
        "<div class=lp-scroll><table><thead><tr>" +
        head.map((h) => "<th scope=col>" + h + "</th>").join("") +
        "</tr></thead><tbody>" +
        rows +
        "</tbody></table></div>"
      );
    }
    function update() {
      frame = 0;
      model = solve(values, mode);
      const { status, c, best, value, sensitivity } = model;
      const normal = !!model.frames;
      $("#lp-method").hidden = $("#lp-controls").hidden = !normal;
      $("#lp-objective").textContent = "max z = " + c[0] + "x + " + c[1] + "y";
      inputs.forEach((input, i) => {
        input.value = values[i];
        input.previousElementSibling.querySelector("output").textContent =
          values[i];
      });
      main
        .querySelectorAll("[data-case]")
        .forEach((b) =>
          b.setAttribute("aria-pressed", String(b.dataset.case === mode)),
        );
      $("#lp-proof").textContent = normal
        ? ""
        : status === "empty"
          ? lang(
              "x ≤ 2 and x ≥ 4. No point lies in both shaded regions.",
              "x ≤ 2 e x ≥ 4. Nenhum ponto pertence às duas regiões coloridas.",
            )
          : lang(
              "x ≤ 4. Set x = 4 and increase y freely. Margin grows without limit.",
              "x ≤ 4. Fixe x = 4 e aumente y livremente. A margem cresce sem limite.",
            );
      $("#lp-caption").textContent = normal
        ? lang(
            "Drag a line or use the sliders. Green shows feasible plans. The dashed line marks optimal margin, orange marks optima and the ring follows the current basis.",
            "Arraste uma reta ou use os controles. A área verde mostra planos viáveis. A reta tracejada indica a margem ótima, o laranja marca os ótimos e o anel acompanha a base atual.",
          )
        : lang(
            "The plot shows a finite window of the first quadrant.",
            "O gráfico mostra um recorte do primeiro quadrante.",
          );
      $("#lp-solution").textContent =
        phrases[status] +
        (normal
          ? " · z* = " +
            fmt(value) +
            " · " +
            best.map(pair).join(lang(" to ", " até "))
          : "");
      if (!normal) {
        svg.innerHTML = graph(model);
        return;
      }
      drawStep();
      const prices = sensitivity.map((r) => r.price);
      $("#lp-dual").innerHTML =
        `<h2>${lang("Duality and sensitivity", "Dualidade e sensibilidade")}</h2>
   <p>${lang("At the optimum, value each resource by its shadow price. The least dual cost equals the highest primal margin.", "No ótimo, atribua a cada recurso seu preço-sombra. O menor custo dual é igual à maior margem primal.")}</p>
   <div class=lp-formula>min w = ${values[2]}u₁ + ${values[3]}u₂ + ${values[4]}u₃<br>2u₁ + u₂ + u₃ ≥ ${c[0]} · u₁ + 2u₂ ≥ ${c[1]} · u ≥ 0<br>u* = ${pair(prices)} · w* = ${fmt(value)}</div>
   ${grid([lang("Resource", "Recurso"), lang("Slack", "Folga"), lang("Shadow price", "Preço-sombra"), lang("Capacity range", "Faixa de capacidade")], sensitivity.map(({ price, low, high }, i) => "<tr><th scope=row>" + label[i + 2] + " " + values[i + 2] + "</th><td>" + fmt(values[i + 2] - dot(matrix[i], model.frames.at(-1).point)) + "</td><td>" + fmt(price) + "</td><td>[" + fmt(low) + " … " + fmt(high) + (Number.isFinite(high) ? "]" : ")") + "</td></tr>").join(""))}
   <p>${lang("Vary one capacity at a time inside its range. Change in margin = shadow price × change in capacity. At a boundary another basis may take over. Values are rounded to three decimals.", "Mude uma capacidade por vez dentro da faixa indicada. Variação da margem = preço-sombra × variação da capacidade. No limite, outra base pode assumir. Valores arredondados a três casas decimais.")}</p>`;
    }
    function reset(caseId) {
      mode = caseId;
      values = defaults.slice();
      if (mode === "tie") values[0] = 4;
      update();
    }
    main
      .querySelectorAll("[data-case]")
      .forEach((b) => (b.onclick = () => reset(b.dataset.case)));
    $("#lp-reset").onclick = () => reset("model");
    $("#lp-back").onclick = () => {
      if (frame) {
        frame--;
        drawStep();
      }
    };
    $("#lp-next").onclick = () => {
      if (frame + 1 < model.frames.length) {
        frame++;
        drawStep();
      }
    };
    function change(i, v) {
      if (values[i] !== v) {
        values[i] = v;
        mode = "model";
        update();
      }
    }
    inputs.forEach(
      (input, i) => (input.oninput = () => change(i, +input.value)),
    );
    svg.onpointerdown = (e) => {
      const index = e.target.dataset.row;
      if (index === undefined) return;
      drag = { index: +index, id: e.pointerId };
      svg.setPointerCapture(e.pointerId);
    };
    svg.onpointermove = (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(
          svg.getScreenCTM().inverse(),
        ),
        i = drag.index + 2;
      change(
        i,
        Math.max(
          limits[i][0],
          Math.min(
            limits[i][1],
            Math.round(dot(matrix[i - 2], [(p.x - 42) / 22, (382 - p.y) / 22])),
          ),
        ),
      );
    };
    svg.onlostpointercapture =
      svg.onpointercancel =
      svg.onpointerup =
        () => {
          drag = null;
        };
    reset("model");
  }
  return { key, title, view, solve, defaults };
})();
