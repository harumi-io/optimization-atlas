const labs = (() => {
  const fmt = (v) => (Number.isFinite(v) ? String(+v.toFixed(2)) : "—"),
    green = "#204e42",
    copper = "#a4461b",
    blue = "#385d81",
    ivory = "#fffdf6",
    grey = "#879d93";
  const line = (x, y, u, v, c = green, w = 1.5, d = "") =>
    `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
  const txt = (x, y, s, c = green, size = 11, anchor = "middle") =>
    `<text x="${x}" y="${y}" font-size="${size}" fill="${c}" font-weight="600" text-anchor="${anchor}">${s}</text>`;
  const dot = (x, y, r = 4, c = copper) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${ivory}" stroke-width="1.2"/>`;
  const rect = (x, y, w, h, c) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}"/>`;
  const path = (points, c, w = 2) =>
    `<polyline points="${points.join(" ")}" fill="none" stroke="${c}" stroke-linejoin="round" stroke-width="${w}"/>`;
  function simplex(h) {
    let a = [
        [3, 1, 1, 0, 15],
        [1, 3, 0, 1, h],
        [-7, -9, 0, 0, 0],
      ],
      basis = [2, 3],
      tags = ["A", "B", "Machine slack", "Labor slack"],
      trail = [],
      steps = [];
    let cap = Math.min(5, h),
      cross = [(45 - h) / 8, (3 * h - 15) / 8],
      px = (x) => 36 + 46 * x,
      py = (y) => 179 - 24 * y;
    for (let iter = 0; iter < 10; iter++) {
      let v = seq(4).map((i) =>
          basis.includes(i) ? a[basis.indexOf(i)][4] : 0,
        ),
        z = a[2][4],
        enter = a[2].indexOf(Math.min(...a[2].slice(0, 4))),
        done = a[2][enter] >= -1e-8;
      let ratios = [0, 1].map((i) =>
          a[i][enter] > 0 ? a[i][4] / a[i][enter] : Infinity,
        ),
        out = ratios.indexOf(Math.min(...ratios));
      trail.push([px(v[0]), py(v[1])]);
      let corners = [[0, 0], [cap, 0], cross, [0, h / 3]].map(([x, y]) => [
        px(x),
        py(y),
      ]);
      let g = `<polygon points="${corners.join(" ")}" fill="#bdd6c5" stroke="${green}"/>`;
      for (let i = 0; i <= 6; i++)
        g += txt(px(i), 194, i) + txt(22, py(i) + 4, i);
      g +=
        line(36, 179, 330, 179) +
        line(36, 179, 36, 15) +
        txt(342, 182, "A") +
        txt(36, 12, "B");
      g +=
        line(px(3), py(6), px(5), py(0), blue) +
        line(px(0), py(h / 3), px(6), py((h - 6) / 3), green);
      if (z)
        g += line(
          px(Math.max(0, (z - 54) / 7)),
          py(Math.min(6, z / 9)),
          px(Math.min(6, z / 7)),
          py(Math.max(0, (z - 42) / 9)),
          copper,
          1.3,
          "4 3",
        );
      g +=
        path(trail, copper, 3) +
        trail.map(([x, y]) => dot(x, y)).join("") +
        dot(...trail.at(-1), 6);
      steps.push({
        g,
        title: done
          ? "Optimal corner"
          : iter
            ? "Pivot again"
            : "Start at the origin",
        msg: done
          ? "All reduced profits are nonpositive. No feasible move can increase profit."
          : tags[enter] +
            " enters the basis with a marginal gain of " +
            fmt(-a[2][enter]) +
            ". " +
            tags[basis[out]] +
            " leaves after a step of " +
            fmt(ratios[out]) +
            ", the smallest positive ratio.",
        metrics: { Profit: fmt(z), "Batch A": fmt(v[0]), "Batch B": fmt(v[1]) },
        detail:
          "Basic variables · " +
          basis.map((i) => tags[i]).join(", ") +
          ". Remaining machine and labor hours · " +
          fmt(v[2]) +
          " and " +
          fmt(v[3]) +
          ".",
        answer: z,
      });
      if (done) break;
      let p = a[out][enter];
      a[out] = a[out].map((x) => x / p);
      for (let i of [0, 1, 2])
        if (i !== out) a[i] = a[i].map((x, j) => x - a[i][enter] * a[out][j]);
      basis[out] = enter;
    }
    return steps;
  }
  function branch(Q) {
    let w = [6, 5, 3, 2],
      v = [13, 10, 5, 3],
      nodes = [],
      best = 0,
      choice = "Empty",
      leaves = 0;
    function visit(bits, parent, weight, value) {
      let left = Q - weight,
        bound = value,
        j = bits.length;
      while (j < 4 && left >= w[j]) {
        left -= w[j];
        bound += v[j++];
      }
      let fraction = j < 4 && left > 0;
      if (fraction) bound += (v[j] * left) / w[j];
      let bad = left < 0,
        prune = !bad && bound <= best,
        split = !bad && !prune && fraction;
      let picked = bits
        .flatMap((b, i) => (b ? [az(i)] : []))
        .concat(range(bits.length, j - 1).map(az));
      if (!split && !bad && !prune) {
        best = bound;
        choice = picked.join(" + ");
      }
      let id = nodes.length,
        obj = {
          bits,
          parent,
          bound,
          bad,
          prune,
          split,
          best,
          choice,
          id,
          weight,
          value,
        };
      nodes.push(obj);
      if (split) {
        let l = visit(
            [...bits, 1],
            id,
            weight + w[bits.length],
            value + v[bits.length],
          ),
          r = visit([...bits, 0], id, weight, value);
        obj.pos = (l + r) / 2;
      } else obj.pos = leaves++;
      return obj.pos;
    }
    visit([], -1, 0, 0);
    let pos = (o) => [
      leaves === 1 ? 180 : 20 + (320 * o.pos) / (leaves - 1),
      19 + 42 * o.bits.length,
    ];
    return nodes.map((o, i) => {
      let g = "",
        last = i === nodes.length - 1;
      for (let t of nodes.slice(1, i + 1)) {
        let [x, y] = pos(t),
          [u, b] = pos(nodes[t.parent]);
        g +=
          line(x, y, u, b, grey) +
          txt(
            (x + u) / 2 + (x < u ? -7 : 7),
            (y + b) / 2 + 3,
            t.bits.at(-1) ? "1" : "0",
            green,
            10,
          );
      }
      for (let t of nodes.slice(0, i + 1)) {
        let [x, y] = pos(t),
          fill = t.id === i ? copper : t.bad || t.prune ? "#637672" : green;
        g +=
          rect(x - 18, y - 10, 36, 20, fill) +
          txt(x, y + 4, t.bad ? "×" : fmt(t.bound), ivory, 10);
      }
      let msg = o.bad
        ? "The fixed items exceed capacity. Discard this node."
        : o.prune
          ? "Even a fractional fill cannot beat the best feasible value. Prune this branch."
          : o.split
            ? "A fractional fill gives an upper bound of " +
              fmt(o.bound) +
              ". Split on item " +
              az(o.bits.length) +
              " and try including it first."
            : "The relaxation gives a whole-item solution. Keep " +
              o.choice +
              " as the incumbent.";
      return {
        g,
        title: last
          ? "Optimal selection proved"
          : o.bad
            ? "Over capacity"
            : o.prune
              ? "Prune by bound"
              : o.split
                ? "Branch on " + az(o.bits.length)
                : "New incumbent",
        msg: msg + (last ? " All branches are closed." : ""),
        detail:
          "Fixed decisions · " +
          (o.bits.map((b, j) => az(j) + " = " + b).join(", ") || "none") +
          ". Best selection · " +
          o.choice +
          ".",
        metrics: {
          "Best value": o.best,
          "Node bound": o.bad ? "—" : fmt(o.bound),
          "Nodes seen": i + 1,
        },
        answer: o.best,
      };
    });
  }
  function benders(d) {
    let plans = [
        [0, 0],
        [1, 0],
        [0, 1],
        [1, 1],
      ],
      labels = ["Neither", "A", "B", "Both"],
      cuts = [
        [d, 0, 0],
        [4 * d, -15, 0],
        [9 * d, -40, -35],
      ],
      used = [],
      best = Infinity,
      steps = [],
      winner;
    const cost = ([a, b]) => 21 * a + 23 * b,
      evalCut = ([z, x, y], [a, b]) => z + x * a + y * b;
    for (let j = 0; j <= 3; j++) {
      let lower = plans.map(
          (p) => cost(p) + Math.max(0, ...used.map((i) => evalCut(cuts[i], p))),
        ),
        lb = lo(lower),
        index = lower.indexOf(lb),
        p = plans[index];
      let ship = cuts.map((c) => evalCut(c, p)),
        q = hi(ship),
        ub = q + cost(p),
        next = ship.indexOf(q);
      if (ub < best) {
        best = ub;
        winner = index;
      }
      let done = lb === best,
        g = "",
        height = 142 / (9 * d + 44);
      plans.forEach((a, i) => {
        let x = 20 + i * 85,
          h = height * lower[i];
        g +=
          rect(x, 167 - h, 58, h, green) +
          txt(
            x + 29,
            159 - h,
            lower[i],
            i === index && ub === lb ? copper : green,
          ) +
          txt(x + 29, 185, labels[i]);
        if (i === index) {
          let y = 167 - ub * height;
          g +=
            line(x - 2, y, x + 60, y, copper, 3) +
            (ub === lb
              ? ""
              : txt(x + 29, y - (ub - lower[i] < 17 ? 20 : 6), ub, copper));
        }
      });
      let [a, b] = p,
        A = Math.min(d, 5 * a),
        B = Math.min(d - A, 7 * b);
      steps.push({
        g,
        title: done
          ? "Bounds meet"
          : [
              "Evaluate courier only",
              "Evaluate depot A",
              "Evaluate depot B",
              "Evaluate both depots",
            ][index],
        msg:
          "The master picks " +
          labels[index] +
          ". Ship " +
          A +
          " via A, " +
          B +
          " via B and " +
          (d - A - B) +
          " by courier. " +
          (done
            ? "The best plan (" +
              labels[winner] +
              ") now matches the lower bound."
            : "Add the supporting cut below to rule out underestimated shipping costs."),
        metrics: { "Lower bound": lb, "Best cost": best, Gap: best - lb },
        detail: done
          ? "Optimal choice · " +
            labels[winner] +
            ". Total cuts · " +
            used.length +
            "."
          : "New cut · θ ≥ " +
            [d, 4 * d + " − 15a", 9 * d + " − 40a − 35b"][next] +
            ". Current shipping cost · " +
            q +
            ".",
        answer: best,
      });
      if (done) break;
      used.push(next);
    }
    return steps;
  }
  const tourCost = (a) =>
    total(a, (i, j) => dist(points[i], points[a[(j + 1) % a.length]]));
  const initialTour = [0, 3, 1, 5, 2, 6, 4, 7],
    optimum = solve(model(0, 8)).cost;
  const moves = range(1, 6).flatMap((i) => range(i + 1, 7).map((j) => [i, j]));
  function reverse(a, [i, j]) {
    return [
      ...a.slice(0, i),
      ...a.slice(i, j + 1).reverse(),
      ...a.slice(j + 1),
    ];
  }
  function heuristic(mode, param, seed = 42) {
    let current = initialTour,
      record = current,
      steps = [],
      tabu = new Map(),
      pop = [current],
      random = () =>
        (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296,
      pick = (a) => a[Math.floor(random() * a.length)],
      order = (a, b) => tourCost(a) - tourCost(b);
    function snapshot(title, msg, more) {
      if (order(current, record) < 0) record = current;
      let d = tourCost(current),
        best = tourCost(record);
      let p = (i) => [points[i][0] + 16, points[i][1] * 0.97 + 1],
        g = path([...current, 0].map(p), green, 2.1);
      points.forEach((_, i) => {
        let [x, y] = p(i);
        g += dot(x, y, 9, i ? green : copper) + txt(x, y + 3, az(i), ivory, 10);
      });
      let history = steps.map((s) => s.d).concat(d),
        high = hi(history),
        trend = history.map((v, i) => [
          18 + (i * 324) / 24,
          194 - (40 * (v - optimum)) / Math.max(1, high - optimum),
        ]);
      g +=
        line(18, 194, 342, 194, grey, 1, "3 3") +
        path(trend, copper) +
        dot(...trend.at(-1), 3);
      steps.push({
        title,
        msg,
        g,
        d,
        metrics: {
          Current: d,
          "Best tour": best,
          "Gap to optimum": fmt((best / optimum - 1) * 100) + "%",
        },
        detail: more + " Best route · " + list([...record, 0]) + ".",
        answer: best,
      });
    }
    snapshot(
      "Start with a tangled tour",
      "Visit eight stops and return to A. The exact minimum for these rounded distances is " +
        optimum +
        ". Watch how the search handles longer routes.",
      "Starting distance · " + tourCost(current) + ".",
    );
    if (mode === 2)
      while (pop.length < 10) pop.push(reverse(current, pick(moves)));
    for (let i = 1; i <= 24; i++) {
      let prev = tourCost(current);
      if (mode === 0) {
        let T = param * 0.87 ** (i - 1),
          pair = pick(moves),
          candidate = reverse(current, pair),
          delta = tourCost(candidate) - prev,
          prob = Math.min(1, Math.exp(-delta / T)),
          roll = random(),
          accept = roll < prob;
        if (accept) current = candidate;
        snapshot(
          accept
            ? delta > 0
              ? "Accept a detour"
              : "Accept the move"
            : "Reject the move",
          "Reverse positions " +
            (pair[0] + 1) +
            " through " +
            (pair[1] + 1) +
            ". Distance changes by " +
            (delta > 0 ? "+" : "") +
            delta +
            ". " +
            (delta <= 0
              ? "A non-increasing move always passes."
              : "Acceptance probability " +
                fmt(100 * prob) +
                "%. The random draw is " +
                fmt(100 * roll) +
                "%."),
          "Temperature · " + fmt(T) + ".",
        );
      } else if (mode === 1) {
        let options = moves
          .map((pair) => {
            let a = reverse(current, pair),
              key = pair.join("-");
            return { a, key, pair, locked: tabu.get(key) >= i };
          })
          .sort((a, b) => order(a.a, b.a));
        let chosen = options.find((t) => !t.locked || order(t.a, record) < 0);
        current = chosen.a;
        tabu.set(chosen.key, i + param);
        snapshot(
          chosen.locked
            ? "Override a tabu move"
            : tourCost(current) > prev
              ? "Accept a longer tour"
              : "Choose the best allowed move",
          "Reverse positions " +
            (chosen.pair[0] + 1) +
            " through " +
            (chosen.pair[1] + 1) +
            ". " +
            options.filter((o) => o.locked).length +
            " of 21 reversals are tabu. " +
            (chosen.locked
              ? "This one improves the all-time record."
              : "The reverse move is blocked for " + param + " iterations."),
          "Distance change · " + (tourCost(current) - prev) + ".",
        );
      } else {
        pop.sort(order);
        let next = pop.slice(0, 2),
          mut = 0;
        while (next.length < 10) {
          let a = pick(pop.slice(0, 5)),
            b = pick(pop.slice(0, 5)),
            prefix = a.slice(0, 2 + Math.floor(random() * 5)),
            child = prefix.concat(b.filter((x) => !prefix.includes(x)));
          if (random() < param / 100) {
            child = reverse(child, pick(moves));
            mut++;
          }
          next.push(child);
        }
        pop = next.sort(order);
        current = pop[0];
        snapshot(
          "Generation " + i,
          "Keep two elite tours. For each child, copy a prefix from one parent and fill missing stops in the other parent’s order. " +
            mut +
            " of eight children mutated.",
          new Set(pop.map((a) => a.join())).size +
            " distinct tours in a population of ten.",
        );
      }
    }
    let end = steps.at(-1);
    end.msg +=
      " Search budget reached. " +
      (end.answer === optimum
        ? "The best tour matches the exact benchmark."
        : "A shorter tour exists. Try a different setting or seed.");
    return steps;
  }
  const catalog = [
    [
      "Simplex",
      "simplex",
      "Linear programming",
      "Follow improving corners of a feasible region.",
      ["Labor hours", 6, 18, 12],
      simplex,
      "Maximize 7A + 9B with 3A + B ≤ 15 and A + 3B ≤ available labor. Both quantities are nonnegative and divisible. The shaded polygon shows feasible batches. The orange path traces the pivots.",
      "Choose a variable with positive reduced profit. The minimum ratio test finds the first binding resource. Pivot to exchange basic variables and repeat.",
      "For this bounded linear program, the last basis certifies optimality. An integer production plan can have a different value.",
      [28, 29, 37],
    ],
    [
      "Branch and Bound",
      "branch-and-bound",
      "Integer optimization",
      "Explore a decision tree and prune unpromising branches.",
      ["Capacity (kg)", 7, 13, 10],
      branch,
      "Pack four items A–D weighing 6, 5, 3 and 2 kg with values 13, 10, 5 and 3. Nodes show upper bounds. A 1 takes an item, a 0 skips it and × marks excess weight.",
      "Fill the remaining capacity fractionally in order of value per kg. This optimistic bound can eliminate a branch. Otherwise fix the next undecided item and explore depth first.",
      "An integral relaxation can close a node immediately. When every node is closed, the best feasible value is optimal.",
      [1, 4, 27, 45, 47, 55],
    ],
    [
      "Benders Decomposition",
      "benders",
      "Decomposition",
      "Use shipping costs to refine a depot opening decision.",
      ["Demand", 6, 15, 9],
      benders,
      "A costs 21 to open and ships up to 5 units at 1 each. B costs 23 and ships up to 7 at 4 each. An unlimited courier charges 9. Green bars show master estimates. The orange line marks the evaluated total.",
      "The master minimizes 21a + 23b + θ over binary openings with θ ≥ 0. Fix the openings and solve the shipping LP cheapest first. Its dual gives a lower bound on shipping cost valid for every opening pattern.",
      "Each cut raises the master estimate where it was too low. The courier ensures feasible recourse. Matching lower and upper bounds certify the best opening plan.",
      [3, 55, 34, 58],
    ],
    [
      "Simulated Annealing",
      "simulated-annealing",
      "Metaheuristics",
      "Occasionally accept a longer route to escape a local optimum.",
      ["Starting temperature", 10, 200, 95],
      (v, s) => heuristic(0, v, s),
      "Each proposal reverses a random segment of the tour. A higher starting temperature makes uphill moves easier to accept.",
      "Accept every improvement. For an increase Δ, accept with probability exp(−Δ / T). Multiply temperature by 0.87 after every proposal.",
      "This short cooling schedule gives no proof of optimality. Compare the best distance with the independently solved tour.",
      [0, 9, 17, 20],
    ],
    [
      "Tabu Search",
      "tabu-search",
      "Metaheuristics",
      "Use short-term memory to avoid undoing recent moves.",
      ["Tabu tenure", 1, 10, 5],
      (v) => heuristic(1, v),
      "Inspect every segment reversal that leaves A at the start. The tabu list remembers recently reversed position pairs.",
      "Take the shortest admissible neighbor even if it is worse than the current tour. A tabu move is allowed when it strictly improves the best distance seen.",
      "A longer memory encourages different moves but can exclude useful ones. This deterministic search stops after 24 moves.",
      [0, 9, 17, 43],
    ],
    [
      "Genetic Algorithm",
      "genetic-algorithm",
      "Metaheuristics",
      "Evolve a population of tours through selection and mutation.",
      ["Mutation rate (%)", 0, 100, 35],
      (v, s) => heuristic(2, v, s),
      "Seed nine variants from the starting tour by reversing one segment each. The chart follows the best individual after each generation.",
      "Pick parents from the top five. Order-preserving crossover keeps every stop exactly once. A mutation reverses a segment, while two elites survive unchanged.",
      "Elitism protects the best tour across generations. Low diversity can stall improvement. A good population does not establish optimality.",
      [0, 9, 18, 28],
    ],
  ];
  function keySearch(mode, parameter, seed = 42) {
    let rng = () => (seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296,
      pick = (a) => a[Math.floor(rng() * a.length)],
      fresh = () => seq(7).map(rng);
    let decode = (keys) => [
        0,
        ...range(1, 7).sort((a, b) => keys[a - 1] - keys[b - 1]),
      ],
      score = (k) => tourCost(decode(k)),
      rank = (a, b) => score(a) - score(b);
    let start = range(1, 7).map((i) => initialTour.indexOf(i) / 8),
      pool = [start],
      best = initialTour,
      r = best,
      steps = [],
      radius = 1;
    let improve = (a) => {
      for (;;) {
        let b = moves
          .map((m) => reverse(a, m))
          .sort((x, y) => tourCost(x) - tourCost(y))[0];
        if (tourCost(b) >= tourCost(a)) return a;
        a = b;
      }
    };
    function record(t, title, msg, detail, keys) {
      let d = tourCost(r);
      if (d < tourCost(best)) best = r;
      let cost = tourCost(best),
        p = (i) => [points[i][0] + 18, points[i][1] * 0.94 + 1];
      let g = path([...r, 0].map(p), green, 2);
      points.forEach((_, i) => {
        let [x, y] = p(i);
        g += dot(x, y, 9, i ? green : copper) + txt(x, y + 3, az(i), ivory, 10);
      });
      if (keys)
        keys.forEach((v, i) => {
          let x = 31 + 49 * i;
          g +=
            rect(x - 18, 178 - v * 43, 36, 2 + v * 43, i % 2 ? green : blue) +
            txt(x, 194, az(i + 1)) +
            txt(x, 172 - v * 43, fmt(v), green, 10);
        });
      else
        g +=
          line(15, 190, 345, 190, grey, 1, "3 3") +
          path(
            [...steps.map((s) => s.d), d].map((v, j) => [
              15 + j * 13.7,
              190 - (52 * (v - optimum)) / 1100,
            ]),
            copper,
            2,
          );
      steps.push({
        g,
        d,
        title,
        msg,
        detail: detail + " Best order · " + list(best) + ".",
        metrics: {
          Distance: d,
          Best: cost,
          "Optimality gap": fmt((cost / optimum - 1) * 100) + "%",
        },
        answer: cost,
      });
    }
    record(
      0,
      "Start at A",
      "The reference tour visits all eight stops. Its exact optimum is " +
        optimum +
        ".",
      mode < 2
        ? "Keys below the tour determine visit order."
        : "The line tracks trial distance.",
      mode < 2 ? start : null,
    );
    if (mode === 1) pool.push(...seq(11).map(fresh));
    for (let t = 1; t <= 24; t++) {
      if (mode === 0) {
        let a = pick(pool).slice(),
          j = pick(seq(7)),
          b = pick(seq(7).filter((i) => i !== j));
        if (t % 2) a[j] = rng();
        else [a[j], a[b]] = [a[b], a[j]];
        r = decode(a);
        if (!pool.some((x) => decode(x).join() === r.join())) pool.push(a);
        pool.sort(rank);
        pool = pool.slice(0, parameter);
        record(
          t,
          t % 2 ? "Resample a key" : "Exchange two keys",
          (t % 2
            ? "Replace the key of " + az(j + 1)
            : "Swap keys for " + az(j + 1) + " and " + az(b + 1)) +
            ". Decode the proposal by sorting from low to high. " +
            (pool.includes(a)
              ? "It enters the shared pool."
              : "The pool keeps its current routes."),
          "Pool size · " + pool.length + ".",
          a,
        );
      } else if (mode === 1) {
        pool.sort(rank);
        let next = pool.slice(0, 3);
        while (next.length < 10) {
          let a = pick(pool.slice(0, 3)),
            b = pick(pool.slice(3));
          next.push(a.map((v, i) => (rng() * 100 < parameter ? v : b[i])));
        }
        pool = [...next, fresh(), fresh()].sort(rank);
        r = decode(pool[0]);
        record(
          t,
          "Generation " + t,
          "Three elites survive. Each of seven children inherits each key from its elite parent with probability " +
            parameter +
            "%. Two new random individuals maintain diversity.",
          "Best keys shown below the route.",
          pool[0],
        );
      } else if (mode === 2) {
        let a = [0],
          left = range(1, 7);
        while (left.length) {
          let c = left.map((i) => dist(points[a.at(-1)], points[i])),
            limit = lo(c) + ((hi(c) - lo(c)) * parameter) / 100;
          let j = pick(left.filter((_, i) => c[i] <= limit));
          a.push(j);
          left.splice(left.indexOf(j), 1);
        }
        r = improve(a);
        record(
          t,
          "Construct and improve",
          "Build from a restricted list, then reverse segments until no reversal improves distance. Construction cost " +
            tourCost(a) +
            ", local saving " +
            (tourCost(a) - tourCost(r)) +
            ".",
          "Construction · " + list(a) + ".",
        );
      } else if (mode === 3) {
        let a = best,
          level = radius;
        for (let i = 0; i < level; i++) a = reverse(a, pick(moves));
        r = improve(a);
        let ok = tourCost(r) < tourCost(best);
        radius = ok ? 1 : (radius % parameter) + 1;
        record(
          t,
          "Shake at level " + level,
          "Apply " +
            level +
            " random segment reversals. Local search changes distance from " +
            tourCost(a) +
            " to " +
            tourCost(r) +
            ". " +
            (ok
              ? "Restart at level one."
              : "Keep the incumbent and cycle to the next level."),
          "Next level · " + radius + ".",
        );
      } else {
        let a = best.slice(),
          removed = [];
        while (removed.length < parameter)
          removed.push(a.splice(1 + Math.floor(rng() * (a.length - 1)), 1)[0]);
        for (let j of removed)
          a = range(1, a.length)
            .map((i) => [...a.slice(0, i), j, ...a.slice(i)])
            .sort((x, y) => tourCost(x) - tourCost(y))[0];
        r = a;
        record(
          t,
          "Destroy and repair",
          "Remove " +
            list(removed) +
            " and reinsert each stop where it adds the least distance. " +
            (tourCost(r) < tourCost(best)
              ? "Replace the incumbent."
              : "Retain the incumbent."),
          "Repair order · " + list(removed) + ".",
        );
      }
    }
    return steps;
  }
  function bars(vals, labels, max = hi(vals), active = -1) {
    let w = 330 / vals.length;
    return vals
      .map((v, i) => {
        let h = (132 * v) / Math.max(max, 1);
        return (
          rect(19 + i * w, 164 - h, w - 8, h, i === active ? copper : green) +
          txt(15 + (i + 0.5) * w, 155 - h, fmt(v)) +
          txt(15 + (i + 0.5) * w, 183, labels[i])
        );
      })
      .join("");
  }
  function dp(Q) {
    let w = [2, 3, 4, 5],
      v = [3, 5, 6, 8],
      a = seq(Q + 1).map(() => 0),
      out = [];
    for (let i = 0; i < 4; i++) {
      let old = a;
      a = a.map((b, j) => (j < w[i] ? b : Math.max(b, v[i] + old[j - w[i]])));
      let take = v[i] + old[Q - w[i]];
      out.push({
        g: bars(a, seq(Q + 1), 22, Q),
        title: "Consider item " + az(i),
        msg:
          "At capacity " +
          Q +
          ", skipping gives " +
          old[Q] +
          ". Taking it yields " +
          v[i] +
          " plus " +
          old[Q - w[i]] +
          " from the previous row. Keep " +
          a[Q] +
          ".",
        detail:
          "Bars show best value for each capacity after processing " +
          (i + 1) +
          " items.",
        metrics: { Weight: w[i], Value: v[i], "Best so far": a[Q] },
        answer: a[Q],
      });
    }
    return out;
  }
  function lag(B) {
    let W = [4, 3, 5, 2, 6],
      V = [8, 7, 10, 5, 11],
      A = subsets(seq(5)),
      weight = (a) => total(a, (i) => W[i]),
      profit = (a) => total(a, (i) => V[i]),
      opt = hi(A.filter((a) => weight(a) <= B).map(profit));
    let steps = [],
      u = 0,
      best = Infinity;
    for (let i = 0; i < 12; i++) {
      let val = (a) => profit(a) + u * (B - weight(a)),
        a = A.slice().sort((a, b) => val(b) - val(a))[0],
        b = val(a),
        ex = weight(a) - B;
      best = Math.min(best, b);
      let ys = steps.map((s) => s.bound).concat(b),
        g =
          line(20, 182 - opt * 3, 340, 182 - opt * 3, green, 1, "4 3") +
          txt(20, 175 - opt * 3, "Exact value " + opt, green, 11, "start") +
          path(
            ys.map((v, j) => [25 + 28 * j, 182 - v * 3]),
            copper,
          ) +
          ys.map((v, j) => dot(25 + 28 * j, 182 - v * 3)).join("") +
          txt(180, 198, "Multiplier update " + i);
      steps.push({
        g,
        title:
          ex > 0
            ? "Raise the weight price"
            : ex < 0
              ? "Lower the weight price"
              : "Capacity matches",
        msg:
          "Relax the weight limit. Select " +
          (list(a) || "nothing") +
          " at price " +
          fmt(u) +
          ". The relaxed solution uses " +
          weight(a) +
          " kg against " +
          B +
          " kg of capacity.",
        detail:
          "Current upper bound · " +
          fmt(b) +
          ". Best bound minus exact value · " +
          fmt(best - opt) +
          ".",
        metrics: { Multiplier: fmt(u), "Best bound": fmt(best), Optimum: opt },
        answer: best,
        bound: b,
      });
      u = Math.max(0, u + (0.15 * ex) / Math.sqrt(i + 1));
    }
    return steps;
  }
  function interior(c) {
    let steps = [],
      points = [];
    for (let mu of [100, 40, 15, 6, 2, 1, 0.4, 0.1, 0.02]) {
      let low = 0,
        high = 10;
      for (let j = 0; j < 60; j++) {
        let x = (low + high) / 2;
        if (c - 4 + mu * (1 / x - 1 / (10 - x)) > 0) low = x;
        else high = x;
      }
      let x = (low + high) / 2,
        z = c * x + 4 * (10 - x);
      points.push([26 + x * 30, 175 - (z - 40) * 1.8]);
      let g =
        line(26, 175, 326, 175) +
        line(26, 175, 26, 22) +
        line(26, 175, 326, 175 - (10 * c - 40) * 1.8, grey, 1, "4 4") +
        path(points, copper) +
        points.map((p) => dot(...p)).join("") +
        txt(176, 195, "Hours assigned to A") +
        txt(26, 15, "Profit", green, 11, "start") +
        txt(324, 164 - (10 * c - 40) * 1.8, 10 * c, green);
      steps.push({
        g,
        title: "Barrier weight " + mu,
        msg:
          "Allocate " +
          fmt(x) +
          " hours to A and " +
          fmt(10 - x) +
          " to B. As the barrier shrinks, the solution moves closer to the best endpoint.",
        detail:
          "Profit shortfall · " +
          (10 * c - z).toFixed(3) +
          ". The endpoint at ten hours is excluded for every positive barrier weight.",
        metrics: {
          "Hours A": x.toFixed(3),
          Profit: z.toFixed(3),
          Limit: 10 * c,
        },
        answer: z,
      });
    }
    return steps;
  }
  function intersections(C, objective) {
    let pts = [];
    for (let [a, b, c] of C)
      for (let [u, v, w] of C) {
        let det = a * v - b * u;
        if (!det) continue;
        let x = (c * v - b * w) / det,
          y = (a * w - c * u) / det;
        if (C.every(([i, j, k]) => i * x + j * y <= k + 1e-8)) pts.push([x, y]);
      }
    return pts.sort((a, b) => objective(...b) - objective(...a))[0];
  }
  function column(n) {
    let d = [n, 5],
      P = [
        [2, 0],
        [0, 3],
      ],
      out = [],
      all = [];
    for (let a of seq(3))
      for (let b of seq(4)) if (4 * a + 3 * b <= 10) all.push([a, b]);
    for (;;) {
      let [x, y] = intersections(
        [[-1, 0, 0], [0, -1, 0], ...P.map((p) => [...p, 1])],
        (x, y) => x * n + y * 5,
      );
      let price = ([a, b]) => a * x + b * y,
        pat = all.slice().sort((a, b) => price(b) - price(a))[0],
        rc = 1 - price(pat),
        done = rc >= -1e-8,
        z = x * n + y * 5;
      let g =
        P.map(([a, b], j) => {
          let s = txt(15, 43 + 55 * j, "P" + (j + 1), green, 11, "start"),
            h = 45;
          for (let w of [...Array(a).fill(4), ...Array(b).fill(3)]) {
            s +=
              rect(h, 23 + j * 55, 29 * w - 3, 31, w === 4 ? green : blue) +
              txt(h + 14 * w, 43 + j * 55, w, ivory);
            h += 29 * w;
          }
          return s + line(335, 20 + j * 55, 335, 56 + j * 55, copper);
        }).join("") + txt(180, 195, "Each stock bar is 10 m long");
      out.push({
        g,
        title: done ? "No improving column" : "Price a new pattern",
        msg: done
          ? "Every pattern has nonnegative reduced cost. The continuous master has reached its minimum."
          : "A bar with " +
            pat[0] +
            " long and " +
            pat[1] +
            " short pieces has negative reduced cost. Add it to the master.",
        detail:
          "Dual prices per piece · " +
          fmt(x) +
          " and " +
          fmt(y) +
          ". Pattern cost is one bar minus its priced output.",
        metrics: {
          Patterns: P.length,
          "LP bars": fmt(z),
          "Reduced cost": fmt(rc),
        },
        answer: z,
      });
      if (done) break;
      P.push(pat);
    }
    return out;
  }
  function cut(c) {
    let base = [
        [-1, 0, 0],
        [0, -1, 0],
        [2, 2, 9],
        [3, 1, 9],
        [1, 2, 7],
      ],
      obj = (x, y) => c * x + 3 * y,
      steps = [],
      best = 0;
    function node(C, title, msg) {
      let [x, y] = intersections(C, obj),
        z = obj(x, y),
        integer = Number.isInteger(x) && Number.isInteger(y);
      if (integer) best = Math.max(best, z);
      let g = line(42, 171, 320, 171) + line(42, 171, 42, 13);
      for (let i of seq(5))
        for (let j of seq(5))
          if (C.every(([a, b, v]) => a * i + b * j <= v))
            g += dot(42 + i * 62, 171 - j * 37, 5, green);
      if (C.length > 5) g += line(42, 23, 290, 171, copper, 1.5, "4 3");
      g +=
        dot(42 + x * 62, 171 - y * 37, 7, copper) +
        txt(330, 175, "X") +
        txt(25, 15, "Y");
      steps.push({
        g,
        title,
        msg,
        detail:
          "Relaxation at (" +
          fmt(x) +
          ", " +
          fmt(y) +
          "). Green dots are feasible integer points.",
        metrics: {
          "LP bound": fmt(z),
          Incumbent: best,
          Integral: integer ? "Yes" : "No",
        },
        answer: best,
      });
      return [x, y];
    }
    node(
      base,
      "Solve the relaxation",
      "The orange optimum uses fractional quantities. Combine integrality with the capacity limit to tighten the relaxation.",
    );
    let C = [...base, [1, 1, 4]];
    node(
      C,
      "Cut off the fractional corner",
      "Since 2X + 2Y ≤ 9 and both counts are integers, X + Y ≤ 4. This valid inequality keeps every integer point.",
    );
    node(
      [...C, [1, 0, 2]],
      "Branch on X ≤ 2",
      "Solve the left child. Its optimum is integral, so keep its profit as a feasible lower bound.",
    );
    node(
      [...C, [-1, 0, -3]],
      "Close the right branch",
      "The only feasible point for X ≥ 3 is (3, 0). Compare it to the incumbent. Both branches are now closed.",
    );
    return steps;
  }
  catalog.push(
    [
      "Random-Key Optimizer (RKO)",
      "random-key-optimizer",
      "Metaheuristics",
      "Share promising random keys between two search operators.",
      ["Elite pool size", 1, 10, 4],
      (v, s) => keySearch(0, v, s),
      "This small RKO example uses one key per stop after A. Sort keys to decode a valid tour. The bars show the proposed keys.",
      "Alternate random resampling with a key exchange. Both operators draw from the same elite pool, keeping distinct high-quality routes.",
      "This is a sequential teaching example of the shared-pool framework. Search quality depends on the decoder and operators.",
      [0, 9, 17, 18, 53],
    ],
    [
      "Biased Random-Key Genetic Algorithm (BRKGA)",
      "brkga",
      "Metaheuristics",
      "Inherit more keys from the strongest routes.",
      ["Elite bias (%)", 51, 95, 70],
      (v, s) => keySearch(1, v, s),
      "Twelve key vectors encode tours. Sort the keys from B to H to visit the stops after A.",
      "Pair one elite and one non-elite parent. Choose each key independently with a bias toward the elite parent. Preserve elites and add random mutants.",
      "A high bias can speed up improvement or reduce diversity too soon.",
      [0, 4, 17, 18, 33],
    ],
    [
      "GRASP",
      "grasp",
      "Metaheuristics",
      "Build a randomized greedy tour and improve it locally.",
      ["Candidate threshold (%)", 0, 100, 35],
      (v, s) => keySearch(2, v, s),
      "The greedy randomized adaptive search procedure makes a fresh construction at each iteration.",
      "From the last stop, consider distances up to the minimum plus a fraction of the range. Draw one eligible stop, then apply improving segment reversals to the completed tour.",
      "At zero the nearest available stop wins except for ties. The best local solution is retained.",
      [0, 9, 41, 53],
    ],
    [
      "Variable Neighborhood Search",
      "variable-neighborhood-search",
      "Metaheuristics",
      "Change the size of a perturbation when search stalls.",
      ["Maximum shake level", 1, 8, 4],
      (v, s) => keySearch(3, v, s),
      "Each level sets how many random reversals disturb the best route before local improvement.",
      "Run best-improving segment reversals until none improves the perturbed tour. Accept a strict improvement and restart at level one. Otherwise increase the level cyclically.",
      "Different perturbation sizes can reach new local optima.",
      [0, 9, 17, 53],
    ],
    [
      "Large Neighborhood Search",
      "large-neighborhood-search",
      "Metaheuristics",
      "Remove several stops and rebuild the damaged route.",
      ["Stops removed", 1, 6, 3],
      (v, s) => keySearch(4, v, s),
      "The starting stop stays fixed. A random subset of other stops leaves the tour at each iteration.",
      "Reinsert stops one by one into the gaps with the smallest extra distance, including the final return leg. Keep only improvements.",
      "Larger removals explore more of the route but greedy repair may undo useful structure.",
      [0, 9, 10, 12, 17],
    ],
    [
      "Column Generation",
      "column-generation",
      "Decomposition",
      "Generate cutting patterns only when their reduced cost is negative.",
      ["Four-meter pieces", 3, 15, 7],
      column,
      "Cut 10 m bars into the requested number of 4 m pieces and five 3 m pieces. Excess pieces are allowed. Start with two single-size patterns.",
      "Solve the restricted continuous covering master through its dual. Enumerate feasible patterns to maximize their total dual value. Add one if its value exceeds the cost of one bar.",
      "The answer bounds the number of bars from below. An integer cutting plan may use more bars.",
      [27, 4, 52, 9],
    ],
    [
      "Branch and Cut",
      "branch-and-cut",
      "Integer optimization",
      "Tighten a relaxation with a valid inequality before branching.",
      ["Profit per X", 4, 8, 5],
      cut,
      "Maximize cX + 3Y for nonnegative integers. Capacity limits are 2X + 2Y ≤ 9, 3X + Y ≤ 9 and X + 2Y ≤ 7.",
      "Add the rounded capacity cut. The next LP optimum has X = 2.5. Split the remaining possibilities at 2 and 3.",
      "An LP bound applies to the current node. The incumbent records the best integer solution across both branches.",
      [1, 4, 28, 0, 55],
    ],
    [
      "Lagrangian Relaxation",
      "lagrangian-relaxation",
      "Bounding methods",
      "Price excess weight to build an upper bound.",
      ["Capacity (kg)", 6, 16, 11],
      lag,
      "Five items weigh 4, 3, 5, 2 and 6 kg. Their values are 8, 7, 10, 5 and 11. The dashed line marks the enumerated integer optimum.",
      "Maximize value plus multiplier times spare capacity, allowing violations. Update the nonnegative multiplier by excess weight times a diminishing step.",
      "For this maximization model every relaxed optimum is an upper bound. A gap may remain even at the best multiplier.",
      [1, 45, 47, 3],
    ],
    [
      "Interior Point",
      "interior-point",
      "Continuous optimization",
      "Approach a boundary solution along the central path.",
      ["Profit per hour A", 5, 12, 8],
      interior,
      "Split ten hours between two products. B earns four per hour. A earns more. Use a positive allocation for both along the path.",
      "For each barrier weight μ, maximize cX + 4(10 − X) + μ log(X) + μ log(10 − X). Bisect the derivative to find the central point.",
      "This one-dimensional log-barrier example approaches the endpoint as μ tends to zero. Display values are rounded.",
      [28, 29, 37],
    ],
    [
      "Dynamic Programming",
      "dynamic-programming",
      "Exact methods",
      "Reuse smaller knapsack solutions to build a value table.",
      ["Capacity (kg)", 5, 14, 9],
      dp,
      "Four indivisible items weigh 2, 3, 4 and 5 kg and earn 3, 5, 6 and 8. Start with zero value at every capacity.",
      "For each item and capacity compare skipping the item with its value plus the previous row at the remaining capacity. Referencing the previous row prevents duplicate use.",
      "The last bar in the final row gives the exact optimum. Table size grows with integer capacity.",
      [1, 49, 50, 25, 22],
    ],
  );

  // Additional model families for which these methods can be used.
  const additionalModels = {
    0: [35, 36, 38, 39],
    1: [
      2, 3, 5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23,
      24, 25, 26, 29, 31, 32, 33, 34, 40, 41, 42, 43, 44, 46, 48, 51, 52, 53,
      54, 56, 57, 58,
    ],
    2: [26, 31],
    3: [11, 12, 13, 14, 15, 16, 19, 21, 50],
    4: [2, 10, 11, 19, 33, 41, 44],
    5: [2, 20, 26, 34, 47, 48, 54, 58],
    6: [19, 20, 54, 58],
    7: [20, 47],
    8: [7, 8, 39, 40, 42, 51, 56],
    9: [10, 12, 19, 20, 47, 55, 57],
    10: [11, 23, 26, 52],
    11: [10, 11, 12, 23, 51],
    12: [
      5, 7, 8, 17, 23, 24, 26, 29, 34, 39, 40, 41, 42, 43, 44, 48, 51, 52, 53,
      54, 56, 57, 58,
    ],
    13: [26, 34, 55],
    14: [35, 36, 38],
    15: [6, 13, 19, 20, 26, 28, 30, 31, 32, 33, 34, 46],
  };
  for (let [i, a] of catalog.entries())
    a[9] = [...new Set([...a[9], ...(additionalModels[i] || [])])];
  let timer,
    index = 0,
    steps = [],
    frame = 0,
    seed = 42,
    speed = 1;
  const svg = (g, label) =>
    `<svg viewBox="0 0 360 206" role="img" aria-label="${label}">${g}</svg>`;
  function link(i) {
    return "/algorithms/" + catalog[i][1] + "/";
  }
  function related(k) {
    let a = seq(catalog.length).filter((i) => catalog[i][9].includes(k));
    return a.length
      ? "<h2>Explore algorithms</h2><div class=tabs>" +
          a
            .map((i) => `<a class=btn href="${link(i)}">${catalog[i][0]}</a>`)
            .join("") +
          "</div>"
      : "";
  }
  function stop() {
    clearInterval(timer);
    timer = null;
  }
  function home() {
    document.title = lang("Algorithms","Algoritmos")+" | Optimization Atlas";
    main.innerHTML = `<section class=hero><div class=wrap><h1>Algorithms</h1><p>Follow each decision, change the inputs and see how 16 optimization algorithms work.</p></div></section><div class="wrap page"><a class="btn on" href="${routeURL(linearLab.key)}">${linearLab.title} →</a><h2>Exact methods, relaxations and bounds</h2><div class="grid labgrid"></div><h2>Metaheuristics</h2><p>Explore eight approaches to the same eight-stop tour.</p><div class="grid labgrid"></div><div id=compare></div></div>`;
    document.querySelectorAll(".labgrid").forEach(
      (el, j) =>
        (el.innerHTML = (
          j ? [3, 4, 5, 6, 7, 8, 9, 10] : [0, 1, 2, 11, 12, 13, 14, 15]
        )
          .map((i) => {
            let [name, id, type, desc, param, run] = catalog[i],
              a = run(param[3], 42);
            return `<article class=card ${theme(i, labTones)}><a href="${link(i)}"><div class=art>${svg(a[i === 1 ? a.length - 1 : Math.min(a.length - 1, 5)].g, name)}</div><div class=desc><div class=tag>${type}</div><h3>${name}</h3><p>${desc}</p></div></a></article>`;
          })
          .join("")),
    );
    compare(42);
  }
  function compare(s) {
    $("#compare").innerHTML =
      `<div class="panel"><div class=flex><h2>Tour comparison</h2><button class=btn onclick="labs.compare(${s + 1})">Change seed</button></div><p>Seed ${s} · Starting distance ${tourCost(initialTour)} · Exact optimum ${optimum}</p><p class=muted>Best distance over 24 iterations, using default settings. Each method evaluates a different number of routes per iteration. Tabu Search is deterministic.</p>${[
        3, 4, 5, 6, 7, 8, 9, 10,
      ]
        .map((i) => {
          let a = catalog[i],
            r = a[5](a[4][3], s),
            best = r.at(-1).answer;
          return `<div class=compareRow><a class=textlink href="${link(i)}?seed=${s}">${a[0]}</a><div>${svg(
            path(
              r.map((t, j) => [
                j * 14 + 10,
                190 -
                  ((t.answer - optimum) * 170) /
                    (tourCost(initialTour) - optimum),
              ]),
              [green, copper, blue][i % 3],
              5,
            ),
            a[0] + " best distance over time",
          )}</div><b>${best} · ${fmt(100 * (best / optimum - 1))}% gap</b></div>`;
        })
        .join("")}</div>`;
    localize($("#compare"));
  }
  function paint() {
    let f = steps[frame],
      last = frame === steps.length - 1;
    if (last) stop();
    $("#diagram").innerHTML = svg(f.g, f.title);
    $("#stepNo").textContent = "Step " + (frame + 1) + " of " + steps.length;
    $("#scrub").value = frame;
    $("#back").disabled = !frame;
    $("#next").disabled = last;
    $("#play").textContent = timer ? "Pause" : last ? "Replay" : "Play";
    $("#reading").innerHTML = `<div class=measures>${Object.entries(f.metrics)
      .map(([a, b]) => `<div><span>${a}</span><strong>${b}</strong></div>`)
      .join(
        "",
      )}</div><h3>${f.title}</h3><p>${f.msg}</p><p class=muted>${f.detail}</p>`;
    localize($(".labstage"));
  }
  function seek(v) {
    stop();
    frame = +v;
    paint();
  }
  function toggle() {
    if (timer) {
      stop();
      paint();
      return;
    }
    if (frame === steps.length - 1) frame = 0;
    timer = setInterval(() => {
      frame++;
      paint();
    }, 3000 / speed);
    paint();
  }
  function reset() {
    let v = +$("#parameter").value;
    $("#paramout").textContent = v;
    steps = catalog[index][5](v, seed);
    $("#scrub").max = steps.length - 1;
    if ($("#seed")) $("#seed").textContent = "Seed " + seed;
    seek(0);
  }
  function open(page) {
    index = catalog.findIndex((a) => a[1] === page.split("?")[0].split("/")[1]);
    if (index < 0) return home();
    seed = +new URLSearchParams(page.split("?")[1]).get("seed") || 42;
    speed = 1;
    let [
      name,
      id,
      type,
      desc,
      [label, min, max, def],
      run,
      setup,
      rule,
      limit,
      models,
    ] = catalog[index];
    document.title = name + lang(" — Interactive Guide"," — Guia interativo")+" | Optimization Atlas";
    main.innerHTML = `<div class="wrap page lab" ${theme(index, labTones)}><div class=flex><a class=textlink href="#algorithms">All algorithms</a><span class=tag>${type}</span></div><h1>${name}</h1><p class=lead>${desc}</p><div class="split labstage"><div class=panel><div id=diagram class=art></div><div class=flex><strong id=stepNo></strong><button id=rate class=btn>1×</button></div><input type=range id=scrub aria-label="Algorithm step" min=0><div class="flex player"><button class=btn id=back>Back</button><button class="btn on" id=play>Play</button><button class=btn id=next>Next</button><button class=textlink id=restart>Restart</button></div></div><div class=notes><label for=parameter class=flex><b>${label}</b><output id=paramout></output></label><input id=parameter type=range min="${min}" max="${max}" value="${def}"><div class=flex><button id=restore class=textlink>Reset inputs</button>${index === 3 || (index >= 5 && index <= 10) ? "<span id=seed></span><button id=newseed class=textlink>Change seed</button>" : ""}</div><div id=reading aria-live=polite></div></div></div><div class=guide>${[setup + (!pt && index >= 3 && index <= 5 ? " The orange trace shows distance over time. The dotted baseline marks the exact minimum." : ""), rule, limit].map((p, j) => `<div><h3>${["The example", "Decision rule", "Reading the result"][j]}</h3><p>${p}</p></div>`).join("")}</div><h2>Related problems</h2><div class=tabs>${models.map((i) => `<a class=btn href="#${ids[i]}">${names[i]}</a>`).join("")}</div></div>`;
    $("#parameter").oninput = reset;
    $("#scrub").oninput = (e) => seek(e.target.value);
    $("#back").onclick = () => seek(frame - 1);
    $("#next").onclick = () => seek(frame + 1);
    $("#play").onclick = toggle;
    $("#restart").onclick = () => seek(0);
    $("#restore").onclick = () => {
      seed = 42;
      $("#parameter").value = def;
      reset();
    };
    if ($("#newseed"))
      $("#newseed").onclick = () => {
        seed++;
        reset();
      };
    $("#rate").onclick = () => {
      speed = speed === 1 ? 2 : speed === 2 ? 0.5 : 1;
      $("#rate").textContent = speed + "×";
      if (timer) {
        stop();
        toggle();
      }
    };
    reset();
  }
  return { open, stop, compare, related, catalog };
})();
