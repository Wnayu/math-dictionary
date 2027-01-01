---
title: "单调函数的几乎处处可微性（Almost-everywhere differentiability of monotone functions）"
aliases:
  - "单调函数的几乎处处可微性"
  - "Almost-everywhere differentiability of monotone functions"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



单调实函数几乎处处可微。对单调不减函数，将它改为右连续版本后，相应的 Lebesgue–Stieltjes 测度的绝对连续部分的密度，几乎处处就是原函数的导数。[^1][^2]

## 定理

设 $F:\mathbb R\to\mathbb R$ [单调不减（nondecreasing）](Lebesgue-Stieltjes-measure.md)，记 $F(x+)=\lim_{t\downarrow x}F(t)$、$F(x-)=\lim_{t\uparrow x}F(t)$ 为右、左极限。在极限存在且有限时记
$$
F'(x)=\lim_{h\to0}\frac{F(x+h)-F(x)}{h}.
$$
以下几乎处处均关于[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)而言。[^1]

1. $F$ 的左右极限处处存在，不连续点至多可数。
2. $F$ 几乎处处可微，且 $F'\ge0$ 几乎处处。
3. 若 $G(x)=F(x+)$，则 $G$ 也几乎处处可微，并有 $G'=F'$ 几乎处处。

对单调不增函数可将上述结论用于 $-F$，得到导数几乎处处非正。对区间上的单调实函数，可先限制到内部的紧区间并向两侧作常值延拓，再用可数个这样的紧区间覆盖内点。[^2]

> [!proof]- 不连续点的可数性
> 由单调性，左右极限分别是 $\sup_{t<x}F(t)$ 和 $\inf_{t>x}F(t)$，且 $F(x-)\le F(x)\le F(x+)$。在任一不连续点 $x$，开区间 $(F(x-),F(x+))$ 非空。不同不连续点对应的开区间互不相交，每个区间中取一个有理数即可证明可数性。对 $-N<x<N$，这些开区间长度之和至多为 $F(N)-F(-N)$。[^1]

## 例：带一个跳跃点的单调函数

在 $[0,1]$ 上设 $F(x)=x+2\mathbf1_{[1/2,1]}(x)$。在 $(0,1)$ 中除跳跃点外都有 $F'=1$，故 $\int_0^1 F'(x)\,dx=1$，而 $F(1)-F(0)=3$。差额 $2$ 正是相应的 Lebesgue–Stieltjes 测度在 $\{1/2\}$ 上的质量。

## 右连续函数与 Lebesgue–Stieltjes 测度

令 $G(x)=F(x+)$。则 $G$ 单调不减且右连续，给出[局部有限（locally finite）](Regularity-of-measures.md)的[Lebesgue–Stieltjes 测度（Lebesgue–Stieltjes measure）](Lebesgue-Stieltjes-measure.md)
$$
\mu_G((a,b])=G(b)-G(a).
$$
作[Lebesgue 分解（Lebesgue decomposition）](Lebesgue-decomposition-theorem.md) $d\mu_G=g\,dm+d\rho$，其中 $\rho\perp m$ 且 $g\ge0$。由[测度微分（Differentiation of measures）](Differentiation-of-measures.md)可得 $G'=g$ 几乎处处。[^1][^2]

> [!proof]- 右连续版本的导数
> 设 $I_h=(x,x+h]$ 当 $h>0$，$I_h=(x+h,x]$ 当 $h<0$。则
> $$
> \frac{G(x+h)-G(x)}{h}
> =\frac{\mu_G(I_h)}{|h|}.
> $$
> 每个 $I_h$ 都包含在开球 $B(x,2|h|)$ 内，且 $m(I_h)=m(B(x,2|h|))/4$。左右两族区间都满足规则收缩条件。因此对几乎每个 $x$，两个单侧差商都趋于 $g(x)$。

## 原函数与右连续版本

虽然 $F=G$ 几乎处处，仍须证明 $F'=G'$ 几乎处处。下面给出两个证明。

