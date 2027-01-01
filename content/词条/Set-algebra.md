---
title: "集合代数（Algebra of sets）"
aliases:
  - "集合代数"
  - "Algebra of sets"
  - "集合环"
  - "半环"
  - "单射"
  - "Injection"
  - "满射"
  - "Surjection"
  - "双射"
  - "Bijection"
  - "等势"
  - "基数"
  - "Cardinality"
  - "至多可数"
  - "不可数"
  - "Uncountable"
  - "连续统势"
  - "余有限"
  - "Cofinite"
  - "余可数"
  - "Cocountable"
  - "集合划分"
  - "Partition"
  - "不交化"
  - "Disjointification"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



集合代数（algebra of sets）是包含全集且对补集和有限并封闭的集合族。半开区间的有限并提供了实直线上构造[Lebesgue–Stieltjes 测度（Lebesgue–Stieltjes measure）](Lebesgue-Stieltjes-measure.md)的一个例子，须同时允许无界的端部区间。[^2]

## 定义

这里 $2^X=\mathcal P(X)=\{E:E\subseteq X\}$ 是 $X$ 的幂集（power set），即所有子集组成的集合。补集总是相对于当前全集 $X$ 而言：$A^c=X\setminus A$；差集 $A\setminus B=\{x\in A:x\notin B\}$，对称差（symmetric difference）$A\triangle B=(A\setminus B)\cup(B\setminus A)$。记号 $A\sqcup B$ 表示 $A\cap B=\varnothing$ 时的并，$\bigsqcup_j E_j$ 表示所列集合两两不交时的并；普通 $\bigcup_jE_j$ 不附带不交要求。对有限集合 $E$，$|E|$ 表示元素个数，与实数或复数的绝对值记号按对象区分。[^2]

对映射 $T:A\to B$，单射（injective）指 $T(x)=T(y)$ 必有 $x=y$；满射（surjective）指每个 $b\in B$ 都有 $a\in A$ 使 $T(a)=b$；同时单射且满射称为双射（bijective）。

两个集合 $A,B$ 等势（equipotent），指存在从 $A$ 到 $B$ 的双射，即一一对应；集合的基数（cardinality）记录这一等势类型。有限集的基数是其元素个数，无限集的基数不是这里的实数绝对值。

集合至多可数（at most countable），指存在到 $\mathbb N$ 的单射，等价于它有限或可与 $\mathbb N$ 一一对应；后一种无限情形称为可数无限（countably infinite），其基数记为 $\aleph_0$。本文不另加“无限”时，“可数”通常包含有限情形。非至多可数的集合称为不可数（uncountable）；连续统势（cardinality of the continuum）指与 $\mathbb R$ 等势，其基数记为 $\mathfrak c$。若 $X\setminus A$ 有限，称 $A$ 在 $X$ 中余有限（cofinite）；若 $X\setminus A$ 至多可数，称 $A$ 余可数（cocountable）。[^2]

集合 $E$ 的分割或划分（partition）是两两不交、并为 $E$ 的非空子集族；若各部分均可测，称可测分割。

对任意可数覆盖 $E=\bigcup_n E_n$，令 $D_1=E_1$、$D_n=E_n\setminus\bigcup_{j<n}E_j$，则 $E=\bigsqcup_nD_n$；删去空项后就是分割。这一操作称为不交化（disjointification）。[^3][^6] 集合的分割与 [Riemann 积分中的区间分割（partition of an interval）](Riemann-Lebesgue-comparison.md)应按对象区分。

De Morgan 公式（De Morgan's laws）是 $(\bigcup_i A_i)^c=\bigcap_i A_i^c$ 与 $(\bigcap_i A_i)^c=\bigcup_i A_i^c$，对任意指标集成立。集合族对某运算封闭（closed under an operation），指其成员作该运算后的结果仍属于这个集合族。[^2]

$\mathcal A_0\subseteq2^X$ 称为代数，若 $X\in\mathcal A_0$，且对补集与有限并封闭。于是空集、有限交与差集也在 $\mathcal A_0$ 中。若进一步对可数并封闭，就是[σ-代数（Sigma-algebra）](Sigma-algebra.md)。[^1][^2]

## 对可数不交并封闭的集合代数

设 $\mathcal A$ 为代数，且对可数不交并封闭。对任意序列 $(E_n)\subseteq\mathcal A$，有 $F_n=E_n\setminus\bigcup_{j<n}E_j\in\mathcal A$，因为这里只用有限次集合运算。又 $\bigcup_n E_n=\bigsqcup_n F_n$，故任意可数并都在 $\mathcal A$ 中。[^2]

