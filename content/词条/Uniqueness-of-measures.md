---
title: "测度唯一性（Uniqueness of measures）"
aliases:
  - "测度唯一性"
  - "Uniqueness of measures"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若两个测度在一个 $\pi$-系上相等，在什么条件下它们在所生成的 $\sigma$-代数上也相等？Durrett 的定理 A.1.5 以该 $\pi$-系中一列递增到全集的有限测度集合为条件。[^1] 对代数上的前测度，见[Carathéodory 扩张定理（Carathéodory extension theorem）](Caratheodory-extension-theorem.md)。[^3]

## 有限测度在生成 π-系上的唯一性

设 $\mathcal P$ 是 $X$ 上的 $\pi$-系（对任意两成员的交封闭，见 [π–λ 定理（Pi-lambda theorem）](Pi-lambda-theorem.md)），$\mathcal A=\sigma(\mathcal P)$ 是它[生成的 σ-代数（Generated sigma-algebra）](Generated-sigma-algebra.md)。若有限测度 $\mu,\nu$ 满足 $\mu(X)=\nu(X)$ 且 $\mu(P)=\nu(P)$ 对所有 $P\in\mathcal P$ 成立，则 $\mu=\nu$。若 $X\in\mathcal P$，总质量相等已包含在生成族上的一致性中。[^1]

> [!proof]- 证明
> 令 $\mathcal D=\{A\in\mathcal A:\mu(A)=\nu(A)\}$。它包含 $X$；由于总质量有限且相等，取补集保持一致性。不交并由可数可加性保持一致性，所以 $\mathcal D$ 是 $\lambda$-系。它包含 $\mathcal P$，由 [π–λ 定理（Pi-lambda theorem）](Pi-lambda-theorem.md)得到 $\mathcal A\subseteq\mathcal D$。

## 由生成 π-系中的集合可数覆盖全集的情形

仍设 $\mathcal A=\sigma(\mathcal P)$，并假设存在 $P_n\in\mathcal P$，使 $X=\bigcup_nP_n$ 且 $\mu(P_n)=\nu(P_n)<\infty$。如果两测度在 $\mathcal P$ 上一致，则它们在 $\mathcal A$ 上一致。 这里允许 $P_n$ 不递增，下证这一推广。

> [!proof]- 证明
> 固定 $n$，使用[限制测度（Restricted measure）](Restricted-measure.md) $\mu_n=\mu|_{P_n}$、$\nu_n=\nu|_{P_n}$，即 $\mu_n(A)=\mu(A\cap P_n)$、$\nu_n(A)=\nu(A\cap P_n)$。它们是有限测度，且在 $\mathcal P$ 上一致，因为 $\mathcal P$ 对交封闭。有限版本给出它们处处相同。将覆盖不交化为 $D_n=P_n\setminus\bigcup_{j<n}P_j$，则对任意 $A\in\mathcal A$，两测度在 $A\cap D_n$ 上一致。逐项求和即得 $\mu(A)=\nu(A)$。

**注**：这里的覆盖可以含可数多个集合，有限性指每个 $P_n$ 的测度有限。条件加在生成族上，单凭两个测度各自 $\sigma$-有限不能推出结论。

## 反例：两个测度分别 σ-有限仍不充分

在 $\mathbb Q$ 上，计数测度和两倍计数测度自身都 $\sigma$-有限，也在全部有理端点半开区间上相同，却在单点上不同。每个非空的生成区间都有无限测度。具体构造见[Carathéodory 扩张定理（Carathéodory extension theorem）](Caratheodory-extension-theorem.md)。[^3]

## 区间测度与分布函数

实直线上的两个[局部有限 Borel 测度（locally finite Borel measures）](Regularity-of-measures.md)，如果对每个有界半开区间 $(a,b]$ 取值相同，则它们相同。这些区间连同空集构成生成 Borel 集的 $\pi$-系，且 $(-n,n]\uparrow\mathbb R$。Bass 的习题 3.9 对有界开区间作同样的假设。[^2]尤其 $\mu((a,b])=b-a$ 唯一确定 Borel 长度测度。对于概率测度，[累积分布函数（cumulative distribution function）](Law-of-a-random-variable.md) $F(x)=\mu(( -\infty,x])$ 唯一决定该测度，因为左半直线构成生成 Borel 集的 $\pi$-系，且两者总质量均为 $1$。

## 生成族与总质量

取 $X=\{1,2\}$ 和 $\mathcal P=\{\{1\}\}$，则 $\sigma(\mathcal P)=2^X$。有限测度 $\delta_1$ 和 $\delta_1+\delta_2$ 在 $\mathcal P$ 上都取值 $1$，但它们赋予 $\{2\}$ 的值分别为 $0$ 和 $1$。

## 相关词条

[π–λ 定理（Pi-lambda theorem）](Pi-lambda-theorem.md) · [σ-有限测度（Sigma-finite measure）](Sigma-finite-measure.md) · [Carathéodory 扩张定理（Carathéodory extension theorem）](Caratheodory-extension-theorem.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，附录 A.1，第 456–458 页，Theorems A.1.4–A.1.5（π–λ theorem，递增覆盖情形的唯一性）。

[^2]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 21 页，Exercise 3.9（有界开区间），第 37–38 页，Theorem 4.17(4)。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§1.4，第 31–32 页，Theorem 1.14 和 Exercise 23。