> [!proof]- Folland 的证明：用跳跃量构造测度
> 令 $H=G-F\ge0$，将 $H$ 非零的点列为 $x_j$，并取 $\lambda=\sum_j H(x_j)\delta_{x_j}$。由 $H(x_j)\le F(x_j+)-F(x_j-)$ 和前述区间长度之和的估计，$\lambda$ 在紧集上有限，且集中在可数集上，故 $\lambda\perp m$。[^1]
>
> 对 $H(x)=0$ 的点及 $h\ne0$，
> $$
> \left|\frac{H(x+h)-H(x)}{h}\right|
> \le4\,\frac{\lambda(B(x,2|h|))}{m(B(x,2|h|))}.
> $$
> 由测度微分定理，右端几乎处处趋于零。因此 $H'=0$ 几乎处处，故 $F'=G'$ 几乎处处。

> [!proof]- Bass 的证明：用单调性比较差商
> 取 $F(x)=G(x)$ 且 $G'(x)=L$ 存在的点 $x$。只要 $s<t$，就有 $G(s)\le F(t)\le G(t)$。给定 $0<\varepsilon<1$，对 $h>0$ 有[^2]
> $$
> G(x+(1-\varepsilon)h)\le F(x+h)\le G(x+h).
> $$
> 减去 $F(x)=G(x)$ 后除以 $h$，右差商的下极限和上极限均在 $[(1-\varepsilon)L,L]$ 内。对 $h<0$，由
> $$
> G(x+(1+\varepsilon)h)\le F(x+h)\le G(x+h)
> $$
> 并注意除以负数会反转不等号，左差商的下极限和上极限均在 $[L,(1+\varepsilon)L]$ 内。令 $\varepsilon\downarrow0$ 即得结论。

**注**：在一般函数中，几乎处处相等不能保证可微性从一个代表传给另一个。例如有理数集的指示函数几乎处处等于零，但处处不连续。

## 导数积分与函数增量

对有限区间 $[a,b]$ 上的单调不减实函数，
$$
\int_a^bF'(x)\,dx\leq F(b)-F(a).
$$
特别地，$F'\in L^1([a,b])$，其中可微性例外集上的值可取零。[^1][^2]

> [!proof]- 证明
> 先将 $F$ 向 $[a,b]$ 之外作常值延拓。由 $F'=G'=g$ 几乎处处和 $\mu_G=g\,m+\rho$，有
> $$
> \int_a^b F'(x)\,dx
> \le\mu_G((a,b))=G(b-)-G(a)
> =F(b-)-F(a+)\le F(b)-F(a).
> $$
> 在这里对开区间取测度，可以避免将端点跳跃错误地计入导数积分。

例如 [Cantor 函数（Cantor function）](Cantor-function.md)连续且单调不减，满足 $F'=0$ 几乎处处，而 $F(1)-F(0)=1$。跳跃函数 $1_{[0,\infty)}$（半直线的[指示函数（indicator function）](Measurable-function.md)）也几乎处处导数为零，却有一个单位跳跃。要用导数积分恢复全部增量，需要[绝对连续性（absolute continuity of functions）](Absolute-continuity-of-functions.md)。

每个实值[有界变差函数（function of bounded variation）](Bounded-variation.md)都可表示为两个有界单调不减函数之差，因此也几乎处处可微。

## 相关词条

[有界变差函数（Functions of bounded variation）](Bounded-variation.md) · [Lebesgue–Stieltjes 测度（Lebesgue–Stieltjes measure）](Lebesgue-Stieltjes-measure.md) · [绝对连续函数（Absolutely continuous functions）](Absolute-continuity-of-functions.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.5，第 100–101 页，Theorem 3.23，另见第 108 页 Exercise 33 及第 99 页 Theorem 3.22。

[^2]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§14.3，第 130–132 页，Proposition 14.7、Theorem 14.8、式 (14.3) 与 Remark 14.9。
