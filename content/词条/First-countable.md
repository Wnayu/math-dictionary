---
title: "第一可数性（First countability）"
aliases:
  - "第一可数性"
  - "First countability"
  - "第一可数空间"
  - "First-countable space"
  - "可数邻域基"
  - "Countable neighborhood base"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在一个点附近只需可数多个邻域就能检验收敛时，可以用序列逼近闭包中的点。[^1]

## 定义

若对[拓扑空间（Topological space）](Topological-space.md) $X$ 的每个 $x$，存在一列开邻域 $(U_n(x))_{n\ge1}$，使 $x$ 的每个邻域都包含某个 $U_n(x)$，则称 $X$ 第一可数。这一列称为 $x$ 处的可数邻域基（countable neighborhood base）。

第二可数要求整个空间有同一个可数拓扑基，所以推出第一可数。任意不可数离散空间在 $x$ 处只需 $\{x\}$ 作邻域基，但全空间的每个基都必须含所有单点集，故不第二可数。

## 闭包的序列刻画

若 $x\in\overline E$，对每个 $n$ 可在 $E\cap\bigcap_{j\le n}U_j(x)$ 中取 $x_n$。给定邻域 $U$，选 $j$ 使 $U_j(x)\subseteq U$。当 $n\ge j$ 时 $x_n\in U$，所以 $x_n\to x$。去掉第一可数性的限制，这一结论可能失效，见[余可数拓扑（Cocountable topology）](Cocountable-topology.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.8，第 113–114、122 页，Lemma 1.8.6、Exercise 1.8.21。下文给出从闭包点构造序列的论证。
