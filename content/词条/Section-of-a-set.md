---
title: "集合与函数的截面（Sections of sets and functions）"
aliases:
  - "集合与函数的截面"
  - "Sections of sets and functions"
  - "截面可测性"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



在乘积空间 $X\times Y$ 上固定一个坐标，就得到集合或函数关于该坐标的截面（section）。Folland 命题 2.34 说明，对乘积 $\sigma$-代数可测的集合和函数，其每一个截面都可测。[^3]

## 定义

给定两个[可测空间（Measurable space）](Measurable-space.md) $(X,\mathcal A)$、$(Y,\mathcal B)$。对 $E\subseteq X\times Y$ 及 $x\in X$、$y\in Y$，分别定义 $x$-截面（$x$-section）和 $y$-截面（$y$-section）
$$
E_x=\{y\in Y:(x,y)\in E\},\qquad
E^y=\{x\in X:(x,y)\in E\}.
$$
若 $f:X\times Y\to\mathbb C$，相应截面为 $f_x:Y\to\mathbb C$、$f^y:X\to\mathbb C$，即 $f_x(y)=f(x,y)=f^y(x)$。特别地，$(\mathbf1_E)_x=\mathbf1_{E_x}$。[^1][^3]

## 例：两个独立随机变量之和的分布函数

设 $U,V$ 是独立实随机变量，分布分别为 $\mu,\nu$。记 $G(t)=\nu((-\infty,t])$。对 $a\in\mathbb R$ 取 $E=\{(x,y):x+y\le a\}$，则 $E_x=(-\infty,a-x]$。由[独立性（Independence）](Independence.md)及[乘积测度（Product measure）](Product-measure.md)的截面积分公式，
$$
P(U+V\le a)=(\mu\otimes\nu)(E)
=\int_{\mathbb R}\nu(E_x)\,d\mu(x)
=\int_{\mathbb R}G(a-x)\,d\mu(x).
$$
这给出[测度的卷积（Convolution of measures）](Convolution-of-measures.md)的分布函数。

## 可测集与可测函数的截面

以 $\mathcal A\otimes\mathcal B$ 表示[乘积 σ-代数（Product sigma-algebra）](Product-sigma-algebra.md)。若 $E\in\mathcal A\otimes\mathcal B$，则每个 $E_x\in\mathcal B$、每个 $E^y\in\mathcal A$。若 $f$ 对乘积 σ-代数可测，则所有截面函数都可测。这里不需要先指定测度。[^1][^2][^3][^4]

> [!proof]- 证明
> 固定 $x\in X$，令 $\mathcal C_x=\{E\subseteq X\times Y:E_x\in\mathcal B\}$。首先 $(X\times Y)_x=Y\in\mathcal B$。对任意集合及集合列，截面运算满足
> $$
> (E^c)_x=Y\setminus E_x,\qquad
> \Bigl(\bigcup_nE_n\Bigr)_x=\bigcup_n(E_n)_x.
> $$
> 因此 $\mathcal C_x$ 是 σ-代数。对可测矩形，
> $$
> (A\times B)_x=\begin{cases}B,&x\in A,\\\varnothing,&x\notin A,\end{cases}
> $$
> 均属于 $\mathcal B$。于是 $\mathcal C_x$ 包含矩形生成的 $\mathcal A\otimes\mathcal B$。由于 $x$ 是任意的，这证明每个 $E_x$ 可测；交换两个坐标得到每个 $E^y$ 可测。[^2]
> 对任意 Borel 集 $B\subseteq\mathbb C$，有 $f_x^{-1}(B)=(f^{-1}(B))_x$，故 $f_x$ 可测。对实值函数，只须检验 $\{y:f_x(y)>a\}=(\{f>a\})_x$。另一坐标同理。

## 例：三角形区域的面积

若 $E=\{(x,y)\in(0,1)^2:y<x\}$，则对 $0<x<1$ 有 $E_x=(0,x)$。若 $m$ 是一维 Lebesgue 测度，则 $m(E_x)=x$，所以 $(m\otimes m)(E)=\int_0^1x\,dx=1/2$。

## 各截面可测与联合可测

若 $f$ 作为 $(X\times Y,\mathcal A\otimes\mathcal B)$ 上的函数可测，则称 $f$ 联合可测（jointly measurable）。[^1] 仅知道全部 $f_x$ 和 $f^y$ 都可测，不能推出这一点。

Folland 习题 47 给出了如下反例。[^3] 设 $X$ 为全体可数序数组成的集合，取通常的线性序 $<$。这里只用到 $X$ 不可数且对每个 $x$ 有 $\{y:y<x\}$ 至多可数。令 $\mathcal A$ 由所有可数集及其补集组成，令 $\mu$ 在可数集上取 $0$，在补集可数的集合上取 $1$。这是一个概率测度，因为两两不交的可测集列中至多一个集合的补集可数，而可数个可数集的并仍可数。令
$$
E=\{(x,y)\in X\times X:y<x\}.
$$
则每个 $E_x$ 可数，每个 $E^y$ 的补集可数。于是所有截面都可测，但
$$
\int_X\mu(E_x)\,d\mu(x)=0,\qquad
\int_X\mu(E^y)\,d\mu(y)=1.
$$
若 $E$ 属于 $\mathcal A\otimes\mathcal A$，对 $\mathbf1_E$ 应用[Tonelli 定理（Tonelli theorem）](Tonelli-theorem.md)就会得到两者相等。故 $\mathbf1_E$ 不联合可测。

**注**：在两个完备的 $\sigma$-有限测度空间上，若只知 $E$ 对[乘积测度的完备化（completion of the product measure）](Completed-product-measure.md)可测，结论为几乎所有的截面可测。在个别坐标处，截面可以不可测。[^4]

## 相关词条

[乘积σ-代数（Product sigma-algebra）](Product-sigma-algebra.md) · [Tonelli定理（Tonelli theorem）](Tonelli-theorem.md) · [Fubini定理（Fubini theorem）](Fubini-theorem.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 90–91 页，Lemma 11.1。jointly measurable 见第 95 页。类似反例见第 96 页，Example 11.5。

[^2]: 个人笔记，*Notes on Real Analysis*，第 6 页，Exercise 1.15。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§2.5，第 65 页，Proposition 2.34，第 69 页，Exercise 47。

[^4]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，第 5 页，Exercise 1.1.5 及第 12–13 页，Theorem 1.1.23。
