---
title: "Cantor 定理（Cantor’s theorem）"
aliases:
  - "Cantor 定理"
  - "Cantor’s theorem"
  - "幂集"
  - "Power set"
  - "实数不可数性"
  - "Uncountability of the real numbers"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对任意集合 $X$，不存在从 $X$ 到其幂集 $\mathcal P(X)$ 的满射。因此 $\mathcal P(X)$ 的基数严格大于 $X$ 的基数。[^1]

## 证明

> [!proof]- 对角构造
> 给定任意映射 $x\mapsto A_x\subseteq X$，令 $D=\{x\in X:x\notin A_x\}$。若 $D=A_a$，则 $a\in D$ 当且仅当 $a\notin D$，矛盾。故 $D$ 没有原像。
>
> 另一方面 $x\mapsto\{x\}$ 是单射，所以得到严格的基数不等式。

## 实数不可数

取 $X=\mathbb N_{\ge1}$。对 $A\subseteq X$，令
$$
x_A=\sum_{j\ge1}2\mathbf1_A(j)3^{-j}.
$$
两个不同集合在最早不同的第 $k$ 位产生 $2\cdot3^{-k}$ 的差，其余尾项至多抵消 $3^{-k}$，所以这是到[Cantor 集（Cantor set）](Cantor-set.md)的单射。既然 $\mathcal P(X)$ 不可数，实数也不可数。这种写法避开了小数展开不唯一的问题。另见[对角论证（Diagonal argument in set theory）](Diagonal-argument.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.15，第 520–523 页，Propositions 3.15.7–3.15.8。
