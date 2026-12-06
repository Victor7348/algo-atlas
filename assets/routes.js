const atlasRoutes = [
  {
    "target": "tree-dp",
    "source": [
      "树形 DP",
      "https://oi-wiki.org/dp/tree/"
    ],
    "nodes": [
      {
        "id": "recursion",
        "name": "递归",
        "description": "函数调用自身，靠边界条件终止；树的遍历依赖这一结构。",
        "problems": [
          {
            "id": "1637",
            "title": "Removing Digits",
            "objective": "自顶向下递归展开，算过的数记下来",
            "url": "https://cses.fi/problemset/task/1637/"
          },
          {
            "id": "1653",
            "title": "Elevator Rides",
            "objective": "按子集递归枚举，状态就是一个集合",
            "url": "https://cses.fi/problemset/task/1653/"
          },
          {
            "id": "2220",
            "title": "Counting Numbers",
            "objective": "数位递归：逐位确定并回收非法分支",
            "url": "https://cses.fi/problemset/task/2220/"
          },
          {
            "id": "3314",
            "title": "Mountain Range",
            "objective": "按区间递归划分，子问题结构相同",
            "url": "https://cses.fi/problemset/task/3314/"
          },
          {
            "id": "1744",
            "title": "Rectangle Cutting",
            "objective": "枚举切法后递归求解两块子矩形",
            "url": "https://cses.fi/problemset/task/1744/"
          }
        ]
      },
      {
        "id": "state",
        "name": "状态定义",
        "description": "先明确状态表示的子问题以及可取值范围。",
        "problems": [
          {
            "id": "1158",
            "title": "Book Shop",
            "objective": "dp[i][x]：前 i 本书、预算 x 的最大页数",
            "url": "https://cses.fi/problemset/task/1158/"
          },
          {
            "id": "1746",
            "title": "Array Description",
            "objective": "状态含相邻差值限制，边界要单独处理",
            "url": "https://cses.fi/problemset/task/1746/"
          },
          {
            "id": "1093",
            "title": "Two Sets II",
            "objective": "把元素和作为状态，统计和为一半的方案",
            "url": "https://cses.fi/problemset/task/1093/"
          },
          {
            "id": "1639",
            "title": "Edit Distance",
            "objective": "dp[i][j]：两个前缀之间的最小编辑代价",
            "url": "https://cses.fi/problemset/task/1639/"
          },
          {
            "id": "1745",
            "title": "Money Sums",
            "objective": "用可达性作状态，布尔数组即可",
            "url": "https://cses.fi/problemset/task/1745/"
          }
        ]
      },
      {
        "id": "tree",
        "name": "树的表示",
        "description": "用邻接表储存树边，选根后区分父节点与子节点。",
        "problems": [
          {
            "id": "1674",
            "title": "Subordinates",
            "objective": "按邻接表建树，一次遍历统计下属人数",
            "url": "https://cses.fi/problemset/task/1674/"
          },
          {
            "id": "1687",
            "title": "Company Queries I",
            "objective": "先 DFS 求深度，再沿父指针上跳",
            "url": "https://cses.fi/problemset/task/1687/"
          },
          {
            "id": "1136",
            "title": "Counting Paths",
            "objective": "树上差分：两端加一，LCA 处减二",
            "url": "https://cses.fi/problemset/task/1136/"
          },
          {
            "id": "2080",
            "title": "Fixed-Length Paths I",
            "objective": "按子树统计定长路径，注意去重",
            "url": "https://cses.fi/problemset/task/2080/"
          },
          {
            "id": "1135",
            "title": "Distance Queries",
            "objective": "LCA 求两点距离，依赖树的表示与深度",
            "url": "https://cses.fi/problemset/task/1135/"
          }
        ]
      },
      {
        "id": "memo",
        "name": "记忆化搜索",
        "description": "把递归算过的子问题结果存下来，避免重复计算。",
        "problems": [
          {
            "id": "1637",
            "title": "Removing Digits",
            "objective": "递归中缓存子问题结果，避免重复展开",
            "url": "https://cses.fi/problemset/task/1637/"
          },
          {
            "id": "1097",
            "title": "Removal Game",
            "objective": "区间博弈，记忆化存两端取数的收益",
            "url": "https://cses.fi/problemset/task/1097/"
          },
          {
            "id": "1744",
            "title": "Rectangle Cutting",
            "objective": "同一子矩形会被多次访问，缓存第一次结果",
            "url": "https://cses.fi/problemset/task/1744/"
          },
          {
            "id": "1140",
            "title": "Projects",
            "objective": "按结束时间排序后记忆化转移",
            "url": "https://cses.fi/problemset/task/1140/"
          },
          {
            "id": "1145",
            "title": "Increasing Subsequence",
            "objective": "保留每个长度的最优结尾，避免重复枚举",
            "url": "https://cses.fi/problemset/task/1145/"
          }
        ]
      },
      {
        "id": "dfs",
        "name": "DFS",
        "description": "沿边深入，回溯时处理当前节点。",
        "problems": [
          {
            "id": "1137",
            "title": "Subtree Queries",
            "objective": "DFS 进出位置把子树变成连续区间",
            "url": "https://cses.fi/problemset/task/1137/"
          },
          {
            "id": "1132",
            "title": "Tree Distances I",
            "objective": "两次 DFS：先求最远点，再求各点距离",
            "url": "https://cses.fi/problemset/task/1132/"
          },
          {
            "id": "1138",
            "title": "Path Queries",
            "objective": "DFS 序加树状数组维护路径和",
            "url": "https://cses.fi/problemset/task/1138/"
          },
          {
            "id": "1688",
            "title": "Company Queries II",
            "objective": "DFS 求深度后用倍增求 LCA",
            "url": "https://cses.fi/problemset/task/1688/"
          },
          {
            "id": "2134",
            "title": "Path Queries II",
            "objective": "重链剖分，DFS 先确定重儿子",
            "url": "https://cses.fi/problemset/task/2134/"
          }
        ]
      },
      {
        "id": "dp",
        "name": "动态规划",
        "description": "把子问题按依赖顺序递推求解，用数组代替递归。",
        "problems": [
          {
            "id": "1633",
            "title": "Dice Combinations",
            "objective": "从最基础的递推写起，用数组代替递归",
            "url": "https://cses.fi/problemset/task/1633/"
          },
          {
            "id": "1635",
            "title": "Coin Combinations I",
            "objective": "按排列计数，循环顺序决定含义",
            "url": "https://cses.fi/problemset/task/1635/"
          },
          {
            "id": "1636",
            "title": "Coin Combinations II",
            "objective": "按组合计数，循环顺序与上题相反",
            "url": "https://cses.fi/problemset/task/1636/"
          },
          {
            "id": "1634",
            "title": "Minimizing Coins",
            "objective": "dp[x] = min(dp[x-c] + 1)",
            "url": "https://cses.fi/problemset/task/1634/"
          },
          {
            "id": "2413",
            "title": "Counting Towers",
            "objective": "两层状态互相转移，先画清状态图",
            "url": "https://cses.fi/problemset/task/2413/"
          }
        ]
      },
      {
        "id": "postorder",
        "name": "后序遍历",
        "description": "先处理全部子节点，再处理父节点。",
        "problems": [
          {
            "id": "1131",
            "title": "Tree Diameter",
            "objective": "在父节点处合并孩子的最长链",
            "url": "https://cses.fi/problemset/task/1131/"
          },
          {
            "id": "2079",
            "title": "Finding a Centroid",
            "objective": "先合并子树大小，再按 n/2 判定",
            "url": "https://cses.fi/problemset/task/2079/"
          },
          {
            "id": "1133",
            "title": "Tree Distances II",
            "objective": "求完子树答案后换根推出全部答案",
            "url": "https://cses.fi/problemset/task/1133/"
          },
          {
            "id": "2081",
            "title": "Fixed-Length Paths II",
            "objective": "后序合并时统计跨子树的路径",
            "url": "https://cses.fi/problemset/task/2081/"
          },
          {
            "id": "1130",
            "title": "Tree Matching",
            "objective": "按当前节点是否与孩子匹配来设计状态",
            "url": "https://cses.fi/problemset/task/1130/"
          }
        ]
      },
      {
        "id": "transition",
        "name": "状态转移",
        "description": "由子问题的解组合出当前问题的解。",
        "problems": [
          {
            "id": "1638",
            "title": "Grid Paths I",
            "objective": "dp[i][j] 由上方与左方合并",
            "url": "https://cses.fi/problemset/task/1638/"
          },
          {
            "id": "3403",
            "title": "Longest Common Subsequence",
            "objective": "两个前缀的匹配位置决定转移",
            "url": "https://cses.fi/problemset/task/3403/"
          },
          {
            "id": "3359",
            "title": "Minimal Grid Path",
            "objective": "按字典序比较不同转移来源",
            "url": "https://cses.fi/problemset/task/3359/"
          },
          {
            "id": "2181",
            "title": "Counting Tilings",
            "objective": "轮廓线状态之间的转移",
            "url": "https://cses.fi/problemset/task/2181/"
          },
          {
            "id": "3314",
            "title": "Mountain Range",
            "objective": "区间划分的转移要枚举分割点",
            "url": "https://cses.fi/problemset/task/3314/"
          }
        ]
      },
      {
        "id": "merge",
        "name": "子树合并",
        "description": "把每个孩子的答案按转移式累加到父节点。",
        "problems": [
          {
            "id": "1130",
            "title": "Tree Matching",
            "objective": "孩子答案按匹配规则累加到父节点",
            "url": "https://cses.fi/problemset/task/1130/"
          },
          {
            "id": "1139",
            "title": "Distinct Colors",
            "objective": "合并孩子颜色集合，小的并入大的",
            "url": "https://cses.fi/problemset/task/1139/"
          },
          {
            "id": "1137",
            "title": "Subtree Queries",
            "objective": "后续查询依赖合并出的子树区间",
            "url": "https://cses.fi/problemset/task/1137/"
          },
          {
            "id": "2079",
            "title": "Finding a Centroid",
            "objective": "子树大小的合并结果直接用于判定",
            "url": "https://cses.fi/problemset/task/2079/"
          },
          {
            "id": "1131",
            "title": "Tree Diameter",
            "objective": "取孩子最长链与次长链合并",
            "url": "https://cses.fi/problemset/task/1131/"
          }
        ]
      },
      {
        "id": "tree-dp",
        "name": "树形 DP",
        "description": "将子树作为子问题，自底向上合并答案。",
        "problems": [
          {
            "id": "1130",
            "title": "Tree Matching",
            "objective": "两种状态在父子之间转移",
            "url": "https://cses.fi/problemset/task/1130/"
          },
          {
            "id": "1133",
            "title": "Tree Distances II",
            "objective": "换根后重新合并一次",
            "url": "https://cses.fi/problemset/task/1133/"
          },
          {
            "id": "2079",
            "title": "Finding a Centroid",
            "objective": "合并子树大小即可判定重心",
            "url": "https://cses.fi/problemset/task/2079/"
          },
          {
            "id": "1139",
            "title": "Distinct Colors",
            "objective": "子树颜色集合的合并",
            "url": "https://cses.fi/problemset/task/1139/"
          },
          {
            "id": "2134",
            "title": "Path Queries II",
            "objective": "重链上的区间信息合并",
            "url": "https://cses.fi/problemset/task/2134/"
          }
        ]
      }
    ],
    "edges": [
      {
        "from": "recursion",
        "to": "tree",
        "type": "required",
        "reason": "按邻接表进入子树时用递归展开。"
      },
      {
        "from": "recursion",
        "to": "dfs",
        "type": "required",
        "reason": "DFS 通常以递归形式实现，回溯点即函数返回点。"
      },
      {
        "from": "tree",
        "to": "dfs",
        "type": "required",
        "reason": "从邻接表枚举孩子，跳过父节点。"
      },
      {
        "from": "recursion",
        "to": "memo",
        "type": "required",
        "reason": "记忆化建立在递归调用之上，缓存的是某次调用的结果。"
      },
      {
        "from": "state",
        "to": "memo",
        "type": "required",
        "reason": "要缓存结果，先得说清一次调用对应哪个子问题。"
      },
      {
        "from": "memo",
        "to": "dp",
        "type": "required",
        "reason": "记忆化写出来后，可改写为按依赖顺序递推的数组形式。"
      },
      {
        "from": "dp",
        "to": "transition",
        "type": "required",
        "reason": "转移是状态之间的计算规则，先有状态才谈转移。"
      },
      {
        "from": "dfs",
        "to": "postorder",
        "type": "required",
        "reason": "后序是 DFS 的一种处理顺序，先深入后返回。"
      },
      {
        "from": "postorder",
        "to": "merge",
        "type": "required",
        "reason": "只有后序能保证合并时孩子的答案已经算出。"
      },
      {
        "from": "transition",
        "to": "merge",
        "type": "required",
        "reason": "合并要按转移式进行，否则不知道怎样把孩子的结果累加。"
      },
      {
        "from": "merge",
        "to": "tree-dp",
        "type": "required",
        "reason": "树形 DP 的求解过程就是在每个节点做一次子树合并。"
      }
    ]
  },
  {
    "target": "heap-dijkstra",
    "source": [
      "最短路",
      "https://oi-wiki.org/graph/shortest-path/"
    ],
    "nodes": [
      {
        "id": "graph",
        "name": "图与邻接表",
        "description": "用点集与边集表示图，邻接表按点存出边。",
        "problems": [
          {
            "id": "1667",
            "title": "Message Route",
            "objective": "建邻接表后 BFS 求最少步数",
            "url": "https://cses.fi/problemset/task/1667/"
          },
          {
            "id": "1668",
            "title": "Building Teams",
            "objective": "沿邻接表交替染色判断二分图",
            "url": "https://cses.fi/problemset/task/1668/"
          },
          {
            "id": "1669",
            "title": "Round Trip",
            "objective": "DFS 找环，注意跳过父节点",
            "url": "https://cses.fi/problemset/task/1669/"
          },
          {
            "id": "1194",
            "title": "Monsters",
            "objective": "多源 BFS 同时推进怪物与人",
            "url": "https://cses.fi/problemset/task/1194/"
          },
          {
            "id": "1750",
            "title": "Planets Queries I",
            "objective": "函数图上的跳跃，后继关系即邻接",
            "url": "https://cses.fi/problemset/task/1750/"
          }
        ]
      },
      {
        "id": "heap",
        "name": "二叉堆",
        "description": "理解堆序与怎样维护堆顶的最小值。",
        "problems": [
          {
            "id": "1161",
            "title": "Stick Divisions",
            "objective": "用小根堆每次取最短两段合并",
            "url": "https://cses.fi/problemset/task/1161/"
          },
          {
            "id": "1163",
            "title": "Traffic Lights",
            "objective": "维护有序结构，取相邻元素之差",
            "url": "https://cses.fi/problemset/task/1163/"
          },
          {
            "id": "1091",
            "title": "Concert Tickets",
            "objective": "在有序结构里找不超过预算的最大票价",
            "url": "https://cses.fi/problemset/task/1091/"
          },
          {
            "id": "1073",
            "title": "Towers",
            "objective": "维护当前各塔顶的高度序列",
            "url": "https://cses.fi/problemset/task/1073/"
          },
          {
            "id": "1164",
            "title": "Room Allocation",
            "objective": "按时间顺序维护可用房间",
            "url": "https://cses.fi/problemset/task/1164/"
          }
        ]
      },
      {
        "id": "weighted",
        "name": "带权图表示",
        "description": "在邻接表里同时存下每条边的权值。",
        "problems": [
          {
            "id": "1672",
            "title": "Shortest Routes II",
            "objective": "带权图存边权，逐点松弛",
            "url": "https://cses.fi/problemset/task/1672/"
          },
          {
            "id": "1671",
            "title": "Shortest Routes I",
            "objective": "单源最短路，反复松弛到收敛",
            "url": "https://cses.fi/problemset/task/1671/"
          },
          {
            "id": "1195",
            "title": "Flight Discount",
            "objective": "叠加一层状态表示是否用过折扣",
            "url": "https://cses.fi/problemset/task/1195/"
          },
          {
            "id": "1196",
            "title": "Flight Routes",
            "objective": "同一队列弹出 k 次得到 k 短路",
            "url": "https://cses.fi/problemset/task/1196/"
          },
          {
            "id": "1686",
            "title": "Coin Collector",
            "objective": "缩点后在 DAG 上按拓扑转移",
            "url": "https://cses.fi/problemset/task/1686/"
          }
        ]
      },
      {
        "id": "dist",
        "name": "距离数组",
        "description": "为每个顶点保存当前已知的最短距离估计。",
        "problems": [
          {
            "id": "1193",
            "title": "Labyrinth",
            "objective": "距离数组同时记步数与前驱以还原路径",
            "url": "https://cses.fi/problemset/task/1193/"
          },
          {
            "id": "1681",
            "title": "Game Routes",
            "objective": "按拓扑序累计到每个点的路径数",
            "url": "https://cses.fi/problemset/task/1681/"
          },
          {
            "id": "1678",
            "title": "Round Trip II",
            "objective": "有向图上找环，记录访问状态",
            "url": "https://cses.fi/problemset/task/1678/"
          },
          {
            "id": "1680",
            "title": "Longest Flight Route",
            "objective": "DAG 上求最长路，距离数组取最大",
            "url": "https://cses.fi/problemset/task/1680/"
          },
          {
            "id": "1690",
            "title": "Hamiltonian Flights",
            "objective": "状态压缩后按点集更新距离",
            "url": "https://cses.fi/problemset/task/1690/"
          }
        ]
      },
      {
        "id": "queue",
        "name": "优先队列操作",
        "description": "按距离取最小候选，维护候选距离与顶点的配对。",
        "problems": [
          {
            "id": "1202",
            "title": "Investigation",
            "objective": "取最小距离时同步统计条数与边数",
            "url": "https://cses.fi/problemset/task/1202/"
          },
          {
            "id": "1673",
            "title": "High Score",
            "objective": "负权图取最长，队列维护待更新点",
            "url": "https://cses.fi/problemset/task/1673/"
          },
          {
            "id": "1679",
            "title": "Course Schedule",
            "objective": "入度为零入队，出队顺序即拓扑序",
            "url": "https://cses.fi/problemset/task/1679/"
          },
          {
            "id": "1197",
            "title": "Cycle Finding",
            "objective": "记录入队次数，超过 n 次即有负环",
            "url": "https://cses.fi/problemset/task/1197/"
          },
          {
            "id": "1751",
            "title": "Planets Cycles",
            "objective": "函数图上按顺序走，记录首次到达",
            "url": "https://cses.fi/problemset/task/1751/"
          }
        ]
      },
      {
        "id": "relax",
        "name": "松弛操作",
        "description": "用当前距离加边权去更新邻点的距离估计。",
        "problems": [
          {
            "id": "1671",
            "title": "Shortest Routes I",
            "objective": "对每条出边尝试用当前距离更新",
            "url": "https://cses.fi/problemset/task/1671/"
          },
          {
            "id": "1673",
            "title": "High Score",
            "objective": "取更长的一条路径更新估计",
            "url": "https://cses.fi/problemset/task/1673/"
          },
          {
            "id": "1197",
            "title": "Cycle Finding",
            "objective": "松弛到第 n 轮仍有更新即负环",
            "url": "https://cses.fi/problemset/task/1197/"
          },
          {
            "id": "1202",
            "title": "Investigation",
            "objective": "松弛成功时同步更新计数",
            "url": "https://cses.fi/problemset/task/1202/"
          },
          {
            "id": "1160",
            "title": "Planets Queries II",
            "objective": "跳跃过程中更新位置与步数",
            "url": "https://cses.fi/problemset/task/1160/"
          }
        ]
      },
      {
        "id": "nonneg",
        "name": "非负边权",
        "description": "Dijkstra 只在边权非负时成立，否则已确定的距离可能被推翻。",
        "problems": [
          {
            "id": "1673",
            "title": "High Score",
            "objective": "含负权边时 Dijkstra 失效，改用逐轮松弛",
            "url": "https://cses.fi/problemset/task/1673/"
          },
          {
            "id": "1197",
            "title": "Cycle Finding",
            "objective": "负环让最短路无界，必须单独判定",
            "url": "https://cses.fi/problemset/task/1197/"
          },
          {
            "id": "1195",
            "title": "Flight Discount",
            "objective": "边权非负，分层后仍可用堆取最小",
            "url": "https://cses.fi/problemset/task/1195/"
          },
          {
            "id": "1672",
            "title": "Shortest Routes II",
            "objective": "先看边权范围，再决定用哪种最短路",
            "url": "https://cses.fi/problemset/task/1672/"
          },
          {
            "id": "1682",
            "title": "Flight Routes Check",
            "objective": "连通性检查，与边权无关",
            "url": "https://cses.fi/problemset/task/1682/"
          }
        ]
      },
      {
        "id": "stale",
        "name": "过期记录",
        "description": "同一顶点可能多次入队，出队时检查是否已过期。",
        "problems": [
          {
            "id": "1195",
            "title": "Flight Discount",
            "objective": "同一点多次入队，出队时跳过旧记录",
            "url": "https://cses.fi/problemset/task/1195/"
          },
          {
            "id": "1196",
            "title": "Flight Routes",
            "objective": "同一点可被多次弹出，靠计数控制",
            "url": "https://cses.fi/problemset/task/1196/"
          },
          {
            "id": "1202",
            "title": "Investigation",
            "objective": "过期记录不能重复统计路径条数",
            "url": "https://cses.fi/problemset/task/1202/"
          },
          {
            "id": "1681",
            "title": "Game Routes",
            "objective": "重复到达同一点时只累加一次",
            "url": "https://cses.fi/problemset/task/1681/"
          },
          {
            "id": "1711",
            "title": "Distinct Routes",
            "objective": "按边容量反悔，注意重复访问",
            "url": "https://cses.fi/problemset/task/1711/"
          }
        ]
      },
      {
        "id": "dijkstra",
        "name": "Dijkstra",
        "description": "反复取出最小未定顶点并松弛其出边。",
        "problems": [
          {
            "id": "1671",
            "title": "Shortest Routes I",
            "objective": "每次取最小未定顶点并松弛",
            "url": "https://cses.fi/problemset/task/1671/"
          },
          {
            "id": "1202",
            "title": "Investigation",
            "objective": "取最小顶点时同步维护计数",
            "url": "https://cses.fi/problemset/task/1202/"
          },
          {
            "id": "1673",
            "title": "High Score",
            "objective": "负权下改用 Bellman-Ford 逐轮松弛",
            "url": "https://cses.fi/problemset/task/1673/"
          },
          {
            "id": "1197",
            "title": "Cycle Finding",
            "objective": "逐轮松弛并检测负环",
            "url": "https://cses.fi/problemset/task/1197/"
          },
          {
            "id": "1195",
            "title": "Flight Discount",
            "objective": "分层图上仍按最小距离出队",
            "url": "https://cses.fi/problemset/task/1195/"
          }
        ]
      },
      {
        "id": "heap-dijkstra",
        "name": "堆优化 Dijkstra",
        "description": "用堆维护候选距离，把取最小的成本从线性降到对数。",
        "problems": [
          {
            "id": "1195",
            "title": "Flight Discount",
            "objective": "用堆维护候选距离，取最小",
            "url": "https://cses.fi/problemset/task/1195/"
          },
          {
            "id": "1196",
            "title": "Flight Routes",
            "objective": "堆里允许重复，弹出即计数",
            "url": "https://cses.fi/problemset/task/1196/"
          },
          {
            "id": "1202",
            "title": "Investigation",
            "objective": "堆优化后仍要处理过期记录",
            "url": "https://cses.fi/problemset/task/1202/"
          },
          {
            "id": "1671",
            "title": "Shortest Routes I",
            "objective": "堆优化把取最小降到对数",
            "url": "https://cses.fi/problemset/task/1671/"
          },
          {
            "id": "1673",
            "title": "High Score",
            "objective": "堆在负权下不保证正确，注意适用条件",
            "url": "https://cses.fi/problemset/task/1673/"
          }
        ]
      }
    ],
    "edges": [
      {
        "from": "graph",
        "to": "weighted",
        "type": "required",
        "reason": "带权图在邻接表的基础上增加权值字段。"
      },
      {
        "from": "graph",
        "to": "dist",
        "type": "required",
        "reason": "距离数组按顶点编号组织，需要先有图的顶点表示。"
      },
      {
        "from": "heap",
        "to": "queue",
        "type": "required",
        "reason": "本路线练习用二叉堆自行实现最小优先队列。"
      },
      {
        "from": "weighted",
        "to": "relax",
        "type": "required",
        "reason": "松弛需要访问候选顶点的出边与边权。"
      },
      {
        "from": "dist",
        "to": "relax",
        "type": "required",
        "reason": "松弛的对象是邻点的距离估计。"
      },
      {
        "from": "weighted",
        "to": "nonneg",
        "type": "required",
        "reason": "非负是对边权的约束，得先能读出边权才谈得上检查。"
      },
      {
        "from": "relax",
        "to": "dijkstra",
        "type": "required",
        "reason": "Dijkstra 的主体就是反复取出最小顶点并松弛其出边。"
      },
      {
        "from": "nonneg",
        "to": "dijkstra",
        "type": "required",
        "reason": "非负条件保证取出的最小顶点已经不会再被更新。"
      },
      {
        "from": "queue",
        "to": "stale",
        "type": "required",
        "reason": "同一点重复入队后，需要在出队时判断这条记录是否还有效。"
      },
      {
        "from": "dijkstra",
        "to": "heap-dijkstra",
        "type": "required",
        "reason": "堆只改变取最小候选的成本，出队后仍遵循 Dijkstra 的松弛规则。"
      },
      {
        "from": "stale",
        "to": "heap-dijkstra",
        "type": "required",
        "reason": "跳过过期记录是堆优化写法正确性的关键。"
      }
    ]
  },
  {
    "target": "mst",
    "source": [
      "并查集",
      "https://oi-wiki.org/ds/dsu/"
    ],
    "nodes": [
      {
        "id": "set",
        "name": "集合与代表元",
        "description": "把元素划分成若干不相交的集合，每个集合用一个元素作代表。",
        "problems": [
          {
            "id": "1192",
            "title": "Counting Rooms",
            "objective": "格子连通分量：相邻可走格归入同一集合",
            "url": "https://cses.fi/problemset/task/1192/"
          },
          {
            "id": "1683",
            "title": "Planets and Kingdoms",
            "objective": "把图划分成若干强连通分量",
            "url": "https://cses.fi/problemset/task/1683/"
          },
          {
            "id": "1709",
            "title": "Coin Grid",
            "objective": "网格上按连通块分组统计",
            "url": "https://cses.fi/problemset/task/1709/"
          }
        ]
      },
      {
        "id": "array",
        "name": "数组下标",
        "description": "用连续下标给每个元素编号，下标本身就是元素的标识。",
        "problems": [
          {
            "id": "1698",
            "title": "Swap Round Sorting",
            "objective": "用下标表示元素位置，排序后重排",
            "url": "https://cses.fi/problemset/task/1698/"
          },
          {
            "id": "1147",
            "title": "Maximum Building I",
            "objective": "网格按行列下标定位并合并相邻",
            "url": "https://cses.fi/problemset/task/1147/"
          },
          {
            "id": "3213",
            "title": "Water Containers Moves",
            "objective": "用状态下标表示容器中的水量",
            "url": "https://cses.fi/problemset/task/3213/"
          }
        ]
      },
      {
        "id": "parent",
        "name": "父节点数组",
        "description": "用 parent[x] 指向 x 的父节点，根节点的父节点指向自己。",
        "problems": [
          {
            "id": "1666",
            "title": "Building Roads",
            "objective": "数出连通分量，再把各分量代表连边",
            "url": "https://cses.fi/problemset/task/1666/"
          },
          {
            "id": "1676",
            "title": "Road Construction",
            "objective": "动态加边，父指针指向所在集合的根",
            "url": "https://cses.fi/problemset/task/1676/"
          },
          {
            "id": "2425",
            "title": "Stack Weights",
            "objective": "带权并查集：父指针上同时记差值",
            "url": "https://cses.fi/problemset/task/2425/"
          }
        ]
      },
      {
        "id": "find",
        "name": "查找",
        "description": "沿父节点一路上溯，直到根节点，根即所在集合的代表。",
        "problems": [
          {
            "id": "1676",
            "title": "Road Construction",
            "objective": "每次加边前先查两端是否同根",
            "url": "https://cses.fi/problemset/task/1676/"
          },
          {
            "id": "1682",
            "title": "Flight Routes Check",
            "objective": "判断全图是否只有一个连通分量",
            "url": "https://cses.fi/problemset/task/1682/"
          },
          {
            "id": "2425",
            "title": "Stack Weights",
            "objective": "查找时顺带累计路径上的权值差",
            "url": "https://cses.fi/problemset/task/2425/"
          }
        ]
      },
      {
        "id": "union",
        "name": "合并",
        "description": "把一棵树的根挂到另一棵树的根下面，两个集合合为一个。",
        "problems": [
          {
            "id": "1666",
            "title": "Building Roads",
            "objective": "把不同分量的根合并成一条边",
            "url": "https://cses.fi/problemset/task/1666/"
          },
          {
            "id": "2425",
            "title": "Stack Weights",
            "objective": "合并时按差值调整父指针",
            "url": "https://cses.fi/problemset/task/2425/"
          },
          {
            "id": "1675",
            "title": "Road Reparation",
            "objective": "Kruskal 遇到同根就跳过，避免成环",
            "url": "https://cses.fi/problemset/task/1675/"
          }
        ]
      },
      {
        "id": "compress",
        "name": "路径压缩",
        "description": "查询时把路径上的节点直接接到根上，压平树高。",
        "problems": [
          {
            "id": "1676",
            "title": "Road Construction",
            "objective": "反复查询后路径被压平，均摊接近常数",
            "url": "https://cses.fi/problemset/task/1676/"
          },
          {
            "id": "1192",
            "title": "Counting Rooms",
            "objective": "把同块格子的代表统一到根",
            "url": "https://cses.fi/problemset/task/1192/"
          },
          {
            "id": "2425",
            "title": "Stack Weights",
            "objective": "压缩时同步合并权值差",
            "url": "https://cses.fi/problemset/task/2425/"
          }
        ]
      },
      {
        "id": "bySize",
        "name": "按大小合并",
        "description": "合并时把较小的树挂到较大的树下，避免长成一条链。",
        "problems": [
          {
            "id": "1676",
            "title": "Road Construction",
            "objective": "合并时比较分量大小，小的挂到大的下",
            "url": "https://cses.fi/problemset/task/1676/"
          },
          {
            "id": "2425",
            "title": "Stack Weights",
            "objective": "带权合并仍需按大小控制树高",
            "url": "https://cses.fi/problemset/task/2425/"
          },
          {
            "id": "1192",
            "title": "Counting Rooms",
            "objective": "按块大小合并避免退化成链",
            "url": "https://cses.fi/problemset/task/1192/"
          }
        ]
      },
      {
        "id": "dsu",
        "name": "并查集",
        "description": "路径压缩与按大小合并同时使用，单次操作近似常数。",
        "problems": [
          {
            "id": "1676",
            "title": "Road Construction",
            "objective": "压缩与按大小合并同时使用",
            "url": "https://cses.fi/problemset/task/1676/"
          },
          {
            "id": "1666",
            "title": "Building Roads",
            "objective": "并查集直接给出连通分量个数",
            "url": "https://cses.fi/problemset/task/1666/"
          },
          {
            "id": "1683",
            "title": "Planets and Kingdoms",
            "objective": "按集合规模统计各分量",
            "url": "https://cses.fi/problemset/task/1683/"
          }
        ]
      },
      {
        "id": "sort",
        "name": "边按权排序",
        "description": "先把全部边按边权从小到大排好，Kruskal 才能逐条做贪心选择。",
        "problems": [
          {
            "id": "1191",
            "title": "Cyclic Array",
            "objective": "先把元素排好序，再线性扫描",
            "url": "https://cses.fi/problemset/task/1191/"
          },
          {
            "id": "1698",
            "title": "Swap Round Sorting",
            "objective": "排序后才能按顺序两两交换",
            "url": "https://cses.fi/problemset/task/1698/"
          },
          {
            "id": "1675",
            "title": "Road Reparation",
            "objective": "边按权值排序后逐条尝试",
            "url": "https://cses.fi/problemset/task/1675/"
          }
        ]
      },
      {
        "id": "mst",
        "name": "最小生成树",
        "description": "按边权从小到大加边，用并查集判断两端是否已连通。",
        "problems": [
          {
            "id": "1675",
            "title": "Road Reparation",
            "objective": "排序加并查集，跳过会成环的边",
            "url": "https://cses.fi/problemset/task/1675/"
          },
          {
            "id": "1666",
            "title": "Building Roads",
            "objective": "连通性判断即 Kruskal 的核心一步",
            "url": "https://cses.fi/problemset/task/1666/"
          },
          {
            "id": "1147",
            "title": "Maximum Building I",
            "objective": "把相邻格子合并成连通块，代价取最小连接",
            "url": "https://cses.fi/problemset/task/1147/"
          }
        ]
      }
    ],
    "edges": [
      {
        "from": "set",
        "to": "parent",
        "type": "required",
        "reason": "一个集合对应一棵树，父节点数组正是这棵树的存法。"
      },
      {
        "from": "array",
        "to": "parent",
        "type": "required",
        "reason": "父节点数组靠下标索引元素，先得有编号。"
      },
      {
        "from": "parent",
        "to": "find",
        "type": "required",
        "reason": "查找就是沿父节点向上走到根。"
      },
      {
        "from": "parent",
        "to": "union",
        "type": "required",
        "reason": "合并改的是根的父节点指针。"
      },
      {
        "from": "find",
        "to": "compress",
        "type": "required",
        "reason": "路径压缩发生在一次查找的返回过程中。"
      },
      {
        "from": "union",
        "to": "bySize",
        "type": "required",
        "reason": "按大小合并是对合并方向的选择，先有合并才谈方向。"
      },
      {
        "from": "compress",
        "to": "dsu",
        "type": "required",
        "reason": "并查集的均摊复杂度依赖路径压缩。"
      },
      {
        "from": "bySize",
        "to": "dsu",
        "type": "required",
        "reason": "只压缩不按大小合并，最坏仍可能退化。"
      },
      {
        "from": "dsu",
        "to": "mst",
        "type": "required",
        "reason": "Kruskal 每一步都要判断两端点是否已在同一集合。"
      },
      {
        "from": "array",
        "to": "sort",
        "type": "required",
        "reason": "排序的对象是一组按下标存放的边，先有数组才有可排序的序列。"
      },
      {
        "from": "sort",
        "to": "mst",
        "type": "required",
        "reason": "Kruskal 的贪心前提是边已按权值有序，否则无法保证先取到最小的边。"
      }
    ]
  },
  {
    "target": "binary-answer",
    "source": [
      "二分",
      "https://oi-wiki.org/basic/binary/"
    ],
    "nodes": [
      {
        "id": "sorted",
        "name": "有序序列",
        "description": "元素按关键字排好序，下标顺序与大小顺序一致，折半的前提。",
        "problems": [
          {
            "id": "1621",
            "title": "Distinct Numbers",
            "objective": "排序后相同值相邻，扫描计数",
            "url": "https://cses.fi/problemset/task/1621/"
          },
          {
            "id": "1084",
            "title": "Apartments",
            "objective": "两数组排序后双指针配对",
            "url": "https://cses.fi/problemset/task/1084/"
          },
          {
            "id": "1090",
            "title": "Ferris Wheel",
            "objective": "排序后首尾配对，尽量装满",
            "url": "https://cses.fi/problemset/task/1090/"
          },
          {
            "id": "1074",
            "title": "Stick Lengths",
            "objective": "排序后取中位数，总代价最小",
            "url": "https://cses.fi/problemset/task/1074/"
          },
          {
            "id": "2216",
            "title": "Collecting Numbers",
            "objective": "按值排序后检查相邻位置",
            "url": "https://cses.fi/problemset/task/2216/"
          },
          {
            "id": "2217",
            "title": "Collecting Numbers II",
            "objective": "在上一题基础上处理交换后的影响",
            "url": "https://cses.fi/problemset/task/2217/"
          },
          {
            "id": "1141",
            "title": "Playlist",
            "objective": "维护无重复的子数组，依赖有序比较",
            "url": "https://cses.fi/problemset/task/1141/"
          },
          {
            "id": "3420",
            "title": "Distinct Values Subarrays",
            "objective": "排序后统计不同值的子数组",
            "url": "https://cses.fi/problemset/task/3420/"
          },
          {
            "id": "3421",
            "title": "Distinct Values Subsequences",
            "objective": "子序列去重，依赖有序比较",
            "url": "https://cses.fi/problemset/task/3421/"
          },
          {
            "id": "3306",
            "title": "Nearest Campsites I",
            "objective": "按位置排序后找最近邻",
            "url": "https://cses.fi/problemset/task/3306/"
          },
          {
            "id": "2428",
            "title": "Distinct Values Subarrays II",
            "objective": "子数组去重的进阶版，仍靠有序扫描",
            "url": "https://cses.fi/problemset/task/2428/"
          },
          {
            "id": "3401",
            "title": "Stick Difference",
            "objective": "排序后取中位数，最小化差值总和",
            "url": "https://cses.fi/problemset/task/3401/"
          },
          {
            "id": "2132",
            "title": "Increasing Array II",
            "objective": "先排序再线性调整，代价可预测",
            "url": "https://cses.fi/problemset/task/2132/"
          }
        ]
      },
      {
        "id": "range",
        "name": "区间与边界",
        "description": "用左右端点表示待查范围，端点取闭区间还是开区间决定后续写法。",
        "problems": [
          {
            "id": "1660",
            "title": "Subarray Sums I",
            "objective": "左右端点框住区间并维护和",
            "url": "https://cses.fi/problemset/task/1660/"
          },
          {
            "id": "1661",
            "title": "Subarray Sums II",
            "objective": "前缀和加计数，区间和转两点差",
            "url": "https://cses.fi/problemset/task/1661/"
          },
          {
            "id": "1662",
            "title": "Subarray Divisibility",
            "objective": "前缀和取模后统计同余",
            "url": "https://cses.fi/problemset/task/1662/"
          },
          {
            "id": "1619",
            "title": "Restaurant Customers",
            "objective": "把进出事件按时间排序后扫描",
            "url": "https://cses.fi/problemset/task/1619/"
          },
          {
            "id": "1664",
            "title": "Movie Festival Queries",
            "objective": "区间查询：按右端点组织问题",
            "url": "https://cses.fi/problemset/task/1664/"
          },
          {
            "id": "1646",
            "title": "Static Range Sum Queries",
            "objective": "前缀和直接回答区间和",
            "url": "https://cses.fi/problemset/task/1646/"
          },
          {
            "id": "2166",
            "title": "Prefix Sum Queries",
            "objective": "前缀和最值，修改与查询都要维护",
            "url": "https://cses.fi/problemset/task/2166/"
          },
          {
            "id": "3220",
            "title": "Sliding Window Sum",
            "objective": "定长窗口的和，靠滑动更新",
            "url": "https://cses.fi/problemset/task/3220/"
          },
          {
            "id": "2186",
            "title": "Special Substrings",
            "objective": "特殊子串：按端点扩展并判断",
            "url": "https://cses.fi/problemset/task/2186/"
          }
        ]
      },
      {
        "id": "bisect",
        "name": "二分查找",
        "description": "取中点与目标比较，每次排除一半区间，单次查询降到对数级。",
        "problems": [
          {
            "id": "1640",
            "title": "Sum of Two Values",
            "objective": "排序后对每个数二分找配对",
            "url": "https://cses.fi/problemset/task/1640/"
          },
          {
            "id": "1641",
            "title": "Sum of Three Values",
            "objective": "固定一个数，剩余配对二分",
            "url": "https://cses.fi/problemset/task/1641/"
          },
          {
            "id": "1642",
            "title": "Sum of Four Values",
            "objective": "枚举两数后对剩余和做一层二分",
            "url": "https://cses.fi/problemset/task/1642/"
          },
          {
            "id": "1645",
            "title": "Nearest Smaller Values",
            "objective": "用单调栈找左侧更小值",
            "url": "https://cses.fi/problemset/task/1645/"
          },
          {
            "id": "1629",
            "title": "Movie Festival",
            "objective": "按结束时间排序后贪心选择",
            "url": "https://cses.fi/problemset/task/1629/"
          },
          {
            "id": "1632",
            "title": "Movie Festival II",
            "objective": "多资源分配，需要有序结构辅助",
            "url": "https://cses.fi/problemset/task/1632/"
          },
          {
            "id": "2183",
            "title": "Missing Coin Sum",
            "objective": "排序后从最小面额开始累加",
            "url": "https://cses.fi/problemset/task/2183/"
          },
          {
            "id": "2169",
            "title": "Nested Ranges Count",
            "objective": "按端点排序后统计包含关系",
            "url": "https://cses.fi/problemset/task/2169/"
          },
          {
            "id": "2162",
            "title": "Josephus Problem I",
            "objective": "用有序结构定位下一个出局者",
            "url": "https://cses.fi/problemset/task/2162/"
          }
        ]
      },
      {
        "id": "invariant",
        "name": "循环不变量",
        "description": "写清左右端点的含义与中点取整方向，l<r 与 l<=r 两种写法的不变量不同。",
        "problems": [
          {
            "id": "1647",
            "title": "Static Range Minimum Queries",
            "objective": "静态最值：先写清区间边界再查询",
            "url": "https://cses.fi/problemset/task/1647/"
          },
          {
            "id": "1649",
            "title": "Dynamic Range Minimum Queries",
            "objective": "动态最值：更新与查询都要维护不变量",
            "url": "https://cses.fi/problemset/task/1649/"
          },
          {
            "id": "1650",
            "title": "Range Xor Queries",
            "objective": "异或前缀，区间查询退化为两点异或",
            "url": "https://cses.fi/problemset/task/1650/"
          },
          {
            "id": "1651",
            "title": "Range Update Queries",
            "objective": "区间修改加单点查询，注意差分边界",
            "url": "https://cses.fi/problemset/task/1651/"
          },
          {
            "id": "1652",
            "title": "Forest Queries",
            "objective": "二维前缀和，边界含入含出要统一",
            "url": "https://cses.fi/problemset/task/1652/"
          },
          {
            "id": "1734",
            "title": "Distinct Values Queries",
            "objective": "按右端点排序后扫描，区间内去重",
            "url": "https://cses.fi/problemset/task/1734/"
          },
          {
            "id": "2416",
            "title": "Increasing Array Queries",
            "objective": "把查询按端点排序后离线处理",
            "url": "https://cses.fi/problemset/task/2416/"
          },
          {
            "id": "1739",
            "title": "Forest Queries II",
            "objective": "二维动态查询，更新顺序不能乱",
            "url": "https://cses.fi/problemset/task/1739/"
          },
          {
            "id": "1188",
            "title": "Bit Inversions",
            "objective": "区间翻转，用差分或树状数组维护",
            "url": "https://cses.fi/problemset/task/1188/"
          }
        ]
      },
      {
        "id": "monotone",
        "name": "判定函数的单调性",
        "description": "把条件写成 check(x)，其真假随 x 单调变化，形如 00…011…1 或 11…100…0。",
        "problems": [
          {
            "id": "1643",
            "title": "Maximum Subarray Sum",
            "objective": "最大子段和：找前缀和的单调下降点",
            "url": "https://cses.fi/problemset/task/1643/"
          },
          {
            "id": "1644",
            "title": "Maximum Subarray Sum II",
            "objective": "限定长度区间内的最大子段和",
            "url": "https://cses.fi/problemset/task/1644/"
          },
          {
            "id": "1630",
            "title": "Tasks and Deadlines",
            "objective": "按截止时间排序后贪心取舍",
            "url": "https://cses.fi/problemset/task/1630/"
          },
          {
            "id": "1631",
            "title": "Reading Books",
            "objective": "两本书的阅读顺序取决于最大耗时",
            "url": "https://cses.fi/problemset/task/1631/"
          },
          {
            "id": "1190",
            "title": "Subarray Sum Queries",
            "objective": "子段和查询：单调栈确定影响范围",
            "url": "https://cses.fi/problemset/task/1190/"
          },
          {
            "id": "3226",
            "title": "Subarray Sum Queries II",
            "objective": "子段和加长度约束，判定条件单调",
            "url": "https://cses.fi/problemset/task/3226/"
          },
          {
            "id": "1735",
            "title": "Range Updates and Sums",
            "objective": "区间赋值后求和，懒标记要成段下推",
            "url": "https://cses.fi/problemset/task/1735/"
          },
          {
            "id": "2163",
            "title": "Josephus Problem II",
            "objective": "按剩余人数单调定位下一个出局者",
            "url": "https://cses.fi/problemset/task/2163/"
          }
        ]
      },
      {
        "id": "check",
        "name": "可行性判定",
        "description": "给定阈值后，用一次贪心扫描判断能否达成，代价通常是线性的。",
        "problems": [
          {
            "id": "1085",
            "title": "Array Division",
            "objective": "给定上限贪心切分，判断能否 k 段完成",
            "url": "https://cses.fi/problemset/task/1085/"
          },
          {
            "id": "3301",
            "title": "Maximum Average Subarrays",
            "objective": "给定平均值判断是否存在更长区间",
            "url": "https://cses.fi/problemset/task/3301/"
          },
          {
            "id": "3302",
            "title": "Subsets with Fixed Average",
            "objective": "固定平均值下的子集选择判定",
            "url": "https://cses.fi/problemset/task/3302/"
          },
          {
            "id": "3361",
            "title": "Two Array Average",
            "objective": "两个数组合成的平均值判定",
            "url": "https://cses.fi/problemset/task/3361/"
          },
          {
            "id": "3294",
            "title": "Subarray Sum Constraints",
            "objective": "区间和约束是否可满足",
            "url": "https://cses.fi/problemset/task/3294/"
          },
          {
            "id": "2414",
            "title": "List of Sums",
            "objective": "给定和能否由子集拼成",
            "url": "https://cses.fi/problemset/task/2414/"
          },
          {
            "id": "2426",
            "title": "Programmers and Artists",
            "objective": "排序后枚举分界，判定最优组合",
            "url": "https://cses.fi/problemset/task/2426/"
          },
          {
            "id": "3169",
            "title": "Counting LCM Arrays",
            "objective": "最小公倍数数组的构造判定",
            "url": "https://cses.fi/problemset/task/3169/"
          },
          {
            "id": "3193",
            "title": "Square Subsets",
            "objective": "按奇偶分解后计数，判定条件单一",
            "url": "https://cses.fi/problemset/task/3193/"
          }
        ]
      },
      {
        "id": "bounds",
        "name": "答案值域与上下界",
        "description": "先划定答案所在的粗略上下界，并约定二分结束时如何判断无解。",
        "problems": [
          {
            "id": "1620",
            "title": "Factory Machines",
            "objective": "在时间值域上二分，取最小可行时间",
            "url": "https://cses.fi/problemset/task/1620/"
          },
          {
            "id": "1144",
            "title": "Salary Queries",
            "objective": "值域离散化后用树状数组统计",
            "url": "https://cses.fi/problemset/task/1144/"
          },
          {
            "id": "1749",
            "title": "List Removals",
            "objective": "按下标删除，用有序结构定位",
            "url": "https://cses.fi/problemset/task/1749/"
          },
          {
            "id": "1737",
            "title": "Range Queries and Copies",
            "objective": "可持久化结构，版本即查询范围",
            "url": "https://cses.fi/problemset/task/1737/"
          },
          {
            "id": "2184",
            "title": "Missing Coin Sum Queries",
            "objective": "缺失硬币和：答案上界可先行估计",
            "url": "https://cses.fi/problemset/task/2184/"
          },
          {
            "id": "3163",
            "title": "Range Interval Queries",
            "objective": "多组区间查询，边界要统一处理",
            "url": "https://cses.fi/problemset/task/3163/"
          },
          {
            "id": "2206",
            "title": "Pizzeria Queries",
            "objective": "最近更优位置，二分与边界紧密相关",
            "url": "https://cses.fi/problemset/task/2206/"
          },
          {
            "id": "3304",
            "title": "Visible Buildings Queries",
            "objective": "可见建筑：用单调结构确定上界",
            "url": "https://cses.fi/problemset/task/3304/"
          },
          {
            "id": "1157",
            "title": "Mex Grid Queries",
            "objective": "网格 mex 查询，按值域分段处理",
            "url": "https://cses.fi/problemset/task/1157/"
          }
        ]
      },
      {
        "id": "binary-answer",
        "name": "二分答案",
        "description": "在答案值域上二分，用 check 把最优化问题转成判定问题。",
        "problems": [
          {
            "id": "1620",
            "title": "Factory Machines",
            "objective": "给定时间能否产出 t 件，二分最短时间",
            "url": "https://cses.fi/problemset/task/1620/"
          },
          {
            "id": "1085",
            "title": "Array Division",
            "objective": "最小化最大子段和，标准二分答案",
            "url": "https://cses.fi/problemset/task/1085/"
          },
          {
            "id": "1076",
            "title": "Sliding Window Median",
            "objective": "滑动窗口中位数：维护两个堆",
            "url": "https://cses.fi/problemset/task/1076/"
          },
          {
            "id": "1077",
            "title": "Sliding Window Cost",
            "objective": "窗口代价：以中位数为下界求和",
            "url": "https://cses.fi/problemset/task/1077/"
          },
          {
            "id": "3221",
            "title": "Sliding Window Minimum",
            "objective": "定长窗口最小值，用单调队列",
            "url": "https://cses.fi/problemset/task/3221/"
          },
          {
            "id": "3219",
            "title": "Sliding Window Mex",
            "objective": "窗口 mex，需要集合与二分配合",
            "url": "https://cses.fi/problemset/task/3219/"
          },
          {
            "id": "3223",
            "title": "Sliding Window Inversions",
            "objective": "窗口逆序对，按值域统计",
            "url": "https://cses.fi/problemset/task/3223/"
          },
          {
            "id": "3224",
            "title": "Sliding Window Mode",
            "objective": "窗口众数，按频次维护",
            "url": "https://cses.fi/problemset/task/3224/"
          },
          {
            "id": "3227",
            "title": "Sliding Window Advertisement",
            "objective": "广告投放窗口，按收益上界二分",
            "url": "https://cses.fi/problemset/task/3227/"
          },
          {
            "id": "2422",
            "title": "Multiplication Table",
            "objective": "乘法表中第 k 小，二分数值并计数",
            "url": "https://cses.fi/problemset/task/2422/"
          }
        ]
      }
    ],
    "edges": [
      {
        "from": "sorted",
        "to": "range",
        "type": "required",
        "reason": "先有大小顺序，才能按下标切分区间并保证比较有意义。"
      },
      {
        "from": "range",
        "to": "bisect",
        "type": "required",
        "reason": "中点由左右端点算出，边界的开闭决定更新方式。"
      },
      {
        "from": "bisect",
        "to": "invariant",
        "type": "required",
        "reason": "不变量是对二分循环正确性的说明，先写出循环才谈得上不变量。"
      },
      {
        "from": "sorted",
        "to": "monotone",
        "type": "required",
        "reason": "有序序列是单调性在数组上的特例，二者是同一种结构。"
      },
      {
        "from": "monotone",
        "to": "check",
        "type": "required",
        "reason": "只有取值随阈值单调，才能用判定结果决定收缩方向。"
      },
      {
        "from": "invariant",
        "to": "binary-answer",
        "type": "required",
        "reason": "二分答案沿用二分查找的边界与不变量写法，只是区间换成了答案值域。"
      },
      {
        "from": "check",
        "to": "binary-answer",
        "type": "required",
        "reason": "二分答案每轮都要调用一次判定，没有判定就无法确定往哪半边收缩。"
      },
      {
        "from": "check",
        "to": "bounds",
        "type": "required",
        "reason": "上下界要保证界内至少有一个可行值，判断依据仍是 check。"
      },
      {
        "from": "bounds",
        "to": "binary-answer",
        "type": "required",
        "reason": "二分只在划定的值域上进行，且要靠结束位置区分无解与边界解。"
      }
    ]
  },
  {
    "target": "topo",
    "source": [
      "拓扑排序",
      "https://oi-wiki.org/graph/topo/"
    ],
    "nodes": [
      {
        "id": "graph",
        "name": "图与邻接表",
        "description": "用点集与边集表示图，邻接表按点存出边。",
        "problems": [
          {
            "id": "1667",
            "title": "Message Route",
            "objective": "建邻接表后按层扩展求最少步数",
            "url": "https://cses.fi/problemset/task/1667/"
          },
          {
            "id": "1668",
            "title": "Building Teams",
            "objective": "沿邻接表交替染色判断二分图",
            "url": "https://cses.fi/problemset/task/1668/"
          },
          {
            "id": "1669",
            "title": "Round Trip",
            "objective": "DFS 找环，注意跳过父节点",
            "url": "https://cses.fi/problemset/task/1669/"
          }
        ]
      },
      {
        "id": "visited",
        "name": "访问标记",
        "description": "记录每个点是否已访问，避免在环上反复进入。",
        "problems": [
          {
            "id": "1192",
            "title": "Counting Rooms",
            "objective": "给每块可走格子打标记，标过的不再进入",
            "url": "https://cses.fi/problemset/task/1192/"
          },
          {
            "id": "1193",
            "title": "Labyrinth",
            "objective": "走过的格子打标记，同时记下前驱以便还原路径",
            "url": "https://cses.fi/problemset/task/1193/"
          },
          {
            "id": "1194",
            "title": "Monsters",
            "objective": "人与怪物各自推进，靠标记避免重复入队",
            "url": "https://cses.fi/problemset/task/1194/"
          }
        ]
      },
      {
        "id": "bfs",
        "name": "广度优先遍历",
        "description": "按层扩展，队列维护待访问点，先到达的步数最少。",
        "problems": [
          {
            "id": "1667",
            "title": "Message Route",
            "objective": "无权图上按层扩展，第一次到达即最短",
            "url": "https://cses.fi/problemset/task/1667/"
          },
          {
            "id": "1193",
            "title": "Labyrinth",
            "objective": "网格上按层扩展，逐层记录步数",
            "url": "https://cses.fi/problemset/task/1193/"
          },
          {
            "id": "1192",
            "title": "Counting Rooms",
            "objective": "逐个起点做一次遍历，划出整块连通区域",
            "url": "https://cses.fi/problemset/task/1192/"
          }
        ]
      },
      {
        "id": "dfs",
        "name": "深度优先遍历",
        "description": "沿边深入，回溯时处理当前节点。",
        "problems": [
          {
            "id": "1669",
            "title": "Round Trip",
            "objective": "一条路走到底，遇到已访问的邻点即发现环",
            "url": "https://cses.fi/problemset/task/1669/"
          },
          {
            "id": "1678",
            "title": "Round Trip II",
            "objective": "有向图上 DFS，用栈记录当前路径",
            "url": "https://cses.fi/problemset/task/1678/"
          },
          {
            "id": "1674",
            "title": "Subordinates",
            "objective": "树上 DFS，返回时累加子树信息",
            "url": "https://cses.fi/problemset/task/1674/"
          }
        ]
      },
      {
        "id": "indegree",
        "name": "入度统计",
        "description": "统计每个点被多少条边指向，入度为零的点可以先行处理。",
        "problems": [
          {
            "id": "1679",
            "title": "Course Schedule",
            "objective": "入度为零的课先修，删边后继续找新的零入度点",
            "url": "https://cses.fi/problemset/task/1679/"
          },
          {
            "id": "1680",
            "title": "Longest Flight Route",
            "objective": "在入度序上递推，保证前置点已算完",
            "url": "https://cses.fi/problemset/task/1680/"
          },
          {
            "id": "1681",
            "title": "Game Routes",
            "objective": "按拓扑序累计路径数，入度是顺序的依据",
            "url": "https://cses.fi/problemset/task/1681/"
          }
        ]
      },
      {
        "id": "topo",
        "name": "拓扑排序",
        "description": "反复取入度为零的点并删去其出边，得到有向无环图的一个线性序。",
        "problems": [
          {
            "id": "1679",
            "title": "Course Schedule",
            "objective": "判断课程能否全部修完，并给出一个合法顺序",
            "url": "https://cses.fi/problemset/task/1679/"
          },
          {
            "id": "1680",
            "title": "Longest Flight Route",
            "objective": "拓扑序上做最长路递推",
            "url": "https://cses.fi/problemset/task/1680/"
          },
          {
            "id": "1681",
            "title": "Game Routes",
            "objective": "拓扑序上统计从起点到每点的路径数",
            "url": "https://cses.fi/problemset/task/1681/"
          },
          {
            "id": "1686",
            "title": "Coin Collector",
            "objective": "缩点后按拓扑序转移，避免后效性",
            "url": "https://cses.fi/problemset/task/1686/"
          }
        ]
      }
    ],
    "edges": [
      {
        "from": "graph",
        "to": "visited",
        "type": "required",
        "reason": "遍历前先要知道有哪些点、能不能到。"
      },
      {
        "from": "visited",
        "to": "bfs",
        "type": "required",
        "reason": "按层扩展时必须标记已入队的点，否则会重复。"
      },
      {
        "from": "visited",
        "to": "dfs",
        "type": "required",
        "reason": "深搜靠访问标记判断是否回到当前路径或已完成的点。"
      },
      {
        "from": "bfs",
        "to": "indegree",
        "type": "required",
        "reason": "删边后的零入度点通常用队列收集，与按层扩展同一套机制。"
      },
      {
        "from": "indegree",
        "to": "topo",
        "type": "required",
        "reason": "拓扑排序的每一步都依赖当前入度是否为零。"
      },
      {
        "from": "bfs",
        "to": "topo",
        "type": "required",
        "reason": "Kahn 算法本质上是一次按入度的广度扩展。"
      },
      {
        "from": "dfs",
        "to": "topo",
        "type": "required",
        "reason": "DFS 的退出顺序反转同样给出拓扑序，也是判环的常用写法。"
      }
    ]
  },
  {
    "target": "complete",
    "source": [
      "背包 DP",
      "https://oi-wiki.org/dp/knapsack/"
    ],
    "nodes": [
      {
        "id": "array",
        "name": "数组下标",
        "description": "用连续下标给每个元素编号，下标本身就是元素的标识。",
        "problems": [
          {
            "id": "1621",
            "title": "Distinct Numbers",
            "objective": "按值排序后用下标相邻性去重",
            "url": "https://cses.fi/problemset/task/1621/"
          },
          {
            "id": "1646",
            "title": "Static Range Sum Queries",
            "objective": "用下标表示前缀，区间和转两点差",
            "url": "https://cses.fi/problemset/task/1646/"
          },
          {
            "id": "1698",
            "title": "Swap Round Sorting",
            "objective": "用下标表示元素位置，排序后重排",
            "url": "https://cses.fi/problemset/task/1698/"
          }
        ]
      },
      {
        "id": "state",
        "name": "状态定义",
        "description": "先明确状态表示的子问题以及可取值范围。",
        "problems": [
          {
            "id": "1158",
            "title": "Book Shop",
            "objective": "dp[i][x]：前 i 件物品、容量 x 的最大价值",
            "url": "https://cses.fi/problemset/task/1158/"
          },
          {
            "id": "1746",
            "title": "Array Description",
            "objective": "状态里带相邻差值的限制",
            "url": "https://cses.fi/problemset/task/1746/"
          },
          {
            "id": "1093",
            "title": "Two Sets II",
            "objective": "把元素和作为状态",
            "url": "https://cses.fi/problemset/task/1093/"
          }
        ]
      },
      {
        "id": "transition",
        "name": "状态转移",
        "description": "由子问题的解组合出当前问题的解。",
        "problems": [
          {
            "id": "1638",
            "title": "Grid Paths I",
            "objective": "dp[i][j] 由上方与左方合并",
            "url": "https://cses.fi/problemset/task/1638/"
          },
          {
            "id": "1634",
            "title": "Minimizing Coins",
            "objective": "dp[x] = min(dp[x-c] + 1)",
            "url": "https://cses.fi/problemset/task/1634/"
          },
          {
            "id": "3403",
            "title": "Longest Common Subsequence",
            "objective": "两个前缀的匹配位置决定转移",
            "url": "https://cses.fi/problemset/task/3403/"
          }
        ]
      },
      {
        "id": "knapsack01",
        "name": "0/1 背包",
        "description": "每件物品只能取一次，状态里带着已考虑的件数与容量。",
        "problems": [
          {
            "id": "1158",
            "title": "Book Shop",
            "objective": "容量维逐件推进，每件只取或不取",
            "url": "https://cses.fi/problemset/task/1158/"
          },
          {
            "id": "1745",
            "title": "Money Sums",
            "objective": "用可达性代替价值，判断哪些和能拼出",
            "url": "https://cses.fi/problemset/task/1745/"
          },
          {
            "id": "1093",
            "title": "Two Sets II",
            "objective": "计数型 0/1 背包，求凑成一半和的方案数",
            "url": "https://cses.fi/problemset/task/1093/"
          }
        ]
      },
      {
        "id": "rolling",
        "name": "一维滚动数组",
        "description": "把物品维压掉，容量必须逆序更新，才不会用到本轮的自己。",
        "problems": [
          {
            "id": "1158",
            "title": "Book Shop",
            "objective": "容量逆序更新后只留一维，注意不能正序",
            "url": "https://cses.fi/problemset/task/1158/"
          },
          {
            "id": "1746",
            "title": "Array Description",
            "objective": "按层滚动，只保留上一层的状态",
            "url": "https://cses.fi/problemset/task/1746/"
          },
          {
            "id": "1633",
            "title": "Dice Combinations",
            "objective": "滚动与顺序更新会带来完全背包语义，需分清",
            "url": "https://cses.fi/problemset/task/1633/"
          }
        ]
      },
      {
        "id": "complete",
        "name": "完全背包",
        "description": "每件物品可取任意多次，容量改为正序更新即可。",
        "problems": [
          {
            "id": "1635",
            "title": "Coin Combinations I",
            "objective": "按排列计数，循环顺序决定是否重复使用",
            "url": "https://cses.fi/problemset/task/1635/"
          },
          {
            "id": "1636",
            "title": "Coin Combinations II",
            "objective": "按组合计数，内外循环顺序反过来",
            "url": "https://cses.fi/problemset/task/1636/"
          },
          {
            "id": "1634",
            "title": "Minimizing Coins",
            "objective": "面额可重复使用，容量正序更新",
            "url": "https://cses.fi/problemset/task/1634/"
          },
          {
            "id": "1633",
            "title": "Dice Combinations",
            "objective": "每步可掷任意面额，正序递推",
            "url": "https://cses.fi/problemset/task/1633/"
          }
        ]
      }
    ],
    "edges": [
      {
        "from": "array",
        "to": "state",
        "type": "required",
        "reason": "状态多用数组按下标存放，先有下标才谈状态表。"
      },
      {
        "from": "state",
        "to": "transition",
        "type": "required",
        "reason": "转移式写在状态之上，状态含义不清就写不出转移。"
      },
      {
        "from": "transition",
        "to": "knapsack01",
        "type": "required",
        "reason": "背包的核心就是「取或不取」这一条转移。"
      },
      {
        "from": "knapsack01",
        "to": "rolling",
        "type": "required",
        "reason": "先写出二维版本，才看清哪一维可以压掉。"
      },
      {
        "from": "rolling",
        "to": "complete",
        "type": "required",
        "reason": "滚动时的更新方向决定物品能否重复使用，这正是两种背包的分界。"
      }
    ]
  },
  {
    "target": "query",
    "source": [
      "前缀和与差分",
      "https://oi-wiki.org/basic/prefix-sum/"
    ],
    "nodes": [
      {
        "id": "array",
        "name": "数组下标",
        "description": "用连续下标给每个元素编号，下标本身就是元素的标识。",
        "problems": [
          {
            "id": "1621",
            "title": "Distinct Numbers",
            "objective": "按下标组织元素后排序去重",
            "url": "https://cses.fi/problemset/task/1621/"
          },
          {
            "id": "1698",
            "title": "Swap Round Sorting",
            "objective": "下标即元素位置，交换后重排",
            "url": "https://cses.fi/problemset/task/1698/"
          },
          {
            "id": "1749",
            "title": "List Removals",
            "objective": "按下标删除，需要能快速定位",
            "url": "https://cses.fi/problemset/task/1749/"
          }
        ]
      },
      {
        "id": "prefix",
        "name": "前缀和",
        "description": "预处理前缀和，任意区间和退化为两个前缀之差。",
        "problems": [
          {
            "id": "1646",
            "title": "Static Range Sum Queries",
            "objective": "一次预处理后 O(1) 回答区间和",
            "url": "https://cses.fi/problemset/task/1646/"
          },
          {
            "id": "1660",
            "title": "Subarray Sums I",
            "objective": "区间和转前缀差，再配合端点移动",
            "url": "https://cses.fi/problemset/task/1660/"
          },
          {
            "id": "1661",
            "title": "Subarray Sums II",
            "objective": "前缀和加计数，统计和为 x 的区间",
            "url": "https://cses.fi/problemset/task/1661/"
          },
          {
            "id": "1662",
            "title": "Subarray Divisibility",
            "objective": "前缀和取模后统计同余对数",
            "url": "https://cses.fi/problemset/task/1662/"
          }
        ]
      },
      {
        "id": "diff",
        "name": "差分",
        "description": "对区间加同一个值，用差分数组记两端，最后前缀和还原。",
        "problems": [
          {
            "id": "1651",
            "title": "Range Update Queries",
            "objective": "区间加、单点查，差分数组最直接",
            "url": "https://cses.fi/problemset/task/1651/"
          },
          {
            "id": "1188",
            "title": "Bit Inversions",
            "objective": "区间翻转，用差分或树状数组维护",
            "url": "https://cses.fi/problemset/task/1188/"
          },
          {
            "id": "3220",
            "title": "Sliding Window Sum",
            "objective": "定长窗口的和，靠进出元素更新",
            "url": "https://cses.fi/problemset/task/3220/"
          }
        ]
      },
      {
        "id": "prefix2d",
        "name": "二维前缀和",
        "description": "二维前缀和配合容斥，矩形区域和可 O(1) 求出。",
        "problems": [
          {
            "id": "1652",
            "title": "Forest Queries",
            "objective": "二维前缀和加容斥，边界含入含出要统一",
            "url": "https://cses.fi/problemset/task/1652/"
          },
          {
            "id": "1739",
            "title": "Forest Queries II",
            "objective": "二维动态查询，更新与查询都要正确",
            "url": "https://cses.fi/problemset/task/1739/"
          },
          {
            "id": "1147",
            "title": "Maximum Building I",
            "objective": "网格按行展开，用区间思想统计",
            "url": "https://cses.fi/problemset/task/1147/"
          }
        ]
      },
      {
        "id": "bit",
        "name": "树状数组",
        "description": "用 lowbit 把下标分段，支持单点修改与前缀查询。",
        "problems": [
          {
            "id": "1648",
            "title": "Dynamic Range Sum Queries",
            "objective": "单点修改、区间查询，树状数组的标准用法",
            "url": "https://cses.fi/problemset/task/1648/"
          },
          {
            "id": "1144",
            "title": "Salary Queries",
            "objective": "值域离散化后在树状数组上统计",
            "url": "https://cses.fi/problemset/task/1144/"
          },
          {
            "id": "2166",
            "title": "Prefix Sum Queries",
            "objective": "前缀和最值，修改后要重组信息",
            "url": "https://cses.fi/problemset/task/2166/"
          },
          {
            "id": "1734",
            "title": "Distinct Values Queries",
            "objective": "按右端点扫描，树状数组维护是否首次出现",
            "url": "https://cses.fi/problemset/task/1734/"
          }
        ]
      },
      {
        "id": "seg",
        "name": "线段树",
        "description": "把区间递归二分，每个节点保存该段的聚合信息。",
        "problems": [
          {
            "id": "1649",
            "title": "Dynamic Range Minimum Queries",
            "objective": "单点修改、区间最值，线段树的入门用法",
            "url": "https://cses.fi/problemset/task/1649/"
          },
          {
            "id": "1143",
            "title": "Hotel Queries",
            "objective": "在节点上二分寻找满足条件的段",
            "url": "https://cses.fi/problemset/task/1143/"
          },
          {
            "id": "1749",
            "title": "List Removals",
            "objective": "按位置删除，节点记录剩余个数",
            "url": "https://cses.fi/problemset/task/1749/"
          },
          {
            "id": "1735",
            "title": "Range Updates and Sums",
            "objective": "区间赋值加求和，懒标记要正确下推",
            "url": "https://cses.fi/problemset/task/1735/"
          }
        ]
      },
      {
        "id": "query",
        "name": "区间查询",
        "description": "按查询是否带修改选结构：静态用前缀和，动态用树状数组或线段树。",
        "problems": [
          {
            "id": "1647",
            "title": "Static Range Minimum Queries",
            "objective": "静态最值，先想清楚用哪种预处理",
            "url": "https://cses.fi/problemset/task/1647/"
          },
          {
            "id": "2416",
            "title": "Increasing Array Queries",
            "objective": "把查询按端点排序后离线处理",
            "url": "https://cses.fi/problemset/task/2416/"
          },
          {
            "id": "1737",
            "title": "Range Queries and Copies",
            "objective": "可持久化结构，版本即查询范围",
            "url": "https://cses.fi/problemset/task/1737/"
          },
          {
            "id": "2206",
            "title": "Pizzeria Queries",
            "objective": "区间内找最近更优位置，结构选择决定复杂度",
            "url": "https://cses.fi/problemset/task/2206/"
          }
        ]
      }
    ],
    "edges": [
      {
        "from": "array",
        "to": "prefix",
        "type": "required",
        "reason": "前缀和就是按下标累加，先有下标才有前缀。"
      },
      {
        "from": "prefix",
        "to": "diff",
        "type": "required",
        "reason": "差分是前缀和的逆运算，理解前缀才写得对差分。"
      },
      {
        "from": "prefix",
        "to": "prefix2d",
        "type": "required",
        "reason": "二维前缀和是同一思想在矩阵上的推广。"
      },
      {
        "from": "prefix",
        "to": "bit",
        "type": "required",
        "reason": "树状数组维护的正是前缀和，只是把累加过程分块。"
      },
      {
        "from": "bit",
        "to": "seg",
        "type": "required",
        "reason": "先理解「按区间聚合」，再学线段树的递归划分。"
      },
      {
        "from": "bit",
        "to": "query",
        "type": "required",
        "reason": "动态区间查询的最小可用结构是树状数组。"
      },
      {
        "from": "seg",
        "to": "query",
        "type": "required",
        "reason": "带区间修改时通常需要线段树的懒标记。"
      },
      {
        "from": "diff",
        "to": "query",
        "type": "required",
        "reason": "区间修改后的查询靠差分数组还原。"
      },
      {
        "from": "prefix2d",
        "to": "query",
        "type": "required",
        "reason": "矩形区域查询用二维前缀和直接回答。"
      }
    ]
  }
];

// 跨路线共用关系：只在「全景图」中显示，不参与单条路线的计算
const atlasBridges = [
  {
    "from": "array",
    "to": "tree",
    "reason": "树的邻接表用数组存每个顶点的表头，树的表示建立在数组下标之上。"
  },
  {
    "from": "array",
    "to": "graph",
    "reason": "图的邻接表与树的邻接表是同一套存储：数组存表头，出边串成链。"
  },
  {
    "from": "array",
    "to": "sorted",
    "reason": "有序序列本身就是一个数组，只额外要求下标顺序与值顺序一致。"
  }
];
