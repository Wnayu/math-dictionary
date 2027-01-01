---
title: "紧性（Tightness）"
aliases: ["紧性", "Tightness"]
type: concept
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



概率测度族的紧性（tightness）要求对每个 $\varepsilon>0$，能选出同一个紧集，使族中每个测度在该集外的概率都小于 $\varepsilon$。[^1][^2]

## 定义

设 $S$ 为[度量空间（Metric space）](Metric-space.md)，$\mathcal P$ 为其 Borel 概率测度族。若对任意 $\varepsilon>0$，存在[紧集（Compact set）](Topological-space.md) $K\subseteq S$，使
$$
\sup_{\mu\in\mathcal P}\mu(S\setminus K)<\varepsilon,
$$
则称 $\mathcal P$ 紧。称随机变量族紧，是指其分布族紧。对于实值变量序列，这等价于
$$
\lim_{M\to\infty}\sup_nP(|X_n|>M)=0.
$$
这是因为 $\mathbb R$ 中的紧集都有界，且每个闭区间 $[-M,M]$ 都紧。对实直线上的序列，若只对充分大的 $n$ 有上述估计，扩大 $M$ 即可同时控制有限多个首项。[^1]

## 例：紧性与一阶绝对矩

令 $\mu_n=(1-1/n)\delta_0+n^{-1}\delta_{n^2}$。对 $R\ge1$，只有 $n>\sqrt R$ 时紧区间 $[-R,R]$ 外才有质量，且至多为 $1/\sqrt R$，故这一族紧。它的一阶绝对矩却为 $n$，故紧性不能推出一阶绝对矩一致有界。

## 由矩的一致有界性推出紧性

若 $p>0$ 且 $\sup_n\mathbb E|X_n|^p=C<\infty$，则 $P(|X_n|>M)\le C/M^p$，从而紧。更一般地，若非负可测函数 $g$ 满足 $g(x)\to\infty$ 当 $|x|\to\infty$，且 $\sup_n\mathbb Eg(X_n)<\infty$，同样可用 [Markov 不等式（Markov inequality）](Markov-inequality.md)证明。 具体地，对充分大的 $M$，$P(|X_n|>M)\le\sup_j\mathbb E g(X_j)/\inf_{|x|>M}g(x)$。[^1]

## 与弱收敛的关系

$X_n\Rightarrow X$ 的实值序列必紧。先选 $[-M,M]$ 使极限分布的至少 $1-\varepsilon/2$ 的质量落在其中，并避开端点原子；[Portmanteau 定理（Portmanteau theorem）](Portmanteau-theorem.md)控制充分大的 $n$，再扩大区间以容纳有限个首项。逆向只保证可抽取收敛子列，见[Prohorov 定理（Prohorov theorem）](Prohorov-theorem.md)。

例如，对任何给定的 $M$，当 $n>M$ 时 $\delta_n([-M,M])=0$，故 $(\delta_n)$ 不紧。另一方面，$(\delta_{(-1)^n})$ 紧，却有两个不同的子列极限 $\delta_1$ 和 $\delta_{-1}$。

**注**：Kallenberg 在一般度量空间上用 $\sup_{K\text{ 紧}}\liminf_nP(X_n\in K)=1$ 定义序列的紧性。在完备可分度量空间上它与这里的一致条件等价。[^3]

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，Theorems 3.2.12–3.2.14，第 121–123 页，实直线上的紧性与矩条件。

[^2]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§1.5.2，第 56 页，Proposition 1.17 之前的定义（tightness）。

[^3]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 257 页，式 (2) 和 Theorem 14.3 后关于下极限与下确界的说明。
