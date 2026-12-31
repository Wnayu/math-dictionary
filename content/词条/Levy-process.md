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



Lévy 过程以独立、平稳的增量推广 Brownian 运动与 Poisson 过程。它把[无限可分分布（Infinitely divisible distribution）](Infinitely-divisible-distribution.md)组织成连续时间的随机过程。

## 定义

本条采用 càdlàg 版本：$\mathbb R^d$ 值过程 $L=(L_t)_{t\ge0}$ 满足 $L_0=0$ 几乎必然；对 $0\le t_0<\cdots<t_n$，增量 $L_{t_j}-L_{t_{j-1}}$ 相互独立；$L_{s+t}-L_s$ 与 $L_t$ 同分布；且 $L_t-L_s\to0$ 依概率当 $t\to s$。其路径右连续并有左极限，详见[随机过程（Stochastic process）](Stochastic-process.md)。[^1]

若只从独立平稳增量及随机连续性开始，可构造 càdlàg 修改；“有一个好版本”不是说原来任意逐时刻定义的版本都自动有好路径。

## 三个来源的波动

令 $X_t=bt+\sigma B_t+2N_t$，其中 $B$ 为标准布朗运动，$N$ 为速率 $\lambda$ 的泊松过程，二者相互独立。相隔 $h$ 的增量分布等于 $bh+\sigma B_h+2N_h$ 的分布。其均值是 $(b+2\lambda)h$，方差是 $(\sigma^2+4\lambda)h$。常数漂移只改变均值。

## 特征指数与分布半群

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
> 先令 $t\to s$，再令 $\delta\downarrow0$，得到连续性。半群关系还给出 $\phi_{s+t}(u)=\phi_s(u)\phi_t(u)$、$\phi_0(u)=1$。连续的乘法半群方程因此具有形式 $\phi_t(u)=e^{tc(u)}$；特别地它不会在有限时刻取零，否则 $\phi_t(u)=\phi_{t/n}(u)^n=0$ 会与 $\phi_{t/n}(u)\to1$ 矛盾。[^2]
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
> 取 $\psi=\psi_1$ 就得到连续且在零点为零的统一特征指数。这里不能对每个特征函数值独立取复对数主值。

## 例与分类

确定性漂移 $bt$、[Brownian 运动（Brownian motion）](Brownian-motion.md)、[Poisson 过程（Poisson process）](Poisson-process.md)、[复合 Poisson 过程（Compound Poisson process）](Compound-Poisson-process.md)及[稳定分布（Stable distribution）](Stable-distribution.md)对应的稳定 Lévy 过程都是实例。不同时间的 $L_s,L_t$ 通常不独立；定义要求的是不交时间段的增量独立。

跳幅及到达强度由[Lévy 测度（Lévy measure）](Levy-measure.md)控制，路径分解见[Lévy–Itô 分解（Lévy–Itô decomposition）](Levy-Ito-decomposition.md)。是否有限变差与是否有限跳跃活动是两个不同问题，见[Lévy 过程的路径变差（Path variation of Lévy processes）](Levy-path-variation.md)。

## 滤过条件

相对于一个滤过称 $L$ 为 Lévy 过程时，还要求 $L$ 适应，且 $L_t-L_s$ 独立于 $\mathcal F_s$。在自然滤过的通常增广下可保留这一性质；任意加入未来信息则不保证。随机积分、Markov 性及鞅论证使用的正是这种与滤过相容的增量条件。

[概率论](../概率论导航.md)

## 参考文献

[^1]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第2版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，第43页；Proposition 1.3.1、Theorem 1.3.3、Proposition 1.4.4、Theorems 2.1.8、2.1.10。

[^2]: 个人笔记，*Notes on Lévy Processes and Stochastic Calculus*，式 (1.14)、(1.15)；Proposition 1.2.1、Lemma 1.2.2、Theorem 1.2.3。
