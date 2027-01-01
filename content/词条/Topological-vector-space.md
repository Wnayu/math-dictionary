---
title: "拓扑向量空间（Topological vector space）"
aliases:
  - "拓扑向量空间"
  - "Topological vector space"
  - "Fréchet 空间"
  - "Fréchet space"
  - "逐点收敛拓扑"
  - "Topology of pointwise convergence"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



函数空间上有许多自然的收敛方式。只要向量的加法与标量乘法适应该拓扑，就能在其中讨论连续线性映射。[^1]

## 定义

设 $V$ 为 $\mathbb K=\mathbb R$ 或 $\mathbb C$ 上的向量空间，并给定拓扑。若下列两个映射对于相应的积拓扑都联合连续，就称 $V$ 为拓扑向量空间。
$$
(x,y)\mapsto x+y,\qquad (a,x)\mapsto ax.
$$
第一个映射从 $V\times V$ 到 $V$，第二个从 $\mathbb K\times V$ 到 $V$。此定义没有额外要求 Hausdorff 性。

## 半范数生成的拓扑

给定一族[半范数（Seminorms）](Normed-space.md) $(p_i)_{i\in I}$。在每个 $x$ 处取下列集合为邻域基，其中 $F\subset I$ 有限，$\varepsilon>0$。
$$
\{y:p_i(y-x)<\varepsilon\text{ 对所有 }i\in F\}.
$$
所得拓扑是 Hausdorff 的，当且仅当每个 $v\ne0$ 都使某个 $p_i(v)>0$。若只需至多可数个半范数，拓扑为 Hausdorff，且每个在所有这些半范数下都为 Cauchy 列的序列都收敛，则称为 Fréchet 空间（Fréchet space）。

## 例

在 $\mathbb R^S$ 中，对每个 $s\in S$ 令 $p_s(f)=|f(s)|$。这些半范数生成的就是逐点收敛拓扑（topology of pointwise convergence）。每个基本邻域只对有限多个坐标提出限制。这与[积拓扑（Product topology）](Tychonoff-theorem.md)一致。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.9，第 129–134 页，Definition 1.9.1 及第 134 页关于 Fréchet 空间的注记。采用原书允许非 Hausdorff 拓扑的约定。
