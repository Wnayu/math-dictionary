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



乘积 σ-代数描述多个可测坐标能够共同识别的集合，是定义[联合分布（joint distribution）](Random-vector.md)与多重积分的基础。它由矩形生成，而不是只由矩形组成。[^3]

## 定义

对可测空间 $(X,\mathcal A)$、$(Y,\mathcal B)$，定义
$$
\mathcal A\otimes\mathcal B
=\sigma\{A\times B:A\in\mathcal A,\ B\in\mathcal B\}.
$$
这里 $A\times B=\{(x,y):x\in A,y\in B\}$ 是矩形，$\sigma\{\cdots\}$ 表示由所列集合[生成的 σ-代数（Generated sigma-algebra）](Generated-sigma-algebra.md)；$\otimes$ 在此作用于两个集合族。它也等于使坐标投影 $p_X(x,y)=x$、$p_Y(x,y)=y$ 可测的最小 σ-代数。一般族 $\{(X_i,\mathcal A_i)\}_{i\in I}$ 的乘积 σ-代数由坐标投影 $p_i((x_j)_{j\in I})=x_i$ 的原像生成；柱集（cylinder set）指形如 $\bigcap_{j=1}^m p_{i_j}^{-1}(A_j)$ 的集合，其中 $m<\infty$、$A_j\in\mathcal A_{i_j}$，故只限制有限个坐标；这些柱集生成乘积 $\sigma$-代数。[^1][^2]

## 对角线的可测性

在 $\mathbb R^2$ 中，每个集合 $\{x<q<y\}$ 都是 Borel 矩形。对 $q\in\mathbb Q$ 取并得到 $\{x<y\}$。再交换两坐标并取补集，得到对角线 $\{x=y\}$。有理数的稠密性使我们只需可数次取并。

## 映射的判别

映射 $f:Z\to X\times Y$ 对乘积 σ-代数可测，当且仅当两个坐标函数都可测。因为矩形的原像是两个坐标原像的交；再使用[生成族判据（generating-class criterion for measurability）](Measurable-function.md)即可。

## 与 Borel σ-代数的关系

以 $\mathcal B(X)$ 表示 $X$ 的 [Borel σ-代数（Borel sigma-algebra）](Borel-sigma-algebra.md)。若 $X,Y$ 都是[第二可数拓扑空间（second-countable topological spaces）](Topological-space.md)，即各有一个可数拓扑基，并给 $X\times Y$ 配备[乘积拓扑（product topology）](Topological-space.md)，则
$$
\mathcal B(X\times Y)=\mathcal B(X)\otimes\mathcal B(Y).
$$
同样适用于至多可数个第二可数空间的乘积。特别地，$\mathcal B(\mathbb R^n)=\mathcal B(\mathbb R)^{\otimes n}$，上标 $\otimes n$ 表示 $n$ 个因子的迭代乘积。[^2]

> [!proof]- 可数基的作用
> 统一证明至多可数个第二可数空间 $X_i$ 的情形。记 $Z=\prod_iX_i$，坐标投影为 $p_i$，乘积 σ-代数为 $\mathcal P=\sigma\{p_i^{-1}(B):B\in\mathcal B(X_i)\}$。
> 投影 $p_i$ 对乘积拓扑连续，因此 Borel 可测，故每个生成集 $p_i^{-1}(B)$ 都属于 $\mathcal B(Z)$，得到 $\mathcal P\subseteq\mathcal B(Z)$。
>
> 反向，对每个 $i$ 取一个可数拓扑基 $\mathcal U_i$，令
> $$
> \mathcal S=\bigcup_i\{p_i^{-1}(U):U\in\mathcal U_i\}.
> $$
> 指标集及每个 $\mathcal U_i$ 都至多可数，故 $\mathcal S$ 至多可数。对 $X_i$ 中任意开集 $O$，将它写成基元素之并，便有 $p_i^{-1}(O)=\bigcup_{U\subseteq O,\ U\in\mathcal U_i}p_i^{-1}(U)$。所以 $\mathcal S$ 生成的拓扑使全部投影连续；它的成员本身又是乘积拓扑开集，由乘积拓扑的最小性，两者相同。
> 因此 $\mathcal S$ 的所有有限交（包括空交 $Z$）组成 $Z$ 的拓扑基 $\mathcal V$。可数集合的有限元组只有可数多个，故 $\mathcal V$ 仍至多可数；每个成员也在 $\mathcal P$ 中。任意开集是 $\mathcal V$ 的一个至多可数子族之并，故属于 $\mathcal P$，于是 $\mathcal B(Z)\subseteq\mathcal P$。
> 去掉可数性后，开集可能需要不可数并，最后一步便不能由 σ-代数的封闭性推出。

**注**：以 $\mathcal L=\mathcal L^1$、$\mathcal L^n$ 表示一维、$n$ 维 [Lebesgue 可测集组成的 σ-代数（Lebesgue sigma-algebra）](Lebesgue-measure.md)。它们满足不同的关系：$\mathcal L^n$ 是一维 Lebesgue 乘积测度的完备化 σ-代数，而对 $n\ge2$ 并不等于未经完备化的 $\mathcal L^{\otimes n}$。具体例子见[完备化乘积测度（Completed product measure）](Completed-product-measure.md)。

## 相关词条

[生成σ-代数（Generated sigma-algebra）](Generated-sigma-algebra.md) · [乘积测度（Product measure）](Product-measure.md) · [集合截面（section of a set）](Section-of-a-set.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第90页。

[^2]: 个人笔记，*Notes on Real Analysis*，Example 1.10；Exercise 1.11。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Pure and Applied Mathematics，Wiley，1999。§1.2，Propositions 1.3–1.5，第 23 页。
