const locationTypes = [
  [
    "p-median",
    "P-Median",
    ["Depots to open", 1, 4, 2],
    "total distance",
    "Minimize total customer travel to a fixed number of depots.",
    "A distributor has budget for exactly P locations. Every customer uses a nearest open depot and demand is equal.",
    "Plan p opens P depots. Distance dᵢₚ is the nearest open distance for customer i.",
    "@sum_i d_{ip}",
    "facility-location",
    "A fixed depot count replaces the opening fee.",
    "k median",
  ],
  [
    "p-center",
    "P-Center",
    ["Stations to open", 1, 4, 2],
    "maximum distance",
    "Keep the farthest customer as close as possible.",
    "Emergency responders care about their worst response distance. A station serving only one isolated customer may still be worth opening.",
    "Plan p opens P sites. Customer i travels distance dᵢₚ to the nearest open site.",
    "@max_i d_{ip}",
    "p-median",
    "The worst distance replaces the total, shifting priority to remote customers.",
    "minimax k center",
  ],
  [
    "capacitated-facility-location",
    "Capacitated Facility Location",
    ["Customers per depot", 2, 6, 3],
    "cost units",
    "Open depots and assign demand without overloading a site.",
    "Six stores each require one delivery slot. Opening a depot costs 75 and delivery costs one per distance unit. Capacity can force a store to use its second choice.",
    "Binary yⱼ opens a depot and xᵢⱼ assigns store i at cost dᵢⱼ. Each depot has Q slots.",
    "",
    "facility-location",
    "A slot limit couples the assignment decisions across customers.",
    "CFLP",
  ],
  [
    "backup-coverage",
    "Backup Coverage",
    ["Service radius", 30, 125, 80],
    "customers with backup",
    "Maximize the number of customers within reach of two sites.",
    "A repair operator opens three bases. Each account counts only if two bases can reach it within the radius, so one base can be unavailable.",
    "Plan p opens three sites. Nᵢ contains sites in range of customer i.",
    "@sum_i @mathbf{1}(|p@cap N_i|@ge 2)",
    "maximum-coverage",
    "Customers need two nearby stations before they count.",
    "double coverage",
  ],
  [
    "obnoxious-facility-location",
    "Obnoxious Facility Location",
    ["Required sites", 1, 4, 2],
    "minimum separation",
    "Keep nuisance facilities away from the closest residents.",
    "A city places noisy equipment at a fixed number of candidate sites. Even one nearby household can rule out a site under a minimum separation policy.",
    "I contains all residents. Plan p contains the required number of sites. dᵢⱼ measures separation of resident i from site j.",
    "@min_{i@in I,@ j@in p} d_{ij}",
    "p-center",
    "Both optimize extreme distances. A nuisance facility should be far from residents.",
    "maximin dispersion",
  ],
  [
    "hub-location",
    "Hub Location",
    ["Inter-hub discount (%)", 0, 90, 40],
    "transport cost",
    "Choose two hubs for consolidated freight.",
    "Six terminals exchange freight. Each shipment can use any ordered pair of open hubs, including the same hub twice. Consolidation discounts only the middle leg.",
    "Plan p opens two hubs. For shipment i to j, hᵢⱼ is its cheapest path through those hubs. Distance between hubs is discounted and rounded before multiplying by volume v.",
    "@sum_{i,j}v_{ij}h_{ij}(p)",
    "p-median",
    "Hub models account for both shipment endpoints and the transfer between facilities.",
    "p hub median",
  ],
];
locationTypes.forEach(
  ([id, title, param, u, desc, story, vars, eq, rel, link, alias]) => {
    const t = slotFor(id) - slotFor("p-median");
    entry(
      id,
      "Location",
      title,
      param,
      u,
      desc,
      story,
      (t === 2 ? "" : planText) +
        vars +
        " Distances are rounded to whole units.",
      t === 2
        ? "@min@ &75@sum_j y_j+@sum_{i,j}d_{ij}x_{ij}@@&@sum_j x_{ij}=1 &&@forall i@@&@sum_i x_{ij}@le Q y_j &&@forall j"
        : planEq(eq, t === 3 || t === 4),
      rel,
      link,
      ({ n, m, plans, add, row, one }) => {
        let S = seq(4),
          C =
            t === 2 || t === 5
              ? [
                  clients[0],
                  clients[2],
                  clients[3],
                  clients[6],
                  clients[8],
                  clients[9],
                ]
              : clients,
          D = C.map((c) => sites.map((s) => dist(c, s)));
        m.data = {
          sites: sites.map((a) => a.join(",")).join(" / "),
          customers: C.map((a) => a.join(",")).join(" / "),
        };
        if (t === 2) {
          let y = S.map((j) => add("y" + j, 75)),
            X = D.map((a, i) => a.map((v, j) => add("x" + i + j, v)));
          X.forEach(one);
          S.forEach((j) =>
            row([...X.map((a) => a[j]), y[j]], "<=", 0, [
              ...C.map(() => 1),
              -n,
            ]),
          );
          return (x) => ({
            locations: S.filter((j) => x[y[j]]),
            clients: C,
            links: X.map((a, i) => [i, a.findIndex((key) => x[key])]),
            label:
              "Depot loads A–D · " +
              S.map((j) => total(X, (a) => x[a[j]])).join(", "),
          });
        }
        let od = [
          [0, 5, 3],
          [1, 3, 4],
          [2, 4, 2],
          [3, 5, 1],
          [0, 2, 2],
        ];
        if (t === 5)
          m.data.shipments = od
            .map(([i, j, v]) => i + 1 + " to " + (j + 1) + " × " + v)
            .join(", ");
        return plans(
          subsets(S)
            .filter((a) => a.length === (t === 3 ? 3 : t === 5 ? 2 : n))
            .map((a) => {
              let transfers = [];
              let links = [],
                v = D.map((d, i) => {
                  let best = lo(a.map((j) => d[j])),
                    near = a.filter((j) => d[j] <= n);
                  if (t === 3) near.forEach((j) => links.push([i, j]));
                  else if (t !== 5)
                    links.push([i, a.find((j) => d[j] === best)]);
                  return t === 3 ? +(near.length >= 2) : best;
                });
              let value = t === 0 || t === 3 ? sum(v) : t === 1 ? hi(v) : lo(v);
              if (t === 5)
                value = total(od, ([i, j, q]) => {
                  let [cost, b, c] = a
                    .flatMap((b) =>
                      a.map((c) => [
                        D[i][b] +
                          Math.round(
                            (dist(sites[b], sites[c]) * (100 - n)) / 100,
                          ) +
                          D[j][c],
                        b,
                        c,
                      ]),
                    )
                    .sort((r, s) => r[0] - s[0])[0];
                  links.push([i, b], [j, c]);
                  transfers.push([i + 1, az(b), az(c), j + 1, q, cost]);
                  return cost * q;
                });
              return {
                locations: a,
                clients: C,
                links,
                transfers,
                value,
                label:
                  "Open sites · " +
                  list(a) +
                  (t === 3 ? " / Radius " + n : "") +
                  (t === 5 ? " · Hubs share a transfer link." : ""),
              };
            }),
          t === 3 || t === 4,
        );
      },
      alias,
    );
  },
);
