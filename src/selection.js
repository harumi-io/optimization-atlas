const selection = [
  [
    "multidimensional-knapsack",
    "Multidimensional Knapsack",
    ["Volume limit", 3, 18, 9],
    "value points",
    "Respect both payload and available cargo space.",
    "A drone can carry at most 14 kg. Bulky parcels compete for volume even when payload remains available.",
    "Item i has weight wᵢ, volume aᵢ and value vᵢ. Binary xᵢ takes it.",
    "@max@ &@sum_i v_i x_i@@&@sum_i w_i x_i@le14@@&@sum_i a_i x_i@le V",
    "knapsack",
    "A second resource makes a high-value item harder to fit.",
    "MDKP",
  ],
  [
    "multiple-choice-knapsack",
    "Multiple-Choice Knapsack",
    ["Budget", 9, 18, 13],
    "value points",
    "Choose one option in each product category.",
    "A designer chooses one motor, one controller and one frame. Each pair offers alternatives at different costs.",
    "Category g contains two items. Binary xᵢ spends wᵢ and earns vᵢ.",
    "@max@ &@sum_i v_i x_i@@&@sum_i w_i x_i@le B@@&@sum_{i@in g}x_i=1 &&@forall g",
    "knapsack",
    "Category constraints enforce a complete configuration.",
    "MCKP",
  ],
  [
    "multiple-knapsack",
    "Multiple Knapsack",
    ["Capacity per case", 4, 14, 9],
    "value points",
    "Divide valuable items between two limited cases.",
    "A technician may leave tools behind. Each selected tool travels in one of two cases and cannot be split.",
    "xᵢⱼ puts item i in case j. Each case has capacity B.",
    "@max@ &@sum_{i,j} v_i x_{ij}@@&@sum_i w_i x_{ij}@le B &&@forall j@@&@sum_j x_{ij}@le1 &&@forall i",
    "bin-packing",
    "The number of bins is fixed and low-value items may be omitted.",
    "MKP",
  ],
  [
    "quadratic-knapsack",
    "Quadratic Knapsack",
    ["Bonus for A and D", 1, 22, 12],
    "value points",
    "Account for the extra value of choosing two items together.",
    "A diagnostic kit works better with both a scanner and its adapter. They occupy 13 of 14 available units. The bonus may justify leaving smaller tools behind.",
    "xᵢ selects an item and binary y is one exactly when A and D are both chosen.",
    "@max@ &@sum_i v_i x_i+b y@@&@sum_i w_i x_i@le14@@&y@le x_A,@quad y@le x_D@@&y@ge x_A+x_D-1",
    "knapsack",
    "A pair bonus breaks the assumption of independent item values.",
    "QKP",
  ],
  [
    "subset-sum",
    "Subset Sum",
    ["Target weight", 3, 27, 17],
    "kg packed",
    "Get as close to a target as possible from below.",
    "A scale operator combines sealed bags. Every kilogram contributes equally and going over the target is forbidden.",
    "Each selected bag i contributes its full weight wᵢ.",
    "@max@ &@sum_i w_i x_i@@&@sum_i w_i x_i@le B",
    "knapsack",
    "The objective coefficient of each item equals its weight.",
    "SSP",
  ],
  [
    "number-partitioning",
    "Number Partitioning",
    ["Weight of A", 1, 20, 10],
    "kg difference",
    "Balance a collection of indivisible loads across two sides.",
    "A loading crew splits cargo between two platforms. Every item must go somewhere. An odd total weight makes perfect balance impossible.",
    "Plan p sends subset S to the left platform and the rest to the right.",
    planEq("@left|2@sum_{i@in S}w_i-@sum_i w_i@right|"),
    "parallel-machines",
    "With two machines, balancing work minimizes the maximum load.",
    "balanced partition",
  ],
  [
    "set-packing",
    "Set Packing",
    ["Profit of bid C", 1, 19, 10],
    "profit units",
    "Accept profitable bids that claim disjoint resources.",
    "Each bid requests a bundle of machine slots. A slot can serve at most one bid, and some slots may stay idle.",
    "xᵢ accepts bid i worth vᵢ for bundle Sᵢ.",
    "@max@ &@sum_i v_i x_i@@&@sum_{i:j@in S_i} x_i@le1 &&@forall j",
    "maximum-independent-set",
    "Conflicting bids become adjacent vertices in an independent set model.",
    "combinatorial auction",
  ],
  [
    "set-partitioning",
    "Set Partitioning",
    ["Cost of crew C", 1, 18, 6],
    "cost units",
    "Cover each task exactly once with compatible work bundles.",
    "An airline buys crew duties that cover groups of flight legs. Double coverage wastes seats and an uncovered flight cannot depart.",
    "xᵢ buys duty i at cost cᵢ for legs Sᵢ.",
    "@min@ &@sum_i c_i x_i@@&@sum_{i:j@in S_i}x_i=1 &&@forall j",
    "capacitated-vehicle-routing",
    "Selecting routes to visit each customer once is a set partitioning problem.",
    "crew pairing",
  ],
];
selection.forEach(
  ([id, title, param, u, desc, story, vars, eq, rel, link, alias]) => {
    const t = slotFor(id) - slotFor("multidimensional-knapsack");
    entry(
      id,
      t < 5 ? "Packing" : "Allocation",
      title,
      param,
      u,
      desc,
      story,
      (t === 5 ? planText : "") +
        vars +
        (t === 5 ? "" : " All decisions are binary."),
      eq,
      rel,
      link,
      ({ n, m, plans, add, row, one }) => {
        let J = seq(6),
          W = weights.slice(),
          V = values.slice(),
          vol = [2, 6, 3, 2, 5, 4],
          sets = [
            [1, 2],
            [3, 4],
            [2, 3],
            [1, 4],
            [1, 3],
            [2, 4],
          ];
        if (t === 5) W[0] = n;
        m.data = { weights: W, values: V };
        if (t === 4 || t === 5) delete m.data.values;
        if (t === 5)
          return plans(
            subsets(J.slice(1)).map((s) => {
              let side = J.map((i) => +s.includes(i));
              return {
                value: Math.abs(2 * total(s, (i) => W[i]) - sum(W)),
                label:
                  "Left · " +
                  list(s) +
                  " / Right · " +
                  list(J.filter((i) => !side[i])),
                ...columns(W),
                groups: side,
              };
            }),
          );
        m.max = t !== 7;
        if (t === 2) {
          let keys = [0, 1].map((j) => J.map((i) => add(az(i) + j, V[i])));
          keys.forEach((a) => row(a, "<=", n, W));
          J.forEach((i) =>
            row(
              keys.map((a) => a[i]),
              "<=",
              1,
            ),
          );
          return (x) => {
            let bars = [];
            keys.forEach((a, j) => {
              let h = 0;
              a.forEach((y, i) => {
                if (x[y]) {
                  bars.push([j, h, W[i], az(i)]);
                  h += W[i];
                }
              });
            });
            return {
              bars,
              scale: n,
              label: keys
                .map(
                  (a, j) =>
                    "Case " + (j + 1) + " · " + list(J.filter((i) => x[a[i]])),
                )
                .join(" / "),
            };
          };
        }
        if (t >= 6) {
          V = [6, 8, n, 7, 5, 6];
          m.data = {
            bundles: sets.map((a) => a.join("+")).join(", "),
            rates: V,
          };
        }
        let keys = J.map((i) => add(az(i), t === 4 ? W[i] : V[i]));
        if (t < 5) row(keys, "<=", t === 0 || t === 3 ? 14 : n, W);
        if (!t) {
          m.data.volume = vol;
          row(keys, "<=", n, vol);
        }
        if (t === 1) {
          m.data.groups = "AB, CD, EF";
          for (let i of [0, 2, 4]) one(keys.slice(i, i + 2));
        }
        if (t === 3) {
          let y = add("pair", n);
          for (let a of ["A", "D"]) row([y, a], "<=", 0, [1, -1]);
          row(["A", "D", y], "<=", 1, [1, 1, -1]);
        }
        if (t >= 6)
          for (let j of range(1, 4))
            row(
              keys.filter((_, i) => sets[i].includes(j)),
              t === 6 ? "<=" : "=",
              1,
            );
        return (x) => ({
          ...columns(t >= 6 ? V : W),
          groups: keys.map((i) => x[i]),
          label:
            "Selected · " +
            keys.filter((i) => x[i]).join(", ") +
            (t >= 6
              ? ". Bars show bid amounts."
              : ". Bars show individual weights."),
        });
      },
      alias,
    );
  },
);
