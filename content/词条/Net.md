---
title: "网（Net）"
aliases:
  - "网"
  - "Net"
  - "有向集"
  - "Directed set"
  - "子网"
  - "Subnet"
  - "共尾"
  - "Cofinal"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在不可数多个邻域上同时讨论逼近时，指标未必能排成一个序列。网用有向集取代自然数作为指标集。[^1]

## 定义

非空[偏序集（Partially ordered set）](Zorn-lemma.md) $A$ 中任意两元素有共同上界时，称 $A$ 为有向集（directed set）。映射 $A\to X,\ \alpha\mapsto x_\alpha$ 称为 $X$ 中的网。

若 $X$ 是[拓扑空间（Topological space）](Topological-space.md)，则 $x_\alpha\to x$ 意味着对 $x$ 的每个邻域 $U$，存在 $\alpha_0\in A$ 使 $\alpha\ge\alpha_0$ 时 $x_\alpha\in U$。

设 $B$ 也是有向集。若 $\phi:B\to A$ 保序且像共尾（cofinal），即对每个 $\alpha$ 存在 $\beta$ 使 $\phi(\beta)\ge\alpha$，则 $(x_{\phi(\beta)})_{\beta\in B}$ 称为原网的子网（subnet）。原网收敛时每个子网都收敛到原来的极限。

## 用网刻画闭包

点 $x\in\overline E$ 当且仅当存在取值于 $E$ 且收敛到 $x$ 的网。

> [!proof]- 证明
> 按反包含关系排列 $x$ 的所有邻域，即 $U\le V$ 表示 $V\subseteq U$。两个邻域的交是共同上界。若 $x\in\overline E$，每个 $E\cap U$ 非空。选 $x_U\in E\cap U$，则对 $V\ge U$ 有 $x_V\in U$。反过来，若这样的网收敛，每个邻域必与 $E$ 相交。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.6，第 89–90 页，Definition 1.6.29 及随后的习题，采用保序且像共尾的子网定义。
