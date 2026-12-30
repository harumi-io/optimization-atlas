"""Small independent oracles. Never consume the candidate list or binary rows."""

from itertools import permutations, combinations, product, pairwise, accumulate
from functools import cache
from math import dist, floor, inf
import networkx as nx


def distance(a, b):
    return floor(dist(a, b) + 0.5)


def routes(i, n, data):
    if i == 0:
        pts = data["coordinates"]
        D = [[distance(x, y) for y in pts] for x in pts]
    else:
        D = [list(map(int, row.split())) for row in data["distances"].split(" / ")]
    stops = range(1, len(D))

    def travel(order):
        return [D[u][v] for u, v in pairwise((0,) + order + (() if i == 11 else (0,)))]

    if i in (9, 10, 11):

        @cache
        def trip(order):
            if sum([0, 2, 3, 1, 2, 2][j] for j in order) > (7 if i == 10 else n):
                return inf
            t = 0
            legs = travel(order)
            if i == 10:
                for j, d in zip(order, legs):
                    t = max(t + d, [0, 0, 8, 0, 10, 0][j])
                    if t > [0, 30, 32, n, 17, 42][j]:
                        return inf
                    t += 2
            return sum(legs)

        @cache
        def split(order):
            return min(
                (trip(order[:j]) + split(order[j:]) for j in range(1, len(order) + 1)),
                default=0,
            )

        return min(map(split, permutations(stops)))

    def scores():
        for k in (range(len(stops) + 1) if i in (13, 14) else [len(stops)]):
            for p in permutations(stops, k):
                legs = travel(p)
                if i == 12:
                    if p.index(1) > p.index(3) or p.index(2) > p.index(4):
                        continue
                    if max(accumulate([0, 3, 2, -3, -2][j] for j in p)) > n:
                        continue
                if i in (13, 14):
                    reward = sum([0, 9, 7, 12, 11, 5][j] for j in p)
                    if i == 14:
                        yield sum(legs) + n * (44 - reward)
                    elif sum(legs) <= n:
                        yield -reward
                elif i == 15:
                    yield max(legs)
                elif i == 16:
                    yield sum(
                        t * (n if j == 5 else 1) for t, j in zip(accumulate(legs), p)
                    )
                else:
                    yield sum(legs)

    return min(scores()) * (-1 if i == 13 else 1)


def schedules(i, n):
    if i == 17:
        for p in set(permutations([0, 0, 1, 1, 2, 2])):
            end = [0] * 3
            free = [0] * 2
            for j in p:
                step = int(end[j] > 0)
                machine = step ^ int(j == 1)
                end[j] = free[machine] = (
                    max(end[j], free[machine]) + [[n, 3], [4, 5], [2, 4]][j][step]
                )
            yield max(end)
        return
    for p in permutations(range(4)):
        if i == 18:
            a = b = 0
            for j in p:
                x, y = [[4, 2], [2, n], [6, 3], [3, 5]][j]
                a += x
                b = max(a, b) + y
            yield b
        elif i == 20:
            yield sum(
                [[0, 2, 4, 5], [4, 0, n, 6], [5, 6, 0, 2], [4, 4, 7, 0]][a][b]
                for a, b in pairwise(p)
            )
        else:
            late = [
                t - [5, 8, 7, n if i == 21 else 12][j]
                for j, t in zip(p, accumulate([3, 5, 4, 2][h] for h in p))
            ]
            yield (
                max(late)
                if i == 21
                else sum(max(0, l) * [2, 3, n, 1][j] for l, j in zip(late, p))
            )


