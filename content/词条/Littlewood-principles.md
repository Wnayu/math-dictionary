---
title: "Littlewood 三原则（Littlewood’s three principles）"
aliases:
  - "Littlewood 三原则"
  - "Littlewood’s three principles"
  - "Littlewood 第一原则"
  - "Littlewood 第二原则"
  - "Littlewood 第三原则"
type: concept
tags: [measure-theory]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Littlewood 三原则把近似问题分别落实到集合、函数和函数列上。三种近似所控制的量各不相同。[^1]

## 集合的近似

设 $\mu$ 是[集合代数（Algebra of sets）](Set-algebra.md) $\mathcal A$ 上的[前测度（Premeasure）](Premeasure.md)通过外测度构造得到的扩张。若 $E\in\sigma(\mathcal A)$ 且 $\mu(E)<\infty$，则对每个 $\varepsilon>0$ 存在 $F\in\mathcal A$ 使
$$
\mu(E\triangle F)<\varepsilon.
$$
这里的对称差为
$$
E\triangle F=(E\setminus F)\cup(F\setminus E).
$$

> [!proof]- 证明
> 按外测度的定义，取 $A_n\in\mathcal A$ 覆盖 $E$，且 $\sum_n\mu(A_n)<\mu(E)+\varepsilon/2$。令 $U=\bigcup_n A_n$，则 $\mu(U\setminus E)<\varepsilon/2$。
>
> 级数收敛，故可取 $N$ 使 $\sum_{n>N}\mu(A_n)<\varepsilon/2$。令 $F=\bigcup_{n=1}^N A_n\in\mathcal A$。由 $F\setminus E\subseteq U\setminus E$ 及 $E\setminus F\subseteq\bigcup_{n>N} A_n$ 得结论。

**注**：Exercise 1.1.8 后半句提出在 $\sigma$-有限空间删去 $\mu(E)<\infty$。按上述全空间误差理解，这一步一般不成立。在 $\mathbb N$ 上取[计数测度（Counting measure）](Counting-measure.md)和由有限集及余有限集构成的代数。它生成幂集，空间也[σ-有限（Sigma-finite）](Sigma-finite-measure.md)。取 $E$ 为偶数集。若 $F$ 有限，$E\setminus F$ 无限。若 $F$ 余有限，$F\setminus E$ 无限。两种情形均有 $\mu(E\triangle F)=\infty$。

## 函数的近似

对任意复值[可积函数（Integrable function）](Integrable-function.md) $f$ 及 $\varepsilon>0$，存在可积[简单函数（Simple function）](Simple-function.md) $s$ 满足
$$
\int |f-s|\,d\mu<\varepsilon.
$$
这里控制的是 $L^1$ 距离。具体构造见[Lp 中的稠密逼近（Density in Lp）](Lp-density.md)。

## 函数列的近似

若 $A$ 可测且 $\mu(A)<\infty$，可测函数列 $f_n$ 在 $A$ 上几乎处处收敛于 $f$，则对每个 $\varepsilon>0$ 可取可测的 $B\subseteq A$ 使 $\mu(B)<\varepsilon$，并且 $f_n$ 在 $A\setminus B$ 上一致收敛于 $f$。这是[Egorov 定理（Egorov’s theorem）](Egorov-theorem.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.1，第 8–12 页，Exercise 1.1.8、Theorems 1.1.20–1.1.21。以下分别选用原文中的一种精确表述，第一条的证明和反例为本条补充。
