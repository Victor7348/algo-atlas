const atlasRoutes = [
  {
    "target": "tree-dp",
    "source": [
      "树形 DP",
      "https://oi-wiki.org/dp/tree/"
    ],
    "nodes": [
      {
        "id": "tree",
        "name": "树的表示",
        "description": "用邻接表储存树边，选根后区分父节点与子节点。"
      },
      {
        "id": "state",
        "name": "状态定义",
        "description": "先明确状态表示的子问题以及可取值范围。"
      },
      {
        "id": "dfs",
        "name": "DFS",
        "description": "按后序处理树的节点，使子节点先于父节点求值。"
      },
      {
        "id": "dp",
        "name": "动态规划",
        "description": "为子问题建立状态转移和边界条件。"
      },
      {
        "id": "tree-dp",
        "name": "树形 DP",
        "description": "将子树作为子问题，自底向上合并答案。"
      }
    ],
    "edges": [
      {
        "from": "tree",
        "to": "dfs",
        "type": "required",
        "reason": "从邻接表枚举孩子，跳过父节点。"
      },
      {
        "from": "state",
        "to": "dp",
        "type": "required",
        "reason": "转移必须建立在含义明确的状态上。"
      },
      {
        "from": "dfs",
        "to": "tree-dp",
        "type": "required",
        "reason": "后序保证计算父节点时，孩子的状态已经可用。"
      },
      {
        "from": "dp",
        "to": "tree-dp",
        "type": "required",
        "reason": "通过状态和转移表达如何合并子树结果。"
      }
    ],
    "practice": {
      "id": "1130",
      "title": "Tree Matching",
      "objective": "按当前节点是否与孩子匹配来设计状态。",
      "url": "https://cses.fi/problemset/task/1130/"
    }
  },
  {
    "target": "heap-dijkstra",
    "source": [
      "最短路",
      "https://oi-wiki.org/graph/shortest-path/"
    ],
    "nodes": [
      {
        "id": "weighted",
        "name": "带权图表示",
        "description": "用邻接表存储每条有向边的终点和权值。"
      },
      {
        "id": "heap",
        "name": "二叉堆",
        "description": "理解堆序与怎样维护堆顶的最小值。"
      },
      {
        "id": "dijkstra",
        "name": "Dijkstra",
        "description": "在非负边权条件下，确定当前最短距离并松弛出边。"
      },
      {
        "id": "queue",
        "name": "优先队列操作",
        "description": "按距离取最小候选，维护候选距离与顶点的配对。"
      },
      {
        "id": "heap-dijkstra",
        "name": "堆优化 Dijkstra",
        "description": "松弛成功时将新距离入队，出队时跳过过期记录。"
      }
    ],
    "edges": [
      {
        "from": "weighted",
        "to": "dijkstra",
        "type": "required",
        "reason": "松弛需要访问候选顶点的出边与边权。"
      },
      {
        "from": "heap",
        "to": "queue",
        "type": "required",
        "reason": "本路线练习用二叉堆自行实现最小优先队列。"
      },
      {
        "from": "dijkstra",
        "to": "heap-dijkstra",
        "type": "required",
        "reason": "堆改变候选顶点的选择成本，出队后仍遵循 Dijkstra 的松弛规则。"
      },
      {
        "from": "queue",
        "to": "heap-dijkstra",
        "type": "required",
        "reason": "队列按当前候选距离排序，支持及时取出最小值。"
      }
    ],
    "practice": {
      "id": "1671",
      "title": "Shortest Routes I",
      "objective": "用最小优先队列维护候选距离，求单源最短路。",
      "url": "https://cses.fi/problemset/task/1671/"
    }
  }
];
