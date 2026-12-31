const graphTypes = [
  [
    "minimum-spanning-tree",
    "Minimum Spanning Tree",
    ["Cost of B–E", 1, 13, 5],
    "cost units",
    "Connect every site using the cheapest tree of links.",
    "A utility lays fiber between six substations. Connecting every substation requires five links without cycles. An expensive crossing can make a longer detour cheaper.",
    "Each plan p is a connected set of five edges with costs cₑ.",
    planEq("@sum_{e@in p}c_e"),
    "shortest-path",
    "A tree connects all sites. A shortest path focuses on two.",
    "MST",
  ],
  [
    "maximum-flow",
    "Maximum Flow",
    ["Capacity A–B", 1, 8, 4],
    "units shipped",
    "Push the largest possible volume from A to F.",
    "A terminal sends loads through two corridors with a transfer link between them. Each road is one-way and intermediate nodes cannot store cargo.",
    "Each plan p conserves integer flow at B, C, D and E within arc capacities. f is the volume on each arc.",
    planEq("f_{AB}+f_{AC}", true),
    "shortest-path",
    "A flow can split over multiple paths when a single road is full.",
    "max flow",
  ],
  [
    "minimum-cost-flow",
    "Minimum-Cost Flow",
    ["Required volume", 1, 8, 6],
    "shipping cost",
    "Send a fixed volume along the cheapest available paths.",
    "A shipper must route a given quantity from A to F. Low-cost corridors fill up first. The model accounts for capacity and cost on every arc.",
    "Each plan p conserves flow, respects capacities and delivers the required volume. Arc a costs cₐ per unit.",
    planEq("@sum_a c_a f_{ap}"),
    "maximum-flow",
    "Fixing the volume allows the model to optimize the cost of moving it.",
    "MCF transshipment",
  ],
  [
    "minimum-cut",
    "Minimum Cut",
    ["Capacity A–B", 1, 8, 5],
    "cut capacity",
    "Find the smallest capacity separating source and sink.",
    "An operator wants to identify network bottlenecks. A cut places A and F on opposite sides and counts only arcs leaving the source side.",
    "Plan S includes A and excludes F. Each arc has capacity uᵢⱼ.",
    planEq("@sum_{i@in S,j@notin S}u_{ij}"),
    "maximum-flow",
    "For the same capacities, the minimum cut equals the maximum flow.",
    "min cut",
  ],
  [
    "maximum-weight-matching",
    "Maximum Weight Matching",
    ["Value B–E", 1, 20, 12],
    "benefit units",
    "Pair compatible endpoints without reusing any endpoint.",
    "Each team can share equipment with at most one other team. A pair earns the benefit marked on its link.",
    "Binary xₑ selects an edge of weight wₑ. Incident edges share a vertex.",
    "@max@ &@sum_e w_e x_e@@&@sum_{e@ni i}x_e@le1 &&@forall i@@&x_e@in@{0,1@}",
    "assignment",
    "Assignment is a matching with two sides and full participation.",
    "pairing",
  ],
  [
    "minimum-vertex-cover",
    "Minimum Vertex Cover",
    ["Cost of B", 1, 16, 5],
    "monitoring cost",
    "Monitor at least one endpoint of every connection.",
    "Installing a sensor at a junction monitors every adjacent pipe. High installation costs may justify using several other junctions.",
    "Binary xᵢ selects a vertex of cost wᵢ. Every edge must touch a selected vertex.",
    "@min@ &@sum_i w_i x_i@@&x_i+x_j@ge1 &&ij@in E@@&x_i@in@{0,1@}",
    "set-cover",
    "Each vertex covers the set of its incident edges.",
    "weighted vertex cover",
  ],
  [
    "maximum-independent-set",
    "Maximum Independent Set",
    ["Benefit of B", 1, 16, 9],
    "benefit units",
    "Choose the most valuable mutually compatible sites.",
    "Adjacent transmitters interfere. Each active site brings a benefit, but both ends of an interference link cannot operate together.",
    "Binary xᵢ activates a vertex of weight wᵢ. An edge denotes conflict.",
    "@max@ &@sum_i w_i x_i@@&x_i+x_j@le1 &&ij@in E@@&x_i@in@{0,1@}",
    "minimum-vertex-cover",
    "The vertices outside a vertex cover form an independent set.",
    "stable set",
  ],
  [
    "maximum-weight-clique",
    "Maximum Weight Clique",
    ["Benefit of B", 1, 16, 7],
    "benefit units",
    "Select a group in which every pair is linked.",
    "A manufacturer needs devices that can all communicate directly with one another. Each device contributes a different benefit.",
    "Binary xᵢ selects a device. Missing links prohibit simultaneous selection.",
    "@max@ &@sum_i w_i x_i@@&x_i+x_j@le1 &&i<j,ij@notin E@@&x_i@in@{0,1@}",
    "maximum-independent-set",
    "A clique becomes an independent set when edges and missing edges exchange roles.",
    "clique",
  ],
  [
    "graph-coloring",
    "Graph Coloring",
    ["Active links", 3, 10, 8],
    "channels",
    "Use the fewest channels that separate conflicting sites.",
    "Wireless access points sharing an edge must use different channels. Activating a new interference link may require another channel.",
    "Each p partitions vertices into independent groups. Kₚ counts distinct channels.",
    planEq("K_p"),
    "maximum-independent-set",
    "Each color class is an independent set.",
    "chromatic number",
  ],
  [
    "maximum-cut",
    "Maximum Cut",
    ["Weight B–E", 1, 20, 10],
    "crossing weight",
    "Split sites into two groups to maximize crossing weight.",
    "A factory alternates maintenance crews across two shifts. Connected sites benefit from having staff on different shifts. Each crossing link earns its weight.",
    "Each plan is a partition with A in the first group. Crossing links δ(p) contribute weight wₑ.",
    planEq("@sum_{e@in@delta(p)}w_e", true),
    "minimum-cut",
    "This cut maximizes crossing weight without fixing a source and sink.",
    "max cut",
  ],
];
graphTypes.forEach(
  ([id, title, param, u, desc, story, vars, eq, rel, link, alias]) => {
    const t = slotFor(id) - slotFor("minimum-spanning-tree");
    entry(
      id,
      "Networks",
      title,
      param,
      u,
      desc,
      story,
      ([0, 1, 2, 3, 8, 9].includes(t) ? planText : "") + vars,
      eq,
      rel,
      link,
      ({ m, n, plans, add, row }) => {
        let V = seq(6),
          flow = t >= 1 && t <= 3,
          E = flow
            ? [
                [0, 1],
                [0, 2],
                [1, 3],
                [1, 4],
                [2, 4],
                [3, 5],
                [4, 5],
              ]
            : [
                [0, 1],
                [0, 2],
                [1, 3],
                [2, 4],
                [3, 5],
                [4, 5],
                [1, 2],
                [1, 4],
                [3, 4],
                [0, 3],
              ].slice(0, t === 8 ? n : 9);
        let costs = [4, 6, 5, 3, 4, 7, 3, n, 6],
          w = [4, n, 6, 3, 7, 5],
          caps = [t === 2 ? 5 : n, 4, 4, 3, 4, 4, 5],
          price = [1, 3, 2, 3, 1, 1, 2],
          key = ([i, j]) => az(i) + az(j);
        let graph = (active = [], groups = [], values = []) => ({
            edges: E,
            active,
            groups,
            values,
            flow,
          }),
          describe = (a) => a.map((i) => key(E[i])).join(", ");
        m.data.links = E.map(key).join(", ");
        if (flow) m.data.capacity = caps;
        else if (t >= 5 && t <= 7) m.data.weights = w;
        else if (t !== 8) m.data.weights = costs;
        if (!t) {
          let A = [];
          for (let a of subsets(seq(E.length)).filter((a) => a.length === 5)) {
            let reach = new Set([0]);
            for (let j of V)
              for (let i of a)
                if (E[i].some((v) => reach.has(v)))
                  E[i].forEach((v) => reach.add(v));
            if (reach.size === 6)
              A.push({
                ...graph(a, [], costs),
                label: describe(a),
                value: total(a, (i) => costs[i]),
              });
          }
          return plans(A);
        }
        if (t === 1 || t === 2) {
          let A = [];
          if (t === 2) m.data.unitCost = price;
          for (let a of seq(5))
            for (let b of seq(4))
              for (let c of seq(5)) {
                let f = [a + b, c, a, b, c, a, b + c];
                if (
                  f.some((v, i) => v > caps[i]) ||
                  (t === 2 && a + b + c !== n)
                )
                  continue;
                A.push({
                  ...graph(
                    seq(7).filter((i) => f[i]),
                    [],
                    f,
                  ),
                  value: t === 1 ? a + b + c : total(f, (v, i) => v * price[i]),
                  label: E.map(
                    (e, i) => key(e) + " " + f[i] + "/" + caps[i],
                  ).join(" · "),
                });
              }
          return plans(A, t === 1);
        }
        if (t === 3 || t === 9)
          return plans(
            subsets(t === 3 ? [1, 2, 3, 4] : [1, 2, 3, 4, 5]).map((a) => {
              let g = V.map((i) => +(i === 0 || a.includes(i))),
                active = seq(E.length).filter((i) => {
                  let [u, v] = E[i];
                  return t === 3 ? g[u] > g[v] : g[u] !== g[v];
                });
              return {
                ...graph(active, g, flow ? caps : costs),
                label:
                  "Group 1 · " +
                  list([0, ...a]) +
                  " / Crossing links · " +
                  (describe(active) || "none"),
                value: total(active, (i) => (flow ? caps[i] : costs[i])),
              };
            }),
            t === 9,
          );
        if (t === 4) {
          m.max = true;
          let keys = E.map((e, i) => add(key(e), costs[i]));
          V.forEach((v) =>
            row(
              keys.filter((_, i) => E[i].includes(v)),
              "<=",
              1,
            ),
          );
          return (x) => {
            let a = seq(E.length).filter((i) => x[keys[i]]);
            return { ...graph(a, [], costs), label: "Pairs · " + describe(a) };
          };
        }
        if (t <= 7) {
          m.max = t !== 5;
          let keys = V.map((i) => add(az(i), w[i]));
          for (let i of V)
            for (let j of V)
              if (
                i < j &&
                E.some((e) => e.includes(i) && e.includes(j)) !== (t === 7)
              )
                row([keys[i], keys[j]], t === 5 ? ">=" : "<=", 1);
          return (x) => ({
            ...graph(
              [],
              keys.map((i) => x[i]),
            ),
            label: "Selected · " + keys.filter((i) => x[i]).join(", "),
          });
        }
        let A = [];
        function color(g) {
          let j = g.length;
          if (j === 6) {
            A.push({
              ...graph([], g),
              label: "Channels A–F · " + g.map((i) => i + 1).join(", "),
              value: hi(g) + 1,
            });
            return;
          }
          for (let l of seq(hi(g) + 2))
            if (!E.some(([a, b]) => b === j && g[a] === l)) color([...g, l]);
        }
        color([0]);
        return plans(A);
      },
      alias,
    );
  },
);
