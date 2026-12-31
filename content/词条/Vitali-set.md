---
title: "Vitali 集（Vitali set）"
aliases:
  - "Vitali 集"
  - "Vitali set"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



在单位区间内，按两数之差是否为有理数划分等价类，从每类恰取一个点所得的集合称为 Vitali 集（Vitali set）。[^3] 这样的集合不能是 Lebesgue 可测集。[^1][^2]

## 构造

在 $[0,1]$ 上令 $x\sim y$ 当且仅当 $x-y\in\mathbb Q$。这是[等价关系（equivalence relation）](Equivalence-relation.md)，其等价类为 $[x]=\{y\in[0,1]:y-x\in\mathbb Q\}$。利用[选择公理（axiom of choice）](Equivalence-relation.md)，从每个等价类恰选一个代表元，得到 $V\subseteq[0,1]$。[^1]

写 $V+q=\{v+q:v\in V\}$ 表示集合的平移。不同的有理数 $q,r$ 对应不交平移 $V+q$ 与 $V+r$：若 $v+q=w+r$，则 $v-w\in\mathbb Q$，由每个等价类只选一个代表元知 $v=w$，进而 $q=r$。此外
$$
[0,1]\subseteq\bigcup_{q\in\mathbb Q\cap[-1,1]}(V+q)\subseteq[-1,2].
$$

## 不可测性

> [!proof]- 证明
> 记 $m$ 为一维 [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)。若 $V$ Lebesgue 可测，所有平移都有同一测度 $m(V)$。若 $m(V)=0$，上式中的可数并零测，与包含 $[0,1]$ 矛盾。若 $m(V)>0$，这些平移两两不交，可数可加性使它们的并具有无限测度，与包含于 $[-1,2]$ 矛盾。因此 $V$ 不可测。

## 模一平移的证明

Folland 在 $[0,1)$ 上作同一选择，记所得集合为 $N$。对 $r\in\mathbb Q\cap[0,1)$，令[^2]
$$
N_r=\big((N\cap[0,1-r))+r\big)\ \cup\ \big((N\cap[1-r,1))+r-1\big).
$$

> [!proof]- 证明
> 任取 $x\in[0,1)$，它所在的等价类有唯一代表 $y\in N$。若 $x\ge y$ 则取 $r=x-y$，否则取 $r=x-y+1$，都有 $x\in N_r$。若 $x$ 也属于 $N_s$，相应的两个代表元之差为有理数，只能是同一点。于是 $r-s$ 是整数，故 $r=s$。
>
> 若 $N$ 可测，式中第一部分位于 $[r,1)$，第二部分位于 $[0,r)$，由平移不变性和可加性可得 $m(N_r)=m(N)$。这些集合给出 $[0,1)$ 的可数不交分割，故 $1=\sum_{r\in\mathbb Q\cap[0,1)}m(N)$，但右端只能为 $0$ 或 $+\infty$。

## 外测度与可测性

由第一个覆盖式及[外测度（Outer measure）](Outer-measure.md)的可数次可加性，$0<m^*(V)\le1$。事实上若 $m^*(V)=0$，则它的可数多个平移也都具有外测度零，无法覆盖 $[0,1]$。每个 Lebesgue 可测的 $A\subseteq V$ 却必须满足 $m(A)=0$，因为相同范围内的平移 $A+q$ 两两不交，且都在 $[-1,2]$ 中。故 $V$ 不满足[Carathéodory 可测性（Carathéodory measurability）](Caratheodory-measurability.md)的条件。

同一论证说明，不存在定义于[幂集（power set）](Set-algebra.md) $2^{\mathbb R}$、平移不变、可数可加且把区间长度保持为 $b-a$ 的测度。它不否定所有幂集上的测度：例如 Dirac 测度和计数测度仍可定义在 $2^{\mathbb R}$ 上，只是不同时具有这些长度要求。

## 相关词条

[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md) · [外测度（Outer measure）](Outer-measure.md) · [Carathéodory 可测性（Carathéodory measurability）](Caratheodory-measurability.md) · [Dirac 测度（Dirac measure）](Dirac-measure.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§4.4，第 35–36 页，Theorem 4.16 的证明，实轴上的有理数平移。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§1.1，第 19–20 页，单位区间上的模一平移构造。

[^3]: Cornell University，[Math 209A Lecture Notes，第 13 页](https://pi.math.cornell.edu/~erin/analysis/Math%20209A%20--%20Lecture%20Notes%20%28Erin%29.pdf#page=13)，Vitali set 与模一平移。
