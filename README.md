# AlgoAtlas · 星图探索

面向程序设计竞赛学习者的**知识点依赖可视化**：选定一个目标算法，界面把「要学到它，先得会什么」摊开成一张三维星图，并给出每个知识点对应的 CSES 原题。

纯静态页面，无后端、无构建、运行时不调用任何模型。

- 在线访问：<https://victor7348.github.io/algo-atlas/>
- 数据规模：7 条算法路线 · 51 个知识点 · 63 条前置关系 · 151 道练习（269 处挂载）

## 页面一览

| 文件 | 页面 | 用途 |
|---|---|---|
| `index.html` | 星图总览 | 七片星群各代表一条路线，点选后进入该目标的依赖图 |
| `graph.html` | 依赖图 | 三维力导向图呈现当前目标的直接前置；点节点看理由 |
| `node.html` | 知识点详解 | 学习理由、配套原题、标记掌握；可跳到关联知识点 |
| `links.html` | 路线交汇 | 全部知识点同图呈现，虚线标出跨路线的共用基础 |
| `drill.html` | 关联练习 | 按路线与知识点筛选题目，按顺序刷 |
| `demo.html` | 算法推演 | 一个小输入上逐步演示算法如何推进 |
| `catalog.html` | 知识索引 | 按名称或路线查找知识点 |
| `notes.html` | 观测笔记 | 收藏知识点并写下自己的理解 |

页面支持带参数的深链接，可直接分享某个状态，例如
`links.html#links?r=heap-dijkstra&n=stale`（路线 + 定位知识点）。

## 目录结构

```
.
├── index.html / graph.html / node.html / links.html   ← 8 个页面，每页一个视图
├── drill.html / demo.html / catalog.html / notes.html
├── assets/
│   ├── routes.js            ← 全部知识数据（路线、节点、关系、题库）
│   ├── designs.js           ← 导航结构（页面标题与顺序）
│   ├── knowledge-space.js   ← 三维力导向图：布局、投影、拾取、高亮
│   ├── explore.js           ← 各页面的渲染与交互逻辑
│   ├── base.css / layouts.css / knowledge-space.css
│   └── examples.js / charts.js / ui.js / training.js 等
├── .nojekyll                ← 让 GitHub Pages 原样发布
└── README.md
```

## 数据说明

`assets/routes.js` 是一个数组，每条元素表示一条路线：

```js
{
  target: "heap-dijkstra",        // 该路线的目标知识点 id
  source: ["最短路", "https://oi-wiki.org/graph/shortest-path/"],  // 资料来源
  nodes: [                        // 知识点，id 在全局唯一
    { id: "stale", name: "过期记录",
      description: "同一顶点可能多次入队，出队时检查是否已过期。",
      problems: [
        { id: "1195", title: "Flight Discount",
          objective: "…", url: "https://cses.fi/problemset/task/1195/" }
      ] }
  ],
  edges: [                        // 前置关系：from 是 to 的前置
    { from: "queue", to: "stale", type: "required", reason: "…" }
  ]
}
```

- `type` 目前只有 `required`，表示学习该点前必须掌握的前置；页面按它计算层级。
- 节点 `id` 在不同路线中可重复，重复即视为同一个知识点，因而形成跨路线连接。
- 题目全部来自 CSES Problem Set，`objective` 说明这道题练的是该知识点的哪一步。

## 使用流程

1. 首页选一条路线（如「堆优化 Dijkstra」）。
2. 依赖图里点任意节点，看它为什么排在当前目标之前。
3. 进入知识点详解，标记已掌握或跳转原题。
4. 在路线交汇里看这条路线与其他路线共用哪些基础。
5. 关联练习按知识点筛题，观测笔记记录卡住的地方。

掌握状态与笔记存在浏览器本地（`localStorage`），换设备不同步，也不会上传。

## 本地运行

无需安装依赖，双击 `index.html` 即可；或起一个静态服务：

```bash
python -m http.server 8000
# 打开 http://localhost:8000/
```

## 技术说明

- 三维图：手写三维力导向布局（斥力 + 弹簧 + 向心）与透视投影，Canvas / WebGL 两条渲染路径，无第三方图库。
- 布局参数与初始位置固定（固定随机种子），同一份数据每次打开形态一致。
- 无网络请求、无统计脚本、无 Cookie；除页面自身资源外不加载任何东西。

## 已知限制

- 知识关系由大语言模型在整理阶段辅助提出，作者抽检其中 3 条（范围为最早两条路线的前 8 条关系）；其余关系按 OI Wiki 与 CSES 题单整理，未逐条人工核对。
- 「已掌握」是自评，不是测评结果。
- 跨路线连接表示存储与概念上的共用基础，不代表教学上必须先学。
- 窄屏可用，但三维图的操作（旋转、拾取）以桌面鼠标为准。

## 资料与致谢

- 算法条目与依赖依据：OI Wiki（树形 DP、最短路、并查集、二分、拓扑排序、背包、前缀和与差分）
- 练习题：CSES Problem Set
