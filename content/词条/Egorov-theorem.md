---
title: "Egorov 定理（Egorov’s theorem）"
aliases:
  - "Egorov 定理"
  - "Egorov’s theorem"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



Egorov 定理（Egorov’s theorem）断言，在有限测度空间上，[几乎处处收敛（Almost everywhere convergence）](Almost-everywhere-convergence.md)蕴含[几乎一致收敛（Almost uniform convergence）](Almost-uniform-convergence.md)。Tao 用 Egorov，Folland 用 Egoroff。[^3][^4]

## 定理

在测度空间 $(X,\mathcal A,\mu)$ 上，设 $\mu(X)<\infty$，$f_n,f$ 为有限实值或复值可测函数，$f_n\to f$ 几乎处处。对每个 $\eta>0$，存在可测集 $E$，使 $\mu(E)<\eta$，且 $f_n\to f$ 在 $X\setminus E$ 上[一致收敛（Uniform convergence）](Metric-space.md)。[^1][^2][^3][^4]

> [!proof]- 证明
> 记 $E^c=X\setminus E$。对 $k,N\ge1$ 令
> $$
> A_{k,N}=\bigcup_{n\ge N}\{|f_n-f|>1/k\}.
> $$
> 固定 $k$ 后，$A_{k,N}$ 随 $N$ 递减，其交集包含在不收敛点组成的零集中。由[测度的从上连续性（continuity from above）](Continuity-of-measures.md)，可取 $N_k$ 使 $\mu(A_{k,N_k})<\eta2^{-k}$。令 $E=\bigcup_kA_{k,N_k}$，则 $\mu(E)<\eta$。在 $E^c$ 上，对每个 $k$ 与所有 $n\ge N_k$，同时有 $|f_n-f|\le1/k$，这正是一致收敛。

## 依测度收敛而不几乎一致收敛的例子

在 $[0,1)$ 上配备 Lebesgue 测度。取[打字机序列（typewriter sequence）](Convergence-in-measure.md)，即对 $m=0,1,\ldots$ 令
$$
f_{2^m+j}=\mathbf1_{[j2^{-m},(j+1)2^{-m})},\qquad 0\le j<2^m.
$$
每个函数取值为 $1$ 的区间长度是 $2^{-m}$，所以这列函数依测度趋于零。每个点在每一层都恰好有一次函数值为 $1$，因而即使删去测度小于 $1$ 的集合，余集上也没有一个点使函数值趋于零。

## 例：幂函数列

以下实数区间均配备 [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md) $m$。对 $f_n(x)=x^n$ 于 $[0,1]$，有 $f_n\to0$ 几乎处处。给定 $0<\eta<1$，删去 $E=(1-\eta/2,1]$，则 $m(E)=\eta/2<\eta$，且
$$
\sup_{x\in E^c}|f_n(x)|=(1-\eta/2)^n\longrightarrow0.
$$
故 $x^n$ 几乎一致趋于零。但对所有 $n$ 有 $\sup_{0\le x<1}x^n=1$，所以在 $[0,1)$ 上不一致趋于零。

**注**：定理只要求 $E$ 可测，证明中构造的 $E$ 不必是区间。

## 无限测度空间上的反例与可积控制条件

在 $\mathbb R$ 上，$f_n=\mathbf1_{[n,\infty)}$ 逐点趋于零。若删去的可测集 $E$ 具有有限的 Lebesgue 测度，则 $[n,\infty)\setminus E$ 总是非空的，故
$$
\sup_{x\in E^c}|f_n(x)|=1
$$
对所有 $n$ 成立。这给出无限测度空间上的反例。若只关心某个有限测度子集 $A$ 内的收敛，可将定理用于 $A$ 及其限制测度。这也是 Tao 定理 1.1.21 采用的表述。[^4]

Folland 习题 40 给出另一种充分条件。保留几乎处处收敛的假设，若存在 $g\in L^1(\mu)$，对所有 $n$ 有 $|f_n|\le g$ 几乎处处，则即使 $\mu(X)=\infty$ 也有几乎一致收敛。[^3]

> [!proof]- 证明
> 在一个共同零集之外有 $|f|\le g$，因而 $|f_n-f|\le 2g$。对固定 $k$，上面的集合 $A_{k,1}$ 满足
> $$
> \mu(A_{k,1})\le\mu\{g>1/(2k)\}\le 2k\int_X g\,d\mu<\infty.
> $$
> 因此仍可对递减列 $A_{k,N}$ 应用测度的从上连续性，其余步骤与有限测度情形相同。

**注**：[Lusin 定理（Lusin’s theorem）](Lusin-theorem.md)讨论单个可测函数限制在适当子集上的连续性。Egorov 定理讨论的是函数列在适当子集上的一致收敛。

## 相关词条

[测度连续性（Continuity of measures）](Continuity-of-measures.md) · [几乎处处收敛（Almost everywhere convergence）](Almost-everywhere-convergence.md) · [Lusin 定理（Lusin’s theorem）](Lusin-theorem.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§10.1，第 86 页，Theorem 10.8。

[^2]: 个人笔记，*Notes on Real Analysis*，§1.3，第 16–17 页，Theorem 1.31(5)。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§2.4，第 62–63 页，Theorem 2.33（Egoroff’s Theorem）及 Exercises 39–40。

[^4]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.1，第 11–12 页，Theorem 1.1.21（Convergence theorems）中的 Egorov’s theorem。
