---
title: "Tychonoff 定理（Tychonoff theorem）"
aliases:
  - "Tychonoff 定理"
  - "Tychonoff theorem"
  - "积拓扑"
  - "乘积拓扑"
  - "Product topology"
  - "盒拓扑"
  - "Box topology"
  - "序列形式的 Tychonoff 定理"
  - "Sequential Tychonoff theorem"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



取无限多个空间的直积时，基本开集中允许同时限制多少个坐标，会改变紧致性。[^1]

## 定理

给定一族紧拓扑空间 $(X_i)_{i\in I}$，直积 $X=\prod_{i\in I}X_i$ 在[积拓扑（Product topology）](Topological-space.md)下紧致。积拓扑以柱集 $\pi_i^{-1}(U)$ 为子基，其中 $\pi_i$ 是坐标投影，$U\subseteq X_i$ 开。因而基本开集只限制有限多个坐标。

> [!proof]- 由 Alexander 子基定理证明
> 存在空因子时结论直接成立。其余情形，若一族子基开集覆盖 $X$，把各柱集按所限制的坐标分组。若对每个 $i$，第 $i$ 组的开集都不能覆盖 $X_i$，由[选择公理（Axiom of choice）](Axiom-of-choice.md)可逐坐标取一点避开相应开集，得到未被覆盖的点。
>
> 所以某一组覆盖对应的 $X_i$。该因子紧致，取有限子覆盖再拉回，即得 $X$ 的有限子覆盖。应用[Alexander 子基定理（Alexander sub-base theorem）](Alexander-subbase-theorem.md)即得结论。

## 盒拓扑与列紧性

盒拓扑（box topology）以所有 $\prod_i U_i$ 为基，每个 $U_i$ 开，可以同时限制无限多个坐标。给 $\{0,1\}$ 离散拓扑，则 $\{0,1\}^{\mathbb N}$ 在盒拓扑下每个单点都开，故不紧致。

另一个结论是至多可数个[列紧空间（Sequentially compact spaces）](Totally-bounded.md)的积在积拓扑下列紧。逐坐标选收敛子列，再取对角子列即可。这里的可数性用于枚举坐标。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.8，第 117–121 页，Definition 1.8.11、Proposition 1.8.12 与 Theorem 1.8.14。盒拓扑的例子为本条补充。
