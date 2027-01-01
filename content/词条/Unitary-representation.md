---
title: "酉表示（Unitary representation）"
aliases:
  - "酉表示"
  - "Unitary representation"
  - "不可约酉表示"
  - "Irreducible unitary representation"
  - "幺模群"
  - "Unimodular group"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在非交换群上，取值于单位圆的特征标只能看到交换化后的信息。酉表示允许取值为 Hilbert 空间上的酉算子。[^1]

## 定义

设 $G$ 为拓扑群，$H$ 为复 Hilbert 空间，$U(H)$ 是保持内积的满射线性算子所成的群。一个酉表示是群同态 $\rho:G\to U(H)$，并要求对每个 $v\in H$，映射 $g\mapsto\rho(g)v$ 连续。若没有除 $\{0\}$ 和 $H$ 以外的闭不变子空间，且 $H\ne\{0\}$，则称为不可约表示。这里的不变性指 $\rho(g)M\subset M$ 对每个 $g$ 成立。

一维酉表示正是[乘法特征标（Multiplicative character）](Pontryagin-dual.md)。由于复数乘法交换，$\chi(ghg^{-1}h^{-1})=1$。

## 左平移的例子

在有限群上令 $H=\ell^2(G)$，定义 $(\rho(g)f)(x)=f(g^{-1}x)$。直接代入可得 $\rho(g)\rho(h)=\rho(gh)$。左乘置换群中的元素，所以平方和不变。

一般局部紧群需要区别左、右[Haar 测度（Haar measure）](Haar-measure.md)。若左 Haar 测度同时对右平移不变，称该群为幺模群（unimodular group）。紧群都具有这个性质。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 233–234 页，§1.12.4 末尾的非交换群讨论。这里把表示的连续性写成逐向量连续。
