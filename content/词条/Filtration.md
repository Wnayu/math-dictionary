---
title: "滤过（Filtration）"
aliases: ["滤过", "Filtration", "自然滤过", "Natural filtration", "适应过程", "Adapted process", "通常条件", "Usual conditions"]
type: concept
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



滤过（filtration）是一个随时间递增的子 $\sigma$-代数族。过程的适应性、鞅性质和随机时间是否为停时，都相对于给定的滤过定义。[^3][^1][^2]

## 定义

在概率空间 $(\Omega,\mathcal F,P)$ 上，子 $\sigma$-代数族 $(\mathcal F_t)_{t\in T}$ 满足 $s\le t\Rightarrow\mathcal F_s\subseteq\mathcal F_t$ 时称为滤过，其中 $T=\mathbb N_0$ 或 $[0,\infty)$。四元组 $(\Omega,\mathcal F,(\mathcal F_t),P)$ 称滤过概率空间（filtered probability space）。

[随机过程（Stochastic process）](Stochastic-process.md) $X$ 适应（adapted）于该滤过，指每个 $X_t$ 都是 $\mathcal F_t$-可测。其自然滤过（natural filtration）为
$$
\mathcal F_t^X=\sigma(X_s:0\le s\le t).
$$
它是使 $X$ 适应的最小滤过。这里 $\sigma(\cdot)$ 表示[生成的 σ-代数（Generated sigma-algebra）](Generated-sigma-algebra.md)。

## 例：扩大滤过对鞅性质的影响

令 $\xi_i$ 相互独立且各以概率 $1/2$ 取值 $\pm1$，$S_n=\sum_{j=1}^n\xi_j$。令 $S_0=0$，$\mathcal F_0=\{\varnothing,\Omega\}$。若 $\mathcal F_n=\sigma(\xi_1,\ldots,\xi_n)$，则 $\mathbb E[S_{n+1}\mid\mathcal F_n]=S_n$。若改成 $\mathcal G_n=\mathcal F_{n+1}$，则 $\mathbb E[S_{n+1}\mid\mathcal G_n]=S_{n+1}$。因此 $S_n$ 对两个滤过都适应，但只对前一个滤过是[鞅（Martingale）](Martingale.md)。

## 完备性与右连续性

连续时间中令 $\mathcal F_{t+}=\bigcap_{s>t}\mathcal F_s$。若对每个 $t\ge0$ 都有 $\mathcal F_t=\mathcal F_{t+}$，称滤过右连续（right-continuous）。在完备概率空间上，若 $\mathcal F_0$ 包含 $\mathcal F$ 中每个零概率集合的所有子集，则称该滤过完备（complete）。两者合称通常条件（usual hypotheses）。Le Gall 以终端 $\sigma$-代数 $\mathcal F_\infty=\sigma(\bigcup_{s\ge0}\mathcal F_s)$ 中的零集为准，此时须相对于 $\mathcal F_\infty$ 理解完备性。[^1][^4]

设 $\mathcal N$ 为所有包含在某个 $\mathcal F$-可测零集中的集合组成的族。先在各 $\mathcal F_s$ 中加入 $\mathcal N$，再取右极限，可得满足通常条件的滤过
$$
\overline{\mathcal F}_t=\bigcap_{s>t}\sigma(\mathcal F_s,\mathcal N).
$$
同时将 $P$ 扩张到 $\sigma(\mathcal F\cup\mathcal N)$。前一步得到的 $\sigma(\mathcal F_s\cup\mathcal N)$ 是增广滤过（augmented filtration）在时刻 $s$ 的 $\sigma$-代数。[^5]

例　若在标准 [Brownian 运动（Brownian motion）](Brownian-motion.md) 的自然滤过中加入 $B_1$，令 $\mathcal G_t=\sigma(\mathcal F_t^B,B_1)$，则 $0\le t<1$ 时，$B_1-B_t$ 已是 $\mathcal G_t$-可测的非退化随机变量，因而不独立于 $\mathcal G_t$。同时 $E[B_1\mid\mathcal G_t]=B_1$，而 $E[B_1\mid B_t]=B_t$。可见相对于滤过的 Markov 性也可能因扩大滤过而改变。

## 适应过程与可预测过程

离散时间的可预测序列（predictable sequence）要求每个 $H_n$（$n\ge1$）均关于 $\mathcal F_{n-1}$ 可测。适应性则只要求 $H_n$ 关于 $\mathcal F_n$ 可测。[^3] 两个 $\sigma$-代数可能相同。连续时间的定义见[可预测过程（Predictable process）](Predictable-process.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 41–43 页，Definitions 3.1、3.3 以及第 42 页关于右连续性和完备性的说明。

[^2]: 个人笔记，*Lecture Notes on Stochastic Processes*，第 23–24 页，Definition 2.1、Remark 2.4。

[^3]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，第 217、219 页，§4.2（filtration、adapted、predictable sequence）。

[^4]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§2.1，第 84 页（usual hypotheses）。

[^5]: 个人笔记，*Notes on Lévy Processes and Stochastic Calculus*，第 53 页，式 (U) 及 augmented filtration 的定义。
