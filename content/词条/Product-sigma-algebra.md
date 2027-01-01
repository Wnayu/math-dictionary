---
title: "乘积 σ-代数（Product sigma-algebra）"
aliases:
  - "乘积 σ-代数"
  - "Product sigma-algebra"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



乘积 $\sigma$-代数（product $\sigma$-algebra）是使每个坐标投影都可测的最小 $\sigma$-代数。对两个空间，它也可以由所有可测矩形生成。[^3][^4]

## 定义

给定两个[可测空间（Measurable space）](Measurable-space.md) $(X,\mathcal A)$、$(Y,\mathcal B)$。它们的乘积 $\sigma$-代数定义为
$$
\mathcal A\otimes\mathcal B
=\sigma\{A\times B:A\in\mathcal A,\ B\in\mathcal B\}.
$$
其中 $A\times B=\{(x,y):x\in A,\ y\in B\}$ 称为可测矩形（measurable rectangle），$\sigma\{\cdots\}$ 表示由该集合族[生成的 σ-代数（generated σ-algebra）](Generated-sigma-algebra.md)。[^1][^3]

令 $p_X(x,y)=x$、$p_Y(x,y)=y$ 为坐标投影（coordinate projections）。由于 $p_X^{-1}(A)=A\times Y$、$p_Y^{-1}(B)=X\times B$，且
$$
A\times B=p_X^{-1}(A)\cap p_Y^{-1}(B),
$$
故由两个坐标投影的可测性确定的最小 $\sigma$-代数正是 $\mathcal A\otimes\mathcal B$。

一般地，给定可测空间族 $\{(X_i,\mathcal A_i)\}_{i\in I}$，令 $p_i((x_j)_{j\in I})=x_i$。定义[^2][^3][^4]
$$
\bigotimes_{i\in I}\mathcal A_i
=\sigma\{p_i^{-1}(A): i\in I,\ A\in\mathcal A_i\}.
$$
形如 $\bigcap_{j=1}^m p_{i_j}^{-1}(A_j)$ 的集合只限制有限个坐标，其中 $A_j\in\mathcal A_{i_j}$。这类柱集（cylinder sets）生成乘积 $\sigma$-代数。[^5][^6]

## 例：实平面中的对角线

在实平面中，$\{(x,y):x<y\}=\bigcup_{q\in\mathbb Q}(-\infty,q)\times(q,\infty)$，是可测矩形的可数并。交换两坐标可得 $\{(x,y):y<x\}$ 也可测。取两者并集的补集就得到对角线 $\{(x,y):x=y\}$。对角线可测，却不能写成一个矩形。

## 乘积空间中取值的可测映射

设 $(Z,\mathcal C)$ 为可测空间，$f:Z\to\prod_i X_i$。映射 $f$ 对乘积 $\sigma$-代数可测，当且仅当对每个 $i$，坐标函数 $p_i\circ f$ 都可测。

> [!proof]- 证明
> 若 $f$ 可测，由复合可测性可得各坐标可测。反过来，$f^{-1}(p_i^{-1}(A))=(p_i\circ f)^{-1}(A)\in\mathcal C$。由于满足 $f^{-1}(B)\in\mathcal C$ 的所有 $B$ 构成一个 $\sigma$-代数，且包含全部生成集，故 $f$ 可测。

## 与 Borel σ-代数的关系

以 $\mathcal B(X)$ 表示 $X$ 的 [Borel σ-代数（Borel sigma-algebra）](Borel-sigma-algebra.md)。若 $X,Y$ 都是[第二可数拓扑空间（second-countable topological spaces）](Topological-space.md)，即各有一个可数拓扑基，并给 $X\times Y$ 配备[乘积拓扑（product topology）](Topological-space.md)，则
$$
\mathcal B(X\times Y)=\mathcal B(X)\otimes\mathcal B(Y).
$$
这一等式也适用于至多可数个第二可数空间的乘积。特别地，$\mathcal B(\mathbb R^n)=\mathcal B(\mathbb R)^{\otimes n}$。Folland 命题 1.5 讨论有限个可分度量空间。这里使用 Tao 习题 1.1.4 的表述。[^2][^3][^4]

