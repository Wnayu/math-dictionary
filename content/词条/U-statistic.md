---
title: "U 统计量（U-statistic）"
aliases: ["U 统计量", "U-statistic", "U-statistics", "对称核", "Symmetric kernel", "Hájek 投影", "Hájek projection"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



要估计 $\theta=\mathbb E h(X_1,\ldots,X_m)$，可以把同样的函数用于样本中所有含 $m$ 个不同下标的组合，再取算术平均。所得的[统计量（Statistic）](Statistic.md)称为 U 统计量（U-statistic）。[^1]

## 定义

设 $X_1,\ldots,X_n$ 独立同分布，取值于 $\mathcal X$，$1\le m\le n$。设 $h:\mathcal X^m\to\mathbb R$ 可测，$\mathbb E|h(X_1,\ldots,X_m)|<\infty$，且对任意置换 $\pi$ 都有
$$
h(x_{\pi(1)},\ldots,x_{\pi(m)})=h(x_1,\ldots,x_m).
$$
称 $h$ 为对称核（symmetric kernel）。以 $h$ 为 $m$ 阶核（kernel of order $m$）的 U 统计量是[^1]
$$
U_n=\binom nm^{-1}\sum_{1\le i_1<\cdots<i_m\le n} h(X_{i_1},\dots,X_{i_m}).
$$
每组下标只出现一次，故恰有 $\binom nm$ 项。每项期望都为 $\theta$，所以 $U_n$ 是 $\theta$ 的[无偏估计量（unbiased estimator）](Point-estimator.md)。不同项可能共用观测值，计算方差时不能把所有项当作相互独立。

## 例：样本方差

当 $n\ge2$ 且实样本有有限二阶矩，取 $h(x,y)=(x-y)^2/2$。由恒等式 $\sum_{i<j}(X_i-X_j)^2=n\sum_i(X_i-\bar X)^2$，有
$$
U_n=\frac1{n-1}\sum_{i=1}^n(X_i-\bar X)^2=S^2.
$$
这里 $Eh(X_1,X_2)=\operatorname{Var}(X_1)$，也就直接解释了 $S^2$ 的无偏性。另一种推导见[统计量（Statistic）](Statistic.md)。

## Hájek 投影

令 $m$ 固定，假设 $\mathbb E[h(X_1,\ldots,X_m)^2]<\infty$。按 Shao 的式 (3.14)–(3.15)，记
$$
h_1(x)=\mathbb E h(x,X_2,\ldots,X_m),\qquad
\widetilde h_1(x)=h_1(x)-\theta.
$$
当 $m=1$ 时取 $h_1=h$。$U_n$ 在所有和式 $\sum_{i=1}^n g_i(X_i)$ 构成的子空间上的[正交投影（orthogonal projection）](Inner-product-space.md)，称为 Hájek 投影（Hájek projection），其中每个 $g_i(X_i)$ 均平方可积。[^2] 它在 Shao 的式 (3.20) 中写作[^1]
$$
\check U_n=\mathbb E U_n+\sum_{i=1}^n\left(\mathbb E[U_n\mid X_i]-\mathbb EU_n\right)=\theta+\frac mn\sum_{i=1}^n\widetilde h_1(X_i).
$$
> [!proof]- 证明
> 固定 $i$，含 $i$ 的组合数为 $\binom{n-1}{m-1}$，这些项给定 $X_i$ 后的条件期望是 $h_1(X_i)$。其余项的条件期望为 $\theta$。所以
> $$
> \mathbb E[U_n\mid X_i]-\theta
> =\frac{\binom{n-1}{m-1}}{\binom nm}\widetilde h_1(X_i)
> =\frac mn\widetilde h_1(X_i).
> $$
> 由独立性，$\mathbb E[U_n-\check U_n\mid X_i]=0$，从而余项与任意平方可积的 $g_i(X_i)$ 正交。对 $i$ 求和即可验证投影性质。

## 渐近分布

令 $\zeta_1=\operatorname{Var}(h_1(X_1))$。若 $\zeta_1>0$，则由 Shao 的 Theorem 3.5(i)，[^1]
$$
\sqrt n(U_n-\theta)\xrightarrow{d}N(0,m^2\zeta_1).
$$

> [!proof]- 证明
> 对上式中的投影，$\operatorname{Var}(\check U_n)=m^2\zeta_1/n$。由 Shao 的 Corollary 3.2(iii) 和 Lemma 3.1，
> $$
> \mathbb E(U_n-\check U_n)^2=\operatorname{Var}(U_n)-\operatorname{Var}(\check U_n)=O(n^{-2}).
> $$
> 因此 $\sqrt n(U_n-\check U_n)$ 的二阶矩趋于零，故它依概率趋于零。对中心化的独立和 $\sqrt n(\check U_n-\theta)$ 用[中心极限定理（Central limit theorem）](Central-limit-theorem.md)，再用 [Slutsky 定理（Slutsky theorem）](Slutsky-theorem.md) 得到结论。

若 $\zeta_1=0$，则 $\widetilde h_1(X_1)=0$ 几乎必然，上述投影为常数。以 $m=2,\ h(x,y)=xy$ 为例，若 $\mathbb EX_i=0$ 且 $0<\mathbb EX_i^2=\sigma^2<\infty$，则 $\theta=0$，并且[^1]
$$
nU_n=\frac n{n-1}
\left[\left(\frac1{\sqrt n}\sum_{i=1}^n X_i\right)^2-\frac1n\sum_{i=1}^n X_i^2\right]
\xrightarrow{d}\sigma^2(Z^2-1),\qquad Z\sim N(0,1).
$$
这里用到中心极限定理、[连续映射定理（Continuous mapping theorem）](Continuous-mapping-theorem.md)及[强大数定律（Strong law of large numbers）](Strong-law-of-large-numbers.md)。在这个例子里，乘 $n$ 后才得到非常数的极限分布。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§§3.2.1–3.2.3，第 174–181 页，Definitions 3.2–3.3、式 (3.11)、(3.14)–(3.15)、(3.20)，Corollary 3.2(iii)、Lemma 3.1 和 Theorem 3.5，乘积核的计算见第 181 页。

[^2]: A. W. van der Vaart，*Asymptotic Statistics*，Cambridge Series in Statistical and Probabilistic Mathematics 3，Cambridge University Press，1998，§11.3，Projection onto Sums，第 157 页，Lemma 11.10 及其前对 Hájek projection 的定义。
