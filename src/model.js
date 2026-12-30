const names = [
  "Traveling Salesman",
  "0–1 Knapsack",
  "Parallel Machine Scheduling",
  "Facility Location",
  "Bin Packing",
  "Assignment",
  "Shortest Path",
  "Set Cover",
  "Maximum Coverage",
];
const families = [
  "Routing",
  "Packing",
  "Scheduling",
  "Location",
  "Packing",
  "Allocation",
  "Routing",
  "Location",
  "Location",
];
const ids = [
  "tsp",
  "knapsack",
  "parallel-machines",
  "facility-location",
  "bin-packing",
  "assignment",
  "shortest-path",
  "set-cover",
  "maximum-coverage",
];
const settings = [
  ["Stops", 4, 8, 7],
  ["Weight limit (kg)", 4, 25, 15],
  ["Jobs", 3, 8, 6],
  ["Opening cost", 5, 80, 35],
  ["Bin capacity", 7, 14, 10],
  ["Technicians", 2, 5, 4],
  ["Direct road cost", 5, 35, 28],
  ["Service radius", 22, 85, 46],
  ["Stations", 1, 4, 2],
];
const points = [
  [35, 92],
  [83, 29],
  [163, 47],
  [242, 22],
  [277, 94],
  [194, 126],
  [112, 101],
  [141, 18],
];
const sites = [
    [50, 45],
    [116, 100],
    [199, 40],
    [261, 99],
  ],
  clients = [
    [29, 51],
    [58, 71],
    [89, 31],
    [98, 105],
    [141, 71],
    [158, 110],
    [187, 26],
    [213, 78],
    [239, 42],
    [254, 113],
    [287, 73],
  ];
const weights = [7, 4, 3, 6, 2, 5],
  values = [14, 9, 8, 10, 6, 12],
  times = [6, 3, 5, 8, 4, 7, 3, 6];
const roads = [
  [0, 1, 4],
  [0, 6, 7],
  [0, 4, 0],
  [1, 2, 5],
  [1, 6, 4],
  [6, 2, 3],
  [6, 5, 6],
  [2, 3, 6],
  [2, 5, 3],
  [3, 4, 7],
  [5, 4, 5],
];
const seq = (n) => Array.from({ length: n }, (_, i) => i),
  sum = (a) => a.reduce((x, y) => x + y, 0),
  dist = (p, q) => Math.round(Math.hypot(p[0] - q[0], p[1] - q[1]));
function model(k, n) {
  if (k >= 9) return make(k, n).m;
  let c = {},
    rows = [],
    max = [1, 8].includes(k),
    add = (x, v = 0) => {
      c[x] = v;
      return x;
    },
    row = (keys, op, b, a = keys.map(() => 1)) => rows.push([keys, a, op, b]),
    one = (a) => row(a, "=", 1),
    link = (x, y) => row([x, y], "<=", 0, [1, -1]);
  let I = seq(n),
    J = seq(6),
    S = seq(4);
  if (k === 0) {
    let edges = [];
    for (let i of I)
      for (let j of I)
        if (j > i)
          edges.push([i, j, add("e" + i + j, dist(points[i], points[j]))]);
    for (let i of I)
      row(
        edges.filter(([a, b]) => a == i || b == i).map((e) => e[2]),
        "=",
        2,
      );
    for (let m = 1; m < 2 ** (n - 1); m++) {
      let A = I.filter((i) => (m >> i) & 1);
      if (A.length >= 3 && A.length <= n - 3)
        row(
          edges
            .filter(([i, j]) => A.includes(i) && A.includes(j))
            .map((e) => e[2]),
          "<=",
          A.length - 1,
        );
    }
  }
  if (k === 1)
    row(
      J.map((i) => add("x" + i, values[i])),
      "<=",
      n,
      weights,
    );
  if (k === 2) {
    let T = sum(times.slice(0, n)),
      x = I.map((i) => add("x" + i)),
      z = seq(Math.ceil(Math.log2(T + 1))).map((i) => add("z" + i, 2 ** i));
    for (let sign of [1, -1])
      row([...x, ...z], "<=", sign === 1 ? 0 : -T, [
        ...I.map((i) => sign * times[i]),
        ...z.map((j) => -c[j]),
      ]);
  }
  if ([3, 7, 8].includes(k)) {
    S.forEach((j) => add("y" + j, k === 8 ? 0 : k === 7 ? 1 : n));
    if (k === 8)
      row(
        S.map((j) => "y" + j),
        "<=",
        n,
      );
    clients.forEach((p, i) => {
      let A = S.filter((j) => dist(p, sites[j]) <= (k === 7 ? n : 43)).map(
        (j) => "y" + j,
      );
      if (k === 7) row(A, ">=", 1);
      if (k === 8)
        row([...A, add("v" + i, 1)], ">=", 0, [...A.map(() => 1), -1]);
      if (k === 3)
        one(
          S.map((j) => {
            let x = add("x" + i + j, Math.round(dist(p, sites[j]) / 4));
            link(x, "y" + j);
            return x;
          }),
        );
    });
  }
  if (k === 4) {
    J.forEach((j) => add("y" + j, 1));
    J.forEach((i) => one(seq(i + 1).map((j) => add("x" + i + j))));
    J.forEach((j) => {
      let a = J.slice(j);
      row([...a.map((i) => "x" + i + j), "y" + j], "<=", 0, [
        ...weights.slice(j),
        -n,
      ]);
    });
  }
  if (k === 5) {
    I.forEach((i) =>
      one(
        I.map((j) => add("x" + i + j, 2 + ((7 * i + 3 * j + i * j * 5) % 11))),
      ),
    );
    I.forEach((j) => one(I.map((i) => "x" + i + j)));
  }
  if (k === 6) {
    roads.forEach(([i, j, w], l) => add("e" + i + j, w || n));
    seq(7).forEach((i) => {
      let A = roads.filter(([a, b]) => a === i || b === i);
      row(
        A.map(([a, b]) => "e" + a + b),
        "=",
        i === 0 ? 1 : i === 4 ? -1 : 0,
        A.map(([a]) => (a === i ? 1 : -1)),
      );
    });
  }
  const data = [
    { coordinates: points.slice(0, n) },
    { weights, values },
    { hours: times.slice(0, n) },
    { clients, sites },
    { weights },
    { costs: I.map((i) => I.map((j) => c["x" + i + j])) },
    { arcs: roads.map(([i, j, v]) => [i, j, v || n]) },
    { sites, clients },
    { sites, clients, radius: 43 },
  ][k];
  return {
    problem: ids[k],
    parameter: settings[k][0],
    value: n,
    max,
    c,
    rows,
    data,
    encoding: "binary",
  };
}
