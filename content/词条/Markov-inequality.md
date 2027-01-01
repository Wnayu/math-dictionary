---
title: "Markov 不等式（Markov inequality）"
aliases:
  - "Markov 不等式"
  - "Markov inequality"
  - "Chebyshev 不等式"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



Markov 不等式（Markov’s inequality）用非负可测函数的积分估计集合 $\{f\ge a\}$ 的测度。取 $f=|Z-\mathbb EZ|^2$ 即得到关于方差的 Chebyshev 不等式。[^1][^2]

## 陈述

在测度空间 $(X,\mathcal A,\mu)$ 上，若 $f\ge0$ 可测，$a>0$，则
$$
\mu\{f\ge a\}\le\frac1a\int f\,d\mu.
$$
这里 $\{f\ge a\}=\{x\in X:f(x)\ge a\}$，积分区域默认为 $X$。对任意可测实值或复值 $g$ 和 $p>0$，应用于 $|g|^p$ 得到
$$
\mu\{|g|\ge a\}\le a^{-p}\int|g|^p\,d\mu.
$$

**注**　Bass 的 Lemma 10.4 假设 $1\le p<\infty$。下列证明给出对所有 $0<p<\infty$ 成立的形式。[^1]

> [!proof]- 证明
> 记 $1_{\{f\ge a\}}$ 为该集合的[指示函数（indicator function）](Measurable-function.md)。点态不等式 $a1_{\{f\ge a\}}\le f$ 两端积分即可；对 $|g|^p$ 使用阈值 $a^p$。

## 例：等号成立的情形

设 $a>0$，$P(X=a)=p$、$P(X=0)=1-p$。则 $P(X\ge a)=p=\mathbb EX/a$，因为 $X$ 恰好等于 $a\mathbf1_{\{X\ge a\}}$。将事件改为 $\{X>a\}$ 会使本例的左端变为零。

一般地，若 $\int f\,d\mu<\infty$，等号成立当且仅当 $f=a1_{\{f\ge a\}}$ 几乎处处成立。这是因为差 $f-a1_{\{f\ge a\}}$ 非负，且在等号成立时积分为零。

## Chebyshev 不等式与依测度收敛

在[概率测度（Probability measure）](Probability-measure.md)下，若随机变量 $Z$ 有有限方差，则
$$
P(|Z-EZ|\ge a)\le\frac{\operatorname{Var}(Z)}{a^2},
$$
其中 $EZ=\int Z\,dP$ 为期望，期望记号见[概率测度（Probability measure）](Probability-measure.md)；$\operatorname{Var}(Z)=\mathbb E|Z-\mathbb EZ|^2$ 为[方差（variance）](Covariance.md)。此式称为 Chebyshev 不等式（Chebyshev’s inequality）。对任意测度空间，[Lp 空间（Lp space）](Lp-space.md)中的 $L^p$ 收敛（$p>0$）也蕴含[依测度收敛（Convergence in measure）](Convergence-in-measure.md)；将第一节的第二个不等式用于 $g=f_n-f$ 即得。

**例**　在 $[0,1]$ 的[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)下，$g(x)=x$，阈值 $a=1/2$ 时，$\{g\ge1/2\}=[1/2,1]$ 的测度为 $1/2$，而 $p=1$ 的上界为 $1$。这里不等号严格成立。

当 $\int f\,d\mu=+\infty$ 时，Markov 不等式仍成立，右端为 $+\infty$。

## 相关词条

[Lebesgue 积分（Lebesgue integral）](Lebesgue-integral.md) · [Lebesgue 空间（Lp space）](Lp-space.md) · [函数几乎处处为零的判定（criteria for a function to be zero a.e.）](Integral-zero-criterion.md)

[分析学](../测度论导航.md)

[概率论](../概率论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 85 页，Lemma 10.4 与 Proposition 10.5。

[^2]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§1.6，Theorem 1.6.4 及其后的命名说明，第 29–30 页。Durrett 使用 Chebyshev’s inequality 作一般形式的标题，并说明 Markov’s inequality 和 Chebyshev’s inequality 两种用法。
