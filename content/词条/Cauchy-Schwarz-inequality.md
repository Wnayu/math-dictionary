---
title: "Cauchy–Schwarz 不等式（Cauchy–Schwarz inequality）"
aliases: ["Cauchy-Schwarz inequality", "柯西施瓦茨不等式"]
tags: [measure-theory]
type: theorem
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



在 $L^2$ 中，Cauchy–Schwarz 不等式（Cauchy–Schwarz inequality）断言两个元素的内积的模不超过它们的范数之积。它可由 [Hölder 不等式（Hölder inequality）](Holder-inequality.md) 的 $p=q=2$ 情形推出。[^2][^1]

## 定理

在测度空间 $(X,\mathcal A,\mu)$ 上，$L^2(\mu)$ 及范数 $\|\cdot\|_2$ 见 [Lp 空间（Lp space）](Lp-space.md)，$\overline g$ 表示逐点复共轭，见[可测函数（Measurable function）](Measurable-function.md)。若 $f,g\in L^2(\mu)$，则
$$
\left|\int f\overline g\,d\mu\right|
\le\int|fg|\,d\mu\le\|f\|_2\|g\|_2.
$$
若两函数在 $L^2$ 中非零（即各自的 $L^2$ 范数大于零），则最左端等于最右端当且仅当存在复常数 $c$ 使 $f=cg$ 几乎处处成立。任一函数为零时，两处等号都成立。

**注**：单独考察第二个不等式，当 $f,g$ 均非零时，等号只要求 $|f|$ 与 $|g|$ 成比例。

> [!proof]- 证明
> 中间的不等式由 Hölder 不等式直接得到。为确定最左与最右两项何时相等，若 $g\ne0$，取 $c=\langle f,g\rangle/\|g\|_2^2$，其中 $\langle f,g\rangle=\int f\overline g\,d\mu$ 是 [L2 空间（L2 space）](Lp-space.md)的内积，约定对第一变量线性。展开非负量，得
> $$
> 0\le\|f-cg\|_2^2=\|f\|_2^2-\frac{|\langle f,g\rangle|^2}{\|g\|_2^2}.
> $$
> 等号等价于 $f=cg$ 在 $L^2$ 中成立。$g=0$ 时直接成立。
>
> 对实函数也可直接考察非负二次式 $\int(f+tg)^2\,d\mu$（$t\in\mathbb R$）。当 $g\ne0$ 时，判别式不大于零，故 $(\int fg\,d\mu)^2\le\|f\|_2^2\|g\|_2^2$。[^3]

## 内积空间中的形式

在实或复[内积空间（inner product space）](Inner-product-space.md)中，若 $\|x\|=\sqrt{\langle x,x\rangle}$，则任意 $x,y$ 满足
$$
|\langle x,y\rangle|\le \|x\|\,\|y\|.
$$
这里不要求空间完备。[^2] 若 $y\ne0$，取 $c=\langle x,y\rangle/\|y\|^2$，其中内积对第一变量线性。由 $x-cy$ 与 $y$ 正交，
$$
\|x-cy\|^2=\|x\|^2-\frac{|\langle x,y\rangle|^2}{\|y\|^2}\ge0.
$$
因此等号成立当且仅当 $x=cy$。若 $y=0$，两端均为零。合起来说，等号条件是 $x,y$ 线性相关，即存在不全为零的标量 $a,b$ 使 $ax+by=0$。

## 例：两点上的计数测度

在两点计数测度空间上，取 $f=(1,1)$ 和 $g=(1,-1)$。则 $\sum|f_i g_i|=2=\|f\|_2\|g\|_2$，而 $\sum f_i g_i=0$。这说明讨论等号时，要先确定绝对值位于求和号的哪一侧。

## 有限测度与协方差

有限测度空间上，取 $g=1$，得 $\|f\|_1\le\mu(X)^{1/2}\|f\|_2$。

在概率空间上沿用内积对第一变量线性的约定，以 $\mathbb E Z=\int Z\,dP$ 表示[期望（Expectation）](Expectation.md)；$\operatorname{Cov}(X,Y)=\mathbb E[(X-\mathbb EX)\overline{(Y-\mathbb EY)}]$ 为[协方差（Covariance）](Covariance.md)，$\operatorname{Var}(X)=\mathbb E|X-\mathbb EX|^2$ 为[方差（Variance）](Covariance.md)。对平方可积随机变量的中心化形式 $X-\mathbb EX$ 和 $Y-\mathbb EY$ 应用上式，得到 $|\operatorname{Cov}(X,Y)|^2\le\operatorname{Var}(X)\operatorname{Var}(Y)$。相关的积分表示见 [Lp 对偶（Duality of Lp）](Lp-duality.md)和[条件期望（Conditional expectation）](Conditional-expectation.md)。

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，Proposition 2.20 和式 (2.10)，第 40、42 页。

[^2]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.3.1，第 41 页，式 (1.25)（Cauchy–Schwarz inequality）。§1.4，第 49 页，Lemma 1.4.7(i)（实或复内积空间）。

[^3]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§1.5，第 26 页，Theorem 1.5.3 前的 Remark（实值函数的二次式证明）。
