const $ = (s) => document.querySelector(s),
  main = $("main"),
  palette = [
    ["dew", "pine"],
    ["shell", "oxide"],
    ["mist", "marine"],
  ],
  // One palette index per item, ordered so that cards side by side or stacked
  // in the three-column grid never share a color. Extend when adding items.
  tones = "10102021202010121002121002121010202110202110202120212120201",
  labTones = "1020122011221002",
  theme = (k, order = tones) => {
    let [b, i] = palette[order[k] ?? k % 3];
    return 'style="--bg:var(--' + b + ");--ink:var(--" + i + ')"';
  };
const paths = {
  alg: "M4 19V12M12 19V5M20 19V9",
  save: "M5 3H19V21L12 16 5 21Z",
  grid: "M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z",
  list: "M3 5H5M9 5H21M3 12H5M9 12H21M3 19H5M9 19H21",
  search: "M20 20L16 16M18 10.5A7.5 7.5 0 1 1 3 10.5A7.5 7.5 0 1 1 18 10.5",
  map: "M6 8L10 16M14 16L18 8M3 5A3 3 0 1 0 9 5A3 3 0 1 0 3 5M9 18A3 3 0 1 0 15 18A3 3 0 1 0 9 18M15 5A3 3 0 1 0 21 5A3 3 0 1 0 15 5",
};
const icon = (p, on = false) =>
  `<svg width="19" height="19" viewBox="0 0 24 24" fill="${on ? "currentColor" : "none"}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true"><path d="${paths[p]}"/></svg>`;
function loadSaved() {
  try {
    return readBookmarks(localStorage, ids);
  } catch {
    return [];
  }
}
let saved = loadSaved(),
  filter = "All",
  q = "",
  layout = "grid",
  page,
  k,
  n;