> [!proof]- 用可数拓扑基证明
> 统一证明至多可数个第二可数空间 $X_i$ 的情形。记 $Z=\prod_iX_i$，坐标投影为 $p_i$，乘积 σ-代数为 $\mathcal P=\sigma\{p_i^{-1}(B):B\in\mathcal B(X_i)\}$。
> 投影 $p_i$ 对乘积拓扑连续，因此 Borel 可测，故每个生成集 $p_i^{-1}(B)$ 都属于 $\mathcal B(Z)$，得到 $\mathcal P\subseteq\mathcal B(Z)$。
>
> 反向，对每个 $i$ 取一个可数拓扑基 $\mathcal U_i$，令
> $$
> \mathcal S=\bigcup_i\{p_i^{-1}(U):U\in\mathcal U_i\}.
> $$
> 指标集及每个 $\mathcal U_i$ 都至多可数，故 $\mathcal S$ 至多可数。对 $X_i$ 中任意开集 $O$，将它写成基元素之并，便有 $p_i^{-1}(O)=\bigcup_{U\subseteq O,\ U\in\mathcal U_i}p_i^{-1}(U)$。所以 $\mathcal S$ 生成的拓扑使全部投影连续；它的成员本身又是乘积拓扑开集，由乘积拓扑的最小性，两者相同。
> 因此 $\mathcal S$ 的所有有限交（包括空交 $Z$）组成 $Z$ 的拓扑基 $\mathcal V$。可数集合的有限元组只有可数多个，故 $\mathcal V$ 仍至多可数；每个成员也在 $\mathcal P$ 中。任意开集是 $\mathcal V$ 的一个至多可数子族之并，故属于 $\mathcal P$，于是 $\mathcal B(Z)\subseteq\mathcal P$。

**注**：若 $I$ 不可数，在 $Z=\{0,1\}^I$ 中取各因子的离散拓扑。乘积 $\sigma$-代数中的每个集合 $E$ 都只由至多可数个坐标决定。这意味着存在可数集或有限集 $J\subset I$，使任意在 $J$ 上相同的两点要么都在 $E$ 中，要么都不在。事实上，全体具有这一性质的集合对补集封闭，对可数并也封闭，因为可以合并各自的坐标集。它们还包含全部柱集。常零点组成的单点集是闭集，但改变任意 $J$ 之外的一个坐标就能改变是否属于该集，故它不在乘积 $\sigma$-代数中。

**注**：以 $\mathcal L=\mathcal L^1$、$\mathcal L^n$ 表示一维、$n$ 维 [Lebesgue 可测集组成的 σ-代数（Lebesgue sigma-algebra）](Lebesgue-measure.md)。它们与一维 $\sigma$-代数的关系如下。$\mathcal L^n$ 是一维 Lebesgue 乘积测度的完备化 σ-代数，而对 $n\ge2$ 并不等于未经完备化的 $\mathcal L^{\otimes n}$。具体例子见[乘积测度的完备化（completion of the product measure）](Completed-product-measure.md)。

## 相关词条

[生成σ-代数（Generated sigma-algebra）](Generated-sigma-algebra.md) · [乘积测度（Product measure）](Product-measure.md) · [集合截面（section of a set）](Section-of-a-set.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§11.1，第 90 页，measurable rectangle。

[^2]: 个人笔记，*Notes on Real Analysis*，第 3 页，Example 1.10、Exercise 1.11。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§1.2，第 22–23 页，Propositions 1.3–1.5 与 Corollary 1.6，另见 §2.5，第 64 页。

[^4]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.1.1，第 5 页，Example 1.1.11、Exercise 1.1.4。

[^5]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 2 页，one-dimensional cylinder sets。

[^6]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 28 页，Wiener 测度下有限多个坐标的 cylinder set。
