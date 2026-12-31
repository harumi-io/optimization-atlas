const { parseHTML, source } = require("./shared.cjs"),
  vm = require("node:vm"),
  fs = require("node:fs"),
  path = require("node:path");
const read = (p) => fs.readFileSync(p, "utf8"),
  write = (p, s) => {
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, s);
  };
const origin = new URL(process.env.ATLAS_ORIGIN || "http://localhost:8000")
  .origin;
const branded = process.env.ATLAS_BRAND === "harumi";
let template = read("template.html");
const code = source();
if (branded) {
  template = template
    .replace("</head>", '<link rel="icon" href="/symbol.svg"></head>')
    .replace(
      '<span class="wordmark">Optimization Atlas</span>',
      '<img src="/harumi.svg" width="139" alt="Harumi">',
    );
}
const math = require("katex");
write("dist/atlas.js", code);
for (let f of ["theme.css", "style.css"])
  fs.copyFileSync("src/" + f, "dist/" + f);
write(
  "dist/notices/index.html",
  '<!doctype html><html lang="en"><meta charset="utf-8"><title>Third-party licenses</title><h1>Third-party licenses</h1>' +
    fs
      .readdirSync("notices")
      .map((f) => '<p><a href="' + f + '">' + f + "</a></p>")
      .join("") +
    "</html>",
);
if (branded) {
  for (const asset of ["harumi.svg", "symbol.svg", "lakeside-mill-1800.webp"])
    fs.copyFileSync("brand/" + asset, "dist/" + asset);
  fs.copyFileSync("brand/NOTICE.txt", "dist/notices/Harumi.txt");
  fs.appendFileSync(
    "dist/style.css",
    '\n.hero:before{background:url("/lakeside-mill-1800.webp") center 52%/cover}\n',
  );
  const notices = "dist/notices/index.html";
  write(
    notices,
    read(notices).replace(
      "</html>",
      '<p><a href="Harumi.txt">Harumi artwork</a></p></html>',
    ),
  );
} else {
  for (const asset of [
    "harumi.svg",
    "symbol.svg",
    "lakeside-mill-1800.webp",
    "notices/Harumi.txt",
  ])
    fs.rmSync("dist/" + asset, { force: true });
}
write(
  "dist/404.html",
  '<!doctype html><html lang="en"><meta charset="utf-8"><title>Page not found</title><h1>Page not found</h1><a href="/">Optimization Atlas</a></html>',
);
// Keep legacy URLs for cached HTML. New pages request the exact assets built with them.
const { createHash } = require("node:crypto");
for (const file of ["atlas.js", "theme.css", "style.css"]) {
  const bytes = fs.readFileSync("dist/" + file);
  const version = createHash("sha256").update(bytes).digest("hex").slice(0, 16);
  const asset = file.replace(".", "." + version + ".");
  write("dist/" + asset, bytes);
  template = template.replace('"' + file + '"', '"/' + asset + '"');
}
const kdir = "node_modules/katex/dist/";
for (let f of ["katex.min.js", "katex.min.css", "fonts"])
  fs.cpSync(kdir + f, "dist/" + f, { recursive: true });
fs.cpSync("notices", "dist/notices", { recursive: true });
for (let [font, axis, out] of [
  ["newsreader", "standard", "news"],
  ["instrument-sans", "wght", "sans"],
])
  fs.copyFileSync(
    "node_modules/@fontsource-variable/" +
      font +
      "/files/" +
      font +
      "-latin-" +
      axis +
      "-normal.woff2",
    "dist/" + out + ".woff2",
  );
