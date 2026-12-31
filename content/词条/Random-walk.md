---
title: "随机游动（Random walk）"
aliases: ["随机游动", "Random walk", "简单随机游动", "Simple random walk", "赌徒破产", "Gambler’s ruin"]
type: concept
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



随机游动（random walk）从给定起点出发，逐次加上独立同分布的随机向量。以下先给出一般定义，再讨论一维简单随机游动的退出分布和退出时间。[^1][^2]

## 定义

令 $\xi_k$ 为 $\mathbb R^d$ 值独立同分布变量，$S_0=x$ 为确定点，定义 $S_n=x+\sum_{k=1}^n\xi_k$。这称以 $\xi_1$ 的分布为增量分布的随机游动。它具有独立平稳增量，也是[Markov 链（Markov chain）](Markov-chain.md)的一般状态空间版本，转移核为 $K(y,A)=P(y+\xi_1\in A)$。

一维简单随机游动（simple random walk）取 $P(\xi_k=1)=p$、$P(\xi_k=-1)=q=1-p$；$p=q=1/2$ 时称简单对称随机游动（symmetric simple random walk）。相应线性、二次与指数鞅见[鞅（Martingale）](Martingale.md)。

## 赌徒破产问题

在赌徒破产问题（gambler’s ruin problem）中取整数 $N\ge2$，对简单对称随机游动，从 $i\in\{1,\ldots,N-1\}$ 出发，令 $T=\inf\{n:S_n\in\{0,N\}\}$。则
$$
P_i(S_T=N)=i/N,\qquad \mathbb E_iT=i(N-i).
$$

> [!proof]- 证明
> 从任一内部状态，连续 $N$ 次向右的概率至少 $2^{-N}$，因此 $P_i(T>kN)\le(1-2^{-N})^k$，特别地 $T$ 可积。停止过程 $S_{n\wedge T}$ 有界；对鞅 $S_n$ 使用[可选停止定理（Optional stopping theorem）](Optional-stopping-theorem.md)，得到 $i=\mathbb E_iS_T=NP_i(S_T=N)$。
>
> 对 $S_n^2-n$ 使用有界停止，$\mathbb E_i(n\wedge T)=\mathbb E_iS_{n\wedge T}^2-i^2$。令 $n\to\infty$，左侧单调收敛，右侧有界控制收敛，得 $\mathbb E_iT=N^2(i/N)-i^2=i(N-i)$。

当 $0<p<1$ 且 $p\ne q$ 时，令 $r=q/p$。由 $pr+q/r=1$ 得 $r^{S_n}$ 是鞅。现在 $P_i(T>kN)\le(1-p^N)^k$，而 $r^{S_{n\wedge T}}$ 位于 $1$ 与 $r^N$ 之间。停止后取极限有 $r^i=1+(r^N-1)P_i(S_T=N)$，故[^1]
$$
P_i(S_T=N)=\frac{1-(q/p)^i}{1-(q/p)^N}.
$$

## 例：对称与非对称随机游动的退出概率

在 $0$ 和 $10$ 两个吸收端点之间从 $5$ 出发。对称时先到 $10$ 的概率为 $1/2$。若每步向右的概率为 $3/5$，则 $q/p=2/3$，上边界先到概率化为 $1/(1+(2/3)^5)=243/275$。当 $p=2/5$ 时，由对称性得先到 $10$ 的概率为 $32/275$。

## 一维随机游动的常返性与极限分布

从 $1$ 出发，在到达 $N$ 之前到达 $0$ 的概率为 $1-1/N$。故令 $N\to\infty$，从 $1$ 出发几乎必然到达 $0$。从 $-1$ 出发同理。对从 $0$ 出发的一维简单对称随机游动按第一步分解，得它几乎必然返回 $0$。平稳方程要求 $2\pi(k)=\pi(k-1)+\pi(k+1)$，所以 $\pi(k+1)-\pi(k)$ 为常数；在整个 $\mathbb Z$ 上保持非负迫使该差为零，而非零常数序列不能归一化。故没有平稳概率分布，由[常返与暂留（Recurrence and transience）](Recurrence-and-transience.md)中的分类定理可知它零常返。偏置时由[强大数定律（Strong law of large numbers）](Strong-law-of-large-numbers.md)，$S_n/n\to p-q\ne0$，从而暂留。

若一维增量均值为零、方差为 $\sigma^2\in(0,\infty)$，则由[中心极限定理（Central limit theorem）](Central-limit-theorem.md)，$(S_n-x)/(\sigma\sqrt n)\Rightarrow N(0,1)$；整条路径的收敛见[Donsker 定理（Donsker theorem）](Donsker-theorem.md)。两种结论的对象和收敛空间不同。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，第 217、257–258、260–261、300 页，§4.2、Theorems 4.8.7、4.8.9、式 (4.8.2)、Exercises 4.8.5–4.8.6 中的 gambler’s ruin 及 Examples 5.5.1–5.5.2。

[^2]: 个人笔记，*Lecture Notes on Stochastic Processes*，第 24、51、82–83 页，Examples 2.6–2.7、2.81、3.82。