def production(i, n):
    if i in (25, 26, 31):
        states = {0: 0}
        for demand in ([2, 6, 4] if i == 31 else [2, 3, 2, 4]):
            offers = (
                [
                    (a + b + c, n * b + 6 * c)
                    for a, b, c in product(range(4), range(3), range(3))
                ]
                if i == 31
                else [
                    (q, (n if i == 25 else 8) * int(q > 0))
                    for q in range(12 if i == 25 else n + 1)
                ]
            )
            nxt = {}
            for stock, cost in states.items():
                for q, fee in offers:
                    end = stock + q - demand
                    if end >= 0:
                        nxt[end] = min(
                            nxt.get(end, inf), cost + fee + end * (2 if i == 31 else 1)
                        )
            states = nxt
        return states.get(0, inf)
    if i == 28:
        return max(
            7 * a + 9 * b
            for a, b in product(range(7), repeat=2)
            if 3 * a + b <= 15 and a + 3 * b <= n
        )
    if i == 29:
        return min(
            2 * a + 4 * b + 8 * c
            for a, b, c in product(range(11), repeat=3)
            if a + b + c == 10 and 40 * a + 65 * b + 90 * c >= 10 * n
        )
    if i == 30:
        return max(
            sum(n * min(q, d) + max(q - d, 0) for d in [2, 5, 7, 10]) - 16 * q
            for q in range(11)
        )
    if i == 32:

        @cache
        def cost(left, age):
            return (
                min(n + cost(left - 1, 1), age**2 + cost(left - 1, age + 1))
                if left
                else 0
            )

        return cost(6, 0)
    if i == 33:
        count = 1
        space = n
        for d in [3, 4, 2, 5, 2, 3]:
            if space < d:
                count += 1
                space = n
            space -= d
        return count
    return min(
        3 * a + 5 * b + 2 * c + 10 * (a > 0) + 3 * (b > 0) + 14 * (c > 0)
        for a, b, c in product(range(6), range(8), range(5))
        if a + b + c == n
    )


def graph(i, n):
    if i in (36, 37, 38):
        G = nx.DiGraph()
        for (a, b), cap, w in zip(
            [(0, 1), (0, 2), (1, 3), (1, 4), (2, 4), (3, 5), (4, 5)],
            [5 if i == 37 else n, 4, 4, 3, 4, 4, 5],
            [1, 3, 2, 3, 1, 1, 2],
        ):
            G.add_edge(a, b, capacity=cap, weight=w)
        if i == 37:
            G.nodes[0]["demand"] = -n
            G.nodes[5]["demand"] = n
            try:
                return nx.min_cost_flow_cost(G)
            except nx.NetworkXUnfeasible:
                return inf
        return (
            nx.maximum_flow_value(G, 0, 5) if i == 36 else nx.minimum_cut_value(G, 0, 5)
        )
    E = [(0, 1), (0, 2), (1, 3), (2, 4), (3, 5), (4, 5), (1, 2), (1, 4), (3, 4), (0, 3)]
    if i == 43:
        return next(
            k
            for k in range(1, 7)
            if any(
                all(p[a] != p[b] for a, b in E[:n]) for p in product(range(k), repeat=6)
            )
        )
    G = nx.Graph()
    for (a, b), w in zip(E, [4, 6, 5, 3, 4, 7, 3, n, 6]):
        G.add_edge(a, b, weight=w)
    if i == 35:
        return nx.minimum_spanning_tree(G).size(weight="weight")
    return max(
        nx.cut_size(G, [j for j, v in enumerate(bits) if v], weight="weight")
        for bits in product(range(2), repeat=6)
    )


def location(i, n, data):
    def points(key):
        return [tuple(map(int, s.split(","))) for s in data[key].split(" / ")]

    C = points("customers")
    for sites in combinations(points("sites"), {56: 3, 58: 2}.get(i, n)):
        near = [min(distance(x, y) for y in sites) for x in C]
        if i == 53:
            yield sum(near)
        if i == 54:
            yield max(near)
        if i == 56:
            yield sum(sum(distance(x, y) <= n for y in sites) >= 2 for x in C)
        if i == 57:
            yield min(near)
        if i == 58:
            yield sum(
                q
                * min(
                    distance(C[a], u)
                    + (distance(u, v) * (100 - n) + 50) // 100
                    + distance(v, C[b])
                    for u, v in product(sites, repeat=2)
                )
                for a, b, q in [(0, 5, 3), (1, 3, 4), (2, 4, 2), (3, 5, 1), (0, 2, 2)]
            )


def reference(i, n, data):
    if i == 0 or 9 <= i <= 16:
        return routes(i, n, data)
    if 17 <= i <= 21:
        return min(schedules(i, n))
    if i in (25, 26) or 28 <= i <= 34:
        return production(i, n)
    if 35 <= i <= 38 or i in (43, 44):
        return graph(i, n)
    if i == 50:
        return min(
            abs(sum(w * s for w, s in zip([n, 4, 3, 6, 2, 5], signs)))
            for signs in product([-1, 1], repeat=6)
        )
    if i in (53, 54, 56, 57, 58):
        return (max if i in (56, 57) else min)(location(i, n, data))
    raise ValueError(i)
