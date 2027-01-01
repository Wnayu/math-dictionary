---
title: "Fubini 定理（Fubini theorem）"
aliases:
  - "Fubini 定理"
  - "Fubini theorem"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



Fubini 定理（Fubini theorem）说明，在两个 $\sigma$-有限测度空间的乘积上，绝对可积函数的积分等于任一积分次序的累次积分（iterated integral）。[^3][^4]

## 定理

设测度空间 $(X,\mathcal A,\mu)$、$(Y,\mathcal B,\nu)$ 均[σ-有限（sigma-finite）](Sigma-finite-measure.md)，$f:X\times Y\to\mathbb C$ 对[乘积 σ-代数（product sigma-algebra）](Product-sigma-algebra.md)可测，并满足
$$
\int_{X\times Y}|f|\,d(\mu\otimes\nu)<\infty.
$$
这里 $\mu\otimes\nu$ 为[乘积测度（Product measure）](Product-measure.md)，函数截面记为 $f_x(y)=f(x,y)$、$f^y(x)=f(x,y)$（见[集合与函数的截面（Sections of sets and functions）](Section-of-a-set.md)），$L^1(\nu)$、$L^1(\mu)$ 表示相应测度下的[可积函数空间（Lp space）](Lp-space.md)。则对 $\mu$-几乎所有 $x$，$f_x\in L^1(\nu)$；对 $\nu$-几乎所有 $y$，$f^y\in L^1(\mu)$。在内积分不存在的例外零集上赋值零后，内积分是可积函数，且
$$
\int f\,d(\mu\otimes\nu)
=\int_X\int_Yf(x,y)\,d\nu(y)d\mu(x)
=\int_Y\int_Xf(x,y)\,d\mu(x)d\nu(y).
$$
这里的等式均是有限复数的等式。[^1][^2]

> [!proof]- 对绝对值及实部、虚部应用 Tonelli 定理
> 由[Tonelli 定理（Tonelli theorem）](Tonelli-theorem.md)及假设，$\int_X\int_Y|f(x,y)|\,d\nu(y)d\mu(x)<\infty$。因此 $\int_Y|f_x|\,d\nu<\infty$ 对 $\mu$-几乎所有 $x$ 成立。交换坐标同理。
>
> 将 $f$ 写成实部与虚部，再各自分为正部、负部。这四个非负函数都不超过 $|f|$，分别应用 Tonelli 定理再取线性组合即可。由 $\left|\int f_x\,d\nu\right|\le\int |f_x|\,d\nu$ 得外层被积函数可积。

## 例：三角形区域上的累次积分

令 $D=\{(x,y):0\le y\le x\le1\}$，取二维 Lebesgue 测度。固定 $x=t$ 得竖直截面 $0\le y\le t$，固定 $y=t$ 得水平截面 $t\le x\le 1$。当被积函数为 $1$ 时，内积分是截面的长度，故
$$
\int_D 1\,dx\,dy=\int_0^1t\,dt=\int_0^1(1-t)\,dt=\tfrac12.
$$

在同一区域上改取 $f(x,y)=x-y$，仍有 $0\le f\le1$。此时
$$
\begin{aligned}
\int_0^1\left(\int_0^x(x-y)\,dy\right)dx&=\int_0^1\frac{x^2}{2}\,dx=\tfrac16,\\
\int_0^1\left(\int_y^1(x-y)\,dx\right)dy&=\int_0^1\frac{(1-y)^2}{2}\,dy=\tfrac16.
\end{aligned}
$$

## 反例：两个累次积分均有限却不相等

在正整数集 $\{1,2,\ldots\}$ 的平方上取计数测度。按 Folland 习题 48，令[^3]
$$
a_{ij}=1_{\{i=j\}}-1_{\{i=j+1\}}.
$$
固定 $i$ 对 $j$ 求和，第一行之和为 $1$，其余各行之和为零。固定 $j$ 对 $i$ 求和，每列之和均为零。于是
$$
\sum_{i=1}^\infty\sum_{j=1}^\infty a_{ij}=1,\qquad
\sum_{j=1}^\infty\sum_{i=1}^\infty a_{ij}=0.
$$
每列有两个绝对值为 $1$ 的项，因而 $\sum_{i,j}|a_{ij}|=\infty$。

Bass 例 11.4 用实区间上的函数给出同一现象。[^1] 对 $j\ge1$，选非负连续函数 $g_j$，其支集包含在 $(1/(j+1),1/j)$ 内，且 $\int_0^1g_j=1$。例如可取在区间内一个小闭区间的两个端点取零、在中点取正值、在两半区间上分别线性且向外延拓为零的函数，按面积归一化。在 $[0,1]^2$ 上令
$$
f(x,y)=\sum_{j=1}^\infty (g_j(x)-g_{j+1}(x))g_j(y).
$$

> [!proof]- 两种次序的计算
> 各支集两两不交。对固定的 $x$，最多有两项非零，故关于 $y$ 的积分是 $\sum_j(g_j(x)-g_{j+1}(x))=g_1(x)$。再积分得 $1$。对固定的 $y$，最多有一项非零，而 $\int_0^1(g_j-g_{j+1})=0$。先对 $x$ 后对 $y$ 积分就得到零。
>
> 由于不同项关于 $y$ 的支集互不相交，取绝对值后可以逐项积分。每项绝对值积分为 $\int|g_j-g_{j+1}|\int g_j=2$，故 $\int|f|=\infty$。

**注**：可以先证明任一种次序的绝对值累次积分有限，再用 Tonelli 定理确认绝对可积性。

**注**：若 $f$ 只对[乘积测度的完备化（completion of the product measure）](Completed-product-measure.md)可测，且两个因子完备，则截面的可测性也只保证几乎处处成立。

## 相关词条

[可积函数（Integrable function）](Integrable-function.md) · [乘积测度（Product measure）](Product-measure.md) · [集合截面（section of a set）](Section-of-a-set.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 93–97 页，Theorem 11.3(b)、式 (11.4)、Examples 11.4、11.6 及 Exercise 11.1。

[^2]: 个人笔记，*Notes on Real Analysis*，第 17 页，Theorem 1.34(2)–(3)。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§2.5，第 67 页，Theorem 2.37(b)（Fubini），第 68 页，Theorem 2.39 及第 69 页，Exercise 48。

[^4]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，第 12–13 页，Theorem 1.1.23 的 Fubini 部分。
