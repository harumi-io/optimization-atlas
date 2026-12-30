// Exact search for small integer-coefficient binary examples. Reject malformed rows before bounding.
function solve({ max, c, rows }) {
  if (Object.values(c).some((v) => !Number.isSafeInteger(v)))
    throw Error("Invalid objective");
  for (const [keys, coeff, sense, b] of rows) {
    if (
      keys.length !== coeff.length ||
      new Set(keys).size !== keys.length ||
      !["<=", "=", ">="].includes(sense) ||
      keys.some((t) => !Object.hasOwn(c, t)) ||
      ![...coeff, b].every(Number.isSafeInteger)
    )
      throw Error("Invalid constraint");
  }
  let keys = Object.keys(c),
    N = keys.length,
    best = Infinity,
    answer = null,
    x = {},
    s = max ? -1 : 1;
  let R = rows.map(([a, w, o, b]) => [
    sum(w.map((v) => Math.min(0, v))),
    sum(w.map((v) => Math.max(0, v))),
    o,
    b,
  ]);
  let links = keys.map((t) =>
    rows.flatMap(([a, w], i) =>
      a.includes(t) ? [[R[i], w[a.indexOf(t)]]] : [],
    ),
  );
  let lo = sum(keys.map((t) => Math.min(0, c[t] * s)));
  function visit(i, v, bound) {
    if (v + bound >= best) return;
    if (i === N) {
      best = v;
      answer = { ...x };
      return;
    }
    let t = keys[i],
      cost = c[t] * s;
    for (let h = 0; h < 2; h++) {
      let b = cost < 0 ? 1 - h : h,
        ok = true;
      x[t] = b;
      for (let [r, w] of links[i]) {
        r[0] += w * b - Math.min(0, w);
        r[1] += w * b - Math.max(0, w);
        if ((r[2] != ">=" && r[0] > r[3]) || (r[2] != "<=" && r[1] < r[3]))
          ok = false;
      }
      if (ok) visit(i + 1, v + b * cost, bound - Math.min(0, cost));
      for (let [r, w] of links[i]) {
        r[0] -= w * b - Math.min(0, w);
        r[1] -= w * b - Math.max(0, w);
      }
    }
  }
  if (
    !R.some(
      (r) => (r[1] < r[3] && r[2] != "<=") || (r[0] > r[3] && r[2] != ">="),
    )
  )
    visit(0, 0, lo);
  return { x: answer, cost: best * s };
}
