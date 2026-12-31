---
title: "上穿不等式（Upcrossing inequality）"
aliases: ["上穿不等式", "Upcrossing inequality", "上穿次数", "Number of upcrossings"]
type: theorem
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



上穿不等式（upcrossing inequality）给出下鞅在有限时间内完成区间 $[a,b]$ 的上穿次数的期望上界。[^1]

## 上穿次数与上穿不等式

设 $a<b$，令 $T_0=-1$。对 $j\ge1$ 递归定义
$$
T_{2j-1}=\inf\{k>T_{2j-2}:X_k\le a\},\qquad
T_{2j}=\inf\{k>T_{2j-1}:X_k\ge b\},
$$
其中 $k\in\mathbb N_0$，$\inf\varnothing=\infty$。截至时刻 $n$ 的上穿次数（number of upcrossings）为 $U_n[a,b]=\sum_{j\ge1}\mathbf1_{\{T_{2j}\le n\}}$。尚未到达 $b$ 的最后一段不计。[^1]

若 $(X_k)_{k=0}^n$ 是可积[下鞅（Submartingale）](Martingale.md)，记 $x^+=\max(x,0)$，则
$$
(b-a)\mathbb EU_n[a,b]
\le\mathbb E(X_n-a)^+-\mathbb E(X_0-a)^+.
$$

> [!proof]- 证明
> 令 $Y_k=a+(X_k-a)^+=\max(a,X_k)$。凸且单调不减的变换保持下鞅，且 $Y$ 与 $X$ 的上穿次数相同。
>
> 令 $H_k=\sum_{j\ge1}\mathbf1_{\{T_{2j-1}<k\le T_{2j}\}}$。这些区间不重叠，故 $H_k\in\{0,1\}$。事件 $\{T_{2j-1}\le k-1\}\cap\{T_{2j}>k-1\}$ 属于 $\mathcal F_{k-1}$，因此 $H$ 可预测。每段完整上穿中 $Y$ 从 $a$ 增至至少 $b$，未完成的最后一段增量也非负。故 $G_n=\sum_{k=1}^n H_k(Y_k-Y_{k-1})\ge(b-a)U_n[a,b]$。
>
> 系数 $1-H_k$ 非负、有界且可预测，故相应的[鞅变换（martingale transform）](Martingale.md)为从零出发的下鞅。由
> $$
> Y_n-Y_0=G_n+\sum_{k=1}^n(1-H_k)(Y_k-Y_{k-1})
> $$
> 得 $\mathbb EG_n\le\mathbb E(Y_n-Y_0)$，完成证明。

## 例：有限序列的上穿次数

以 $0$ 为首项下标。对数列 $0,2,1,3,0,1,2$，取 $a=0,b=2$，有 $(T_1,T_2)=(0,1)$、$(T_3,T_4)=(4,6)$，所以 $U_6[0,2]=2$。下标 $2$ 处的值为 $1>0$，不能从这一项开始计一次新的上穿。

## 下鞅的几乎必然收敛

若 $\sup_n\mathbb EX_n^+<\infty$，每个固定有理数对 $a<b$ 的上穿总次数有有限期望，从而几乎必然有限。对可数个有理数对取交，排除 $\liminf X_n<\limsup X_n$ 的可能；再检查极限的有限性，就得到鞅收敛结论。证明与有限性条件集中在[鞅收敛定理（Martingale convergence theorem）](Martingale-convergence-theorem.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§4.2，第 220–222 页，Theorem 4.2.10 前的停时定义及 Theorems 4.2.10–4.2.11。
