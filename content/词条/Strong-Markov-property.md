---
title: "强 Markov 性（Strong Markov property）"
aliases: ["强 Markov 性", "Strong Markov property"]
type: theorem
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



强 Markov 性（strong Markov property）把确定时刻的 Markov 性推广到停时。离散时间和连续时间中，保证这一性质成立的条件有所不同。[^1][^2][^3]

## 定义

设 $X$ 为适应于滤过 $(\mathcal F_t)$ 的渐进可测 [Markov 过程（Markov process）](Markov-process.md)，其[转移半群（transition semigroup）](Chapman-Kolmogorov-equations.md)为 $(P_t)$。若对每个[停时（Stopping time）](Stopping-time.md) $T$、每个 $t\ge0$ 与有界可测函数 $f$，在 $\{T<\infty\}$ 上几乎必然有下式，则称 $X$ 具有强 Markov 性。
$$
\mathbb E[f(X_{T+t})\mid\mathcal F_T]=P_tf(X_T).
$$
当 $P(T=\infty)>0$ 时，把左侧被取条件期望的变量及右侧函数值在 $\{T=\infty\}$ 上都定义为零。这里 $\mathcal F_T$ 为停时处的 $\sigma$-代数。对 $T+t_1,\ldots,T+t_m$ 依次用该式，再用单调类定理，可得多个时刻的条件分布。取由坐标映射生成的路径 $\sigma$-代数，还可推广到有界可测的路径泛函。[^1][^2]

## 例：简单对称随机游动的首次到达时刻

从 $0$ 开始作简单对称[随机游动（Random walk）](Random-walk.md)，$T$ 为首次到达 $3$ 的时刻。由常返性 $T$ 几乎必然有限。在已知 $\mathcal F_T$ 后，有 $P(X_{T+2}=3\mid\mathcal F_T)=P_3(X_2=3)=1/2$。两种可行增量序列分别为 $(1,-1)$ 和 $(-1,1)$。

## 离散时间 Markov 链的强 Markov 性

时间齐次的离散时间[Markov 链（Markov chain）](Markov-chain.md)相对于其自然滤过具有强 Markov 性。下式以 $P$ 表示一步转移核，此处的 $t=k$ 取非负整数。[^1]

> [!proof]- 证明
> 取整数 $k\ge0$、有界可测 $f$ 和 $A\in\mathcal F_T$。由停时处 $\sigma$-代数的定义，$A\cap\{T=n\}\in\mathcal F_n$。在此事件上 $X_{T+k}=X_{n+k}$，故确定时刻的 Markov 性给出
> $$
> \begin{aligned}
> E[1_{A\cap\{T=n\}}f(X_{T+k})]
> &=E[1_{A\cap\{T=n\}}E[f(X_{n+k})\mid\mathcal F_n]]\\
> &=E[1_{A\cap\{T=n\}}P^kf(X_n)].
> \end{aligned}
> $$
> 对 $n\ge0$ 求和，得到
> $$
> E[1_A1_{\{T<\infty\}}f(X_{T+k})]
> =E[1_A1_{\{T<\infty\}}P^kf(X_T)].
> $$
> 各项绝对值之和的期望至多为 $\|f\|_\infty P(T<\infty)$，所以交换和与期望合法。右侧变量为 $\mathcal F_T$-可测，因而这正是条件期望定义。[^4]

## Brownian 运动与 Feller 过程

对标准[Brownian 运动（Brownian motion）](Brownian-motion.md)及其通常增广自然滤过，若 $T<\infty$ 几乎必然，则 $(B_{T+t}-B_T)_{t\ge0}$ 是独立于 $\mathcal F_T$ 的标准 Brownian 运动。[^1][^2][^3] 若只假定 $P(T<\infty)>0$，相应结论在 $P(\,\cdot\mid T<\infty)$ 下成立。

> [!proof]- Brownian 版本的证明
> 先设 $T$ 为可数值停时，取值于 $\{r_1,r_2,\ldots\}$。固定 $0\le t_1<\cdots<t_m$，对任意 $A\in\mathcal F_T$ 和有界连续 $g:(\mathbb R^d)^m\to\mathbb R$，记
> $$
> c_g=E\,g(B_{t_1}-B_0,\ldots,B_{t_m}-B_0).
> $$
> 因为 $A\cap\{T=r_j\}\in\mathcal F_{r_j}$，在每个事件上使用确定时刻的独立平稳增量，并对 $j$ 求和，得到
> $$
> \begin{aligned}
> &E\!\left[1_Ag(B_{T+t_1}-B_T,\ldots,B_{T+t_m}-B_T)\right]\\
> &\quad=\sum_j E\!\left[1_{A\cap\{T=r_j\}}
> g(B_{r_j+t_1}-B_{r_j},\ldots,B_{r_j+t_m}-B_{r_j})\right]\\
> &\quad=\sum_j P(A\cap\{T=r_j\})c_g=P(A)c_g.
> \end{aligned}
> $$
> 这一步不要求停时有界；$T<\infty$ 几乎必然以及 $g$ 有界已保证可数求和合法。
>
> 对一般的几乎必然有限停时，令 $T_n=2^{-n}\lceil2^nT\rceil$。它是可数值停时，因为对任意 $r\ge0$，
> $$
> \{T_n\le r\}=\{T\le2^{-n}\lfloor2^nr\rfloor\}\in\mathcal F_r.
> $$
> 并且 $T_n\downarrow T$，$\mathcal F_T\subseteq\mathcal F_{T_n}$。因而对同一个 $A\in\mathcal F_T$，第一步等式适用于每个 $T_n$。路径连续性给出
> $$
> (B_{T_n+t_j}-B_{T_n})_{j=1}^m\longrightarrow
> (B_{T+t_j}-B_T)_{j=1}^m\quad\text{几乎必然}.
> $$
> 由于 $g$ 有界连续，支配收敛允许令 $n\to\infty$，仍得到期望等于 $P(A)c_g$。有界连续函数确定有限维分布；再由单调类论证推广到所有有界 Borel 函数 $g$，便证明未来增量向量具有固定的 Brownian 分布并独立于 $\mathcal F_T$。
>
> 最后，未来增量过程的路径连续，且连续路径空间的 Borel $\sigma$-代数由有理时刻的坐标生成。因此在有限维柱集上得到的独立性，通过 $\pi$–$\lambda$ 定理推广到整个未来路径，得到结论。[^4]

Le Gall 的 Theorem 6.17 取局部紧、可度量且可写为可数个紧集之并的状态空间。若对每个起点 $x$，同一 càdlàg 过程在 $P_x$ 下从 $x$ 出发且是具有共同[Feller 半群（Feller semigroup）](Feller-semigroup.md)的 Markov 过程，则强 Markov 公式对右连续化滤过的停时成立。此处转移核为概率核，$P_t(x,E)=1$。Theorem 6.15 另行处理 càdlàg 修改的存在性。[^2][^3]

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，第 277、368–369 页，Theorem 5.2.5（离散链）和 Theorem 7.3.9（Brownian 运动）。

[^2]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 34、164、169 页，Theorems 2.20、6.15、6.17。

[^3]: Russell Lyons，*Stochastic Calculus: Lecture notes based on the book by J.-F. Le Gall*，课程讲义，2025 年 8 月 10 日，第 16、97 页，Theorems 2.20、6.17。

[^4]: 个人笔记，*Lecture Notes on Stochastic Processes*，第 59、115–117 页，Theorems 3.13、5.29。
