---
title: "Lp 包含关系与插值（Lp inclusions and interpolation）"
aliases: ["Lp inclusion", "Lp interpolation", "Lp 包含关系", "Lp 插值"]
tags: [measure-theory]
type: theorem
draft: false
publish: true
status: needs-review
primaryReference: 4
verified: false
---



不同指数的 [Lp 空间（Lp space）](Lp-space.md)之间是否包含，取决于底层测度。有限总质量与离散计数的包含方向恰好不同。[^4][^1]

## 有限测度上的包含

若 $0<\mu(X)<\infty$ 且 $0<p<q\le\infty$，则
$$
L^q\subseteq L^p,\qquad\|f\|_p\le\mu(X)^{1/p-1/q}\|f\|_q.
$$
所有 $L^p$ 与 $\|\cdot\|_p$ 均按同一测度 $\mu$ 解释，并约定 $1/\infty=0$。当 $q<\infty$ 时，按个人练习中的证明，取共轭指数 $r=q/p>1$、$r'=q/(q-p)$，对 $|f|^p\cdot1$ 使用 [Hölder 不等式（Hölder inequality）](Holder-inequality.md)：[^2]
$$
\int|f|^p\,d\mu
\le\left(\int|f|^{pr}\,d\mu\right)^{1/r}
\left(\int1^{r'}\,d\mu\right)^{1/r'}
=\|f\|_q^p\mu(X)^{1-p/q}.
$$
取 $1/p$ 次幂便得到所述常数。$q=\infty$ 时，由 $|f|\le\|f\|_\infty$ 几乎处处，直接积分其 $p$ 次幂。若 $\mu(X)=0$，所有[等价类（Equivalence classes）](Equivalence-relation.md)都为零，另行理解即可。概率空间上常数为 $1$。

## 有限测度的因子可以达到

在长度为 $L>0$ 的区间上取常数函数 $f=1$。当 $1\le q<p\le\infty$，有 $\|f\|_q=L^{1/q}$ 和 $\|f\|_p=L^{1/p}$，比值恰好为 $L^{1/q-1/p}$。因此包含映射的范数随底层测度变化，概率空间上的常数一对应 $L=1$。

## 计数测度上的包含

记 $\ell^p$ 为 $\mathbb N$ 上计数测度对应的序列空间，其逐项级数范数见[Lp 空间（Lp space）](Lp-space.md)。对 $0<p<q\le\infty$，$\ell^p\subseteq\ell^q$，且 $\|a\|_q\le\|a\|_p$。因为每项 $|a_n|\le\|a\|_p$，在 $q<\infty$ 时有 $\sum|a_n|^q\le\|a\|_p^{q-p}\sum|a_n|^p$；$q=\infty$ 时直接取上确界即可。

## 一般无限测度空间的包含关系

一般无限测度空间没有统一包含关系。以下实线例子采用[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)，$1_E$ 为[指示函数（indicator function）](Measurable-function.md)。对 $p<q<\infty$，$x^{-1/q}1_{(0,1)}$ 属于 $L^p(\mathbb R)$ 而不属于 $L^q$；$x^{-1/p}1_{(1,\infty)}$ 属于 $L^q$ 而不属于 $L^p$。

## 插值不等式

这里的插值（interpolation）是用同一函数在两个端点指数 $p_0,p_1$ 下的积分大小，控制中间指数 $p$ 下的积分大小；中间指数及其估计由下面的两式准确规定。

若 $f\in L^{p_0}\cap L^{p_1}$，$0<p_0<p_1\le\infty$，$0\le\theta\le1$，且
$$
\frac1p=\frac{1-\theta}{p_0}+\frac\theta{p_1},
$$
则 $\|f\|_p\le\|f\|_{p_0}^{1-\theta}\|f\|_{p_1}^{\theta}$，零范数情形直接处理。对有限 $p_1$ 及 $0<\theta<1$，令
$$
r_0=\frac{p_0}{p(1-\theta)},\qquad r_1=\frac{p_1}{p\theta}.
$$
它们均大于 $1$，且 $1/r_0+1/r_1=1$。将 $|f|^p$ 分为两幂的乘积并使用 Hölder，得到[^3]
$$
\begin{aligned}
\int|f|^p\,d\mu
&=\int|f|^{p(1-\theta)}|f|^{p\theta}\,d\mu\\
&\le\left(\int|f|^{p_0}\,d\mu\right)^{p(1-\theta)/p_0}
\left(\int|f|^{p_1}\,d\mu\right)^{p\theta/p_1}.
\end{aligned}
$$
取 $1/p$ 次幂即得结论。$p_1=\infty$ 使用[本质上界（essential upper bound）](Essential-supremum.md)。

**注**：两个端点对应 $\theta=0,1$，不能只写严格不等式 $0<\theta<1$ 却声称包含端点。

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，Exercises 2.26–2.28；第46页。

[^2]: 个人练习笔记，*Exercises in Tao’s Notes on Probability Theory*，Problem 28。

[^3]: 个人笔记，*Notes on Harmonic Analysis*，Theorem 1.14。

[^4]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订草稿。§1.3，Exercises 1.3.11–1.3.13，第 41 页。
