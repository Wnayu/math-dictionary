---
title: "有限测度（Finite measure）"
aliases:
  - "有限测度"
  - "Finite measure"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



设 $(X,\mathcal A,\mu)$ 为[测度空间（measure space）](Measure.md)。当 $\mu(X)<\infty$ 时，称 $\mu$ 为有限测度（finite measure），称这个三元组为有限测度空间（finite measure space）。这里有限的是 $\mu(X)$，$X$ 可以有无限多个点。[^3][^1]

## 定义

由单调性，这等价于每个 $E\in\mathcal A$ 都满足 $\mu(E)<\infty$。$\delta_a$（点 $a$ 的 [Dirac 测度（Dirac measure）](Dirac-measure.md)）、有限集上的计数测度、$[0,1]$ 上的 Lebesgue 测度都是例子；$\mathbb R$ 上的 Lebesgue 测度不是。所有[概率测度（Probability measure）](Probability-measure.md)都有限，因为其总质量为 $1$。[^1][^2]

## 例：正整数上递减集合的测度

在 $\mathbb N=\{1,2,\ldots\}$ 的幂集上，令 $\mu(\{k\})=2^{-k}$。则 $\mu(\mathbb N)=1$。取 $E_n=\{k:k\ge n\}$，有 $E_n\downarrow\varnothing$ 且 $\mu(E_n)=\sum_{k\ge n}2^{-k}=2^{1-n}\to0$。对[计数测度（Counting measure）](Counting-measure.md)，每个 $E_n$ 的测度都是 $+\infty$，但空集的测度为零。[^1]

## 归一化

若 $0<\mu(X)<\infty$，则
$$
P(A)=\frac{\mu(A)}{\mu(X)}
$$
定义[概率测度（Probability measure）](Probability-measure.md)，因为缩放保持可数可加性且 $P(X)=1$。若 $\mu$ 是非空有限集上的计数测度，则 $P(A)=|A|/|X|$。[^2]

**注**：若 $\mu(X)=0$，则由单调性可知 $\mu(E)=0$ 对所有可测集 $E$ 成立，即 $\mu$ 是[零测度（zero measure）](Measure.md)，不能用上述公式归一化。

## 有限测度空间上的收敛与可积性

任意递减可测集列都满足[从上连续性（continuity from above）](Continuity-of-measures.md)。对实值或复值可测函数，几乎处处收敛还蕴含[依测度收敛（Convergence in measure）](Convergence-in-measure.md)。[^1]

当 $\mu(X)<\infty$ 时，$\mu(A^c)=\mu(X)-\mu(A)$。在[测度唯一性（Uniqueness of measures）](Uniqueness-of-measures.md)的证明中，若两有限测度有相同的总质量，便可由它们在 $A$ 上的相等性推出在 $A^c$ 上的相等性。

以 $\|f\|_\infty$ 表示[本质上确界范数（essential supremum norm）](Lp-space.md)，按非负本质上界的下确界定义。若 $f$ 可测且本质有界，则 $\int|f|\,d\mu\le\mu(X)\|f\|_\infty$，所以 $f$ 可积。更一般的指数关系与适用边界见[Lp 包含关系（Lp inclusions）](Lp-inclusions.md)。

## 相关词条

[概率测度（Probability measure）](Probability-measure.md) · [σ-有限测度（Sigma-finite measure）](Sigma-finite-measure.md) · [测度的连续性（Continuity of measures）](Continuity-of-measures.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 18–19 页，Proposition 3.5(4)、Definition 3.7。第 83 页，Proposition 10.2(1)。

[^2]: 个人笔记，*Notes on Real Analysis*，第 7、16 页，Definition 1.16、Examples 1.17–1.18（normalised counting measure）、Theorem 1.30(3)。

[^3]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订草稿，第 6 页，Definition 1.1.12，finite measure space。
