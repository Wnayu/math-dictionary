---
title: "Lévy 过程（Lévy process）"
aliases: ["Lévy过程", "Lévy process", "独立平稳增量", "Stationary independent increments"]
type: "concept"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



Lévy 过程把独立平稳增量（stationary independent increments）和随机连续性（stochastic continuity）结合起来。它在每个固定时刻的分布均为[无限可分分布（Infinitely divisible distribution）](Infinitely-divisible-distribution.md)。[^1]

## 定义

按 Applebaum 的定义，$\mathbb R^d$ 值[随机过程（Stochastic process）](Stochastic-process.md) $L=(L_t)_{t\ge0}$ 称为 Lévy 过程，若满足以下条件。[^1]

1. $L_0=0$ 几乎必然。
2. 增量独立且平稳。具体说，对任意 $0\le t_0<\cdots<t_n$，$L_{t_j}-L_{t_{j-1}}$（$1\le j\le n$）相互独立，且对任意 $s,t\ge0$，$L_{s+t}-L_s$ 与 $L_t$ 同分布。
3. 过程随机连续，即对每个 $s\ge0$、$\varepsilon>0$，当 $t\to s$ 时 $P(|L_t-L_s|>\varepsilon)\to0$。

由前两项，$|L_t-L_s|$ 与 $|L_{|t-s|}|$ 同分布。因此第三项只需在原点右侧验证。满足这三项的过程有路径右连续且有左极限（càdlàg）的修改，以下讨论路径时取这种修改。此结论不要求初始给出的每个版本都已有这种路径。[^1]

## 例：带漂移的 Brownian 运动与独立的 Poisson 过程之和

取 $b\in\mathbb R$、$\sigma\ge0$。令 $X_t=bt+\sigma B_t+2N_t$，其中 $B$ 为标准布朗运动，$N$ 为速率 $\lambda$ 的泊松过程，二者相互独立。相隔 $h>0$ 的增量分布等于 $bh+\sigma B_h+2N_h$ 的分布。其均值是 $(b+2\lambda)h$，方差是 $(\sigma^2+4\lambda)h$。常数漂移只改变均值。

## 特征指数与卷积半群

令 $\mu_t=\mathcal L(L_t)$，则 $\mu_{s+t}=\mu_s*\mu_t$、$\mu_0=\delta_0$ 且 $\mu_t\Rightarrow\delta_0$ 当 $t\downarrow0$，构成[卷积半群（Convolution semigroup）](Convolution-semigroup.md)。每个 $\mu_t$ 无限可分，且
$$
E e^{iu^TL_t}=e^{t\psi(u)},
$$
其中 $\psi$ 是[Lévy–Khintchine 公式（Lévy–Khintchine formula）](Levy-Khintchine-formula.md)中固定截断约定下的指数。

