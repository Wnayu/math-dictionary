---
title: "Kolmogorov 极大不等式（Kolmogorov maximal inequality）"
aliases: ["Kolmogorov 极大不等式", "Kolmogorov maximal inequality"]
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Kolmogorov 极大不等式（Kolmogorov’s maximal inequality）给出 $\max_{1\le k\le n}|S_k|$ 达到或超过阈值的概率上界。这里 $S_k$ 是独立、均值为零的实随机变量的部分和。[^1]

## 定理

设 $X_1,\ldots,X_n$ 相互[独立（Independent）](Independence.md)，$\mathbb EX_j=0$，$\mathbb EX_j^2<\infty$。记 $S_k=\sum_{j=1}^kX_j$，则对 $\lambda>0$，
$$
P\!\left(\max_{1\le k\le n}|S_k|\ge\lambda\right)
\le\frac{\mathbb ES_n^2}{\lambda^2}
=\frac{\sum_{j=1}^n\operatorname{Var}(X_j)}{\lambda^2}.
$$

> [!proof]- 证明
> 令 $A_k=\{|S_k|\ge\lambda,\ |S_j|<\lambda\ (j<k)\}$。这些事件两两不交，且其并为 $\{\max_{1\le k\le n}|S_k|\ge\lambda\}$。$S_k1_{A_k}$ 仅依赖 $X_1,\ldots,X_k$，与中心化的 $S_n-S_k$ 独立，因而交叉项期望为零。于是
> $$
> \begin{aligned}
> \mathbb ES_n^2
> &\ge\sum_{k=1}^n\mathbb E[S_n^21_{A_k}]\\
> &=\sum_{k=1}^n\mathbb E[(S_k^2+(S_n-S_k)^2)1_{A_k}]\\
> &\ge\lambda^2\sum_{k=1}^nP(A_k).
> \end{aligned}
> $$
> 除以 $\lambda^2$ 即得结论。

> [!proof]- 由 Doob 极大不等式证明
> 令 $\mathcal F_k=\sigma(X_1,\ldots,X_k)$。独立性及 $EX_k=0$ 给出
> $$E[S_{k+1}\mid\mathcal F_k]=S_k+E[X_{k+1}\mid\mathcal F_k]=S_k,$$
> 所以 $S_k$ 是平方可积鞅。条件 Jensen 不等式使 $S_k^2$ 成为非负下鞅，对它使用 [Doob 极大不等式（Doob maximal inequality）](Doob-maximal-inequality.md)，得到
> $$
> \lambda^2P\left(\max_{k\le n}|S_k|\ge\lambda\right)
> =\lambda^2P\left(\max_{k\le n}S_k^2\ge\lambda^2\right)
> \le ES_n^2=\sum_{k=1}^nEX_k^2.
> $$
> 最后一个等号使用独立中心化增量的交叉项期望为零。[^2]

## 例：简单对称随机游动的最大绝对值

令 $X_k$ 为相互独立且各以概率 $1/2$ 取 $1$ 和 $-1$ 的随机变量，$S_j=\sum_{k=1}^jX_k$。前 $100$ 步中 $|S_j|$ 至少一次达到或超过 $20$ 的概率满足 $P(\max_{j\le100}|S_j|\ge20)\le100/20^2=1/4$。这里连中途达到阈值、最后又回到原点附近的路径也计算在内。

## 方差可求和与随机级数

若独立中心化的无限序列满足 $\sum_j\operatorname{Var}(X_j)<\infty$，则 $\sum_jX_j$ 几乎必然收敛。事实上，对 $S_n$ 的尾部应用不等式，再令终点趋于无穷，得到
$$
P\!\left(\sup_{n\ge m}|S_n-S_m|>\varepsilon\right)
\le\varepsilon^{-2}\sum_{j>m}\operatorname{Var}(X_j)\to0.
$$
令 $W_m=\sup_{p,q\ge m}|S_p-S_q|$，则 $W_m$ 递减，且 $W_m\le2\sup_{n\ge m}|S_n-S_m|$，故 $P(W_m>2\varepsilon)\to0$。对有理 $\varepsilon>0$ 取可数交，得几乎每条路径为 Cauchy 序列。

这一结论用于 [Kolmogorov 三级数定理（Kolmogorov three-series theorem）](Kolmogorov-three-series-theorem.md) 和[强大数定律（Strong law of large numbers）](Strong-law-of-large-numbers.md)的证明。鞅的相应估计见 [Doob 最大不等式（Doob maximal inequality）](Doob-maximal-inequality.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，第 84–85 页，Theorem 2.5.5（Kolmogorov’s maximal inequality）和 Theorem 2.5.6。

[^2]: 个人笔记，*Lecture Notes on Stochastic Processes*，第 37 页，Theorem 2.47，式 (2.25) 及其证明。
