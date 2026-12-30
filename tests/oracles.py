import subprocess, json, math
from reference import reference

checks = 0
models = set()
with subprocess.Popen(
    ["node", "tests/dump.cjs"], stdout=subprocess.PIPE, text=True
) as p:
    for line in p.stdout:
        case = json.loads(line)
        i, n, m = (case[k] for k in ("i", "n", "m"))
        if i == 0 or m["encoding"] != "binary":
            expected = reference(i, n, m["data"])
            actual = case["cost"]
            assert (None if math.isinf(expected) else expected) == actual, (
                i,
                n,
                actual,
                expected,
            )
            models.add(i)
            checks += 1
    assert p.wait() == 0 and len(models) == 35
print(checks, "independent checks across", len(models), "problem types")
