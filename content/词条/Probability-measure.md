---
title: 概率测度（Probability measure）
aliases:
- 概率测度
- Probability measure
- 概率空间
- Probability space
- 次概率测度
- Subprobability measure
- 归一化
- Normalization
- 概率密度
- Probability density
type: concept
tags:
- measure-theory
- probability
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



概率测度（probability measure）是总质量为 $1$ 的[测度（Measure）](Measure.md)。若 $P$ 是 $(\Omega,\mathcal F)$ 上的概率测度，则 $\mathcal F$ 中每个集合 $A$ 都有一个介于 $0$ 与 $1$ 之间的概率 $P(A)$。[^3]

## 定义

称三元组 $(\Omega,\mathcal F,P)$ 为概率空间（probability space），其中 $\Omega$ 是样本空间（sample space），$\mathcal F$ 是 $\Omega$ 上的[σ-代数（Sigma-algebra）](Sigma-algebra.md)，其元素称为事件（event）。映射 $P:\mathcal F\to[0,1]$ 满足 $P(\Omega)=1$，并且对任意两两不交的事件序列 $(A_n)_{n\ge1}$ 满足[^1][^2][^3][^4]
$$
P\left(\bigcup_{n\ge1}A_n\right)=\sum_{n\ge1}P(A_n).
$$

概率测度是[有限测度（Finite measure）](Finite-measure.md)，因而也是[σ-有限测度（Sigma-finite measure）](Sigma-finite-measure.md)。由可列可加性，对任意 $A,B\in\mathcal F$ 有
$$
P(A^c)=1-P(A),\qquad P(A\cup B)=P(A)+P(B)-P(A\cap B).
$$
若 $A_n\uparrow A$ 或 $A_n\downarrow A$，则 $P(A_n)\to P(A)$。在递减情形，$P(A_1)\le1$ 保证了[测度的连续性（Continuity of measures）](Continuity-of-measures.md)所需的有限性条件。[^3]

若非负测度 $\nu$ 满足 $\nu(\Omega)\le1$，则称 $\nu$ 为次概率测度（subprobability measure）。[^5] 若 $0<\mu(\Omega)<\infty$，则归一化（normalization）得到的测度 $P(A)=\mu(A)/\mu(\Omega)$ 是概率测度。对计数测度作此运算即得下文的均匀分布。[^6]

## 例：由一个事件生成的 σ-代数

令 $\Omega=\{1,2,3,4,5,6\}$，$A=\{1,3,5\}$。只记录骰子点数的奇偶性时，由事件 $A$ [生成的 σ-代数（Generated sigma-algebra）](Generated-sigma-algebra.md)为
$$
\sigma(A)=\{\varnothing,A,A^c,\Omega\}.
$$
指定 $P(A)=1/2$ 就唯一确定了 $\sigma(A)$ 上的概率测度。由于 $\{1\}\notin\sigma(A)$，这个测度并未指定点数为 $1$ 的概率。例如，均匀分布和在 $1,2$ 两点各赋予 $1/2$ 概率的分布在 $\sigma(A)$ 上相同，而在 $\{1\}$ 上取值分别为 $1/6$ 和 $1/2$。

## 离散分布与绝对连续分布

若 $\Omega$ 非空有限且 $\mathcal F=2^\Omega$，$P(A)=|A|/|\Omega|$ 是均匀概率，这里的 $|A|$、$|\Omega|$ 表示有限集合的[元素个数（cardinality）](Set-algebra.md)。更一般地，离散分布可写为 $P=\sum_np_n\delta_{x_n}$，$\delta_{x_n}$ 是点 $x_n$ 处的 [Dirac 测度（Dirac measure）](Dirac-measure.md)，其中 $p_n\ge0$、$\sum_np_n=1$。[^6]

