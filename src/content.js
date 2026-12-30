const copy = [
  [
    "Find the shortest closed tour through every stop.",
    "A maintenance crew must inspect every station and return to its depot. Selecting two edges at each station allows one arrival and one departure, but that alone can create separate loops. The subset constraints keep all stops on one tour.",
    "V contains all stops. Each undirected edge e has rounded Euclidean length dₑ. Set xₑ to one for a used edge. δ(i) contains edges touching i, and E(S) contains edges inside S.",
    String.raw`\min\ &\sum_{e\in E}d_e x_e\\
&\sum_{e\in\delta(i)}x_e=2 && i\in V\\
&\sum_{e\in E(S)}x_e\le |S|-1 && \emptyset\ne S\subsetneq V\\
&x_e\in\{0,1\}`,
    "distance units",
  ],
  [
    "Choose the most valuable items that fit within a weight limit.",
    "A field engineer has room for only a few spare parts. Each part is indivisible. A heavy, valuable part can crowd out two smaller parts whose combined value is higher.",
    "Item i weighs wᵢ and has value vᵢ. Set xᵢ to one to take it. B is the weight limit.",
    String.raw`\max\ &\sum_i v_i x_i\\&\sum_i w_i x_i\le B\\&x_i\in\{0,1\}`,
    "value points",
  ],
  [
    "Split jobs across two machines to finish the last job sooner.",
    "Two identical presses share a queue of orders. All jobs are ready at time zero and run without interruption or setup time. The machine with the heavier load determines when the shift can end.",
    "Job i takes pᵢ hours. A binary xᵢ selects press A when one and B when zero. T bounds both loads. The downloadable model encodes integer T in binary.",
    String.raw`\min\ &T\\&\sum_i p_i x_i\le T\\&\sum_i p_i(1-x_i)\le T\\&x_i\in\{0,1\},\quad T\ge0`,
    "hours",
  ],
  [
    "Balance the cost of opening depots against delivery costs.",
    "A distributor can open any of four depots. Every customer needs one depot and each depot has unlimited capacity. Raising the fixed cost can make longer deliveries worthwhile.",
    "Open depot j with yⱼ and assign customer i with xᵢⱼ. The fixed cost is F and delivery costs cᵢⱼ are rounded distances divided by four and rounded again.",
    String.raw`\min\ &F\sum_j y_j+\sum_{i,j}c_{ij}x_{ij}\\&\sum_j x_{ij}=1 &&\forall i\\&x_{ij}\le y_j &&\forall i,j\\&x_{ij},y_j\in\{0,1\}`,
    "cost units",
  ],
  [
    "Pack every item into the fewest equal-sized bins.",
    "A warehouse ships six indivisible orders. Even when the total weight fits into two containers, individual orders may not fit together. Increasing capacity by just one unit can remove a whole container.",
    "Item i of weight wᵢ goes in bin j when xᵢⱼ is one. An active bin has yⱼ equal to one and capacity B. The example skips equivalent bin labels by allowing j ≤ i.",
    String.raw`\min\ &\sum_j y_j\\&\sum_j x_{ij}=1 &&\forall i\\&\sum_i w_i x_{ij}\le B y_j &&\forall j\\&x_{ij},y_j\in\{0,1\}`,
    "bins",
  ],
  [
    "Match each technician to one task at minimum total cost.",
    "A repair shop has as many tasks as technicians. Reserving the fastest technician for one difficult repair can reduce the total labor needed across the shop.",
    "Cost cᵢⱼ is the number of labor hours technician i needs for task j. Binary xᵢⱼ records each match.",
    String.raw`\min\ &\sum_{i,j}c_{ij}x_{ij}\\&\sum_j x_{ij}=1 &&\forall i\\&\sum_i x_{ij}=1 &&\forall j\\&x_{ij}\in\{0,1\}`,
    "labor hours",
  ],
  [
    "Connect two points at the lowest travel cost.",
    "A truck can take a direct toll road or several connecting roads. Change the toll to see when an indirect route becomes cheaper. Roads in this example are directed and have positive costs.",
    "Binary xᵢⱼ selects road (i,j) with cost cᵢⱼ. Net outgoing flow bᵢ is 1 at the origin, −1 at the destination and zero elsewhere.",
    String.raw`\min\ &\sum_{(i,j)\in A}c_{ij}x_{ij}\\&\sum_{j:(i,j)\in A}x_{ij}-\sum_{j:(j,i)\in A}x_{ji}=b_i &&\forall i\\&x_{ij}\in\{0,1\}`,
    "cost units",
  ],
  [
    "Serve every demand point with the fewest stations.",
    "A utility must place response teams within reach of every customer. If any customer lies beyond the service radius of all four candidate sites, even opening every station fails.",
    "Nᵢ contains stations within the chosen radius of customer i, using rounded distances. Binary yⱼ opens station j.",
    String.raw`\min\ &\sum_j y_j\\&\sum_{j\in N_i} y_j\ge 1 &&\forall i\\&y_j\in\{0,1\}`,
    "stations",
  ],
  [
    "Reach the most customers with a limited number of stations.",
    "A service network has a fixed budget for stations. Nearby stations can reach the same customers. Each customer counts only once, so spreading out often helps.",
    "Nᵢ contains sites within 43 rounded distance units of customer i. Binary yⱼ opens a site, vᵢ counts a covered customer and P limits sites.",
    String.raw`\max\ &\sum_i v_i\\&\sum_j y_j\le P\\&v_i\le\sum_{j\in N_i}y_j &&\forall i\\&v_i,y_j\in\{0,1\}`,
    "of 11 customers",
  ],
];
const relations = [
  [
    0,
    6,
    "A path connects two endpoints. A tour must visit every stop and return home.",
  ],
  [
    0,
    5,
    "In a directed tour, one incoming and one outgoing arc per stop form an assignment. Excluding separate cycles gives a tour.",
  ],
  [
    1,
    4,
    "Each bin has a knapsack constraint. Packing requires every item to find a bin.",
  ],
  [
    2,
    4,
    "For a fixed finish time, scheduling on two identical machines asks if all jobs fit in two bins of that capacity.",
  ],
  [
    2,
    5,
    "Both allocate jobs. Scheduling permits multiple jobs per machine and minimizes the longest load.",
  ],
  [
    3,
    5,
    "Both assign demand to resources. Facility location also chooses which resources to open and permits many customers per depot.",
  ],
  [
    3,
    7,
    "Replace delivery costs with a hard distance limit and minimize the number of open depots to get a covering model.",
  ],
  [
    7,
    8,
    "Set cover fixes the coverage target. Maximum coverage fixes the station budget.",
  ],
  [
    1,
    8,
    "With disjoint customer sets and equal station costs, coverage becomes a unit-weight knapsack problem.",
  ],
];