## 与 σ-代数的关系

$\mathbb N$ 上所有有限集和余有限集组成一个代数。它不对可数并封闭，因为 $\bigcup_{n\ge1}\{2n\}$ 和它的补集都是无限集。

## 例：区间的有限并

允许 $(a,b]$、$(-\infty,b]$、$(a,\infty)$、$\mathbb R$ 和 $\varnothing$，其中 $a,b$ 有限。把出现的有限端点从小到大排列，得到 $\mathbb R$ 的有限划分。原来的每个区间都是若干分块的并，有限并和补集也如此。因此这族区间的所有有限并组成代数。若只允许有界的 $(a,b]$ 及空集，则有限并只能给出有界集，得到的集合环不含 $\mathbb R$。[^2]

## 环与半环

集合环（ring）是对有限并和差集封闭的非空集合族，不必包含 $X$。半环（semiring）是对两两交封闭的非空集合族 $\mathcal I$，并要求任意 $A,B\in\mathcal I$ 的差 $A\setminus B$ 能写成有限个两两不交的成员的并。这里把空集列为半环的成员。半环生成的环恰由其成员的有限不交并组成。[^2][^4][^5]

> [!proof]- 证明：半环生成的环
> 记 $\mathcal R$ 为 $\mathcal I$ 中集合的有限不交并所成的族。任取
> $$
> E=\bigsqcup_{i=1}^m A_i,\qquad F=\bigsqcup_{j=1}^n B_j,\qquad A_i,B_j\in\mathcal I.
> $$
> 先从每个 $A_i$ 中减去 $B_1$。由半环的定义，每个差集都是有限个成员的不交并。不同 $i$ 所得的集合仍然两两不交，因为它们分别包含在不交的 $A_i$ 中。依次减去 $B_2,\ldots,B_n$，得到 $E\setminus F\in\mathcal R$。
>
> 由 $E\cup F=(E\setminus F)\sqcup F$ 知 $\mathcal R$ 对有限并封闭，所以它是包含 $\mathcal I$ 的环。任何包含 $\mathcal I$ 的环都对有限并封闭，从而包含 $\mathcal R$。因此 $\mathcal R$ 是包含 $\mathcal I$ 的最小的环。

例如 $\mathbb R^d$ 上由 $\prod_{i=1}^d(a_i,b_i]$ 和空集组成的集合族是半环。两矩形的交仍在其中。对差集，按各坐标的端点将第一个矩形切成有限个小矩形，删除落在第二个矩形内的部分即可。

**注**：Folland 称包含空集、对两两交封闭且每个成员的补集均为有限个成员的不交并的集合族为初等集合族（elementary family）。其成员的有限不交并构成代数。只含有界半开区间与空集的半环就不满足这个补集条件。[^2]

## 前测度与可数可加性

**注**：在代数上定义[前测度（Premeasure）](Premeasure.md)时，有限可加性并不足够；还要检查并仍属于该代数的不交集合列的可数可加性。准确条件及由有限集和余有限集组成的代数上的反例集中在前测度词条。

## 相关词条

[前测度（Premeasure）](Premeasure.md) · [单调类定理（Monotone class theorem）](Monotone-class-theorem.md) · [生成的 σ-代数（Generated sigma-algebra）](Generated-sigma-algebra.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§2.1，第 11 页，Definition 2.1。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§§0.1、0.3，第 1–9 页，集合运算、映射与基数。§1.2，第 21、23–24 页，algebra of sets、Proposition 1.7 及 Exercise 1。§1.5，第 32–33 页，半开区间的有限并。

[^3]: University of Florida，MAA5229，*Notes on Measure Theory and the Lebesgue Integral*，Spring 2019，第 5 页，Proposition 2.3（Disjointification）。

[^4]: University of Memphis，Math 7351，§3，Constructing Measures，Spring 2005，semiring 的条件 S1、S2 和其后的引理。

[^5]: Kansas State University，[§4，The concept of measure](https://www.math.ksu.edu/about/personal/nagy/real-an/3-04-measure.pdf#page=2)，PDF 第 2–4 页。讲义用递增的有限集合列定义半环，取相邻两项的差即可得到所需的有限不交分解。本条只用有限不交分解证明关于生成环的结论。

[^6]: University of Illinois Urbana-Champaign，[Math 561: Theory of Probability](https://psdey.web.illinois.edu/MATH562FA21/math561sp21.pdf#page=3)，2021 年春，第 1 周第 3 页，disjointification。
