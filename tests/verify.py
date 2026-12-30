"""Compare Atlas with HiGHS and execute the actual downloadable scripts."""

import json, subprocess, runpy, io, contextlib, tempfile, math, operator
from pathlib import Path
from scipy.optimize import milp, LinearConstraint, Bounds

inf = math.inf
count = exports = refs = 0
with tempfile.TemporaryDirectory() as tmp, subprocess.Popen(
    ["node", "tests/dump.cjs"], stdout=subprocess.PIPE, text=True
) as p:
    for line in p.stdout:
        case = json.loads(line)
        i, n, m, x, value = (case[k] for k in ("i", "n", "m", "x", "cost"))
        c = m["c"]
        sign = -1 if m["max"] else 1
        A, lo, hi = [], [], []
        for keys, w, op, b in m["rows"]:
            terms = dict(zip(keys, w, strict=True))
            A.append([terms.get(k, 0) for k in c])
            lo.append(b if op != "<=" else -inf)
            hi.append(b if op != ">=" else inf)
            if value is not None:
                assert {"=": operator.eq, "<=": operator.le, ">=": operator.ge}[op](
                    sum(x[k] * v for k, v in terms.items()), b
                ), (i, n)
        if value is not None:
            assert (
                all(x[k] in (0, 1) for k in c)
                and sum(x[k] * v for k, v in c.items()) == value
            )
        sol = milp(
            [sign * v for v in c.values()],
            integrality=1,
            bounds=Bounds(0, 1),
            constraints=LinearConstraint(A, lo, hi),
            options={"mip_rel_gap": 0},
        )
        assert (value is None and sol.status == 2) or (
            value is not None and sol.success and abs(sign * sol.fun - value) < 1e-6
        ), (i, n, value, sol)
        count += 1
        for tool, script in enumerate(case["scripts"] or []):
            Path(tmp, case["id"] + ".json").write_text(json.dumps(m))
            f = Path(tmp, "model.py")
            f.write_text(script)
            with contextlib.redirect_stdout(io.StringIO()) as out:
                runpy.run_path(str(f))
            assert float(out.getvalue().split()[0].strip("(,")) == value, (i, n, tool)
            exports += 1
    assert p.wait() == 0 and count == 1096 and exports == 177, (count, exports)
print(count, "binary models checked,", exports, "Python exports executed")
