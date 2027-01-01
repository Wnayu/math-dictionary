---
title: "Poisson 过程（Poisson process）"
aliases: ["Poisson过程", "Poisson process", "泊松过程", "到达时间", "Arrival time"]
type: "concept"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 2
verified: false
---



齐次 Poisson 过程（homogeneous Poisson process，泊松过程）以固定速率计数。速率（rate）也称强度（intensity），表示单位时间内到达次数的期望。[^1][^2]

## 定义

速率 $\lambda\ge0$ 的 Poisson 过程是从 $N_0=0$ 出发、具有右连续且有左极限的非降整数值路径的过程，具有独立增量，且
$$
N_t-N_s\sim\operatorname{Poisson}(\lambda(t-s)),\qquad 0\le s<t.
$$
Applebaum 取 $\lambda>0$。将 $\lambda=0$ 包括在内时，过程几乎必然恒为零。分布的概率质量函数见[常用概率分布（Common probability distributions）](Common-probability-distributions.md)，路径术语见[随机过程（Stochastic process）](Stochastic-process.md)。它是特殊的[Lévy 过程（Lévy process）](Levy-process.md)。[^1]

## 指数等待时间与到达时刻

设 $\lambda>0$，$E_1,E_2,\ldots$ 独立同分布为速率 $\lambda$ 的指数分布，令 $T_n=\sum_{j=1}^nE_j$，$N_t=\sum_{n\ge1}1_{\{T_n\le t\}}$。则 $T_n\to\infty$ 几乎必然，且 $N$ 为上述 Poisson 过程。$T_n$ 称第 $n$ 次到达时刻（arrival time），$E_n$ 称第 $n$ 个等待时间（interarrival time）。[^1]

> [!proof]- 计数分布与独立增量
> 由[强大数定律（Strong law of large numbers）](Strong-law-of-large-numbers.md)，$T_n/n\to1/\lambda$ 几乎必然，故每个有界时间区间只有有限次到达。由卷积归纳，$T_n$ 在 $(0,\infty)$ 上的密度为 $\lambda^n u^{n-1}e^{-\lambda u}/(n-1)!$。对 $n\ge1$，
> $$
> P(N_t=n)=\int_0^t\frac{\lambda^n u^{n-1}e^{-\lambda u}}{(n-1)!}\,e^{-\lambda(t-u)}\,du
> =e^{-\lambda t}\frac{(\lambda t)^n}{n!}.
> $$
> 当 $n=0$ 时，用 $P(E_1>t)=e^{-\lambda t}$。
>
> 记 $T_0=0$。在 $\{N_s=n\}$ 上，至 $s$ 的历史给出 $T_1,\dots,T_n$ 和 $E_{n+1}>s-T_n$。给定这些信息，对 $v\ge0$，由指数分布的无记忆性，
> $$
> P(E_{n+1}>s-T_n+v\mid E_1,\dots,E_n,\ E_{n+1}>s-T_n)=e^{-\lambda v}.
> $$
> 此后各等待时间仍独立同分布，且独立于上述信息和剩余等待时间。故从 $s$ 起的增量过程独立于过去且与原过程同分布。

## 例：速率与到达时刻

取独立的速率一指数变量 $E_k$。速率 $\lambda>0$ 时第 $n$ 次到达时刻可以取为 $(E_1+\cdots+E_n)/\lambda$。例如把速率从 $2$ 增加到 $4$，所有到达时刻都减半。到固定时刻的累计次数均值就会加倍，一条模拟路径上的实际计数则未必恰好加倍。

## 补偿 Poisson 过程与二次变差

$\mathbb EN_t=\operatorname{Var}(N_t)=\lambda t$。相对于自然滤过，补偿 Poisson 过程（compensated Poisson process）$M_t=N_t-\lambda t$ 是平方可积[鞅（Martingale）](Martingale.md)，因为 $\mathbb E[N_t-N_s\mid\mathcal F_s]=\lambda(t-s)$。其二次变差为 $[M]_t=N_t$，可预测二次变差为 $\langle M\rangle_t=\lambda t$，两者含义见[可预测二次变差（Predictable quadratic variation）](Predictable-quadratic-variation.md)。[^2] 事实上，$M$ 每次跳跃的大小都是 $1$，故平方跳跃之和为 $N_t$。又 $E[(M_t-M_s)^2\mid\mathcal F_s]=\lambda(t-s)$，因此 $M_t^2-\lambda t$ 是鞅。

## 叠加与稀疏化

叠加（superposition）是将相互独立、速率分别为 $\lambda_1,\lambda_2$ 的 Poisson 过程相加。所得过程的增量仍独立，且相同区间上两个独立 Poisson 变量的和服从参数相加的 Poisson 分布，故新速率为 $\lambda_1+\lambda_2$。稀疏化（thinning）是以概率 $p\in[0,1]$ 逐次独立保留每个到达点，所用选择还与原过程独立。保留计数与舍弃计数是独立的 Poisson 过程，速率分别为 $p\lambda,(1-p)\lambda$。[^1][^3]

> [!proof]- 稀疏化的联合生成函数
> 取 $0\le z,w\le1$。固定长度 $t$ 的区间，给定总计数 $N$ 后，各次独立分类，故保留数 $K$ 与删除数 $R$ 满足 $E[z^Kw^R\mid N]=(pz+(1-p)w)^N$。对 Poisson 分布求和得到 $E[z^Kw^R]=\exp(\lambda tp(z-1))\exp(\lambda t(1-p)(w-1))$。它分解为两个 Poisson 生成函数；不相交时间区间使用独立增量，得到整个过程结论。

非齐次 Poisson 过程的速率可以是非负局部可积函数 $\lambda(u)$，区间 $(s,t]$ 的计数参数为 $\int_s^t\lambda(u)\,du$，一般没有平稳增量。即使所有 $N_t$ 都有规定的边缘分布，也仍需验证增量独立性。例如若用同一均匀随机变量 $U$ 取各个 $\operatorname{Poisson}(t)$ 分布的分位数，则 $P(N_1=0,N_2=1)=e^{-1}-e^{-2}$，而单位速率 Poisson 过程的相应概率为 $e^{-2}$。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§3.7，第 175–178 页，指数等待时间构造与 Theorem 3.7.4（独立分类）。

[^2]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，第 49 页，Example 1.3.9。第 85 页，Exercise 2.1.4。第 257 页，式 (4.15)（取单位跳跃）。

[^3]: Günter Last 与 Mathew Penrose，[Lectures on the Poisson Process](https://stoch.math.kit.edu/img/Last/lastpenrose2017.pdf)，Theorem 3.3（Superposition theorem）及 Corollary 5.9（Thinning theorem）。