以 $m$ 表示实直线上的 [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)。若 $f\ge0$ 是 Lebesgue 可测函数且 $\int_{\mathbb R}f\,dm=1$，则 $P(A)=\int_A f\,dm$ 定义[绝对连续概率分布（absolutely continuous probability distribution）](Absolute-continuity-of-measures.md)。一般地，相对于指定参考测度 $\mu$ 的概率密度（probability density）是满足 $f\ge0$、$\int f\,d\mu=1$ 的可测函数，并通过 $P(A)=\int_A f\,d\mu$ 定义概率测度。[^4] 这是[具有密度的测度（measure with density）](Weighted-measure.md)的特例。[Cantor 概率测度（Cantor probability measure）](Cantor-function.md)则没有[点原子（point atom）](Atoms.md)，却不具有 Lebesgue 密度；离散分布与有密度分布并未穷尽所有情况。

## 随机变量的分布与期望

随机变量是从概率空间到目标可测空间的[可测映射（measurable mapping）](Measurable-function.md)。其[分布（Law of a random variable）](Law-of-a-random-variable.md)为
$$
\begin{aligned}
P_X(B)&=P(X\in B)\\
&=P(\{\omega\in\Omega:X(\omega)\in B\}),
\end{aligned}
$$
其中 $B$ 是目标空间中的可测集；$P_X$ 也就是[推前测度（Pushforward measure）](Pushforward-measure.md) $X_*P$。当 $X$ 为实值或复值且积分有定义时，期望记为 $E[X]$ 或 $\mathbb E[X]$，定义为 $\int_\Omega X(\omega)\,dP(\omega)$：非负 $X$ 允许值 $+\infty$；实值 $X$ 要求正、负部积分不同时无穷，复值 $X$ 则要求绝对可积。

**注**：概率为 $1$ 的事件称为几乎必然事件，不必等于整个样本空间。例如 $X$ [均匀分布（uniform distribution）](Common-probability-distributions.md)于 $[0,1]$ 时，事件 $\{X\ne1/2\}$ 的概率为 $1$，但仍排除了一个可能取值。

## 矩、方差与尾概率

若 $X$ 非负，尾概率与期望的关系为 $\mathbb E X=\int_0^\infty P(X>t)\,dt$，两边都允许取 $+\infty$。高阶矩的公式和证明见[期望与矩（Expectation and moments）](Expectation.md)。

若 $X,Y$ 独立且平方可积，则 $\operatorname{Cov}(X,Y)=0$。逆命题一般不成立，见[方差与协方差（Variance and covariance）](Covariance.md)。关于同分布、对称分布和退化分布，见[随机变量的分布（Law of a random variable）](Law-of-a-random-variable.md)。

## 相关词条

[有限测度（Finite measure）](Finite-measure.md) · [Dirac 测度（Dirac measure）](Dirac-measure.md) · [几乎处处（Almost everywhere）](Almost-everywhere.md) · [Lebesgue 积分（Lebesgue integral）](Lebesgue-integral.md)

[概率论（Probability theory）](Probability.md) · [随机变量（Random variable）](Random-variable.md) · [随机变量的分布（Law of a random variable）](Law-of-a-random-variable.md)

[分析学](../测度论导航.md) · [概率论](../概率论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 20 页。

[^2]: 个人笔记，*Notes on Real Analysis*，第 7 页 Definition 1.16、Examples 1.18、1.20 及第 18 页式 (1.3)–(1.4)。

[^3]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§1.1 Probability Spaces，第 1–2 页，Theorem 1.1.1。分布见 §1.2。

[^4]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§1.1，第 1 页（sample space），§1.2.2，第 15 页（probability density function），式 (1.18)。

[^5]: Fredrik Dahlqvist、Alexandra Silva、Dexter Kozen，“Semantics of Probabilistic Programming: A Gentle Introduction”，载 [*Foundations of Probabilistic Programming*](https://doi.org/10.1017/9781108770750)，§1.2，第 13 页（subprobability measures）。

[^6]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.1.2，Definition 1.1.12、Example 1.1.14，第 6 页（normalised counting measure）。