const render = new vm.Script(
  code + "\n;({ids,names,copy,families,catalog:labs.catalog,routeURL,finder,trackIds:tracks.map(t=>t[0])})",
);
function page(key,br=false) {
  const { document, html, close } = parseHTML(template);
  const locale=br?"pt-BR":"en";
  document.documentElement.lang=locale;
  document.body.dataset.page = key;
  const env = {
    document,
    window: { scrollTo() {} },
    location: { hash: "", search: "" },
    localStorage: { getItem() {} },
    clearInterval() {},
    URLSearchParams,
    console,
    katex: {
      render(t, el, o) {
        el.innerHTML = math.renderToString(t, { ...o, throwOnError: true });
      },
    },
  };
  const { ids, names, copy, families, catalog, routeURL, finder, trackIds } =
    render.runInNewContext(env);
  const i = ids.indexOf(key),
    al = catalog.find((a) => "algorithms/" + a[1] === key),
    url = origin + routeURL(key);
  let h = document.querySelector("h1").textContent;
  let title =
    key === "library"
      ? "Optimization Atlas | Interactive Operations Research Models"
      : h +
        (i >= 0
          ? " — Model and Python Example"
          : al
            ? " — Interactive Guide"
            : "") +
        " | Optimization Atlas";
  let desc =
    i >= 0
      ? copy[i][0] +
        " Explore the " +
        names[i] +
        " formulation, solve a small instance and download Python, Pyomo and OR-Tools examples."
      : al
        ? al[3] +
          " Step through " +
          al[0] +
          " with adjustable inputs and an interactive visualization."
        : document.querySelector("main p").textContent;
  if(br){
    title=key==="library"?"Optimization Atlas | Modelos interativos de pesquisa operacional":h+(i>=0?" — Modelo e exemplo em Python":al?" — Guia interativo":"")+" | Optimization Atlas";
    if(i>=0) desc=copy[i][0]+" Explore a formulação de "+names[i]+" e baixe exemplos em Python, Pyomo e OR-Tools.";
    if(al) desc=al[3]+" Experimente "+al[0]+" com parâmetros ajustáveis e uma visualização passo a passo.";
  }
  document.title = title;
  document
    .querySelector("meta[name=description]")
    .setAttribute("content", desc);
  const tag = (name, attrs) => {
    let e = document.createElement(name);
    for (let [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    document.head.appendChild(e);
    return e;
  };
  tag("link", { rel: "canonical", href: url });
  const routePath = routeURL(key).replace(/^\/pt-br\//,"/");
  for(const hreflang of ["en","pt-BR","x-default"]) tag("link",{rel:"alternate",hreflang,href:origin+(hreflang==="pt-BR"?"/pt-br":"")+routePath});
  for (let [k, v] of Object.entries({
    title,
    description: desc,
    type: i >= 0 || al ? "article" : "website",
    url,
    site_name: "Optimization Atlas",
  }))
    tag("meta", { property: "og:" + k, content: v });
  tag("meta", { name: "twitter:card", content: "summary" });
  if (key === "saved")
    tag("meta", { name: "robots", content: "noindex,follow" });
  const graph = [
    {
      "@type":
        i >= 0 || al
          ? "LearningResource"
          : ["library", "algorithms"].includes(key)
            ? "CollectionPage"
            : "WebPage",
      name: h,
      url,
      description: desc,
      inLanguage: locale,
      isPartOf: {
        "@type": "WebSite",
        name: "Optimization Atlas",
        url: origin + routeURL("library"),
      },
    },
  ];
  if (key !== "library") {
    let levels = [["Optimization Atlas", origin + routeURL("library")]];
    if (al) levels.push([br?"Algoritmos":"Algorithms", origin + routeURL("algorithms")]);
    levels.push([h, url]);
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: levels.map(([name, item], j) => ({
        "@type": "ListItem",
        position: j + 1,
        name,
        item,
      })),
    });
  }
  tag("script", { type: "application/ld+json" }).textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  });
  write("dist" + routeURL(key) + "index.html", html());
  close();
  return { url, ids, catalog, finder, names, trackIds };
}
let { url, ids, catalog, finder, names, trackIds } = page("library"),
  urls = [url,page("library",true).url];
for (let k of [
  "learning-paths",
  "linear-programming",
  ...trackIds.map(id=>"learning-paths/"+id),
  "finder",
  "map",
  "algorithms",
  ...ids,
  ...catalog.map((a) => "algorithms/" + a[1]),
])
  urls.push(page(k).url,page(k,true).url);
page("saved");page("saved",true);
write(
  "dist/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => "<url><loc>" + u + "</loc></url>").join("\n") +
    "\n</urlset>",
);
write(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n",
);
console.log(
  urls.length,
  "sitemap entries",
  catalog.length,
  "algorithms",
  ids.length,
  "problems",
);
for (let s of finder.examples)
  console.log(finder.rank(s).map((a) => names[a.i]));
