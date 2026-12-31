// Small, finite educational instances. Each generator emits an integer binary model.
const series = [],
  range = (a, b) => seq(b - a + 1).map((i) => a + i),
  total = (a, f) => sum(a.map(f)),
  hi = (a) => Math.max(...a),
  lo = (a) => Math.min(...a),
  az = (i) => "ABCDEFGHIJKLMN"[i],
  list = (a) => a.map(az).join(" · ");
function permutations(a) {
  return a.length
    ? a.flatMap((i) =>
        permutations(a.filter((j) => j !== i)).map((b) => [i, ...b]),
      )
    : [[]];
}
function subsets(a) {
  return seq(2 ** a.length).map((m) => a.filter((_, i) => (m >> i) & 1));
}
function entry(
  id,
  group,
  title,
  param,
  unit,
  summary,
  practice,
  vars,
  formula,
  related,
  link,
  build,
  aliases = "",
) {
  const i = slotFor(id);
  if (ids[i] !== undefined) throw new Error("Duplicate registration: " + id);
  names[i] = title;
  ids[i] = id;
  families[i] = group;
  settings[i] = param;
  copy[i] = [summary, practice, vars, formula.replaceAll("@", "\\"), unit];
  relations.push([i, slotFor(related), link]);
  series[i] = { build, aliases };
}
function make(i, n) {
  let m = {
    problem: ids[i],
    parameter: settings[i][0],
    value: n,
    max: false,
    c: {},
    rows: [],
    data: {},
  };
  let add = (key, cost = 0) => {
      m.c[key] = cost;
      return key;
    },
    row = (keys, op, rhs, w = keys.map(() => 1)) =>
      m.rows.push([keys, w, op, rhs]),
    one = (a) => row(a, "=", 1);
  function plans(A, max = false) {
    m.max = max;
    m.options = A.map((t) => t.label);
    m.encoding = "enumerated-plan";
    m.candidates = A.map(({ value, label, ...details }) => details);
    one(A.map((t, j) => add("p" + j, t.value)));
    return (x) => A.find((_, j) => x["p" + j]);
  }
  let show = series[i].build({ n, m, add, row, one, plans });
  m.encoding ??= "binary";
  return { m, show };
}
const planText =
  "Each p in P is a candidate plan for this small instance. Binary zₚ selects one plan. Its score is computed before selection. ";
const planEq = (score, max = false) =>
  "@" +
  (max ? "max" : "min") +
  "@ &@sum_{p@in P} c_p z_p@@&c_p=" +
  score +
  "@@&@sum_{p@in P}z_p=1,@quad z_p@in@{0,1@}";
const roadPoints = [
    [142, 84],
    [30, 53],
    [95, 25],
    [238, 27],
    [283, 108],
    [78, 126],
  ],
  customers = range(1, 5),
  demand = [0, 2, 3, 1, 2, 2],
  prizes = [0, 9, 7, 12, 11, 5];
const lengthOf = (a, b) => Math.round(dist(roadPoints[a], roadPoints[b]) / 10);
const closed = (a) => [0, ...a, 0],
  miles = (a) => total(a.slice(1), (b, i) => lengthOf(a[i], b)),
  pathName = (a) => a.map((i) => (i ? az(i - 1) : "Depot")).join(" → ");
