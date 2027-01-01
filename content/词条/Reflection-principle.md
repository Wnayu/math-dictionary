---
title: "反射原理（Reflection principle）"
aliases: ["反射原理", "Reflection principle", "Brownian反射原理", "Brownian reflection principle"]
type: theorem
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



设从原点出发的一维 Brownian 运动首次达到水平 $a$。将此后路径关于水平线 $y=a$ 反射，所得过程仍与原过程同分布。这一结果称为反射原理（reflection principle）。[^3][^1][^2]

## 最大值与终点的联合分布

设 $B$ 为从 $0$ 出发的一维标准[Brownian 运动（Brownian motion）](Brownian-motion.md)，$M_t=\sup_{0\le s\le t}B_s$。对 $t>0$、$a\ge0$、$b\le a$，
$$
P(M_t\ge a,\ B_t\le b)=P(B_t\ge2a-b).
$$
特别地，$P(M_t\ge a)=2P(B_t\ge a)$，所以 $M_t$ 与 $|B_t|$ 同分布。

> [!proof]- 证明
> 令 $T_a=\inf\{s:B_s=a\}$。若 $T_a=\infty$ 则保留整条路径。否则在 $T_a$ 及以前保留路径，在之后定义 $\widehat B_s=2a-B_s$。由[强 Markov 性（Strong Markov property）](Strong-Markov-property.md)，$T_a$ 后的增量独立于过去且为对称 Brownian 运动，故反射后的整个过程与 $B$ 同分布。
>
> 在 $\{T_a\le t\}$ 上，$B_t\le b$ 恰好对应 $\widehat B_t\ge2a-b$；反过来，由连续性，终点不低于 $2a-b\ge a$ 的路径必已达到 $a$。反射是自身的逆，因而给出第一式。取 $b=a$，再把 $\{M_t\ge a\}$ 按 $B_t<a$ 与 $B_t\ge a$ 分开；由于 $B_t$ 无原子，得到两倍的正态尾概率。

## 例：在时刻 1 以前达到水平 1 的概率

写 $\Phi$ 为标准正态分布函数。对 $t=a=1$，$P(B_1\ge1)=1-\Phi(1)\approx0.1587$，而 $P(M_1\ge1)=2[1-\Phi(1)]\approx0.3173$。差值是 $P(M_1\ge1,B_1<1)$，即在时刻 $1$ 以前曾达到水平 $1$、但终点低于 $1$ 的概率。

## 首达时刻的分布

对 $a>0$，$\{T_a\le t\}=\{M_t\ge a\}$，于是
$$
P(T_a\le t)=2\left[1-\Phi(a/\sqrt t)\right],
$$
因 $\{T_a=t\}\subseteq\{B_t=a\}$ 为零概率事件，上式也给出 Durrett 书中的 $P(T_a<t)$。[^3] 对 $t$ 求导、尾部积分及 Laplace 变换的详细计算见[Brownian 首达时刻（Brownian hitting times）](Brownian-hitting-times.md)。

若加入非零的常数漂移，增量分布不再关于零对称，上述反射证明便不适用。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 35–36 页，Theorem 2.21（最大值与终点的联合概率）。

[^2]: Russell Lyons，*Stochastic Calculus: Lecture notes based on the book by J.-F. Le Gall*，课程讲义，2025 年 8 月 10 日，第 16 页，Theorem 2.21。

[^3]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§7.4，第 372–373 页，Example 7.4.2（Reflection principle），式 (7.4.4)–(7.4.5)。
