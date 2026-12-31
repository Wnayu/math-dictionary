---
title: "Kronecker 引理（Kronecker lemma）"
aliases: ["Kronecker 引理", "Kronecker lemma"]
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Kronecker 引理（Kronecker’s lemma）说明，若 $\sum_{n=1}^\infty x_n/b_n$ 收敛而正数列 $b_n$ 单调趋于无穷大，则 $\sum_{k=1}^nx_k$ 与 $b_n$ 的比值趋于零。[^1]

## 定理

设实数 $b_n>0$ 非降且 $b_n\to\infty$。若实数或复数级数 $\sum_{n\ge1}x_n/b_n$ 收敛，则
$$
\frac1{b_n}\sum_{k=1}^nx_k\longrightarrow0.
$$
这里不要求级数绝对收敛。复数情形可将实数情形分别应用于实部和虚部。

> [!proof]- 证明：分部求和
> 记 $s_n=\sum_{k=1}^nx_k/b_k\to s$，$s_0=0$。分部求和给出
> $$
> \sum_{k=1}^nx_k=b_ns_n-\sum_{k=1}^{n-1}(b_{k+1}-b_k)s_k.
> $$
> 代入 $s_k=s+(s_k-s)$，除以 $b_n$ 后，常数部分为 $sb_1/b_n\to0$。给定 $\varepsilon>0$，取 $N$ 使 $|s_k-s|\le\varepsilon$ 对 $k\ge N$ 成立。有限前段除以 $b_n$ 趋于零，尾段满足
> $$
> \frac1{b_n}\sum_{k=N}^{n-1}(b_{k+1}-b_k)|s_k-s|\le\varepsilon.
> $$
> 再用 $s_n-s\to0$，最后令 $\varepsilon\downarrow0$。

> [!proof]- 另一证明：级数收敛的 Cauchy 条件
> 令 $y_i=x_i/b_i$，$s_n=\sum_{i=1}^ny_i$，并置 $b_0=s_0=0$。把 $b_i=\sum_{k=1}^i(b_k-b_{k-1})$ 代入有限和后交换求和，得到[^2]
> $$
> \frac1{b_n}\sum_{i=1}^nx_i
> =\frac1{b_n}\sum_{k=1}^n(b_k-b_{k-1})\sum_{i=k}^ny_i
> =\frac1{b_n}\sum_{k=1}^n(b_k-b_{k-1})(s_n-s_{k-1}).
> $$
> 给定 $\varepsilon>0$，Cauchy 性给出固定 $N$，使 $|s_n-s_{k-1}|<\varepsilon$ 对 $n\ge k\ge N$ 成立。由于收敛序列 $(s_n)$ 有界，存在与 $n,k$ 无关的 $C<\infty$ 使 $|s_n-s_{k-1}|\le C$。于是对 $n\ge N$，
> $$
> \left|\frac1{b_n}\sum_{i=1}^nx_i\right|
> \le \frac{Cb_{N-1}}{b_n}
> +\varepsilon\frac{b_n-b_{N-1}}{b_n}
> \le\frac{Cb_{N-1}}{b_n}+\varepsilon.
> $$
> 先令 $n\to\infty$，再令 $\varepsilon\downarrow0$。在取 $n$ 的极限时，$N=N(\varepsilon)$ 固定，故 $Cb_{N-1}/b_n\to0$。

## 例：以自然数为权的情形

取 $b_n=n$，设 $s_n=\sum_{k=1}^n a_k/k$。分部求和给出 $n^{-1}\sum_{k=1}^n a_k=s_n-n^{-1}\sum_{k=1}^{n-1}s_k$。若 $s_n\to s$，则右侧两项都趋于 $s$，相减得到零。例如取 $a_k=(-1)^{k+1}$，级数 $\sum_{k\ge1}a_k/k$ 条件收敛，且 $\left|n^{-1}\sum_{k=1}^na_k\right|\le1/n$。

## 独立随机变量的强大数定律

若 $X_n$ 独立、中心化，且 $\sum_n\operatorname{Var}(X_n)/n^2<\infty$，[Kolmogorov 极大不等式（Kolmogorov maximal inequality）](Kolmogorov-maximal-inequality.md)的级数推论给出 $\sum_nX_n/n$ 几乎必然收敛。对每条满足该结论的路径取 $b_n=n$，即得 $n^{-1}\sum_{k\le n}X_k\to0$ 几乎必然。

上述应用分两步。独立性与方差条件用于证明随机级数收敛。得到这一结论后，在部分和收敛的每个样本点应用 Kronecker 引理，无须再使用概率假设。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，第 85–86 页，Theorem 2.5.9（Kronecker’s lemma），第 90 页，Exercise 2.5.4(i)。

[^2]: 个人练习笔记，*Exercises in Tao’s Notes on Probability Theory*，第 99–100 页，Problem 67 的解答，式 (4)。
