const fs = require("fs"),
  assert = require("node:assert");
const { JSDOM } = require("jsdom");
const { ids, settings, solve, model } = require("../shared.cjs").core();
let count = 0,
  bad = 0;
const dom = new JSDOM(fs.readFileSync("template.html", "utf8"), {
  url: "http://localhost:8000/",
  runScripts: "outside-only",
});
const w = dom.window,
  d = w.document;
w.scrollTo = () => {};
w.eval(fs.readFileSync("dist/katex.min.js", "utf8"));
w.eval(fs.readFileSync("dist/atlas.js", "utf8"));
for (let [i, id] of ids.entries()) {
  d.body.dataset.page = id;
  w.route();
  let [, l, h] = settings[i];
  for (let n = l; n <= h; n++) {
    w.update(String(n));
    let view = d.querySelector("#visual").innerHTML;
    let result = d.querySelector("#result h3").textContent;
    let { x, cost } = solve(model(i, n));
    assert(x ? parseFloat(result) === cost : result === "Infeasible", [
      i,
      n,
      result,
      cost,
    ]);
    if (!x) bad++;
    assert(!/NaN|undefined|Infinity/.test(view), [i, n]);
    count++;
  }
}
assert.equal(count, 1096);
assert.equal(bad, 23);
console.log(count, "UI states,", bad, "infeasible");
w.close();
