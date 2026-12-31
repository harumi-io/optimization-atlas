const routeTypes = [
  [
    "capacitated-vehicle-routing",
    "Capacitated Vehicle Routing",
    ["Truck capacity", 3, 10, 5],
    "km",
    "Group deliveries into routes that respect truck capacity.",
    "A depot dispatches identical trucks. Each store gets one delivery and every truck returns empty. Extra capacity can consolidate two short routes.",
    "For each customer i, select exactly one route serving it. A route r costs dᵣ km. Include only routes with load at most Q. Binary xᵣ dispatches that route.",
    "VRP CVRP",
    "tsp",
    "A single truck with enough capacity can follow a traveling salesman tour.",
  ],
  [
    "vehicle-routing-with-time-windows",
    "Vehicle Routing with Time Windows",
    ["Latest arrival at C", 10, 42, 29],
    "km",
    "Meet delivery appointments while keeping mileage low.",
    "A grocer accepts deliveries during fixed windows. Vehicles leave at time zero, wait for early arrivals and spend two minutes unloading at each stop. Travel takes one minute per km.",
    "Index i ranges over customers only. Routes r must meet every window and carry at most 7 units. Binary xᵣ activates a route of length dᵣ.",
    "VRPTW",
    "capacitated-vehicle-routing",
    "A feasible load can still miss an appointment. Time windows restrict the available routes.",
  ],
  [
    "open-vehicle-routing",
    "Open Vehicle Routing",
    ["Van capacity", 3, 10, 6],
    "km",
    "Plan deliveries for vans that finish at their last stop.",
    "A carrier pays for outbound mileage only. Ending far from the depot can now save money even when it would be expensive on a round trip.",
    "Index i ranges over customers only. Each feasible route r starts at the depot, carries at most Q and ends at a customer. Binary xᵣ selects it.",
    "OVRP",
    "capacitated-vehicle-routing",
    "Removing the return leg changes both route costs and customer groupings.",
  ],
  [
    "pickup-and-delivery",
    "Pickup and Delivery",
    ["Vehicle capacity", 3, 8, 5],
    "km",
    "Collect two shipments before dropping each one off.",
    "One courier collects three units at A for C and two at B for D. A larger vehicle may carry both at once. The tour begins and ends at the depot.",
    "At every prefix of a tour, load must lie between zero and capacity. Each pickup precedes its drop. Lₚ is route length.",
    "PDP",
    "tsp",
    "Pickup precedence and onboard capacity restrict the order of a tour.",
    "L_p",
  ],
  [
    "orienteering",
    "Orienteering",
    ["Distance budget", 25, 86, 54],
    "reward points",
    "Visit the most valuable stops within a travel budget.",
    "An inspection team can skip low-priority visits. A distant site is worth including only if enough mileage remains to return to base.",
    "P contains closed tours within budget. Each visited site i earns reward rᵢ once.",
    "OP",
    "knapsack",
    "Visits earn rewards like knapsack items, but their combined travel cost depends on order.",
    "@sum_{i@in p} r_i",
  ],
  [
    "prize-collecting-tsp",
    "Prize-Collecting TSP",
    ["Penalty per point", 1, 6, 2],
    "cost units",
    "Choose which visits justify the cost of a detour.",
    "A service van pays one unit per km and a penalty for each missed account. The penalty scales with account priority. Staying at the depot is allowed.",
    "Lₚ is tour length, λ the penalty and rᵢ the priority of account i.",
    "PCTSP",
    "orienteering",
    "A penalty prices skipped stops where orienteering imposes a hard distance limit.",
    "L_p+@lambda@sum_{i@notin p}r_i",
  ],
  [
    "bottleneck-tsp",
    "Bottleneck TSP",
    ["Stops", 2, 5, 5],
    "km on longest leg",
    "Make the longest leg of a tour as short as possible.",
    "An electric vehicle recharges at every visit. Range depends on the single longest stretch between chargers.",
    "Every route visits all active stops once and returns. Edge e has length dₑ.",
    "BTSP",
    "tsp",
    "The same tours compete on their longest edge instead of total distance.",
    "@max_{e@in p}d_e",
  ],
  [
    "minimum-latency",
    "Minimum Latency",
    ["Priority of E", 1, 10, 4],
    "weighted minutes",
    "Reduce the cumulative time customers spend waiting.",
    "A repair truck leaves at time zero and visits all customers. Site E has a higher cost of downtime. Service is instantaneous and each km takes one minute.",
    "Arrival tᵢₚ is cumulative travel to stop i on tour p. All weights wᵢ equal one except at E.",
    "traveling repairman",
    "tsp",
    "A short tour may still make an urgent customer wait until the last stop.",
    "@sum_i w_i t_{ip}",
  ],
];
routeTypes.forEach(
  ([id, title, param, unit, desc, practice, vars, alias, rel, link, score]) => {
    const t = slotFor(id) - slotFor("capacitated-vehicle-routing");
    entry(
      id,
      "Routing",
      title,
      param,
      unit,
      desc,
      practice,
      (t < 3 ? "" : planText) + vars,
      t < 3
        ? "@min@ &@sum_r d_r x_r@@&@sum_{r:i@in r}x_r=1 &&@forall i@@&x_r@in@{0,1@}"
        : planEq(score, t === 4),
      rel,
      link,
      ({ m, n, add, one, plans }) => {
        let a = customers.slice(0, t === 3 ? 4 : t === 6 ? n : 5),
          due = [0, 30, 32, n, 17, 42],
          start = [0, 0, 8, 0, 10, 0];
        m.data = {
          nodes: ["Depot", ...a.map((j) => az(j - 1))].join(", "),
          distances: [0, ...a]
            .map((i) => [0, ...a].map((j) => lengthOf(i, j)).join(" "))
            .join(" / "),
        };
        if (t < 3) {
          m.data.loads = demand.slice(1);
          if (t === 1)
            m.data.windows = a.map((i) => start[i] + "–" + due[i]).join(", ");
          let routes = [];
          for (let set of subsets(a).slice(1)) {
            if (total(set, (i) => demand[i]) > (t === 1 ? 7 : n)) continue;
            let valid = permutations(set).filter((order) => {
              let time = 0,
                last = 0;
              return (
                t !== 1 ||
                order.every((i) => {
                  time = Math.max(start[i], time + lengthOf(last, i)) + 2;
                  last = i;
                  return time - 2 <= due[i];
                })
              );
            });
            let best = valid
              .map((o) => (t === 2 ? [0, ...o] : closed(o)))
              .sort((a, b) => miles(a) - miles(b))[0];
            if (best) routes.push(best);
          }
          m.encoding = "route-cover";
          m.routes = routes.map(pathName);
          let keys = routes.map((r, j) => add("r" + j, miles(r)));
          a.forEach((i) => one(keys.filter((_, j) => routes[j].includes(i))));
          return (x) => {
            let paths = routes.filter((_, j) => x[keys[j]]);
            return {
              paths,
              points: roadPoints,
              label: paths
                .map((r) => pathName(r) + " (" + miles(r) + " km)")
                .join(" · "),
            };
          };
        }
        if (t === 4 || t === 5) m.data.rewards = prizes.slice(1);
        if (t === 3) m.data.loadChanges = [3, 2, -3, -2];
        if (t === 7) m.data.priorities = [1, 1, 1, 1, n];
        let orders = (t === 4 || t === 5 ? subsets(a) : [a]).flatMap(
          permutations,
        );
        if (t === 3)
          orders = orders.filter((o) => {
            let l = 0;
            return (
              o.indexOf(1) < o.indexOf(3) &&
              o.indexOf(2) < o.indexOf(4) &&
              o.every((i) => (l += [0, 3, 2, -3, -2][i]) <= n)
            );
          });
        let A = orders
          .map((o) => {
            let path = closed(o),
              L = miles(path),
              v = [
                0,
                0,
                0,
                L,
                total(o, (i) => prizes[i]),
                L +
                  n *
                    total(
                      a.filter((i) => !o.includes(i)),
                      (i) => prizes[i],
                    ),
                hi(path.slice(1).map((j, i) => lengthOf(path[i], j))),
                total(
                  o,
                  (i, j) => miles(path.slice(0, j + 2)) * (i === 5 ? n : 1),
                ),
              ][t];
            return {
              paths: [path],
              points: roadPoints.slice(0, a.length + 1),
              label: pathName(path) + " · " + L + " km",
              value: v,
              L,
            };
          })
          .filter((r) => t !== 4 || r.L <= n);
        return plans(A, t === 4);
      },
      alias,
    );
  },
);
