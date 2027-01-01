---
title: "密度 Hales–Jewett 定理（Density Hales–Jewett theorem）"
aliases:
  - "密度 Hales–Jewett 定理"
  - "Density Hales–Jewett theorem"
  - "组合直线"
  - "Combinatorial line"
  - "组合子空间"
  - "Combinatorial subspace"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在有限字母表组成的长字符串中，若保留的字符串占固定的正比例，就能找到一组只在指定坐标上同步变化的字符串。[^1]

## 组合直线

写 $[k]=\{1,\ldots,k\}$。给定含有至少一个通配符 $x$ 的长为 $n$ 的字，从 $\{1,\ldots,k,x\}$ 中取各位置的字符。把所有 $x$ 同时换成 $j$ 得到 $\ell(j)$，$j\in[k]$。集合 $\{\ell(1),\ldots,\ell(k)\}$ 称为组合直线。

例如 $1x2x$ 在 $[3]^4$ 中给出 $1121,1222,1323$。若引入 $m$ 种彼此独立且各出现至少一次的通配符，所得 $[k]^m$ 的像称为 $m$ 维组合子空间。

## 定理

对固定 $k\ge2$ 和 $0<\delta\le1$，存在 $n_0(k,\delta)$，使得 $n\ge n_0$ 时每个 $A\subseteq[k]^n$ 若满足 $|A|\ge\delta k^n$，就包含组合直线。原书重点讨论 $k=3$。

## 密度增量的用法

在三字母情形，若集合没有直线，就可以在一个维数仍足够大的组合子空间中将相对密度提高至少 $c(\delta)>0$。在固定的正密度下界以上，增量有一致正下界。只要初始维数足够大，有限次迭代就会与密度不超过 $1$ 矛盾。参见[增量论证（Increment arguments）](Increment-arguments.md)和[角点定理（Corners theorem）](Corners-theorem.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.1，第 550–556 页，Theorem 4.1.1 和 Proposition 4.1.4 的三字母情形。
