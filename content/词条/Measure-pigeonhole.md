---
title: "测度空间的鸽巢原理（Pigeonhole principle for measure spaces）"
aliases:
  - "测度空间的鸽巢原理"
  - "Pigeonhole principle for measure spaces"
type: theorem
tags: [measure-theory]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



将一个正测度集合用可数个可测集覆盖，至少一个覆盖集有正测度。[^1]

## 引理

设 $(X,\mathcal A,\mu)$ 是测度空间，$E_n\in\mathcal A$。若 $\mu(\bigcup_{n=1}^\infty E_n)>0$，则存在 $n$ 使 $\mu(E_n)>0$。

> [!proof]- 证明
> 若每个 $E_n$ 都是零测集，则由[测度（Measure）](Measure.md)的可数次可加性，$\mu(\bigcup_n E_n)\le\sum_n\mu(E_n)=0$。

不可数个集合时结论可以失败。区间 $[0,1]$ 是它的所有单点集的并，每个单点集的 Lebesgue 测度都为零。

## 正测度集合中的球

对 Lebesgue 可测集 $E\subseteq\mathbb R^d$，$m(E)>0$ 当且仅当对每个 $\varepsilon>0$，都有半径正且有限的球 $B$ 满足
$$
m(E\cap B)\ge (1-\varepsilon)m(B).
$$
正向在 $E$ 的密度点处用[Lebesgue 微分定理（Lebesgue differentiation theorem）](Lebesgue-differentiation-theorem.md)。反向只要取 $\varepsilon=1/2$ 即可。这里并不要求 $E$ 包含整个球。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.7，第 91–92 页，Lemma 1.7.1、Proposition 1.7.2。
