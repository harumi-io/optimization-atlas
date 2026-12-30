const { ids, settings, model, solve, pythonScript } =
  require("../shared.cjs").core();
for (let [i, [, lo, hi, d]] of settings.entries())
  for (let n = lo; n <= hi; n++) {
    const m = model(i, n);
    console.log(
      JSON.stringify({
        i,
        n,
        id: ids[i],
        m,
        ...solve(m),
        scripts: n === d ? [0, 1, 2].map((t) => pythonScript(i, t, m)) : null,
      }),
    );
  }
