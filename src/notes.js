relations.push(
  [
    9,
    11,
    "Contract vans can skip the return trip, while regular depot routes are closed.",
  ],
  [
    10,
    12,
    "Both restrict feasible visit orders, either through appointment times or pickup precedence.",
  ],
  [
    13,
    14,
    "A distance budget limits travel directly. A penalty makes the travel trade-off part of the objective.",
  ],
  [
    15,
    54,
    "Both limit a worst distance, along a tour or between a customer and a station.",
  ],
  [
    18,
    20,
    "Both choose a common order. A flow shop also tracks the availability of each stage.",
  ],
  [
    21,
    22,
    "Due dates score a chosen sequence. Fixed intervals instead make overlaps infeasible.",
  ],
  [
    23,
    52,
    "Shifts cover staffing needs at least once. Crew bundles must cover each leg exactly once.",
  ],
  [
    24,
    32,
    "Both weigh a paid intervention against the cost or duration of operations.",
  ],
  [
    27,
    33,
    "A stock bar and a workstation both have a hard capacity. Assembly also enforces task order.",
  ],
  [
    29,
    34,
    "Input sourcing can include material quality and minimum activation fees.",
  ],
  [
    30,
    31,
    "Ordering under uncertain demand and planning across periods address different inventory risks.",
  ],
  [35, 38, "Every spanning tree must cross each cut separating two sites."],
  [
    37,
    58,
    "A hub changes available paths, while a flow model prices the volume traveling over each path.",
  ],
  [39, 51, "A matching packs pairs without using any vertex twice."],
  [
    42,
    43,
    "A clique needs a distinct color for each vertex, giving a lower bound on the color count.",
  ],
  [44, 43, "A two-coloring exists exactly when a cut crosses every edge."],
  [
    45,
    46,
    "Multiple-choice groups can be modeled with constraints on the items in each group.",
  ],
  [
    47,
    48,
    "Both extend knapsack, through multiple containers or interactions between selected items.",
  ],
  [
    49,
    50,
    "Partitioning searches for a subset with weight close to half the total.",
  ],
  [
    51,
    52,
    "Changing at most one to exactly one requires all resources to be covered.",
  ],
  [
    55,
    53,
    "With a fixed number of locations, removing capacity limits leads to a median model.",
  ],
  [
    56,
    57,
    "Service bases should be nearby, while nuisance facilities need separation.",
  ],
);
relations.splice(
  relations.findIndex(([a, b]) => a === 13 && b === 14),
  1,
);
// Companion equations describe the construction of route columns and plans.
const rules = {};
function explain(group, text, eq) {
  for (let i of group)
    rules[i] = {
      text,
      tex: "\\begin{aligned}" + eq.replaceAll("@", "\\") + "\\end{aligned}",
    };
}
explain(
  [9, 11],
  "For each customer subset, retain a shortest ordering under load Q. Sum over consecutive pairs in the route, including the depot on return only for closed tours.",
  "@sum_{i@in r}q_i&@le Q@@d_r&=@sum_{(i,j)@in r}d_{ij}",
);
explain(
  [10],
  "Let T be the start of service, a the opening time and b the deadline. Apply the recursion only on arrival at a customer, excluding the final depot. The depot starts at zero with no handling time. Other stops need two minutes.",
  "T_j&=@max(a_j,T_i+s_i+d_{ij})@@T_j&@le b_j,@qquad @sum_{i@in r}q_i@le7",
);
explain(
  [12],
  "Load changes by signed quantity q at each stop. Positions π enforce pickup before delivery.",
  "L_0&=0,@quad L_j=L_i+q_j@@0&@le L_j@le Q@@@pi_A&<@pi_C,@quad@pi_B<@pi_D",
);
explain(
  [13, 14, 15, 16],
  "Write the route as an ordered list of stops starting and ending at the depot. Each chosen customer occurs once. The first arrival time is zero at the depot. Distances are Euclidean lengths rounded to integers, divided by ten and rounded again.",
  "t_0&=0@@t_j&=t_{j-1}+d_{r_{j-1},r_j}@@L_p&=t_{|r|-1}",
);
explain(
  [17, 18],
  "Once the machine orders are fixed, each operation starts when both its job and machine are ready. Pred includes the preceding operation in the job and the preceding use of the machine. Cyclic orders are infeasible.",
  "S_o&=@max(@{0@}@cup@{C_h:h@in@mathrm{Pred}(o)@})@@C_o&=S_o+p_o",
);
explain(
  [19, 20, 21],
  "A permutation π fixes the order. Completion accumulates processing time and any setup between neighboring jobs. The setup term is zero outside the changeover example.",
  "C_{@pi_1}&=p_{@pi_1}@@C_{@pi_j}&=C_{@pi_{j-1}}+s_{@pi_{j-1},@pi_j}+p_{@pi_j}",
);
explain(
  [25, 26],
  "The inventory balance links weeks. Binary y activates production, q is output, and U is capacity or total demand when capacity is unrestricted. All quantities are whole units.",
  "I_0&=I_4=0@@I_t&=I_{t-1}+q_t-d_t@ge0@@0&@le y_t@le q_t@le U y_t,@quad R=@sum_t y_t",
);
explain(
  [28],
  "Each feasible batch plan must fit machine hours and labor H as well as both sales limits.",
  "3a+b&@le15@@a+3b&@le H@@a,b&@in@{0,@ldots,6@}",
);
explain(
  [29],
  "The mix meets a target grade g measured in percent. Scoop counts are nonnegative integers.",
  "a+b+c&=10@@40a+65b+90c&@ge10g",
);
explain(
  [30],
  "For demand d, sold units cannot exceed either demand or stock. The remainder is salvaged.",
  "s_d&=@min(q,d)@@r_d&=q-s_d@@q&@in@{0,@ldots,10@}",
);
explain(
  [31],
  "Regular output r, overtime o and subcontracting s together meet demand. For each output level, use regular capacity first, then the cheaper extra source.",
  "I_t&=I_{t-1}+r_t+o_t+s_t-d_t@ge0@@0&@le r_t@le3,@quad 0@le o_t,s_t@le2@@I_0&=I_3=0",
);
explain(
  [32],
  "A service at the start of week t resets age. Otherwise the age increases after the previous week of operation.",
  "a_1&=0@@a_t&=(1-y_t)(a_{t-1}+1)@@R&=@sum_t y_t,@quad y_t@in@{0,1@}",
);
explain(
  [33],
  "Each station handles a contiguous block. Task i takes pᵢ minutes and the block must fit cycle time T.",
  "0=b_0&<b_1<@cdots<b_K=6@@@sum_{i=b_{j-1}+1}^{b_j}p_i&@le T,@quad j=1,@dots,K",
);
explain(
  [34],
  "Binary y activates the supplier exactly when the order is positive. Integer allocations must fill demand D exactly.",
  "@sum_i q_i&=D@@y_i@le q_i&@le U_i y_i,@quad y_i@in@{0,1@}",
);
explain(
  [35],
  "A spanning tree uses one fewer edge than vertices. Every proper nonempty subset of vertices must have a crossing edge.",
  "|p|&=|V|-1@@|p@cap@delta(S)|&@ge1,@quad @emptyset@ne S@subsetneq V",
);
explain(
  [36, 37],
  "Flow leaving a vertex minus flow entering equals its supply. A sends Q units, F receives Q units and all other balances are zero.",
  "0@le f_{ij}&@le u_{ij}@@@sum_j f_{ij}-@sum_j f_{ji}&=b_i@@b_A&=Q,@quad b_F=-Q",
);
explain(
  [38, 44],
  "Let y denote the side of each vertex. A directed cut counts only arcs leaving the source side. An undirected cut counts either orientation.",
  "e_{ij}^{@rm dir}&=y_i(1-y_j)@@e_{ij}^{@rm und}&=|y_i-y_j|@@y_i&@in@{0,1@}",
);
explain(
  [43],
  "In an assignment formulation, each vertex gets one color. Adjacent vertices cannot use the same color, and an assigned color must be active. All variables are binary.",
  "@sum_c x_{ic}&=1@@x_{ic}+x_{jc}&@le1,@quad ij@in E@@x_{ic}&@le y_c,@quad K=@sum_c y_c",
);
explain(
  [50],
  "Binary x assigns a load to the left side. A nonnegative bound D on both signs of the imbalance gives the absolute difference at optimum.",
  "B&=@sum_i w_i(2x_i-1)@@D&@ge B,@qquad D@ge -B",
);
explain(
  [53, 54, 57],
  "Choose the required number P of sites. For each household, keep the smallest distance to the chosen sites.",
  "|p|&=P@@d_{ip}&=@min_{j@in p}d_{ij}",
);
explain(
  [56],
  "Count how many open facilities lie within the permitted radius R of each customer. Only a count of at least two earns credit.",
  "N_i&=@{j:d_{ij}@le R@}@@b_i&=@sum_{j@in p}@mathbf{1}(j@in N_i)",
);
explain(
  [58],
  "For each shipment try every pair of open hubs. The transfer discount is a fraction α and the middle distance is rounded after the discount.",
  "g_{ab}&=@mathrm{round}((1-@alpha)d_{ab})@@h_{ij}(p)&=@min_{a,b@in p}(d_{ia}+g_{ab}+d_{bj})",
);
