---
title: "L1 收敛（Convergence in L1）"
aliases:
  - "L1 收敛"
  - "Convergence in L1"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



$L^1$ 收敛（convergence in $L^1$）指绝对误差的积分趋于零。这一条件蕴含积分的收敛，也蕴含[依测度收敛（Convergence in measure）](Convergence-in-measure.md)。[^2]

## 定义

在测度空间 $(X,\mathcal A,\mu)$ 上，$L^1(\mu)$ 表示按几乎处处相等识别的可积函数空间，沿用 [Lp 空间（Lp space）](Lp-space.md)的记号。对 $f_n,f\in L^1(\mu)$，称 $f_n$ 在 $L^1$ 中收敛于 $f$，如果
$$
\|f_n-f\|_1=\int|f_n-f|\,d\mu\longrightarrow0.
$$
这里的积分给出 $L^1$ 范数，所以上式就是[范数收敛（norm convergence）](Normed-space.md)的定义在 $L^1$ 中的形式。[^1][^2]

## 例：积分相等而 L¹ 距离不趋于零

在 $[0,1]$ 上令 $f_n(x)=\sin(2\pi nx)$，其中 $n$ 为正整数。每个周期的正负面积抵消，故 $\int_0^1 f_n=0$。将各周期的绝对面积相加却得到 $\int_0^1 |f_n|=2/\pi$，所以积分值相同并不能推出 $f_n$ 在 $L^1$ 中趋于零。

## 积分的收敛与依测度收敛

下文省略积分后的 $d\mu$ 时，仍对同一个测度 $\mu$ 积分。由积分三角不等式，
$$
\left|\int f_n-\int f\right|\le\|f_n-f\|_1\to0.
$$
由 $\mu\{|f_n-f|>\varepsilon\}\le\|f_n-f\|_1/\varepsilon$ 可知 $f_n\to f$ 依测度。故存在子列几乎处处收敛于 $f$，见[子列判据（subsequence criterion）](Subsequence-principle.md)。[^2]

**注**：[打字机序列（typewriter sequence）](Convergence-in-measure.md)在 $L^1$ 中趋于零，却没有任何一点上的极限。反方向，若只知依测度收敛，在有限测度空间上还可加上[一致可积（Uniform integrability）](Uniform-integrability.md)来保证 $L^1$ 收敛。

## 几乎处处收敛与 L¹ 范数的收敛

若 $f_n,f\in L^1(\mu)$ 且 $f_n\to f$ 几乎处处，则[^1]
$$
\|f_n-f\|_1\to0\quad\Longleftrightarrow\quad
\int |f_n|\,d\mu\to\int |f|\,d\mu.
$$

> [!proof]- 证明
> 正向由 $\big|\|f_n\|_1-\|f\|_1\big|\le\|f_n-f\|_1$ 得出。反向令 $h_n=|f_n|+|f|-|f_n-f|$。由三角不等式 $h_n\ge0$，且 $h_n\to2|f|$ 几乎处处。由[Fatou 引理（Fatou’s lemma）](Fatou-lemma.md)，$2\|f\|_1\le\liminf_n\int h_n\,d\mu=2\|f\|_1-\limsup_n\|f_n-f\|_1$，故结论成立。

**注**：若 $f_n$ 和 $f$ 都是同一测度下的概率密度，右边的条件自动满足。此时得到 [Scheffé 定理（Scheffé’s theorem）](Scheffe-lemma.md)关于密度收敛的结论。对一般的有符号函数，不能用积分值的收敛代替绝对值积分的收敛。

## 相关词条

[依测度收敛（Convergence in measure）](Convergence-in-measure.md) · [控制收敛定理（Dominated convergence theorem）](Dominated-convergence-theorem.md) · [Vitali收敛定理（Vitali convergence theorem）](Vitali-convergence-theorem.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 64 页，Exercises 7.9–7.10，特别是习题 7.10。另见第 83、85 页，Definition 10.1、Proposition 10.5。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§2.3，第 54 页（convergence in $L^1$），§2.4，第 61–62 页，Proposition 2.29、Theorem 2.30、Corollary 2.32。
