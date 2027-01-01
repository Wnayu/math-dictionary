---
title: "Urysohn 子列原理（Urysohn’s subsequence principle）"
aliases:
  - "Urysohn 子列原理"
  - "Urysohn’s subsequence principle"
  - "子列原理"
  - "Subsequence principle"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



要证明序列收敛到指定的点，有时只能从中抽出收敛的子列。关键在于从每个子列出发都能做到这一点，而且可以选到同一个极限。[^1]

## 命题

在任意[拓扑空间（Topological space）](Topological-space.md) $X$ 中，给定序列 $(x_n)$ 与 $x\in X$，下列两件事等价。

1. $x_n\to x$。
2. 对每个严格递增的指标列 $(n_j)$，都存在进一步的子列 $x_{n_{j_k}}\to x$。

> [!proof]- 证明
> 正向由收敛定义立即得到。反过来，若 $x_n$ 不收敛到 $x$，则某个 $x$ 的开邻域 $U$ 外有无穷多项。从中抽得一个完全落在 $X\setminus U$ 内的子列。它的任何子列都不能收敛到 $x$。

## 在测度收敛中的用法

设底空间的测度有限。若每个子列都有进一步的子列几乎处处收敛到 $f$，则原序列依测度收敛到 $f$。事实上，对每个 $\varepsilon>0$，把上述原理用于实数列 $\mu(\{|f_n-f|>\varepsilon\})$ 与极限 $0$ 即可，见[依测度收敛（Convergence in measure）](Convergence-in-measure.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.6，第 85 页，Exercise 1.6.8。
