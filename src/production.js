const prod = [
  [
    "lot-sizing",
    "Lot Sizing",
    ["Setup cost", 1, 21, 8],
    "cost units",
    "Trade off production runs against carrying inventory.",
    "A mill must deliver 2, 3, 2 and 4 units over four weeks. It starts and ends empty. Each run costs F and holding one unit for a week costs one.",
    "A plan meets demand on time. Rₚ counts runs and Iₜₚ is end inventory.",
    "FR_p+@sum_t I_{tp}",
    "sequence-dependent-setups",
    "Batch size controls the number of setups. Sequencing controls their order.",
    "Wagner Whitin",
  ],
  [
    "capacitated-lot-sizing",
    "Capacitated Lot Sizing",
    ["Weekly capacity", 3, 11, 5],
    "cost units",
    "Plan production ahead of a peak in demand.",
    "A line owes 2, 3, 2 and 4 units in successive weeks. Each active week costs 8 and each unit carried costs one. No late deliveries are allowed.",
    "Each plan starts and ends empty and respects the weekly limit. Rₚ counts runs and Iₜₚ is stock.",
    "8R_p+@sum_t I_{tp}",
    "lot-sizing",
    "A capacity bound can force inventory ahead of a demand peak.",
    "CLSP",
  ],
  [
    "cutting-stock",
    "Cutting Stock",
    ["Bar length", 6, 14, 10],
    "stock bars",
    "Cut a bill of materials from standard bars.",
    "A metal shop needs three 4 m pieces, two 3 m pieces and two 2 m pieces. Saw width is negligible. Repeated cutting patterns are allowed, with exact demand.",
    "Pattern r fits one bar. Count aᵢᵣ gives pieces of type i. Binary xᵣₕ uses copy h of a pattern.",
    "",
    "bin-packing",
    "Bin packing labels individual pieces. Cutting patterns aggregate repeated sizes.",
    "trim loss",
  ],
  [
    "product-mix",
    "Product Mix",
    ["Labor hours", 4, 18, 12],
    "profit units",
    "Allocate scarce machine and labor hours across products.",
    "A factory can sell up to six batches each of A and B. A consumes three machine hours and one labor hour. B uses one machine hour and three labor hours. There are 15 machine hours.",
    "Feasible integer quantities aₚ and bₚ respect both resources. Margins are 7 and 9.",
    "7a_p+9b_p",
    "knapsack",
    "Each batch consumes two resources and earns a margin.",
    "production planning",
  ],
  [
    "blending",
    "Blending",
    ["Minimum grade (%)", 42, 89, 65],
    "material cost",
    "Meet a quality specification with a low-cost blend.",
    "A furnace feeds ten equal scoops from ores graded 40%, 65% and 90%. Their unit costs are 2, 4 and 8. Higher quality can force more premium ore.",
    "Integer scoop counts a, b, c sum to ten. A plan qualifies when 40a + 65b + 90c reaches ten times the target.",
    "2a_p+4b_p+8c_p",
    "product-mix",
    "The blend adds an average-quality requirement to a product allocation.",
    "diet ore",
  ],
  [
    "newsvendor",
    "Newsvendor",
    ["Selling price", 5, 14, 9],
    "expected profit × 4",
    "Order perishable stock before demand is known.",
    "A bakery pays four units per loaf and salvages leftovers for one. Four equally likely demand scenarios are 2, 5, 7 and 10. The score sums profits across all four. Divide it by four to obtain expected profit.",
    "Integer order q ranges from 0 to 10. At price s, sold units earn s and leftovers earn one.",
    "@sum_d [s@min(q,d)+(q-d)^+-4q]",
    "lot-sizing",
    "Uncertain demand replaces deterministic requirements and allows lost sales.",
    "single period inventory",
  ],
  [
    "aggregate-planning",
    "Aggregate Planning",
    ["Overtime premium", 1, 10, 5],
    "incremental cost",
    "Balance overtime, subcontracting and inventory.",
    "Over three months demand is 2, 6 and 4. Regular capacity is three per month. Two extra units can be made on overtime. A contractor can supply two more. Holding costs two per unit.",
    "All demand is met with zero initial and final stock. O, S and I are total overtime, subcontracted units and inventory periods. The premium is h.",
    "hO_p+6S_p+2I_p",
    "capacitated-lot-sizing",
    "Separate supply modes provide flexible capacity in a lot-sizing model.",
    "S&OP",
  ],
  [
    "preventive-maintenance",
    "Preventive Maintenance",
    ["Downtime cost", 1, 16, 6],
    "cost units",
    "Choose when to service an aging machine.",
    "Every week begins with an optional overhaul that resets age to zero. The operating penalty is the square of the age at the start of operation. Age increases by one each week.",
    "A six-week plan has Rₚ services costing h each. Age a starts at zero.",
    "hR_p+@sum_t a_{tp}^2",
    "lot-sizing",
    "A maintenance action resets age much like replenishment resets stock shortfalls.",
    "replacement",
  ],
  [
    "assembly-line-balancing",
    "Assembly Line Balancing",
    ["Cycle time", 5, 13, 8],
    "stations",
    "Assign precedence-ordered tasks to the fewest stations.",
    "A conveyor requires tasks A through F in that order. Durations are 3, 4, 2, 5, 2 and 3 minutes. Tasks cannot be split across stations.",
    "Each plan cuts the chain into contiguous groups within cycle time. Gₚ is the set of groups.",
    "|G_p|",
    "bin-packing",
    "Precedence limits which tasks can share a bin of available time.",
    "SALBP",
  ],
  [
    "supplier-selection",
    "Supplier Selection",
    ["Order quantity", 4, 16, 11],
    "purchase cost",
    "Combine supplier contracts to fill a purchase order.",
    "Three vendors offer different capacities, prices and activation fees. Splitting the order can unlock lower rates at the cost of another contract.",
    "Integer quantities q sum to the order and respect capacities. Supplier i charges fixed fee fᵢ and unit price uᵢ.",
    "@sum_{i:q_i>0}(f_i+u_i q_i)",
    "facility-location",
    "Supplier activation plays the same role as a depot opening cost.",
    "procurement",
  ],
];
const columns = (values, labels = values.map((_, i) => az(i))) => ({
  columns: values,
  labels,
});
prod.forEach(
  ([id, title, param, u, desc, story, vars, eq, rel, link, alias]) => {
    const t = slotFor(id) - slotFor("lot-sizing");
    entry(
      id,
      "Production",
      title,
      param,
      u,
      desc,
      story,
      (t === 2 ? "" : planText) + vars,
      t === 2
        ? "@min@ &@sum_{r,h}x_{rh}@@&@sum_{r,h}a_{ir}x_{rh}=d_i &&@forall i@@&x_{rh}@in@{0,1@}"
        : planEq(eq, t === 3 || t === 5),
      rel,
      link,
      ({ n, m, plans, add, row }) => {
        let A = [],
          push = (value, values, headline, labels) =>
            A.push({
              value,
              ...columns(values, labels),
              label: headline + " · " + values.join(", "),
            });
        if (t === 0 || t === 1 || t === 6) {
          let D = t === 6 ? [2, 6, 4] : [2, 3, 2, 4],
            cap = t === 0 ? 11 : t === 1 ? n : 7;
          m.data.demand = D;
          m.data.capacity = cap;
          function go(a, stock, v) {
            let i = a.length;
            if (i === D.length) {
              if (!stock)
                push(
                  v,
                  a,
                  "Production by period",
                  a.map((_, i) => "P" + (i + 1)),
                );
              return;
            }
            for (let q = 0; q <= Math.min(cap, sum(D.slice(i)) - stock); q++) {
              let end = stock + q - D[i];
              if (end < 0) continue;
              let extra = Math.max(0, q - 3),
                over = n < 6 ? Math.min(2, extra) : Math.max(0, extra - 2);
              go(
                [...a, q],
                end,
                v +
                  (t === 6
                    ? over * n + 6 * (extra - over) + 2 * end
                    : (q ? (t === 0 ? n : 8) : 0) + end),
              );
            }
          }
          go([], 0, 0);
        }
        if (t === 2) {
          let b = [3, 2, 2],
            P = [],
            keys = [];
          m.data = { sizes: [4, 3, 2], demand: b };
          for (let i of seq(4))
            for (let j of seq(3))
              for (let l of seq(3)) {
                let a = [i, j, l],
                  v = 4 * i + 3 * j + 2 * l;
                if (!v || v > n) continue;
                let limit = lo(a.map((q, h) => (q ? Math.floor(b[h] / q) : 4)));
                for (let h of seq(limit)) {
                  let key = add("r" + P.length, 1);
                  if (h) row([key, keys.at(-1)], "<=", 0, [1, -1]);
                  keys.push(key);
                  P.push(a);
                }
              }
          m.patterns = P;
          b.forEach((v, i) =>
            row(
              keys,
              "=",
              v,
              P.map((a) => a[i]),
            ),
          );
          return (x) => {
            let cuts = P.filter((_, j) => x[keys[j]]).map((a) =>
              a.flatMap((q, i) => Array(q).fill([4, 3, 2][i])),
            );
            return {
              bars: cuts.flatMap((a, i) =>
                a.map((v, j) => [i, sum(a.slice(0, j)), v, v + ""]),
              ),
              scale: n,
              label:
                "Cuts in meters · " +
                cuts.map((a) => a.join(" + ")).join(" / "),
            };
          };
        }
        if (t === 3)
          m.data = {
            machine: [3, 1],
            labor: [1, 3],
            margin: [7, 9],
            machineLimit: 15,
            salesLimit: 6,
          };
        if (t === 4)
          m.data = { grades: [40, 65, 90], costs: [2, 4, 8], scoops: 10 };
        if (t === 5)
          m.data = { demand: [2, 5, 7, 10], unitCost: 4, salvage: 1 };
        if (t === 7) m.data = { weeks: 6, initialAge: 0 };
        if (t === 8) m.data = { times: [3, 4, 2, 5, 2, 3] };
        if (t === 3)
          for (let a of seq(7))
            for (let b of seq(7))
              if (3 * a + b <= 15 && a + 3 * b <= n)
                push(7 * a + 9 * b, [a, b], "Batches A, B");
        if (t === 4)
          for (let a of seq(11))
            for (let b of seq(11 - a)) {
              let c = 10 - a - b;
              if (40 * a + 65 * b + 90 * c >= 10 * n)
                push(2 * a + 4 * b + 8 * c, [a, b, c], "Scoops by grade", [
                  "40%",
                  "65%",
                  "90%",
                ]);
            }
        if (t === 5)
          for (let q of seq(11)) {
            let v = [2, 5, 7, 10].map(
              (d) => n * Math.min(q, d) + Math.max(0, q - d) - 4 * q,
            );
            A.push({
              value: sum(v),
              ...columns(v, ["D=2", "D=5", "D=7", "D=10"]),
              label:
                "Order " +
                q +
                " loaves · Expected profit " +
                sum(v) / 4 +
                ". Bars show profit by scenario.",
            });
          }
        if (t === 7)
          for (let s of subsets([1, 2, 3, 4, 5])) {
            let age = 0,
              a = seq(6).map((i) => {
                if (s.includes(i)) age = 0;
                return age++;
              });
            A.push({
              value: n * s.length + total(a, (x) => x * x),
              ...columns(
                a,
                range(1, 6).map((i) => "W" + i),
              ),
              label:
                "Service weeks · " +
                (s.map((i) => i + 1).join(", ") || "none") +
                ". Bars show machine age.",
            });
          }
        if (t === 8)
          for (let s of subsets(range(1, 5))) {
            let j = 0,
              h = 0,
              bars = [],
              ok = true;
            [3, 4, 2, 5, 2, 3].forEach((v, i) => {
              if (s.includes(i)) {
                h = 0;
                j++;
              }
              bars.push([j, h, v, az(i)]);
              h += v;
              if (h > n) ok = false;
            });
            if (ok)
              A.push({
                value: j + 1,
                bars,
                scale: n,
                label:
                  "Station groups · " +
                  seq(j + 1)
                    .map((l) =>
                      bars
                        .filter((b) => b[0] === l)
                        .map((b) => b[3])
                        .join(""),
                    )
                    .join(" / "),
              });
          }
        if (t === 9) {
          m.data = { capacity: [5, 7, 4], fee: [10, 3, 14], price: [3, 5, 2] };
          for (let a of seq(6))
            for (let b of seq(8)) {
              let c = n - a - b;
              if (c >= 0 && c <= 4)
                push(
                  total([a, b, c], (q, i) =>
                    q ? m.data.fee[i] + q * m.data.price[i] : 0,
                  ),
                  [a, b, c],
                  "Order from A, B, C",
                );
            }
        }
        return plans(A, t === 3 || t === 5);
      },
      alias,
    );
  },
);
