const assert = require("node:assert/strict");
const { source } = require("../shared.cjs");
const {
  linearLab: lab,
  tracks,
  examItems,
} = Function(source(false) + ";return {linearLab,tracks,examItems}")();
const near = (x, y) => assert(Math.abs(x - y) < 1e-7, x + " != " + y);
assert.equal(tracks.length, 9);
for (const [id, , , lessons] of tracks) {
  assert.equal(new Set(lessons.map((l) => l[0])).size, 5);
  assert.equal(examItems[id].length, 2);
}
const standard = lab.solve(lab.defaults);
assert.deepEqual(standard.best, [[2, 4]]);
assert.equal(standard.value, 14);
assert.equal(lab.solve([4, 2, 8, 10, 6]).status, "multiple");
assert.equal(lab.solve(lab.defaults, "open").status, "open");
assert.equal(lab.solve(lab.defaults, "empty").status, "empty");
let count = 0;
for (let a = 1; a <= 8; a++)
  for (let b = 1; b <= 8; b++)
    for (let i = 2; i <= 14; i++)
      for (let j = 2; j <= 14; j++)
        for (let k = 1; k <= 12; k++) {
          const params = [a, b, i, j, k],
            m = lab.solve(params);
          const opt = m.frames.at(-1),
            [u, v, w] = m.sensitivity.map((r) => r.price);
          near(m.value, opt.table[3][5]);
          near(m.value, i * u + j * v + k * w);
          assert(u >= -1e-8 && v >= -1e-8 && w >= -1e-8);
          assert(2 * u + v + w >= a - 1e-8 && u + 2 * v >= b - 1e-8);
          for (const {
            point: [x, y],
          } of m.frames) {
            assert(
              x >= -1e-8 &&
                y >= -1e-8 &&
                x <= k + 1e-8 &&
                2 * x + y <= i + 1e-8 &&
                x + 2 * y <= j + 1e-8,
            );
          }
          m.sensitivity.forEach(({ price, low, high }, index) => {
            const cap = params[index + 2];
            assert(low <= cap + 1e-8 && high >= cap - 1e-8);
            if (count % 71 === 0)
              for (const limit of [
                low,
                Number.isFinite(high) ? high : cap + 1,
              ]) {
                const next = params.slice();
                next[index + 2] = Math.max(0, limit);
                near(lab.solve(next).value, m.value + price * (limit - cap));
              }
          });
          count++;
        }
console.log(count, "LP settings passed primal, dual and graphical checks");
