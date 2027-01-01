---
title: "序拓扑（Order topology）"
aliases:
  - "序拓扑"
  - "Order topology"
  - "右半开拓扑"
  - "Right half-open topology"
  - "上拓扑"
  - "Upper topology"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在实直线上，改变生成拓扑的区间族，可以分别刻画通常连续、右连续和下半连续。[^1]

## 序拓扑

设 $(X,<)$ 全序。由所有 $\{x:x<a\}$ 和 $\{x:x>a\}$ 生成的最小[拓扑（Topology）](Topological-space.md)称为序拓扑。在扩充实数轴 $[-\infty,\infty]$ 上，$x_n\to+\infty$ 等价于对每个实数 $a$，最终 $x_n>a$。

## 右半开拓扑

在 $\mathbb R$ 上，以 $[a,b)$（$a<b$）为基的拓扑称为右半开拓扑（right half-open topology）。在这个拓扑中，$x_n\to x$ 当且仅当它在通常意义下收敛到 $x$ 且从某项起 $x_n\ge x$。例如 $1/n$ 收敛到 $0$，而 $-1/n$ 不收敛到 $0$。

函数 $f:\mathbb R\to\mathbb R$ 右连续，等价于把定义域赋予右半开拓扑、值域赋予通常拓扑后 $f$ 连续。

## 上拓扑

由 $(a,\infty)$ 生成的上拓扑（upper topology）若用在值域上，则定义域带通常拓扑的实函数 $f$ 连续，当且仅当对每个 $a$，集合 $\{x:f(x)>a\}$ 开。这就是[下半连续（Lower semicontinuous）](Measurable-function.md)的定义。例如开集 $U$ 的指示函数 $\mathbf1_U$ 下半连续。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.6，第 86–87 页，Examples 1.6.21–1.6.23。右半开拓扑中的尾项条件以序列指标为准。