> [!proof]- 半群与无限可分性
> 由独立平稳增量，$L_{s+t}=L_s+(L_{s+t}-L_s)$ 是两个独立变量之和，第二项具有分布 $\mu_t$，故 $\mu_{s+t}=\mu_s*\mu_t$。对每个 $n\ge1$，
> $$
> L_t=\sum_{j=1}^n\left(L_{jt/n}-L_{(j-1)t/n}\right)
> $$
> 是 $n$ 个独立同分布、分布均为 $\mu_{t/n}$ 的变量之和，所以 $\mu_t=\mu_{t/n}^{*n}$，证明无限可分性。
>
> 随机连续性给出 $L_t\to0$ 依概率（$t\downarrow0$），因而 $\mu_t\Rightarrow\delta_0$。固定 $u\in\mathbb R^d$，记 $\phi_t(u)=Ee^{iu^TL_t}$。为了说明时间连续性，任取 $\delta>0$，由 $|e^{iv}-1|\le\min\{|v|,2\}$，
> $$
> \begin{aligned}
> |\phi_t(u)-\phi_s(u)|
> &\le E|e^{iu^T(L_t-L_s)}-1|\\
> &\le |u|\delta+2P(|L_t-L_s|>\delta).
> \end{aligned}
> $$
> 先令 $t\to s$，再令 $\delta\downarrow0$，得到连续性。半群关系还给出 $\phi_{s+t}(u)=\phi_s(u)\phi_t(u)$、$\phi_0(u)=1$。它不会在有限时刻取零，否则 $\phi_t(u)=\phi_{t/n}(u)^n=0$ 会与 $\phi_{t/n}(u)\to1$ 矛盾。[^2]
>
> 还需把各个 $u$ 的指数选择统一起来。每个 $\mu_t$ 都无限可分，故由 [Lévy–Khintchine 公式（Lévy–Khintchine formula）](Levy-Khintchine-formula.md)有连续函数 $\psi_t:\mathbb R^d\to\mathbb C$，满足 $\psi_t(0)=0$、$\phi_t=e^{\psi_t}$。半群关系说明
> $$
> \psi_{s+t}(u)-\psi_s(u)-\psi_t(u)\in2\pi i\mathbb Z.
> $$
> 这里 $\mathbb Z$ 为全体整数；左端在[连通空间（connected space）](Topological-space.md) $\mathbb R^d$ 上连续，且在 $u=0$ 时等于零，所以恒等于零。因此 $\psi_{s+t}=\psi_s+\psi_t$，对每个非负有理数 $q$ 都有 $\psi_q=q\psi_1$。固定 $t\ge0$，取非负有理数 $q_n\to t$；利用已经证明的时间连续性，
> $$
> \phi_t(u)=\lim_n\phi_{q_n}(u)
> =\lim_n e^{q_n\psi_1(u)}=e^{t\psi_1(u)}.
> $$
> 取 $\psi=\psi_1$ 就得到连续且在零点为零的特征指数。这里不能对每个特征函数值独立取复对数主值。

## 其他例子与路径性质

确定性漂移 $bt$、[Brownian 运动（Brownian motion）](Brownian-motion.md)、[Poisson 过程（Poisson process）](Poisson-process.md)、[复合 Poisson 过程（Compound Poisson process）](Compound-Poisson-process.md)及[稳定分布（Stable distribution）](Stable-distribution.md)对应的稳定 Lévy 过程都是实例。不同时间的 $L_s,L_t$ 通常不独立；定义要求的是不交时间段的增量独立。

跳幅及到达强度由[Lévy 测度（Lévy measure）](Levy-measure.md)控制，路径分解见[Lévy–Itô 分解（Lévy–Itô decomposition）](Levy-Ito-decomposition.md)。是否有限变差与是否有限跳跃活动是两个不同问题，见[Lévy 过程的路径变差（Path variation of Lévy processes）](Levy-path-variation.md)。

## 相对于给定滤过的 Lévy 过程

给定[滤过（Filtration）](Filtration.md) $(\mathcal F_t)$，称 $L$ 是相对于该滤过的 Lévy 过程（$\mathcal F$-Lévy），还要求 $L$ 适应，且 $L_t-L_s$ 独立于 $\mathcal F_s$（$0\le s<t$）。自然滤过的通常增广保留此性质。[^3] 例如，对非退化的 $L_1$，若一开始就把 $L_1$ 加入 $\mathcal F_0$，则 $L_1-L_0$ 不再独立于 $\mathcal F_0$。在鞅、Markov 性及随机积分的论证中需要明确所用的滤过。

[概率论](../概率论导航.md)

## 参考文献

[^1]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，第 43–45 页，条件 (L1)–(L3)、Proposition 1.3.1、Theorem 1.3.3。第 64 页，Proposition 1.4.4。第 87–89 页，Theorems 2.1.8、2.1.10（路径修改与增广滤过）。

[^2]: 个人笔记，*Notes on Lévy Processes and Stochastic Calculus*，第 24–25 页，式 (1.15)–(1.16)；Proposition 1.2.1、Lemma 1.2.2、Theorem 1.2.3。

[^3]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 240 页，Corollary 13.8 之后关于 Lévy with respect to a filtration 的定义。
