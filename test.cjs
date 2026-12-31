const fs = require("node:fs"),
  assert = require("node:assert"),
  { parseHTML, core } = require("./shared.cjs");
const urls = [
  ...fs.readFileSync("dist/sitemap.xml", "utf8").matchAll(/<loc>(.*?)<\/loc>/g),
].map((m) => m[1]);
assert.equal(new Set(urls).size, 168);
const assets = ["atlas.js", "theme.css", "style.css"].map((file) => {
  const bytes = fs.readFileSync("dist/" + file);
  const version = require("node:crypto").createHash("sha256").update(bytes).digest("hex").slice(0, 16);
  const path = "/" + file.replace(".", "." + version + ".");
  assert.deepStrictEqual(fs.readFileSync("dist" + path), bytes);
  return file.endsWith(".js") ? 'script[src="' + path + '"]' : 'link[href="' + path + '"]';
});
let links = 0,
  titles = new Set(),
  descriptions = new Set();
for (let url of urls) {
  let p = new URL(url).pathname,
    { document: d, close } = parseHTML(
      fs.readFileSync("dist" + p + "index.html", "utf8"),
    );
  for (const asset of assets) assert(d.querySelector(asset), url + " missing " + asset);
  assert.equal(d.querySelectorAll("h1").length, 1);
  assert.equal(
    d.querySelector("link[rel=canonical]").getAttribute("href"),
    url,
  );
  const br=p.startsWith("/pt-br/");
  assert.equal(d.documentElement.lang,br?"pt-BR":"en");
  for(const lang of ["en","pt-BR","x-default"]){
    const alt=d.querySelector('link[hreflang="'+lang+'"]');
    assert.equal(alt.getAttribute("href"),new URL((lang==="pt-BR"?"/pt-br":"")+p.replace(/^\/pt-br\//,"/"),url).href);
  }
  for(const a of d.querySelectorAll('a[href^="/"]:not(.language)')){
    const href=a.getAttribute("href");
    if(href!=="/notices/")assert.equal(href.startsWith("/pt-br/"),br,url+" -> "+href);
  }
  titles.add(d.title);
  descriptions.add(
    d.querySelector("meta[name=description]").getAttribute("content"),
  );
  JSON.parse(d.querySelector('script[type="application/ld+json"]').textContent);
  for (let l of d.querySelectorAll("a[href]")) {
    let dest = l.getAttribute("href");
    if (dest.startsWith("https:")) continue;
    assert(dest.startsWith("/"), dest);
    assert(
      fs.existsSync("dist" + new URL(dest, url).pathname + "index.html"),
      dest,
    );
    links++;
  }
  if (p.startsWith("/problems/"))
    assert(
      d.querySelector(".katex") &&
        d.querySelector("#examples pre").textContent.includes("import json"),
      url,
    );
  if (p.startsWith("/problems/"))
    assert(d.querySelectorAll('a[href^="/algorithms/"]').length > 1, url);
  close();
}
assert.equal(titles.size, 168);
assert.equal(descriptions.size, 168);
console.log(
  "URLs, links, titles, descriptions",
  urls.length,
  links,
  titles.size,
  descriptions.size,
);
const { labs, finder, names } = core();
for (let [i, s] of names.entries()) assert.equal(finder.rank(s)[0].i, i, s);
let tests = 0;
for (let [i, a] of labs.catalog.entries()) {
  let [label, l, h] = a[4];
  for (let n = l; n <= h; n++) {
    let steps = a[5](n, 42),
      last = steps.at(-1).answer;
    assert(
      steps.every(
        (s) =>
          Number.isFinite(s.answer) && !s.g.match(/NaN|Infinity|undefined/),
      ),
      a[0],
    );
    if (i === 0)
      assert(Math.abs(last - (7 * (45 - n) + 9 * (3 * n - 15)) / 8) < 1e-6);
    if (i === 1) {
      let opt = 0;
      for (let mask = 0; mask < 16; mask++) {
        let w = 0,
          v = 0;
        for (let j = 0; j < 4; j++)
          if ((mask >> j) & 1) {
            w += [6, 5, 3, 2][j];
            v += [13, 10, 5, 3][j];
          }
        if (w <= n) opt = Math.max(opt, v);
      }
      assert.equal(last, opt);
    }
    if (i === 2) {
      let opt = Infinity;
      for (let a = 0; a <= 5; a++)
        for (let b = 0; b <= 7; b++)
          if (a + b <= n)
            opt = Math.min(
              opt,
              21 * (a > 0) + 23 * (b > 0) + a + 4 * b + 9 * (n - a - b),
            );
      assert.equal(last, opt);
    }
    if (i >= 3 && i <= 10)
      assert(
        steps.every(
          (s, j) => s.answer >= 590 && (!j || s.answer <= steps[j - 1].answer),
        ),
      );
    if (i === 11)
      assert(Math.abs(last - (n >= 2.5 ? n * 0.5 + 1.25 : (n + 5) / 3)) < 1e-6);
    if (i === 12) assert.equal(last, Math.max(3 * n, 2 * n + 6));
    if (i === 13)
      assert(steps.every((t) => t.answer + 1e-7 >= t.metrics.Optimum));
    if (i === 14) assert(last < 10 * n && last > 10 * n - 0.03);
    if (i === 15) {
      let opt = 0;
      for (let m = 0; m < 16; m++) {
        let w = 0,
          v = 0;
        for (let j = 0; j < 4; j++)
          if ((m >> j) & 1) {
            w += 2 + j;
            v += [3, 5, 6, 8][j];
          }
        if (w <= n) opt = Math.max(opt, v);
      }
      assert.equal(last, opt);
    }
    tests++;
  }
}
console.log("Algorithm configurations", tests);
for (let i = 0; i < names.length; i++)
  assert(
    labs.catalog.some((a) => a[9].includes(i)),
    names[i],
  );

const { solve } = core();
assert.equal(solve({ c: {}, rows: [[[], [], "<=", -1]] }).x, null);
assert.throws(() =>
  solve({ c: { a: 1 }, rows: [[["a", "a"], [1, 2], "=", 1]] }),
);
assert.throws(() => solve({ c: { a: 1 }, rows: [[["b"], [1], "=", 1]] }));

const repo = "https://github.com/harumi-io/optimization-atlas";
for (const url of [...urls, new URL("/saved/", urls[0]).href]) {
  const html = fs.readFileSync(
    "dist" + new URL(url).pathname + "index.html",
    "utf8",
  );
  for (const href of [repo, repo + "/blob/main/CONTRIBUTING.md"])
    assert(html.includes('href="' + href + '"'), url);
  if (process.env.ATLAS_BRAND === "harumi") {
    assert(
      html.includes('src="/harumi.svg"') && html.includes('href="/symbol.svg"'),
      url,
    );
    assert(url.startsWith("https://atlas.harumi.io/"), url);
  }
}
