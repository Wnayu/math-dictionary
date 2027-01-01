---
title: "Tonelli 定理（Tonelli theorem）"
aliases:
  - "Tonelli 定理"
  - "Tonelli theorem"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



Tonelli 定理（Tonelli theorem）把非负可测函数对乘积测度的积分写成两种次序的累次积分（iterated integrals）。等式允许各积分同为 $+\infty$。[^3][^4]

## 定理

设 $(X,\mathcal A,\mu)$ 和 $(Y,\mathcal B,\nu)$ 是两个 $\sigma$-有限测度空间。设 $f:X\times Y\to[0,\infty]$ 对[乘积 σ-代数（Product sigma-algebra）](Product-sigma-algebra.md) $\mathcal A\otimes\mathcal B$ 可测。则[截面（sections）](Section-of-a-set.md) $f_x$ 和 $f^y$ 分别对每个 $x$、$y$ 可测。映射 $x\mapsto\int_Y f_x\,d\nu$ 和 $y\mapsto\int_X f^y\,d\mu$ 也可测，且
$$
\int_{X\times Y}f\,d(\mu\otimes\nu)
=\int_X\left(\int_Yf(x,y)\,d\nu(y)\right)d\mu(x)
=\int_Y\left(\int_Xf(x,y)\,d\mu(x)\right)d\nu(y).
$$
三者允许同为 $+\infty$。[^1][^2]

> [!proof]- 从指示函数证明一般情形
> 当 $f=\mathbf1_E$ 时，两个内积分分别为 $\nu(E_x)$、$\mu(E^y)$，结论就是[乘积测度（Product measure）](Product-measure.md)的截面积分公式。取有限非负线性组合即得非负简单函数的结论。
>
> 取非负[简单函数（Simple function）](Simple-function.md)列 $s_n\uparrow f$。由[单调收敛定理（Monotone convergence theorem）](Monotone-convergence-theorem.md)，对每个 $x$ 有 $\int_Y(s_n)_x\,d\nu\uparrow\int_Y f_x\,d\nu$，故右侧关于 $x$ 可测。再对关于 $x$ 的积分及乘积空间上的积分使用单调收敛，得到第一个等式。交换 $X,Y$ 同理。

## 例：对数函数的幂级数逐项积分

在 $0<x<1$ 上有 $-\log(1-x)=\sum_{k=1}^{\infty}x^k/k$。每项非负，取 $Y=\{1,2,\ldots\}$ 并配备计数测度，得
$$
\int_0^1-\log(1-x)\,dx=\sum_{k=1}^\infty\int_0^1\frac{x^k}k\,dx=\sum_{k=1}^\infty\frac1{k(k+1)}=1.
$$
最后一步用 $1/(k(k+1))=1/k-1/(k+1)$。等式右边有限，所以积分也有限。

## 非负函数级数与绝对可积性的检验

一般地，对非负可测函数列 $(g_k)$，取 $f(x,k)=g_k(x)$，得 $\int_X\sum_k g_k\,d\mu=\sum_k\int_X g_k\,d\mu$。当 $X$ 未必 $\sigma$-有限时，这个级数等式仍由单调收敛定理直接推出。

若 $f$ 是实值或复值的乘积可测函数，对 $|f|$ 用 Tonelli 定理。如果任一顺序的累次积分 $\int\!\int |f|$ 有限，就有 $\int_{X\times Y}|f|\,d(\mu\otimes\nu)<\infty$，因而可以对 $f$ 使用[Fubini 定理（Fubini theorem）](Fubini-theorem.md)。[^1]

## 反例：一个因子测度不具备 σ-有限性

在 $[0,1]^2$ 的 Borel $\sigma$-代数上，第一坐标取 [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md) $m$，第二坐标取不可数集合上的[计数测度（Counting measure）](Counting-measure.md) $\#$。对角线 $D=\{(x,y)\in[0,1]^2:x=y\}$ 为 Borel 集，以 $1_D$ 表示其[指示函数（indicator function）](Measurable-function.md)，但
$$
\int_0^1\left(\int1_D(x,y)\,d\#(y)\right)dm(x)=1,
$$
$$
\int\left(\int_0^11_D(x,y)\,dm(x)\right)d\#(y)=0.
$$
固定 $x$ 后，单点 $\{x\}$ 的计数测度为 $1$。固定 $y$ 后，单点 $\{y\}$ 的 Lebesgue 测度为零。这里 $\#$ 不是 $\sigma$-有限测度。[^1]

Folland 习题 46 还问按矩形前测度构造的乘积测度给对角线多大的测度。这个特定构造给出 $(m\times\#)(D)=\infty$，与两个累次积分都不相等。[^3]

> [!proof]- 用覆盖计算对角线的外测度
> 若有可测矩形 $A_j\times B_j$ 的可数族覆盖 $D$，且 $\sum_jm(A_j)\#(B_j)<\infty$，则每个 $j$ 都满足 $m(A_j)=0$ 或 $B_j$ 有限。无论何种情形均有 $m(A_j\cap B_j)=0$。但覆盖对角线要求 $[0,1]=\bigcup_j(A_j\cap B_j)$，矛盾。因此按矩形覆盖定义的[外测度（Outer measure）](Outer-measure.md)为无穷大。按有限个不交矩形的并取覆盖得到同样的下界。

**注**：在这里如果只规定矩形上的取值，乘积测度未必唯一。参见[乘积测度（Product measure）](Product-measure.md)中交换两因子后的反例。

## 相关词条

[乘积测度（Product measure）](Product-measure.md) · [单调收敛定理（Monotone convergence theorem）](Monotone-convergence-theorem.md) · [层蛋糕公式（Layer-cake formula）](Layer-cake-formula.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 93–95 页，Theorem 11.3(a)、式 (11.4) 及第 98 页，Exercise 11.10。

[^2]: 个人笔记，*Notes on Real Analysis*，第 17 页，Theorem 1.34(1)。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§2.5，第 67 页，Theorem 2.37(a)（Tonelli），第 68–69 页，Exercise 46。

[^4]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，第 12–13 页，Theorem 1.1.23（Fubini-Tonelli theorem）的非负函数部分。
