---
title: "Dambis–Dubins–Schwarz 定理（Dambis–Dubins–Schwarz theorem）"
aliases:
  - "Dambis–Dubins–Schwarz 定理"
  - "Dambis–Dubins–Schwarz theorem"
  - "DDS theorem"
  - "时间变换"
  - "Time change"
type: theorem
tags:
  - probability
  - stochastic-calculus
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Dambis–Dubins–Schwarz 定理把从零出发的一维连续局部鞅表示为以其[二次变差（Quadratic variation）](Quadratic-variation.md)作时间变换（time change）的[Brownian 运动（Brownian motion）](Brownian-motion.md)。[^1][^2]

## 定理

设滤过 $(\mathcal F_t)$ 满足通常条件，$M$ 是实值连续[局部鞅（Local martingale）](Local-martingale.md)，$M_0=0$，且 $[M]_\infty:=\lim_{t\to\infty}[M]_t=\infty$ 几乎必然。对每个 $u\ge0$ 定义
$$
\tau_u=\inf\{t\ge0:[M]_t>u\},\qquad W_u=M_{\tau_u}.
$$
则 $W$ 相对于时间变换后的滤过 $\mathcal G_u=\mathcal F_{\tau_u}$ 是标准 Brownian 运动，并且
$$
M_t=W_{[M]_t}\quad\text{对所有 }t\ge0\text{ 几乎必然成立}.
$$
这里 $\mathcal F_\tau$ 是[停时 σ-代数（stopping-time sigma-algebra）](Stopping-time.md)。Revuz 与 Yor 取上式中的严格不等号。Le Gall 在证明中改用 $\inf\{t:[M]_t\ge u\}$，两种选择给出的 $M$ 的值几乎必然相同。[^1][^2]

> [!proof]- 证明
> 记 $A=[M]$。因 $A$ 连续、适应且单调不减，$\{\tau_u<t\}=\{A_t>u\}$（$t>0$），滤过的右连续性给出 $\tau_u$ 为停时。由 $A_\infty=\infty$ 可得 $\tau_u<\infty$ 且 $A_{\tau_u}=u$。
>
> 先证 $M$ 在 $A$ 为常数的每个区间上也是常数。对固定有理数 $0\le a<b$，令 $N_t=M_t-M_{t\wedge a}$，则 $[N]_t=A_t-A_{t\wedge a}$。取 $S_\varepsilon=\inf\{t:[N]_t\ge\varepsilon\}$，停止后的鞅二次变差不超过 $\varepsilon$，因而对 $a\le t\le b$ 有
> $$
> E[\mathbf1_{\{A_b=A_a\}}N_t^2]\le E[N_{t\wedge S_\varepsilon}^2]
> =E\!\left([N]_{t\wedge S_\varepsilon}\right)\le\varepsilon.
> $$
> 令 $\varepsilon\downarrow0$，先取有理 $t$ 再用连续性，最后对有理端点取可数交，便得同时对所有这样的区间成立的结论。反过来，若 $M$ 在某区间为常数，则以有理端点子区间上的平方增量和逼近二次变差，从依概率收敛取几乎必然收敛的子列，同样用可数性和连续性可得 $A$ 在该区间为常数。[^1]
>
> 因此即使 $u\mapsto\tau_u$ 有跳跃，$M$ 在跳过的整个区间上也为常数。由连续性，$W$ 路径连续、$W_0=0$，且 $M_{\tau_{A_t}}=M_t$。给定整数 $n$，停止过程 $M^{\tau_n}$ 的二次变差至多为 $n$。由 Le Gall 的 Theorem 4.13，$M^{\tau_n}$ 和 $(M^{\tau_n})^2-A^{\tau_n}$ 都是一致可积鞅。对 $0\le r\le s\le n$，由[可选停止定理（Optional stopping theorem）](Optional-stopping-theorem.md)，
> $$
> E[W_s\mid\mathcal G_r]=W_r,\qquad E[W_s^2-s\mid\mathcal G_r]=W_r^2-r.
> $$
> 再用[Lévy 的 Brownian 运动刻画（Lévy characterization of Brownian motion）](Levy-characterization.md)即得结论。

## 例：确定的时间变换

取相对于一维标准 Brownian 运动 $B$ 的积分 $M_t=\int_0^t2s\,dB_s$，则 $[M]_t=\int_0^t4s^2\,ds=4t^3/3$。因此 $\tau_u=(3u/4)^{1/3}$，$W_u=M_{\tau_u}$ 是标准 Brownian 运动，且 $M_t=W_{4t^3/3}$。

## 二次变差的极限有限时

在事件 $\{A_\infty<\infty\}$ 上，$M_t$ 几乎必然收敛，记极限为 $M_\infty$。可在扩大的概率空间上取独立于原过程的标准 Brownian 运动 $\widehat B$。对 $u<A_\infty$ 仍取 $W_u=M_{\tau_u}$，在 $u\ge A_\infty$ 时取 $W_u=M_\infty+\widehat B_{u-A_\infty}$，仍得到上述表示。[^2]

## 随机积分的时间变换

若 $\sigma$ 可预测且 $\int_0^t\sigma_s^2\,ds<\infty$ 对每个有限 $t$ 几乎必然成立，则 $M_t=\int_0^t\sigma_s\,dB_s$ 的二次变差是 $A_t=\int_0^t\sigma_s^2\,ds$。定理并未断言 $W$ 与 $A$ 独立。例如取 $M_t=B_{t\wedge T_1}$，其中 $T_1$ 为 $B$ 首次达到 $1$ 的时刻。此时 $A_\infty=T_1$ 亦是 $W$ 首次达到 $1$ 的时刻，故它是 $W$ 的非常数可测函数。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，§5.3.2，第 121–123 页，Theorem 5.13、Lemma 5.14。停止后的一致可积性见 Theorem 4.13。

[^2]: Daniel Revuz 与 Marc Yor，*Continuous Martingales and Brownian Motion*，第 3 版，Grundlehren der mathematischen Wissenschaften 293，Springer，1999，第 V 章 §1，第 181–182 页，Theorems (1.6)–(1.7)（严格不等号定义的逆、DDS Brownian motion 及概率空间的扩大）。
