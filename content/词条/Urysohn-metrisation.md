---
title: "Urysohn 可度量化定理（Urysohn’s metrisation theorem）"
aliases:
  - "Urysohn 可度量化定理"
  - "Urysohn’s metrisation theorem"
  - "Urysohn metrization theorem"
  - "可度量化"
  - "Metrisable"
  - "Metrizable"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



拓扑若能由某个度量诱导，就称其可度量化。原书从可数拓扑基和分离闭集的连续函数出发构造这样的度量。[^1]

## 定理

每个第二可数的正规 Hausdorff 空间 $X$ 都可度量化。特别地，一个紧 Hausdorff 空间可度量化，当且仅当它第二可数。

> [!proof]- 证明思路
> 取可数基 $(U_j)$。对每个满足 $\overline{U_j}\subseteq U_k$ 的基元素对，由[Urysohn 引理（Urysohn’s lemma）](Urysohn-lemma.md)取值在 $[0,1]$ 的连续函数，它在 $\overline{U_j}$ 上为 $1$，在 $X\setminus U_k$ 上为 $0$。列出这些函数为 $f_m$，有限时补零。
>
> 对 $x$ 及其开邻域 $O$，由正则性可取 $x\in U_j\subseteq\overline{U_j}\subseteq U_k\subseteq O$。相应的 $\{f_m>1/2\}$ 是包含 $x$ 且包含在 $O$ 中的邻域。因此这些函数分离各点，并生成原拓扑。令
> $$
> d(x,y)=\sum_{m=1}^\infty 2^{-m}|f_m(x)-f_m(y)|.
> $$
> 级数一致收敛，故 $d$ 对原拓扑连续。每个 $f_m$ 对 $d$ 也连续，所以两种拓扑相同。

## 紧空间的逆向结论

若 $X$ 是紧度量空间，可对每个 $n$ 取半径 $1/n$ 的有限开球覆盖。所有球心的并是可数稠密集，以这些点为中心取正有理半径开球便得到可数基。参见[全有界性（Total boundedness）](Totally-bounded.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.5，第 356–357 页，Theorem 2.5.7 和 Corollary 2.5.8。
