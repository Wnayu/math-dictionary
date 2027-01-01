---
title: "Banach–Alaoglu 定理（Banach–Alaoglu theorem）"
aliases:
  - "Banach–Alaoglu 定理"
  - "Banach–Alaoglu theorem"
  - "序列形式的 Banach–Alaoglu 定理"
  - "Sequential Banach–Alaoglu theorem"
  - "弱星紧性"
  - "Weak-star compactness"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在无限维空间中，闭单位球通常无法在范数下给出收敛子列。对偶空间的闭单位球在较弱的拓扑下仍具有紧致性。[^1]

## 定理

设 $X$ 为实或复赋范空间。其[对偶空间（Dual space）](Dual-space.md) $X^*$ 的闭单位球
$$
B_{X^*}=\{\lambda\in X^*:\|\lambda\|\le1\}
$$
在[弱星拓扑（Weak* topology）](Normed-space.md#对偶空间上的弱星拓扑)下紧致。该拓扑由所有取值映射 $\lambda\mapsto\lambda(x)$，$x\in X$，生成。若 $X$ 可分，则 $B_{X^*}$ 在该拓扑下还列紧。

> [!proof]- 紧致性的证明
> 对每个 $x\in X$，令 $D_x=\{z\in\mathbb K:|z|\le\|x\|\}$。每个 $D_x$ 紧，依[Tychonoff 定理（Tychonoff theorem）](Tychonoff-theorem.md)，$\prod_xD_x$ 紧。
>
> 取值映射把 $B_{X^*}$ 嵌入该积空间，诱导拓扑正是弱星拓扑。其像由所有方程 $z_{ax+by}=az_x+bz_y$ 刻画。每个方程给出闭集，它们的交仍闭。反过来，满足所有方程的点给出线性泛函，由坐标限制可知范数不超过 $1$。故像紧致。

## 自反空间

若 $X$ 是[自反空间（Reflexive space）](Double-dual.md)，自然嵌入 $J:X\to X^{\ast\ast}$ 把 $X$ 的闭单位球满射到 $X^{\ast\ast}$ 的闭单位球。由 $(Jx)(\lambda)=\lambda(x)$，后者的弱星拓扑对应于 $X$ 的弱拓扑，故 $X$ 的闭单位球弱紧。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.9，第 136–137、140–142 页，Definition 1.9.9、Theorems 1.9.13–1.9.14 和 Corollary 1.9.16。
