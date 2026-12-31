---
title: "零一律（Zero-one laws）"
aliases: ["零一律", "Zero-one laws", "尾σ代数", "Tail sigma-algebra", "Hewitt–Savage零一律"]
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Kolmogorov 零一律适用于独立随机变量序列的尾事件。Hewitt–Savage 零一律则说明，对于独立同分布序列，每个在有限置换下不变的事件，其概率为 $0$ 或 $1$。[^1]

## Kolmogorov 零一律

设 $X_1,X_2,\ldots$ 相互独立。尾 $\sigma$-代数（tail sigma-algebra）定义为
$$
\mathcal T=\bigcap_{n\ge1}\sigma(X_n,X_{n+1},\ldots).
$$
每个 $A\in\mathcal T$ 都满足 $P(A)\in\{0,1\}$。记号 $\sigma(X_n,X_{n+1},\ldots)$ 表示使这些变量可测的最小[生成 $\sigma$-代数（Generated sigma-algebra）](Generated-sigma-algebra.md)。

> [!proof]- 证明
> 对每个 $m$，$A$ 属于 $\sigma(X_{m+1},X_{m+2},\ldots)$，故与 $\sigma(X_1,\ldots,X_m)$ 独立。所有有限坐标事件组成生成整个 $\sigma(X_1,X_2,\ldots)$ 的 $\pi$-系统；由 $\pi$–$\lambda$ 定理，把这种独立性扩展到整个 $\sigma$-代数。由于 $A$ 本身也属于这个 $\sigma$-代数，$A$ 与自身独立，于是 $P(A)=P(A)^2$。

> [!proof]- 另一证明：Lévy 零一律
> 记 $\mathcal F_m=\sigma(X_1,\ldots,X_m)$、$\mathcal F_\infty=\sigma(X_1,X_2,\ldots)$。对尾事件 $A$，独立性给出
> $$E[1_A\mid\mathcal F_m]=P(A),\qquad m\ge1.$$
> 另一方面，$1_A$ 有界可积且 $\mathcal F_\infty$-可测。由 Lévy 零一律（Lévy’s zero-one law，见[鞅收敛定理（Martingale convergence theorem）](Martingale-convergence-theorem.md)），[^2]
> $$E[1_A\mid\mathcal F_m]\longrightarrow E[1_A\mid\mathcal F_\infty]=1_A\quad\text{几乎必然}.$$
> 因而常数 $P(A)$ 几乎必然等于只取 $0,1$ 的变量 $1_A$，只能是 $0$ 或 $1$。[^2]

## 例：随机级数的收敛事件

对独立的实值 $X_n$，级数 $\sum_n X_n$ 收敛与否只取决于任意远的尾部，因此有概率零或一。指定它的和恰等于 $0$ 却会受首项影响。若 $X_1$ 是参数为 $1/2$ 的 Bernoulli 变量，其余各项恒为零，则级数一定收敛而和为零的概率为 $1/2$。

## Hewitt–Savage 零一律

若 $X_n$ 独立同分布，则任何在有限坐标置换下不变的可测事件，其概率为 $0$ 或 $1$。准确地说，在序列的乘积空间上，有限置换 $\pi$ 只移动有限多个正整数；若 $A$ 对每个这样的置换满足 $\pi^{-1}A=A$，则结论成立。这类事件构成可交换 $\sigma$-代数（exchangeable $\sigma$-field）。

> [!proof]- 证明
> 取仅依赖前 $n$ 个坐标的事件 $A_n$，使 $P(A_n\triangle A)\to0$。其存在性来自有限坐标柱集生成整个乘积 $\sigma$-代数以及测度近似。把前 $n$ 个坐标与随后 $n$ 个坐标互换，得到 $A'_n$。同分布及 $A$ 的置换不变性给出 $P(A'_n\triangle A)=P(A_n\triangle A)\to0$。而 $A_n,A'_n$ 独立，故
> $$
> P(A_n\cap A'_n)=P(A_n)P(A'_n)\to P(A)^2.
> $$
> 同时 $(A_n\cap A'_n)\triangle A\subseteq(A_n\triangle A)\cup(A'_n\triangle A)$，左侧概率趋零，因此 $P(A)=P(A)^2$。

## 尾事件与置换不变事件

令 $S_n=\sum_{k=1}^nX_k$。级数收敛事件对每个 $m$ 都可以写成 $\{\sum_{n>m}X_n\text{ 收敛}\}$，故是尾事件。事件 $\{S_n>0\text{ 无穷多次}\}$ 在有限置换下不变，因为有限置换只改变有限多个部分和。在实序列空间中它却不是尾事件。例如，$(1,0,0,\ldots)$ 属于此事件，而 $(0,0,0,\ldots)$ 不属于，两条序列从第二项起完全相同。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§2.5，第 81–83 页，Theorem 2.5.3（Kolmogorov’s 0-1 law）、Theorem 2.5.4（Hewitt-Savage 0-1 law）及 exchangeable σ-field 的定义。

[^2]: 个人笔记，*Lecture Notes on Stochastic Processes*，Theorem 2.64（Lévy’s 0-1 Law）与 Remark 2.65，第 44–45 页。
