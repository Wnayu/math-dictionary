---
title: "闭包与内部（Closure and interior）"
aliases:
  - "闭包与内部"
  - "Closure and interior"
  - "闭包"
  - "Closure"
  - "内部"
  - "Interior"
  - "内点"
  - "Interior point"
  - "附着点"
  - "Adherent point"
  - "聚点"
  - "Limit point"
  - "孤立点"
  - "Isolated point"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



设 $E$ 是[拓扑空间（Topological space）](Topological-space.md) $X$ 的子集。在点 $x$ 的任意小的邻域中能否找到 $E$ 中的点，与能否找到异于 $x$ 的这样的点，是两个问题。[^1]

## 闭包与聚点

若 $x$ 的每个邻域都与 $E$ 相交，则称 $x$ 为 $E$ 的附着点。所有附着点组成 $E$ 的闭包 $\overline E$，亦即包含 $E$ 的最小闭集。

若 $x\in\overline{E\setminus\{x\}}$，则称 $x$ 为 $E$ 的聚点。若 $x\in E$ 且存在邻域 $U$ 满足 $U\cap E=\{x\}$，则称 $x$ 为 $E$ 的孤立点。称 $E$ 中某个序列的极限为[序列附着点（Sequentially adherent point）](Cocountable-topology.md)。在度量空间里附着点和序列附着点相同。对一般拓扑空间可用[网（Net）](Net.md)。

## 内部

若 $x$ 有一个包含于 $E$ 的邻域，则称 $x$ 是 $E$ 的内点。所有内点组成 $E$ 的内部 $E^\circ$，也就是包含在 $E$ 中的最大开集。逐点取补可得
$$
X\setminus E^\circ=\overline{X\setminus E}.
$$

## 例

在实直线上，$E=(0,1)\cup\{2\}$ 的内部是 $(0,1)$，闭包是 $[0,1]\cup\{2\}$。$0$ 和 $1$ 是不属于 $E$ 的聚点，$2$ 是孤立点。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.6，第 77、82–85 页，度量空间中的定义及其拓扑推广。
