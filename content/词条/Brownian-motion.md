---
title: "Brownian 运动（Brownian motion）"
aliases: ["Brownian 运动", "Brownian motion", "布朗运动", "Wiener过程", "Wiener process", "Wiener测度", "Wiener measure"]
type: concept
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



标准 Brownian 运动（布朗运动，又称 Wiener 过程，Wiener process）从原点出发，路径连续，不相交时间区间上的增量相互独立，每个增量服从均值为零、方差等于区间长度的正态分布。以下先讨论一维情形。[^2][^1][^4]

## 定义

一维标准 Brownian 运动 $B=(B_t)_{t\ge0}$ 满足 $B_0=0$ 几乎必然、路径连续，并且对 $0=t_0<t_1<\cdots<t_n$，增量 $B_{t_j}-B_{t_{j-1}}$ 相互独立，分布为 $N(0,t_j-t_{j-1})$。

等价地，它是均值零、协方差 $\mathbb E[B_sB_t]=\min(s,t)$ 的连续[高斯过程（Gaussian process）](Gaussian-process.md)。$d$ 维标准 Brownian 运动由 $d$ 个独立一维标准 Brownian 运动组成，其增量协方差为 $(t-s)I_d$，其中 $I_d$ 为 $d$ 阶单位矩阵。

给定[滤过（Filtration）](Filtration.md) $(\mathcal F_t)$ 时，称 $B$ 为相对于该滤过的 Brownian 运动，还要求 $B$ 适应此滤过且每个 $0\le s<t$ 都有 $B_t-B_s$ 独立于 $\mathcal F_s$。自然滤过及其通常增广具有这一性质。若一开始就把 $B_1$ 加入 $\mathcal F_0$，则 $B_1-B_0$ 不再独立于 $\mathcal F_0$。

在连续路径空间 $C([0,\infty),\mathbb R^d)$ 上取紧集上一致收敛的拓扑及其 Borel $\sigma$-代数。标准 Brownian 运动在该空间上的分布称为 Wiener 测度（Wiener measure）。[^1]

## 例：相邻时间区间上的增量

固定 $t\ge0$ 和 $h>0$。由 $B_{t+2h}-B_t=(B_{t+h}-B_t)+(B_{t+2h}-B_{t+h})$，右侧两个独立的 $N(0,h)$ 随机变量之和服从 $N(0,2h)$。因此在一条样本路径上把相邻的两个增量相加，所得的粗网格取值与细网格在公共时刻的取值相同。

## 存在性与尺度变换

函数 $(s,t)\mapsto\min(s,t)$ 是半正定的，因为它等于 $L^2([0,\infty))$ 中 $\mathbf1_{[0,s]}$ 与 $\mathbf1_{[0,t]}$ 的内积。由此确定一族相容的中心高斯有限维分布，再用 [Kolmogorov 扩张定理（Kolmogorov extension theorem）](Kolmogorov-extension-theorem.md) 构造过程。若 $Z\sim N(0,1)$，则对 $p>0$ 有
$$
\mathbb E|B_t-B_s|^p=c_p|t-s|^{p/2},\qquad c_p=\mathbb E|Z|^p,
$$
取 $p>2$，由 [Kolmogorov 连续性定理（Kolmogorov continuity theorem）](Kolmogorov-continuity-theorem.md) 可得连续修改。[^1][^3]

对 $c>0$，过程 $(c^{-1/2}B_{ct})_{t\ge0}$ 仍是标准 Brownian 运动。它是中心连续高斯过程，且协方差为 $c^{-1}\min(cs,ct)=\min(s,t)$。这就是 Brownian 运动的尺度变换（scaling）。同理，$-B$ 与 $B$ 同分布。[^2]

## 鞅与样本路径

若 $B$ 是相对于 $(\mathcal F_t)$ 的标准 Brownian 运动，则 $B_t$、$B_t^2-t$ 和 $\exp(\theta B_t-\theta^2t/2)$（$\theta\in\mathbb R$）都是[鞅（Martingale）](Martingale.md)。[^2]

> [!proof]- 证明
> 令 $Y=B_t-B_s$，其中 $0\le s<t$。它独立于 $\mathcal F_s$，且 $EY=0$、$EY^2=t-s$、$Ee^{\theta Y}=e^{\theta^2(t-s)/2}$。因此三个过程都可积，且
> $$
> \begin{aligned}
> E[B_t\mid\mathcal F_s]&=B_s,\\
> E[B_t^2-t\mid\mathcal F_s]&=B_s^2+2B_s EY+EY^2-t=B_s^2-s,\\
> E[e^{\theta B_t-\theta^2t/2}\mid\mathcal F_s]&=e^{\theta B_s-\theta^2t/2}Ee^{\theta Y}=e^{\theta B_s-\theta^2s/2}.
> \end{aligned}
> $$

几乎必然地，路径在每个紧区间上对所有 $0<\alpha<1/2$ 都是[Hölder 连续（Hölder continuous）](Metric-space.md#Hölder%20连续)的，却处处不可微，在每个非退化区间上总变差均为无穷大。对固定的 $\alpha$，在上述矩估计中取 $p>1/(1/2-\alpha)$ 即可得到 Hölder 连续性。不可微性和无穷总变差分别见 Durrett 的 Theorem 7.1.6 和 Le Gall 的 Corollary 2.17。[^2][^1] 沿二等分得到的网格，平方增量之和几乎必然收敛到区间长度，见[二次变差（Quadratic variation）](Quadratic-variation.md)。

由[强 Markov 性（Strong Markov property）](Strong-Markov-property.md)可证明[反射原理（Reflection principle）](Reflection-principle.md)，进而求出[Brownian 首达时刻（Brownian hitting times）](Brownian-hitting-times.md)的分布。给定终点的条件分布见[Brownian 桥（Brownian bridge）](Brownian-bridge.md)。

由于路径具有无穷总变差，不能直接将 $dB_t$ 解释为样本路径所确定的有限符号测度。以 Brownian 运动为积分过程的构造见[随机积分（Stochastic integral）](Stochastic-integral.md)。

Brownian 路径加上一个确定性函数后，其概率律何时与原来的 Wiener 测度等价，见[Cameron–Martin 定理（Cameron–Martin theorem）](Cameron-Martin-theorem.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 20、22、27–28、32、37、50 页，Propositions 2.3、2.5，Corollary 2.11，Definition 2.12，Wiener measure，Corollary 2.17，Definition 2.24 及关于滤过的定义。

[^2]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§7.1，第 353–358 页，式 (7.1.1) 及 Theorems 7.1.5–7.1.6。§7.5，第 376–377 页，Theorems 7.5.2、7.5.4、7.5.6。

[^3]: Russell Lyons，*Stochastic Calculus: Lecture notes based on the book by J.-F. Le Gall*，课程讲义，2025 年 8 月 10 日，第 7、10–11 页，Proposition 2.3、Theorem 2.9、Definition 2.12。

[^4]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 203 页（Wiener process）。