function save(i) {
  saved = saved.includes(ids[i])
    ? saved.filter((t) => t !== ids[i])
    : saved.concat(ids[i]);
  try {
    localStorage.setItem("atlas-saved", JSON.stringify(saved));
  } catch {
    alert(
      lang("Bookmarks are available only on this page because browser storage is disabled.","O armazenamento está desativado. Os favoritos só ficarão disponíveis nesta página."),
    );
  }
  if (k < 0) cards();
  else {$("#bookmark").innerHTML = bookmark(i);localize($("#bookmark"));}
}
function bookmark(i) {
  return (
    icon("save", saved.includes(ids[i])) +
    " " +
    (saved.includes(ids[i]) ? lang("Saved","Salvo") : lang("Save","Salvar"))
  );
}
function draw(k, n, x, full = false) {
  let svg = "",
    ink = "currentColor",
    light = "#fffdf6",
    accent = ["#c06b3b", "#99441f", "#516f91"][tones[k]],
    I = seq(n),
    J = seq(6);
  const line = ([a, b], [c, d], active = true) =>
      (svg += `<path d="M${a} ${b}L${c} ${d}" fill="none" stroke="currentColor" stroke-width="${active ? 2.4 : 1}" ${active ? "" : 'opacity=".3" stroke-dasharray="4 4"'}/>`),
    dot = ([a, b], f = light, r = 6) =>
      (svg += `<circle cx="${a}" cy="${b}" r="${r}" fill="${f}" stroke="currentColor" stroke-width="2"/>`),
    box = (a, b, w, h, f, op = 1) =>
      (svg += `<rect x="${a}" y="${b}" width="${w}" height="${h}" rx="3" fill="${f}" fill-opacity="${op}" stroke="currentColor" stroke-width="1.4"/>`),
    label = (a, b, s, f = ink) =>
      (svg += `<text x="${a}" y="${b + 4}" fill="${f}" text-anchor="middle" font-size="11" font-weight="600">${s}</text>`);
  if (k >= 9) {
    let r = full ? liveView : thumbs[k],
      colors = [ink, "#b65a2e", "#516f91", "#686022", "#833154", "#198570"];
    const segment = ([a, b], [c, d], color, width = 2.2, opacity = 1) =>
      (svg += `<path d="M${a} ${b}L${c} ${d}" stroke="${color}" stroke-width="${width}" opacity="${opacity}" stroke-linecap="round"/>`);
    if (!r) label(157, 77, "No feasible plan");
    else if (r.paths) {
      r.paths.forEach((path, j) =>
        path.slice(1).forEach((b, i) => {
          let a = path[i],
            p = r.points[a],
            q = r.points[b];
          segment(p, q, colors[j]);
          if (full && a !== b) {
            let dx = q[0] - p[0],
              dy = q[1] - p[1];
            svg += `<path transform="translate(${p[0] + dx * 0.58} ${p[1] + dy * 0.58}) rotate(${(Math.atan2(dy, dx) * 180) / Math.PI})" fill="${colors[j]}" d="M-4 -4L4 0L-4 4Z"/>`;
          }
        }),
      );
      r.points.forEach((p, i) => {
        dot(p, i ? light : ink, 9);
        label(...p, i ? az(i - 1) : "0", i ? ink : light);
      });
    } else if (r.bars) {
      let count = hi(r.bars.map((a) => a[0])) + 1,
        max = r.scale || hi(r.bars.map((a) => a[1] + a[2])),
        h = Math.min(38, 116 / count),
        u = 258 / max;
      r.bars.forEach(([i, s, d, t, off]) => {
        let y = 77 + (i - count / 2) * h;
        box(
          28 + s * u,
          y + 2,
          d * u - 2,
          h - 4,
          ink,
          off ? 0.06 : t.charCodeAt(0) % 2 ? 0.88 : 0.24,
        );
        label(
          28 + (s + d / 2) * u - 1,
          y + h / 2,
          t,
          !off && t.charCodeAt(0) % 2 ? light : ink,
        );
      });
      for (let i of [0, Math.ceil(max / 2), max]) {
        let a = 28 + i * u;
        line([a, 14], [a, 136], false);
        label(a, 143, i);
      }
    } else if (r.edges) {
      let P = [
        [25, 77],
        [111, 25],
        [111, 129],
        [204, 25],
        [204, 129],
        [288, 77],
      ];
      r.edges.forEach(([a, b], j) => {
        let on = r.active.includes(j);
        segment(P[a], P[b], on ? "#ae4d24" : ink, on ? 3 : 1.3, on ? 1 : 0.42);
      });
      r.edges.forEach(([a, b], j) => {
        let h = (P[a][0] + P[b][0]) / 2,
          v = (P[a][1] + P[b][1]) / 2;
        if (r.values.length) {
          dot([h, v], light, 8);
          label(h, v, r.values[j]);
        }
      });
      P.forEach((p, i) => {
        let g = r.groups[i],
          f = g === undefined || (g === 0 && k !== 43) ? light : colors[g];
        dot(p, f, 11);
        label(...p, az(i), f === light ? ink : light);
      });
    } else if (r.columns) {
      let a = r.columns,
        w = 252 / a.length,
        base = lo([0, ...a]),
        u = 92 / Math.max(1, hi([0, ...a]) - base),
        y = 118 + u * base;
      line([27, y], [287, y], true);
      a.forEach((v, i) => {
        let x = 31 + i * w,
          c = r.groups ? (r.groups[i] ? colors[1] : ink) : ink;
        if (v)
          box(
            x + 4,
            v > 0 ? y - u * v : y,
            w - 12,
            Math.abs(v * u),
            c,
            r.groups ? (r.groups[i] ? 0.85 : 0.17) : 0.27 + 0.55 * (i % 2),
          );
        label(x + w / 2 - 2, y - u * v + (v >= 0 ? -10 : 9), v);
        label(x + w / 2 - 2, 142, r.labels[i]);
      });
    } else if (r.locations) {
      if (k === 58) segment(...r.locations.map((j) => sites[j]), "#bf5328", 3);
      r.links.forEach(([i, j]) =>
        segment(r.clients[i], sites[j], ink, 1.5, 0.66),
      );
      r.clients.forEach((p, i) => {
        dot(p, ink, 3);
        if (full) label(p[0], p[1] + 13, i + 1);
      });
      sites.forEach(([x, y], j) => {
        let open = r.locations.includes(j);
        box(x - 9, y - 9, 18, 18, open ? "#a74d26" : light);
        label(x, y, az(j), open ? light : ink);
      });
    }
  } else if (k === 0 || k === 6) {
    let E =
      k === 0
        ? I.flatMap((i) => I.filter((j) => j > i).map((j) => [i, j]))
        : roads;
    for (let active of [false, true])
      for (let [a, b] of E)
        if (!!x["e" + a + b] === active) line(points[a], points[b], active);
    I = seq(k ? 7 : n);
    I.forEach((i) => {
      dot(points[i], i === 0 || (k && i === 4) ? accent : light, full ? 10 : 6);
      if (full)
        label(
          ...points[i],
          String.fromCharCode(65 + i),
          i === 0 || (k && i === 4) ? light : ink,
        );
    });
  }
  if (k === 1 || k === 4) {
    let count = k === 1 ? 1 : sum(J.map((j) => x["y" + j])),
      width = 216 / count;
    for (let j = 0; j < count; j++) {
      let a = 52 + j * (width + 5) - count * 2,
        h = 0;
      box(a, 23, width, 110, light, 0.5);
      let items = J.filter((i) => x["x" + i + (k === 1 ? "" : j)]);
      if (k === 1) {
        let pos = a;
        items.forEach((i, t) => {
          let w = (weights[i] * width) / n;
          box(pos + 2, 26, w - 4, 104, ink, [0.85, 0.26, 0.52, 0.14][t % 4]);
          label(pos + w / 2, 78, weights[i], t % 4 === 0 ? light : ink);
          pos += w;
        });
      } else
        items.forEach((i, t) => {
          let w = (weights[i] * 110) / n;
          h += w;
          box(a + 2, 135 - h, width - 4, w - 4, ink, t % 2 ? 0.25 : 0.8);
          label(
            a + width / 2,
            133 - h + w / 2,
            weights[i],
            t % 2 ? ink : light,
          );
        });
    }
  }
  if (k === 2) {
    let X = sum(I.map((i) => times[i] * x["x" + i])),
      Y = sum(times.slice(0, n)) - X,
      M = Math.max(X, Y);
    for (let j = 0; j < 2; j++) {
      let a = 43,
        b = 36 + j * 48;
      label(25, b + 16, "AB"[j]);
      I.filter((i) => x["x" + i] !== j).forEach((i, t) => {
        let w = (times[i] * 244) / M;
        box(a, b, w - 3, 32, ink, [0.9, 0.25, 0.5, 0.15][t % 4]);
        label(a + w / 2 - 2, b + 16, "J" + (i + 1), t % 4 === 0 ? light : ink);
        a += w;
      });
    }
    for (let i = 0; i <= M; i += Math.ceil(M / 6)) {
      let a = 43 + (i * 244) / M;
      label(a, 134, i);
      line([a, 22], [a, 122], false);
    }
  }
  if (k === 5) {
    let pos = (j, i) => [76 + 162 * j, 20 + (i * 112) / (n - 1)];
    for (let t of [0, 1])
      for (let i of I)
        for (let j of I)
          if (x["x" + i + j] === t) line(pos(0, i), pos(1, j), t);
    for (let j of [0, 1])
      I.forEach((i) => {
        dot(pos(j, i), j ? ink : light);
        label(j ? 258 : 56, pos(j, i)[1], (j ? "J" : "T") + (i + 1));
      });
  }
  if ([3, 7, 8].includes(k)) {
    sites.forEach((p, j) => {
      if (x["y" + j] && k !== 3)
        svg += `<circle cx="${p[0]}" cy="${p[1]}" r="${k === 7 ? n : 43}" fill="currentColor" fill-opacity=".09" stroke="currentColor" stroke-dasharray="3 3"/>`;
    });
    clients.forEach((p, i) => {
      sites.forEach((s, j) => {
        if (x["x" + i + j]) line(p, s);
      });
      dot(p, k === 8 && !x["v" + i] ? light : ink, 3.5);
    });
    sites.forEach(([a, b], j) =>
      box(a - 6, b - 6, 12, 12, x["y" + j] ? accent : light),
    );
  }
  return `<div class="art"><svg viewBox="0 0 314 154" role="img" aria-label="${names[k]} solution diagram">${svg}</svg></div>`;
}
const initial = [];
let liveView;
const thumbs = [];
function cards() {
  let A = seq(names.length).filter(
    (i) =>
      (page !== "saved" || saved.includes(ids[i])) &&
      (filter === "All" || families[i] === filter) &&
      [
        ids[i],
        names[i],
        families[i],
        familyLabel(families[i]),
        englishNames[i],
        series[i]?.aliases,
        ...copy[i].slice(0, 2),
      ]
        .join(" ")
        .normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()
        .includes(q.trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()),
  );
  for (let i of A)
    if (!initial[i]) {
      initial[i] = solve(model(i, settings[i][3])).x;
      if (i >= 9) thumbs[i] = make(i, settings[i][3]).show(initial[i]);
    }
  $("#count").textContent =
    A.length + " " + (A.length === 1 ? "problem" : "problems");
  $("#cards").className = "grid " + layout;
  $("#cards").innerHTML =
    A.map(
      (i) =>
        `<article class=card ${theme(i)}><a href="#${ids[i]}">${draw(i, settings[i][3], initial[i])}<div class=desc><div class=tag>${families[i]}</div><h3>${names[i]}</h3><p>${copy[i][0]}</p></div></a><button class=save aria-label="Save ${names[i]}" aria-pressed="${saved.includes(ids[i])}" onclick="save(${i})">${icon("save", saved.includes(ids[i]))}</button></article>`,
    ).join("") ||
    `<div class=empty>${page === "saved" && !saved.length ? 'Bookmark a problem in the library to find it here. <a class=btn href="#library">Browse library</a>' : "No matches. <button class=btn onclick=\"filter='All';q='';library()\">Clear filters</button>"}</div>`;
  links();
  localize(main);
}
function library() {
  main.innerHTML = `<section class=hero><div class=wrap><h1>${page === "saved" ? "Saved problems" : "Optimization Atlas"}</h1><p>${page === "saved" ? "Your bookmarks on this device." : "Explore 59 optimization problems through interactive models and real-world applications."}</p><label class=search>${icon("search")}<input type=search aria-label="Search problems" placeholder="Search problems, applications..." oninput="q=this.value;cards()"><kbd>/</kbd></label><a href='/problem-finder/' class='findlink'>Not sure what to search for? <u>Try Problem Finder</u></a></div></section><div class=wrap><div class=bar><div class=filters>${["All", ...new Set(families)].map((f) => `<button class="${f === filter ? "on" : ""}" onclick="filter='${f}';library()">${f === "All" ? "All problems" : f}</button>`).join("")}</div><div class=switch>${["grid", "list"].map((t) => `<button aria-label="${t} view" class="${layout === t ? "on" : ""}" onclick="layout='${t}';library()">${icon(t)}</button>`).join("")}</div></div><div id=count class=muted></div><div id=cards></div></div>`;
  $("input").value = q;
  cards();
  localize(main);
}
function mapView() {
  let i = ids.indexOf(page.split("/")[1]);
  if (i < 0) i = 0;
  let rel = relations
    .filter(([a, b]) => a === i || b === i)
    .map(([a, b, t]) => [a === i ? b : a, t]);
  let links = rel
    .map(
      ([j], l) =>
        `<a class="node" href="#map/${ids[j]}" ${theme(j)}><span class=tag>${families[j]}</span><strong>${names[j]}</strong></a>`,
    )
    .join("");
  main.innerHTML = `<div class="wrap page"><h1>Problem map</h1><p class=lead>Choose a model to see its neighbors, then follow a connection to explore further.</p><label class=chooser>Focus problem <select onchange="location.hash='map/'+this.value">${[
    ...new Set(families),
  ]
    .map(
      (f) =>
        `<optgroup label="${f}">${seq(names.length)
          .filter((j) => families[j] === f)
          .map(
            (j) =>
              `<option value="${ids[j]}" ${j === i ? "selected" : ""}>${names[j]}</option>`,
          )
          .join("")}</optgroup>`,
    )
    .join(
      "",
    )}</select></label><div class="network panel"><div class=focus><a class=node href="#${ids[i]}"><span class=tag>Open model</span><strong>${names[i]}</strong></a></div><div class=branches>${links}</div></div><h2>How the models connect</h2>${rel.map(([j, t]) => `<p style="margin:25px 0"><a class=textlink href="#${ids[j]}">${names[j]}</a> · ${t}</p>`).join("")}</div>`;
}
let tool = 0,
  M;
