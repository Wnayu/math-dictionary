---
title: "π–λ 定理（Pi-lambda theorem）"
aliases:
  - "π–λ 定理"
  - "Pi-lambda theorem"
  - "Dynkin system"
  - "π-系"
  - "λ-系"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Dynkin 的 $\pi$–$\lambda$ 定理（$\pi$–$\lambda$ theorem）说明，若一个 $\lambda$-系包含一个 $\pi$-系，它也包含后者生成的整个 $\sigma$-代数。[^1]

## 定义

以下集合族均由固定全集 $X$ 的子集组成；补集、差集与不交并记号见[集合代数（Algebra of sets）](Set-algebra.md)，$\sigma(\mathcal P)$ 表示由 $\mathcal P$ [生成的 σ-代数（Generated sigma-algebra）](Generated-sigma-algebra.md)。

$\pi$-系（$\pi$-system）是对两两交封闭的集合族 $\mathcal P$，即 $A,B\in\mathcal P$ 蕴含 $A\cap B\in\mathcal P$。按 Durrett 的定义，$\lambda$-系（$\lambda$-system，亦称 Dynkin system）是满足以下三条的集合族 $\mathcal D$。[^1][^3]

1. $X\in\mathcal D$。
2. 若 $A,B\in\mathcal D$ 且 $A\subseteq B$，则 $B\setminus A\in\mathcal D$。
3. 若 $A_n\in\mathcal D$ 且 $A_n\uparrow A$，则 $A\in\mathcal D$。

等价地，可以要求 $\mathcal D$ 包含 $X$，且对补集与可数不交并封闭。[^2][^4]

> [!proof]- 两种定义的等价性
> 在上面三条下，用第 2 条取 $B=X$ 即得补集封闭。若 $A\cap B=\varnothing$，则 $A\subseteq B^c$，从而 $A\cup B=(B^c\setminus A)^c$ 也在 $\mathcal D$ 中。先取有限不交并，再用第 3 条取递增极限即可。
>
> 反过来，若 $A\subseteq B$，则 $B\setminus A=(B^c\sqcup A)^c$。对递增序列 $A_n$ 令 $A_0=\varnothing$，则 $\bigcup_n A_n=\bigsqcup_{n\ge1}(A_n\setminus A_{n-1})$，得到第 3 条。

## π–λ 定理

若 $\mathcal P$ 是 $\pi$-系且 $\mathcal P\subseteq\mathcal D$，其中 $\mathcal D$ 是 $\lambda$-系，则
$$
\sigma(\mathcal P)\subseteq\mathcal D.
$$
特别地，包含 $\mathcal P$ 的最小 $\lambda$-系等于 $\sigma(\mathcal P)$。

> [!proof]- 证明
> 记包含 $\mathcal P$ 的最小 $\lambda$-系为 $\lambda(\mathcal P)=\mathcal D_0$。先固定 $A\in\mathcal P$，令
> $$
> \mathcal D_A=\{B\in\mathcal D_0:A\cap B\in\mathcal D_0\}.
> $$
> 因为 $A\in\mathcal D_0$，$\mathcal D_A$ 包含 $X$。对补集使用 $A\cap B^c=A\setminus(A\cap B)$；对不交并使用交对并的分配律，可见 $\mathcal D_A$ 是 $\lambda$-系。它包含 $\mathcal P$，故等于 $\mathcal D_0$。
> 再固定 $B\in\mathcal D_0$，对 $A$ 使用同一个论证；上一段保证此时仍包含 $\mathcal P$。于是 $\mathcal D_0$ 对有限交封闭，进而对有限并、差集封闭。
> 任意可数并可先写成不交并 $\bigcup_n A_n=\bigsqcup_n(A_n\setminus\bigcup_{j<n}A_j)$，故 $\mathcal D_0$ 是 $\sigma$-代数。由最小性，它等于 $\sigma(\mathcal P)$。

## 例：半直线上的分布函数

设 $\mu,\nu$ 是实直线上的 Borel 概率测度。若两者的分布函数对每个 $t$ 满足 $\mu((-\infty,t])=\nu((-\infty,t])$，则使两者取值相同的集合全体包含全空间，对补集及两两不交的可数并封闭。半直线族对交封闭并生成实直线的[Borel σ-代数（Borel sigma-algebra）](Borel-sigma-algebra.md)。代入定理就得到两个分布相等。两边总质量相等是取补时用到的条件。

## 测度的唯一性

若两有限测度总质量相同，并在生成 $\sigma$-代数的 $\pi$-系上一致，则两测度处处一致。完整论证与 $\sigma$-有限推广见[测度唯一性（Uniqueness of measures）](Uniqueness-of-measures.md)。

**注**：一个常用的 $\sigma$-有限版本要求有 $P_n\in\mathcal P$ 满足 $X=\bigcup_nP_n$ 且 $\mu(P_n)=\nu(P_n)<\infty$。只知道两个测度各自 $\sigma$-有限，未必能在生成族内找到这样的共同覆盖。

## 相关词条

[σ-代数（Sigma-algebra）](Sigma-algebra.md) · [单调类定理（Monotone class theorem）](Monotone-class-theorem.md) · [测度唯一性（Uniqueness of measures）](Uniqueness-of-measures.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，附录 A.1，第 456–457 页，Theorem A.1.4（π–λ Theorem）和定理前的三条定义。

[^2]: Duke University，STA 205，Fall 2009，集合讲义第 6 页，Definitions 0.0.6–0.0.7 与 Theorem 0.0.2（Dynkin）。

[^3]: A. W. van der Vaart，*Asymptotic Statistics*，Cambridge Series in Statistical and Probabilistic Mathematics 3，Cambridge University Press，1998，§10.4，第 151 页，术语 Dynkin system 的使用。

[^4]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），第 74 页，习题 5（π- and λ-systems）的定义及第 (a) 问。
