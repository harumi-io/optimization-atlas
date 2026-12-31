const workTypes = [
  [
    "job-shop-scheduling",
    "Job Shop Scheduling",
    ["Job A first operation", 1, 10, 5],
    "hours",
    "Sequence jobs with different machine routes.",
    "A and C need the mill before the lathe. B follows the reverse route. Each machine handles one operation at a time. The example tries all machine orders and discards precedence cycles.",
    "Cᵢₚ is completion time of job i in the earliest schedule for machine orders p.",
    "@max_i C_{ip}",
    "parallel-machines",
    "Each job now visits multiple machines in a prescribed order.",
    "JSSP",
  ],
  [
    "permutation-flow-shop",
    "Permutation Flow Shop",
    ["Job B on machine 2", 1, 12, 6],
    "hours",
    "Choose a common job sequence for two production stages.",
    "All orders go through printing and then curing. Both machines process the orders in the same sequence. The curing machine waits whenever the next print is unfinished.",
    "Cᵢₚ is completion on the second machine under common order p.",
    "@max_i C_{ip}",
    "job-shop-scheduling",
    "Every job follows the same route and both machines share an order.",
    "PFSP",
  ],
  [
    "total-weighted-tardiness",
    "Total Weighted Tardiness",
    ["Job C priority", 1, 12, 5],
    "weighted hours late",
    "Decide which late orders deserve priority.",
    "One line processes all jobs without interruption. Only positive lateness incurs a penalty. A high priority can move a long task ahead of several short ones.",
    "Cᵢₚ is completion time, dᵢ the deadline and wᵢ the hourly penalty.",
    "@sum_i w_i@max(0,C_{ip}-d_i)",
    "minimum-latency",
    "Both price delay. Here the clock starts counting penalties at the deadline.",
    "TWT",
  ],
  [
    "sequence-dependent-setups",
    "Sequence-Dependent Setups",
    ["Cleaning time B to C", 1, 14, 9],
    "setup hours",
    "Order batches to reduce changeover time.",
    "Switching between paint colors takes different amounts of cleaning. The first batch starts clean and no final cleanup is charged.",
    "sᵢⱼ is the cost of a directed transition from batch i to j in sequence p.",
    "@sum_{(i,j)@in p}s_{ij}",
    "tsp",
    "A batch transition plays the role of a directed travel leg on an open path.",
    "changeover",
  ],
  [
    "maximum-lateness",
    "Maximum Lateness",
    ["Job D due date", 2, 22, 10],
    "hours of maximum lateness",
    "Minimize the worst signed deviation from a due date.",
    "A repair bench processes four orders. The worst lateness measures how far the schedule would need to shift to keep every promise. Negative values mean all jobs finish early.",
    "The largest completion time minus its own due date determines the score, regardless of job order.",
    "@max_i(C_{ip}-d_i)",
    "total-weighted-tardiness",
    "The largest signed delay replaces the sum of weighted late hours.",
    "EDD",
  ],
  [
    "weighted-interval-scheduling",
    "Weighted Interval Scheduling",
    ["Value of booking C", 1, 20, 9],
    "revenue units",
    "Choose non-overlapping reservations with maximum revenue.",
    "One test chamber can accept a subset of fixed bookings. A booking ending when another starts causes no conflict.",
    "Binary xᵢ accepts a booking worth vᵢ. E contains overlapping pairs.",
    "@max@ &@sum_i v_i x_i@@&x_i+x_j@le1 &&(i,j)@in E@@&x_i@in@{0,1@}",
    "knapsack",
    "Time conflicts replace the single weight budget.",
    "interval selection",
  ],
  [
    "shift-scheduling",
    "Shift Scheduling",
    ["Midday staffing need", 1, 5, 3],
    "wage units",
    "Cover hourly staffing needs at minimum wage cost.",
    "A warehouse can hire each of six available workers for one fixed shift. Overstaffing is allowed. A longer shift can replace two short ones.",
    "Shift i covers hours Hᵢ and costs wᵢ. Binary xᵢ hires that worker. Demand at hour t is bₜ.",
    "@min@ &@sum_i w_i x_i@@&@sum_{i:t@in H_i}x_i@ge b_t &&@forall t@@&x_i@in@{0,1@}",
    "set-cover",
    "Covering an hour can require several overlapping shifts.",
    "workforce rostering",
  ],
  [
    "project-crashing",
    "Project Crashing",
    ["Project deadline", 8, 14, 10],
    "expediting cost",
    "Pay for shorter activities to meet a project deadline.",
    "After activity A, teams run B and C in parallel. The final activity waits for both. Each activity can be expedited once. Saving time on a shorter branch may leave the finish date unchanged.",
    "The four activities are A through D. The deadline is H days. Binary xᵢ buys a reduction rᵢ at cost cᵢ. Both project paths P must finish within H days.",
    "@min@ &@sum_i c_i x_i@@&@sum_{i@in P}(t_i-r_ix_i)@le H&&@forall P@@&x_i@in@{0,1@}",
    "job-shop-scheduling",
    "Both models enforce precedence. Crashing also changes processing times.",
    "CPM",
  ],
];
workTypes.forEach(
  ([id, title, param, u, desc, story, vars, eq, rel, link, alias]) => {
    const t = slotFor(id) - slotFor("job-shop-scheduling");
    entry(
      id,
      "Scheduling",
      title,
      param,
      u,
      desc,
      story,
      (t < 5 ? planText : "") + vars,
      t < 5 ? planEq(eq) : eq,
      rel,
      link,
      ({ n, m, add, row, plans }) => {
        let J = seq(4),
          p = [3, 5, 4, 2],
          due = [5, 8, 7, t === 4 ? n : 12],
          w = [2, 3, n, 1],
          setup = [
            [0, 2, 4, 5],
            [4, 0, n, 6],
            [5, 6, 0, 2],
            [4, 4, 7, 0],
          ];
        if (t < 2) {
          let jobs = t
              ? [
                  [4, 2],
                  [2, n],
                  [6, 3],
                  [3, 5],
                ]
              : [
                  [n, 3],
                  [4, 5],
                  [2, 4],
                ],
            A = [],
            perms = permutations(seq(jobs.length));
          m.data = {
            machineOrder: t
              ? "All jobs M1 then M2"
              : "A and C use M1 then M2, B uses M2 then M1",
            durations: jobs
              .map((p, i) => az(i) + " " + p.join(" then "))
              .join(", "),
          };
          for (let a of perms)
            for (let b of t ? [a] : perms) {
              let bars = [],
                ready = [0, 0],
                end = jobs.map(() => 0),
                step = jobs.map(() => 0);
              for (let l = 0; l < jobs.length * 2; l++) {
                let j = seq(2).find((j) => {
                  let i = [a, b][j][bars.filter((r) => r[0] === j).length];
                  return (
                    i !== undefined && ((!t && i === 1 ? 1 : 0) ^ step[i]) === j
                  );
                });
                if (j === undefined) break;
                let i = [a, b][j][bars.filter((r) => r[0] === j).length],
                  start = Math.max(ready[j], end[i]),
                  dur = jobs[i][step[i]++];
                ready[j] = end[i] = start + dur;
                bars.push([j, start, dur, az(i)]);
              }
              if (bars.length === 2 * jobs.length)
                A.push({
                  bars,
                  label: "M1 · " + list(a) + " / M2 · " + list(b),
                  value: hi(end),
                });
            }
          return plans(A);
        }
        if (t < 5) {
          m.data = {
            hours: p,
            ...(t === 3
              ? { setup: setup.map((a) => a.join(" ")).join(" / ") }
              : { due, ...(t === 2 ? { weights: w } : {}) }),
          };
          return plans(
            permutations(J).map((o) => {
              let end = 0,
                v = t === 4 ? -Infinity : 0,
                bars = [];
              o.forEach((i, j) => {
                let s = j && t === 3 ? setup[o[j - 1]][i] : 0;
                end += s;
                bars.push([0, end, p[i], az(i)]);
                end += p[i];
                v =
                  t === 2
                    ? v + w[i] * Math.max(0, end - due[i])
                    : t === 3
                      ? v + s
                      : Math.max(v, end - due[i]);
              });
              return {
                bars,
                label: list(o) + (t === 3 ? " · Gaps show cleanup time." : ""),
                value: v,
              };
            }),
          );
        }
        if (t === 7) {
          let d = [3, 7, 5, 4],
            r = [2, 3, 2, 2],
            c = [6, 7, 3, 5],
            keys = J.map((i) => add(az(i), c[i]));
          m.data = { days: d, reductions: r, costs: c };
          for (let a of [
            [0, 1, 3],
            [0, 2, 3],
          ])
            row(
              a.map((i) => keys[i]),
              ">=",
              total(a, (i) => d[i]) - n,
              a.map((i) => r[i]),
            );
          return (x) => {
            let [a, b, c, e] = J.map((i) => d[i] - x[az(i)] * r[i]),
              l = a + Math.max(b, c);
            return {
              bars: [
                [0, 0, a, "A"],
                [1, a, b, "B"],
                [2, a, c, "C"],
                [3, l, e, "D"],
              ],
              label:
                "Expedite " +
                keys.filter((i) => x[i]).join(", ") +
                " · " +
                (l + e) +
                " days",
            };
          };
        }
        let slots =
            t === 5
              ? [
                  [0, 3],
                  [1, 5],
                  [3, 7],
                  [5, 8],
                  [7, 10],
                  [8, 11],
                ]
              : [
                  [0, 5],
                  [0, 3],
                  [2, 6],
                  [3, 7],
                  [3, 8],
                  [4, 8],
                ],
          c = t === 5 ? [5, 9, n, 7, 6, 5] : [9, 5, 6, 7, 9, 8],
          keys = c.map((v, i) => add(az(i), v));
        m.data = {
          intervals: slots.map((a) => a.join("–")).join(", "),
          rates: c,
        };
        if (t === 5) {
          m.max = true;
          slots.forEach(([a, b], i) => {
            for (let j = 0; j < i; j++)
              if (slots[j][1] > a) row([keys[j], keys[i]], "<=", 1);
          });
        } else {
          m.data.staff = [1, 1, 2, n, n, 2, 1, 1];
          m.data.staff.forEach((v, j) =>
            row(
              keys.filter((_, i) => slots[i][0] <= j && slots[i][1] > j),
              ">=",
              v,
            ),
          );
        }
        return (x) => ({
          bars: slots.map(([a, b], i) => [i, a, b - a, az(i), !x[az(i)]]),
          label:
            "Selected · " +
            keys.filter((i) => x[i]).join(", ") +
            ". Faint blocks are unused.",
        });
      },
      alias,
    );
  },
);
