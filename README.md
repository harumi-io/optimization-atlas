# Optimization Atlas

Explore 59 small operations research problems, 16 interactive algorithm labs, a problem finder and a map of related models. The static site runs examples locally. No API keys or solver services are required.

## License

The Harumi artwork in [brand/](brand/NOTICE.txt) is reserved and excluded from the code license. Optimization Atlas code is licensed under the [Apache License 2.0](LICENSE). Third-party materials retain their own terms. See [third-party notices](THIRD_PARTY_NOTICES.md).

## Local preview

Use Node 24 and Python 3.12 from the repository root.

```sh
npm ci --ignore-scripts
npm run check
python -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open http://localhost:8000/. For hosting at a domain root, set ATLAS_ORIGIN to the full HTTPS origin before running npm run build. Deploy only dist/ including notices/. Paths assume a domain root. A GitHub Pages project subpath requires changes. Use a fresh build directory for releases to avoid carrying over stale assets.

## Numerical verification

```sh
python -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements-test.txt
npm run verify
```

The suite uses the same generator and export functions as the site. It executes generated Python from this checkout, so only run trusted code. SciPy/HiGHS checks feasibility and objective across the supported integer slider ranges. Separate references check the optimum for the 34 problems that preprocess alternatives or routes, plus TSP. They share some instance data, not generated candidate lists. The default scripts run in plain Python, Pyomo with HiGHS and OR-Tools CP-SAT.

## Understand a download

Download both the JSON and the Python script for the same settings into one directory. In JSON, c maps binary variables to objective coefficients, max sets direction, and each row contains variable names, coefficients, sense and right-hand side. The model is a snapshot. Change the slider and export again to regenerate it.

- binary (25 problems) uses direct binary constraints, sometimes with generated patterns or auxiliary variables.
- route-cover (3) chooses routes that cover each customer exactly once. Each feasible customer subset retains one cheapest route. This reduction assumes independent routes and additive costs.
- enumerated-plan (31) chooses one alternative from a precomputed list. The mathematical explanation describes how alternatives are built. The Python scripts optimize over the list.

These examples use small integer data and bounded search. Enumeration grows rapidly. Algorithm labs illustrate individual steps, including heuristics with no optimality guarantee.

## Source map

- scripts.json lists source order. shared.cjs assembles a classic script with shared scope. build.cjs prerenders HTML using jsdom, KaTeX and local project code.
- src/model.js and src/content.js define the first nine problems. src/registry.js registers the remaining families from routes, scheduling, production, networks, selection and location.
- src/solver.js performs binary search with bounds. src/notes.js adds companion equations. src/export.js generates Python.
- src/app.js handles the UI. Algorithms and matching live in src/algorithms.js and src/finder.js.
- test.cjs checks site structure, metadata, internal links, finder matches, solver edge cases and lab invariants. tests/ contains the numerical checks.

Run `node tests/sliders.cjs` after building to check the rendered results of all supported slider states in jsdom.

## Cloudflare Pages

The official site uses the GitHub integration with production branch `main`, project root at the repository root, build command `npm run pages` and output directory `dist`. Use Node 24. A failed check stops the build. GitHub Actions separately runs numerical verification.

The Pages command targets https://atlas.harumi.io and includes the reserved Harumi artwork. For forks, use `npm run check` and set `ATLAS_ORIGIN` to your own site origin. The normal build uses the text title and CSS illustration.

## Catalog and bookmarks

Problem IDs are independent of display titles. The append-only slot list in
`src/catalog.js` bridges the numeric model code and persistent IDs. Family
files can register in any order. Keep the original slot assignments, since
the solver implementations, notes, labs and finder still use them internally.
The first 59 slots decode old browser bookmarks. On first read, valid numeric
bookmarks become IDs in the same local storage key. If storage is read-only,
they remain available in memory. This migration runs locally on each device.

`npm test` checks the legacy mapping, reversed family registration order and
read-only storage. For the browser smoke test, build first, install Python
Playwright and run `python tests/browser.py`. Set CHROMIUM to a Chrome or
Chromium executable, or install a browser with `python -m playwright install chromium`.
The test serves dist on loopback and uses isolated profiles at 390 and 1280 px.

### Learning paths and languages

Open `/learning-paths/` or `/pt-br/learning-paths/` to explore eight five-step courses and a facility location elective. Each step links to an interactive example with a question and an answer to reveal. Completion is self-reported and stored locally in this browser, shared across both languages on the same origin. Clearing site data resets it.

The English URLs stay stable. Brazilian Portuguese pages use the same slugs under `/pt-br/`. Both editions are statically generated with canonical URLs and alternate language links. Keep the stable lesson IDs in `src/paths.js`. Update `src/pt-content.js` for translated model and lab content and `src/locale.js` for controls and dynamic messages. Equations, downloadable code and bibliographic titles retain their original notation or language.

Each course includes prerequisites, a learning objective and two auto-graded numerical questions. The assessment runs locally, gives feedback and is separate from self-reported progress. It is intended for practice, not secure grading. Course data and assessments live in `src/courses.js`.

### Linear programming lab

Visit `/linear-programming/` or `/pt-br/linear-programming/`. The two-variable maximization example supports five adjustable values and draggable capacity lines. It compares feasible vertices with a primal simplex tableau, shows dual prices and gives one-at-a-time RHS sensitivity ranges for the final basis. Two separate fixed examples illustrate infeasibility and unboundedness by contradiction and an improving ray. These examples do not use phase I. This is not a general LP solver.

`node tests/linear.cjs` checks all 129,792 slider configurations and samples the sensitivity endpoints. Browser tests include the drag interaction, language switching and assessment retries.
