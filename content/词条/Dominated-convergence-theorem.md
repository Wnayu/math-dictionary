---
title: "控制收敛定理（Dominated convergence theorem）"
aliases:
  - "控制收敛定理"
  - "Dominated convergence theorem"
  - "支配收敛定理"
  - "有界收敛定理"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



控制收敛定理（dominated convergence theorem，亦译支配收敛定理）用同一个可积函数控制函数列的绝对值。在几乎处处收敛的条件下，积分值收敛到极限函数的积分。[^3][^4]

## 定理

在测度空间 $(X,\mathcal A,\mu)$ 上，$L^1(\mu)$ 表示 [Lp 空间（Lp space）](Lp-space.md)中的可积函数空间。设 $f_n:X\to\mathbb C$ 可测，$f_n\to f$ 几乎处处，$f$ 可测。若存在非负 $g\in L^1(\mu)$ 使 $|f_n|\le g$ 几乎处处对所有 $n$ 成立，则 $f\in L^1(\mu)$，且
$$
\int|f_n-f|\,d\mu\longrightarrow0,
\qquad
\int f_n\,d\mu\longrightarrow\int f\,d\mu.
$$

**注**：不要求 $\mu(X)$ 有限。各个 $n$ 的例外零集可以不同，因为可数并仍为零集。Tao 定理 1.1.21 直接给出第二个极限。第一个极限即 $L^1$ 收敛，可由同一定理应用于 $|f_n-f|$ 得出，也可按 Bass 习题 7.2 的提示证明。[^1][^2][^3]

> [!proof]- 用 Fatou 引理证明
> 在一个共同的可测零集外，$f_n\to f$ 且 $|f_n|\le g<\infty$，故 $|f|\le g$，从而 $f$ 可积。把这些函数在例外集上都改为零，不改变积分。于是 $2g-|f_n-f|\ge0$ 且逐点趋于 $2g$。对它应用[Fatou 引理（Fatou’s lemma）](Fatou-lemma.md)，下式中的积分均关于 $\mu$，
> $$
> 2\int g\le\liminf_n\left(2\int g-\int|f_n-f|\right).
> $$
> 因 $\int g<\infty$，有 $0\le\limsup_n\int|f_n-f|\le0$，即得到第一个极限。由 $\left|\int f_n-\int f\right|\le\int|f_n-f|$ 得第二个极限。

## 例：幂函数与归一化后的幂函数

在 $[0,1]$ 上取 Lebesgue 测度。$f_n(x)=x^n$ 除 $x=1$ 外都趋于零，且 $0\le f_n\le1$。常数 $1$ 可积，直接计算得 $\int_0^1x^n\,dx=1/(n+1)\to0$。若改为 $u_n(x)=(n+1)x^n$，仍然几乎处处趋于零，但 $\int_0^1u_n(x)\,dx=1$。故不存在同时控制所有 $u_n$ 的可积上界。

## 有界收敛定理与级数的逐项积分

若 $\mu(X)<\infty$ 且对所有 $n$ 都有 $|f_n|\le M<\infty$ 几乎处处，可用常数 $M$ 作控制函数。这给出有界收敛定理（bounded convergence theorem）的几乎处处收敛版本。[^1]

Durrett 定理 1.5.3 在函数都消失于某个固定的有限测度集 $E$ 之外时，只要求[依测度收敛（Convergence in measure）](Convergence-in-measure.md)。[^5] 这里取可测极限 $f$，也令其在 $E$ 外为零。

> [!proof]- 有界且依测度收敛的情形
> 极限满足 $|f|\le M$ 几乎处处。事实上，对每个 $\eta>0$ 有 $\mu(\{|f|>M+\eta\})\le\mu(\{|f_n-f|>\eta\})\to0$，再取 $\eta=1/k$ 即得。因此
> $$
> \int|f_n-f|\,d\mu\le\varepsilon\mu(E)+2M\mu(\{|f_n-f|>\varepsilon\}).
> $$
> 先令 $n\to\infty$，再令 $\varepsilon\downarrow0$ 即得。

若 $h_n$ 是复值可测函数，$\sum_n\int |h_n|\,d\mu<\infty$，则 $\sum_n h_n$ 几乎处处绝对收敛，且[^1][^3][^4]
$$
\int\sum_{n\ge1}h_n\,d\mu=\sum_{n\ge1}\int h_n\,d\mu.
$$

> [!proof]- 证明
> 由[单调收敛定理（Monotone convergence theorem）](Monotone-convergence-theorem.md)，$\int\sum_n |h_n|\,d\mu<\infty$，故 $\sum_n|h_n|$ 几乎处处有限。它又控制所有部分和的绝对值，对部分和应用控制收敛定理即可。

## 积分一致有界而不存在可积控制函数的例子

取 $(0,1)$ 上的 [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)，以 $1_A$ 表示[指示函数（Indicator function）](Measurable-function.md)。$f_n=n1_{(0,1/n)}$ 逐点趋于零，却始终有积分 $1$。它们的积分虽一致有界（uniformly bounded，即存在与 $n$ 无关的 $C<\infty$ 使 $\int|f_n|\,d\mu\le C$），但不存在共同可积控制函数。“各自可积”或“积分一致有界”都不足以代替控制条件。更灵活的条件见[一致可积（Uniform integrability）](Uniform-integrability.md)和[Vitali 收敛定理（Vitali convergence theorem）](Vitali-convergence-theorem.md)。 若只要求常数控制而去掉集合的有限测度条件，Durrett 例 1.5.4 中 $n^{-1}\mathbf1_{[0,n]}$ 在实轴上一致趋于零，积分却恒为 $1$。[^5]

## 相关词条

[Fatou引理（Fatou’s lemma）](Fatou-lemma.md) · [L1收敛（Convergence in L1）](Convergence-in-L1.md) · [积分下求导（Differentiation under the integral sign）](Differentiation-under-integral.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 62–64 页，Theorem 7.9 及 Exercises 7.1、7.2、7.4、7.8。

[^2]: 个人笔记，*Notes on Real Analysis*，第 16–17 页，Theorem 1.31(3)–(4)、Remark 1.32。

[^3]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，第 11–12 页，Theorem 1.1.21 中的 Dominated convergence for sequences、Dominated convergence for series。

[^4]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§2.3，第 54–55 页，Theorems 2.24–2.25。

[^5]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§1.5，第 26–27 页，Theorems 1.5.3、1.5.8 及 Example 1.5.4。
