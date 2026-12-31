---
title: "常返与暂留（Recurrence and transience）"
aliases: ["常返与暂留", "Recurrence and transience", "暂态", "Transient state", "正常返", "Positive recurrence", "零常返", "Null recurrence"]
type: concept
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



常返与暂留（recurrence and transience）按从一个状态出发后返回该状态的概率分类。对于常返状态，再按平均返回时间区分正常返和零常返。[^1][^2]

## 定义

对可数状态时间齐次[Markov 链（Markov chain）](Markov-chain.md)，在从 $x$ 出发的概率 $P_x$ 下令
$$
T_x^+=\inf\{n\ge1:X_n=x\}.
$$
取 $\inf\varnothing=\infty$。若 $P_x(T_x^+<\infty)=1$，称 $x$ 常返（recurrent）；小于 $1$ 则称暂留（transient，也译暂态）。常返状态若 $\mathbb E_xT_x^+<\infty$，称正常返（positive recurrent）；期望无穷则称零常返（null recurrent）。返回时刻从 $n=1$ 开始，不能把初始的访问算作返回。

## 返回概率与访问次数的分布

令 $r=P_x(T_x^+<\infty)$，$V_x=\sum_{n=0}^\infty\mathbf1_{\{X_n=x\}}$。反复使用[强 Markov 性（Strong Markov property）](Strong-Markov-property.md)，得 $P_x(V_x\ge k)=r^{k-1}$（$k\ge1$）。当 $r<1$ 时，$P_x(V_x=k)=(1-r)r^{k-1}$，$\mathbb E_x V_x=1/(1-r)$。当 $r=1$ 时，$P_x(V_x=\infty)=1$。Durrett 式 (5.3.1) 只计算正时间的访问次数，在 $P_x$ 下该次数为 $V_x-1$。[^1]

## 常返性与转移概率级数

记 $p^n(x,x)=P_x(X_n=x)$，其中 $p^0(x,x)=1$。由 Theorem 5.3.1，状态 $x$ 常返当且仅当
$$
\sum_{n=0}^\infty p^n(x,x)=\infty.
$$
暂留时，从 $x$ 出发访问 $x$ 的总次数几乎必然有限；常返时则几乎必然无穷。

> [!proof]- 证明
> 令 $T_0=0$，$T_j=\inf\{n>T_{j-1}:X_n=x\}$。按强 Markov 性，$P_x(T_{j+1}<\infty)=r P_x(T_j<\infty)$，所以 $P_x(V_x\ge k)=P_x(T_{k-1}<\infty)=r^{k-1}$。由 Tonelli 定理，$\sum_{n\ge0}p^n(x,x)=\mathbb E_x V_x=\sum_{k\ge1}P_x(V_x\ge k)$，后者在且仅在 $r=1$ 时发散。

## 沟通类的常返性与平稳分布

若 $x$ 常返且从 $x$ 可达 $y$，则 $y$ 也常返，且从 $y$ 出发几乎必然到达 $x$。因此同一沟通类的状态要么全部常返，要么全部暂留。[^1] 不可约可数链存在[平稳概率分布（Stationary probability distribution）](Stationary-distribution.md)，当且仅当有一个状态正常返，等价于所有状态正常返。有限不可约链总是正常返；无限状态空间上不能从常返推出正常返。

一维简单对称随机游动零常返，偏置的一维简单随机游动暂留；它们的计算见[随机游动（Random walk）](Random-walk.md)。过程在连续状态空间“访问某点”与“返回某邻域”的概念不相同，本条的逐点分类限于可数链。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§5.3，第 281–282 页，式 (5.3.1)、Theorems 5.3.1–5.3.3。§5.5，第 306 页，positive recurrent、null recurrent 和 Theorem 5.5.12。

[^2]: 个人笔记，*Lecture Notes on Stochastic Processes*，第 66–67、79 页，Definitions 3.33、3.72 及 Theorems 3.36、3.38、3.73。