const libs = ["Python", "Pyomo", "OR-Tools"];
function code() {
  return pythonScript(k, tool, M);
}
function download(type) {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([type === "json" ? JSON.stringify(M, null, 2) : code()], {
      type: "text/plain",
    }),
  );
  a.download =
    ids[k] +
    (type === "json" ? ".json" : "-" + libs[tool].toLowerCase() + ".py");
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function example() {
  $("#examples").innerHTML =
    `<div class=tabs>${libs.map((l, i) => `<button class="${tool === i ? "on" : ""}" onclick="tool=${i};example()">${l}</button>`).join("")}</div><p>${M.options ? "The browser generates feasible candidates first. The scripts select a precomputed alternative for this instance only. Changing a JSON parameter alone will not regenerate candidates. The JSON lists the alternatives and the solver selects the best one. " : M.routes ? "The browser has already priced routes. The JSON contains the cheapest feasible route for each reachable customer subset. " : ""}Save both files together. Change the slider and download a fresh file to change the scenario. The JSON contains the binary objective and constraint rows for the current slider setting.</p><div class=tabs><button class="btn on" onclick="download('json')">Instance (.json)</button><button class=btn onclick="download('py')">Script (.py)</button></div><pre></pre>`;
  $("#examples pre").textContent = code();
  localize($("#examples"));
}
function update(v) {
  n = +v;
  M = model(k, n);
  let { cost, x } = solve(M);
  $("output").textContent = n;
  let info =
    "No station reaches at least one customer. Increase the service radius.";
  if (k >= 9) {
    liveView = x ? make(k, n).show(x) : null;
    info =
      liveView?.label ||
      (k === 10
        ? "No route reaches C in time. Allow a later arrival."
        : "The available shifts cannot meet this demand. Reduce midday staffing.");
    let data = Object.entries(M.data)
      .map(
        ([a, b]) =>
          `<p><strong>${a.replace(/([A-Z])/g, " $1").replace(/^./, (s) => s.toUpperCase())}</strong> · ${Array.isArray(b) ? b.join(", ") : b}</p>`,
      )
      .join("");
    let hint =
      k >= 35 && k <= 44
        ? (k >= 36 && k <= 38
            ? "The link list gives arc direction, with the origin first. "
            : "") +
          ([36, 37].includes(k)
            ? "Link labels show flow."
            : k === 43
              ? "Matching colors indicate a shared channel."
              : k === 40 || k === 41 || k === 42
                ? "Filled circles are selected vertices."
                : "Highlighted links belong to the solution.")
        : k >= 9 && k <= 16
          ? "Stop 0 marks the depot. Each matrix row follows the node order shown."
          : k === 50
            ? "Colors distinguish the two platforms."
            : k >= 45 && k <= 52 && k !== 47
              ? "Orange marks selected items."
              : "";
    $("#inputs").innerHTML =
      (hint ? "<p>" + hint + "</p>" : "") +
      (data
        ? "<details><summary>Instance data</summary>" + data + "</details>"
        : "");
  } else if (x) {
    let selected = Object.keys(x).filter((t) => x[t]),
      items = selected.filter((t) => t.startsWith("x")).map((t) => +t[1]);
    if (k === 0 || k === 6) {
      let route = [0],
        edges = selected.map((t) => [+t[1], +t[2]]);
      while (edges.length) {
        let u = route.at(-1),
          j = edges.findIndex((e) => (k ? e[0] === u : e.includes(u)));
        if (j < 0) break;
        route.push(edges.splice(j, 1)[0].find((a) => a !== u));
      }
      info =
        route.map((i) => String.fromCharCode(65 + i)).join(" → ") +
        ". " +
        (k ? "A to E." : "Visit each stop once before returning to A.");
    }
    if (k === 1)
      info =
        sum(items.map((i) => weights[i])) +
        " kg packed. " +
        items
          .map((i) => weights[i] + " kg (" + values[i] + " pts)")
          .join(", ") +
        ".";
    if (k === 2)
      info = "Job durations in hours · " + times.slice(0, n).join(", ") + ".";
    if (k === 3)
      info =
        selected.filter((t) => t[0] === "y").length +
        " open depots (filled squares). Each line represents one delivery.";
    if (k === 4) info = "Each block shows the weight of one order in kg.";
    if (k === 5)
      info = selected
        .map(
          (t) =>
            "T" + (+t[1] + 1) + " / J" + (+t[2] + 1) + " · " + M.c[t] + " h",
        )
        .join(", ");
    if (k >= 7)
      info = "Filled squares are open stations. Circles show their reach.";
  }
  $("#visual").innerHTML = draw(k, n, x || {}, true);
  $("#result").innerHTML =
    "<h3>" +
    (x ? cost + " " + copy[k][4] : "Infeasible") +
    "</h3><p>" +
    info +
    "</p>";
  localize($("#inputs"));localize($("#result"));
}
function detail() {
  let [label, l, h, v] = settings[k],
    d = copy[k];
  main.innerHTML = `<div class="wrap page detail" ${theme(k)}><div class=flex><span class=tag>${families[k]}</span><button class=btn id=bookmark onclick="save(k)">${bookmark(k)}</button></div><h1>${names[k]}</h1><p class=lead>${d[0]}</p><div class=split><div><div class=panel><div id=visual></div><label class=flex for=slider><b>${label}</b><output></output></label><input type=range id=slider min=${l} max=${h} value=${v} oninput="update(this.value)"><div id=result aria-live=polite></div><div id=inputs></div><button class=textlink onclick="$('#slider').value=${v};update(${v})">Reset example</button></div></div><div style="min-width:0"><h2>In practice</h2><p>${d[1]}</p><h2>Mathematical model</h2><p>${d[2]}</p><div class=math></div><button class=textlink id=latex>Show LaTeX</button><pre id=tex hidden></pre></div></div><h2>Run it yourself</h2><div id=examples></div>${labs.related(k)}<h2>Related problems</h2><a href="#map/${ids[k]}">View on problem map</a>${relations
    .filter(([a, b]) => a === k || b === k)
    .map(
      ([a, b, t]) =>
        `<p><a href="#${ids[a === k ? b : a]}">${names[a === k ? b : a]}</a> · ${t}</p>`,
    )
    .join("")}</div>`;
  let tex = String.raw`\begin{aligned}${d[3]}\end{aligned}`;
  katex.render(tex, $(".math"), { displayMode: true, throwOnError: false });
  $("#tex").textContent = tex;
  $("#latex").onclick = () => {
    $("#tex").hidden = !$("#tex").hidden;
    $("#latex").textContent = $("#tex").hidden ? lang("Show LaTeX","Mostrar LaTeX") : lang("Hide LaTeX","Ocultar LaTeX");
  };
  if (rules[k]) {
    $("#tex").insertAdjacentHTML(
      "afterend",
      '<details class="rules"><summary>How the constraints work</summary><p>' +
        rules[k].text +
        '</p><div class="math" id="construction"></div></details>',
    );
    katex.render(rules[k].tex, $("#construction"), { displayMode: true });
    $("#tex").textContent += "\n\n" + rules[k].tex;
  }
  update(v);
  example();
}
const slug = (i) => (ids[i] === "tsp" ? "traveling-salesman" : ids[i]);
function routeURL(t) {
  return (pt ? "/pt-br" : "") + baseRoute(t);
}
function baseRoute(t) {
  if(t===linearLab.key)return "/linear-programming/";
  if(t === pathRoot || tracks.some(a=>t===pathRoot+"/"+a[0]))return "/"+t+"/";
  let [key, query] = t.split("?"),
    i = ids.indexOf(key);
  if (i >= 0) return "/problems/" + slug(i) + "/";
  if (key === "library") return "/";
  if (key === "finder") return "/problem-finder/";
  if (key.startsWith("map/")) return "/map/#" + key;
  if (
    ["map", "algorithms", "saved"].includes(key) ||
    labs.catalog.some((a) => key === "algorithms/" + a[1])
  )
    return "/" + key + "/" + (query ? "?" + query : "");
  return "/";
}
function links() {
  document
    .querySelectorAll('a[href^="#"]')
    .forEach((el) =>
      el.setAttribute("href", routeURL(el.getAttribute("href").slice(1))),
    );
}
function reading(i, alg) {
  let refs = [
    [
      "Bradley, Hax & Magnanti · Applied Mathematical Programming",
      "https://web.mit.edu/15.053/www/AMP.htm",
    ],
  ];
  if (alg === 6)
    refs.unshift([
      "Chaves et al. · A Random-Key Optimizer for Combinatorial Optimization",
      "https://arxiv.org/abs/2411.04293",
    ]);
  if (alg === 7)
    refs.unshift([
      "Biased Random-Key Genetic Algorithms · A Review",
      "https://arxiv.org/abs/2312.00961",
    ]);
  if ([0, 14].includes(alg) || [28, 29].includes(i))
    refs.unshift([
      "Boyd & Vandenberghe · Convex Optimization",
      "https://stanford.edu/~boyd/cvxbook/",
    ]);
  if (i >= 0) {
    let ref = {
      Scheduling: ["Job shop scheduling", "scheduling/job_shop"],
      Routing: ["Vehicle routing", "routing/vrp"],
      Packing: ["Knapsack", "pack/knapsack"],
      Networks: ["Network flows", "flow"],
      Allocation: ["Assignment", "assignment"],
      Production: ["Integer optimization", "mip"],
      Location: ["Integer optimization", "mip"],
    }[families[i]];
    if (ref)
      refs.unshift([
        "Google OR-Tools · " + ref[0],
        "https://developers.google.com/optimization/" + ref[1],
      ]);
  }
  main.insertAdjacentHTML(
    "beforeend",
    '<section class="wrap refs"><h2>Further reading</h2>' +
      refs
        .map(([name, url]) => '<p><a href="' + url + '">' + name + "</a></p>")
        .join("") +
      "</section>",
  );
}
function route() {
  labs.stop();
  let hash = location.hash.slice(1);
  page = document.body.dataset.page || "library";
  if (hash && !(page === "map" && hash.startsWith("map/"))) {
    location.replace(routeURL(hash));
    return;
  }
  if (page === "map" && hash) page = hash;
  if (page.startsWith("algorithms/") && location.search)
    page += location.search;
  k = ids.indexOf(page);
  $("nav").innerHTML = ["library",pathRoot, "finder", "algorithms", "map", "saved"]
    .map(
      (t, i) =>
        `<a class="${page.split("/")[0] === t || (!i && k >= 0) ? "active" : ""}" href="${routeURL(t)}">${icon(["grid","list", "search", "alg", "map", "save"][i])}${["Library", lang("Learning paths","Trilhas"), "Problem Finder", "Algorithms", "Map", lang("Saved","Favoritos")][i]}</a>`,
    )
    .join("");
  const langLink=document.createElement("a");
  langLink.className="language";
  langLink.hreflang=lang("pt-BR","en");
  langLink.lang=langLink.hreflang;
  langLink.href=(pt?"":"/pt-br")+baseRoute(document.body.dataset.page || "library")+location.search+location.hash;
  langLink.textContent=lang("PT-BR","EN");
  langLink.setAttribute("aria-label",lang("Português do Brasil","English"));
  $("nav").append(langLink);
  if(page.split("/")[0]===pathRoot) pathsPage();
  else if (page === linearLab.key) linearLab.view();
  else if (page === "finder") finder.show();
  else if (page.split("/")[0] === "algorithms") {
    labs.open(page);
    let j = labs.catalog.findIndex(
      (a) => page.split("?")[0] === "algorithms/" + a[1],
    );
    if (j >= 0) reading(-1, j);
  } else if (k >= 0) {
    detail();
    reading(k, -1);
  } else if (page.split("/")[0] === "map") mapView();
  else library();
  links();
  lessonBar(document.body.dataset.page);
  localize(document.body);
  window.scrollTo(0, 0);
}
window.onhashchange = route;
window.onkeydown = (e) => {
  if (
    e.key === "/" &&
    $(".search input") &&
    document.activeElement !== $("input")
  ) {
    e.preventDefault();
    $("input").focus();
  }
};
route();
