---
title: "可和群（Amenable group）"
aliases:
  - "可和群"
  - "Amenable group"
  - "可和性"
  - "Amenability"
  - "顺从群"
  - "左不变均值"
  - "Left-invariant mean"
  - "有限均值"
  - "Finite mean"
  - "虚可解群"
  - "Virtually solvable group"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在有限群上可以取算术平均，且左平移不改变平均值。可和性将这种不变平均推广到某些无限群。[^1]

## 定义

设 $G$ 为至多可数离散群。均值是实值有界函数空间 $\ell^\infty(G)$ 上的正线性泛函 $m$，满足 $m(1)=1$。令 $\tau_g f(x)=f(g^{-1}x)$。若存在均值满足
$$
m(\tau_g f)=m(f)\qquad(g\in G,\ f\in\ell^\infty(G)),
$$
则称 $G$ 可和。集合函数 $A\mapsto m(\mathbf1_A)$ 有限可加。对于可数无限群，它不能同时可数可加，因为各单点必须有相同质量。

## 等价条件

有限均值是总和为 $1$ 的非负有限支集函数 $\nu$。以下每个条件都等价于上述定义。

- 对每个有限集 $S\subseteq G$ 和 $\varepsilon>0$，存在有限均值 $\nu$ 使所有 $g\in S$ 都满足 $\|\nu-\tau_g\nu\|_1\le\varepsilon$。
- 存在一个[Følner 序列（Følner sequence）](Folner-sequence.md)。

取 $\nu=\mathbf1_F/|F|$，第一个条件中的范数就是 $|gF\triangle F|/|F|$。这直接给出从第二个条件到第一个条件的推论。

## 例与封闭性

有限群、整数加法群可和。由两个生成元生成的自由群不可和。若 $H$ 是 $G$ 的正规子群，$H$ 与 $G/H$ 都可和，则 $G$ 可和。可数递增并也保持可和性。由此可推出可数虚可解群可和，这里虚可解指含有有限指数的可解子群。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.8，第 373–379 页，Theorem 2.8.1 和 Propositions 2.8.3–2.8.5、2.8.7–2.8.9。
