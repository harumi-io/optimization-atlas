function pythonScript(k, tool, M) {
  return (
    `# ${names[k]} | Optimization Atlas
# Save this script beside ${ids[k]}.json
import json
from pathlib import Path
data = json.loads(Path(__file__).with_name("${ids[k]}.json").read_text(encoding="utf-8"))
c = data["c"]
rows = data["rows"]  # variables, coefficients, sense, RHS
` +
    [
      `
# Exact binary search with bounds, no dependencies.
keys = list(c)
sign = -1 if data["max"] else 1
best, solution = float("inf"), None
x = {}

def search(i, value):
    global best, solution
    if value + sum(min(0, sign*c[t]) for t in keys[i:]) >= best:
        return
    for names, weights, op, rhs in rows:
        low = high = 0
        for t, w in zip(names, weights):
            low += w*x[t] if t in x else min(0, w)
            high += w*x[t] if t in x else max(0, w)
        if (op != ">=" and low > rhs) or (op != "<=" and high < rhs):
            return
    if i == len(keys):
        best, solution = value, x.copy()
        return
    t = keys[i]
    for bit in (0, 1):
        x[t] = bit
        search(i+1, value + sign*c[t]*bit)
    del x[t]

search(0, 0)
print((sign*best, solution) if solution is not None else "Infeasible")`,
      `
# pip install pyomo highspy
import pyomo.environ as p
m = p.ConcreteModel()
m.x = p.Var(list(c), domain=p.Binary)
m.obj = p.Objective(expr=sum(c[t]*m.x[t] for t in c),
                    sense=p.maximize if data["max"] else p.minimize)
m.rows = p.ConstraintList()
for names, weights, op, rhs in rows:
    if not names:
        if not (0 == rhs if op == "=" else 0 <= rhs if op == "<=" else 0 >= rhs):
            raise SystemExit("Infeasible")
        continue
    z = sum(w*m.x[t] for t,w in zip(names, weights))
    m.rows.add(z == rhs if op == "=" else z <= rhs if op == "<=" else z >= rhs)
solver = p.SolverFactory("highs")
result = solver.solve(m, load_solutions=False)
if p.check_optimal_termination(result):
    m.solutions.load_from(result)
    print(p.value(m.obj), m.x.get_values())
else:
    print(result.solver.termination_condition)`,
      `
# pip install ortools
from ortools.sat.python import cp_model
m = cp_model.CpModel()
x = {t: m.new_bool_var(t) for t in c}
obj = sum(c[t]*x[t] for t in c)
(m.maximize if data["max"] else m.minimize)(obj)
for names, weights, op, rhs in rows:
    z = sum(w*x[t] for t,w in zip(names, weights))
    m.add(z == rhs if op == "=" else z <= rhs if op == "<=" else z >= rhs)
solver = cp_model.CpSolver()
status = solver.solve(m)
if status == cp_model.OPTIMAL:
    print(solver.objective_value, {t: solver.value(x[t]) for t in c})
else:
    print(solver.status_name(status))`,
    ][tool] +
    (M?.options || M?.routes
      ? "\n" +
        [
          "if solution: chosen = [t for t in c if solution[t]]",
          "if p.check_optimal_termination(result): chosen = [t for t in c if p.value(m.x[t]) > 0.5]",
          "if status == cp_model.OPTIMAL: chosen = [t for t in c if solver.value(x[t])]",
        ][tool] +
        '\nif "chosen" in locals():\n    for key in chosen:\n        print((data.get("options") or data.get("routes"))[int(key[1:])])'
      : "")
  );
}
