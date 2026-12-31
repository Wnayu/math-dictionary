---
title: "Wald 恒等式（Wald identity）"
aliases: ["Wald恒等式", "Wald identity"]
type: "theorem"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



Wald 恒等式（Wald’s identity）给出独立同分布随机变量在停时处的部分和的期望。Durrett 称为 Wald’s equation。[^1][^3]

## Wald 等式

设 $X_1,X_2,\ldots$ 独立同分布且 $E|X_1|<\infty$，$\mathcal F_0=\{\varnothing,\Omega\}$，$\mathcal F_n=\sigma(X_1,\ldots,X_n)$。若 $T$ 为非负整数值[停时（Stopping time）](Stopping-time.md)，$ET<\infty$，约定 $S_0=0$，则 $S_T=\sum_{k=1}^TX_k$ 可积，且 $ES_T=EX_1\,ET$。[^1]

> [!proof]- 证明
> 因为 $\{T\ge k\}=\{T>k-1\}\in\mathcal F_{k-1}$，它独立于 $X_k$。由 Tonelli，
> $$
> E\sum_{k\ge1}|X_k|1_{\{T\ge k\}}=\sum_{k\ge1}E|X_1|P(T\ge k)=E|X_1|ET<\infty.
> $$
> 因此可以对有符号和交换求和与期望，得到 $ES_T=\sum_{k\ge1}EX_1P(T\ge k)=EX_1ET$。

> [!proof]- 用停止鞅证明
> 记 $\mu=EX_1$、$M_n=S_n-n\mu$，则 $M_n$ 是可积鞅。为说明可以在 $T$ 处停止，注意[^2]
> $$|M_{n\wedge T}|\le\sum_{k\ge1}|X_k-\mu|1_{\{T\ge k\}}=:H.$$
> 停时性使 $\{T\ge k\}\in\mathcal F_{k-1}$ 独立于 $X_k$，故 Tonelli 给出
> $$EH=\sum_{k\ge1}E|X_1-\mu|P(T\ge k)=E|X_1-\mu|ET<\infty.$$
> 对有界停时 $n\wedge T$ 应用[可选停止定理（Optional stopping theorem）](Optional-stopping-theorem.md)，得 $EM_{n\wedge T}=EM_0=0$。又 $T<\infty$ 几乎必然，控制收敛给出 $EM_T=0$，即 $ES_T=\mu ET$。可积控制变量 $H$ 也说明停止后的鞅族一致可积。

## 例：首次成功的等待时间

记 $\xi_k$ 为第 $k$ 次试验成功的指示变量，假设各次试验独立且成功概率均为 $p\in(0,1]$。令 $T=\inf\{k\ge1:\xi_k=1\}$。由 $P(T>k)=(1-p)^k$ 可知 $\mathbb E T<\infty$。又 $S_T=\sum_{k=1}^T\xi_k=1$ 几乎必然，故 $1=p\mathbb E T$，即 $\mathbb E T=1/p$。

## 反例：期望为无穷的停时

对从零出发的简单对称随机游动，首次到达 $1$ 的时刻 $T$ 几乎必然有限且 $S_T=1$，但 $EX_1=0$。这里 $ET=\infty$，故不符合命题条件。若只保留 $T<\infty$ 几乎必然，就会错误地得到 $ES_T=0$。首达时刻性质见[随机游动（Random walk）](Random-walk.md)。

## 更新过程的首次越过时间

考虑[更新过程（Renewal process）](Renewal-process.md)，设 $X_i$ 独立同分布、非负且 $0<\mathbb E X_1<\infty$，$S_n=\sum_{k=1}^n X_k$。对固定 $t\ge0$ 令 $K(t)=\inf\{n\ge1:S_n>t\}$。由于 $\{K(t)\le n\}=\{S_n>t\}$，$K(t)$ 是停时。反之，若记 $N(t)=K(t)-1$，则 $\{N(t)\le n\}=\{S_{n+1}>t\}$ 一般不属于 $\mathcal F_n$。Durrett 在 §2.6 把初始时刻 $0$ 计入更新次数，他的 $N_t$ 是这里的 $K(t)$。[^1]

取 $\delta>0$ 使 $p=P(X_1>\delta)>0$，再取正整数 $m$ 使 $m\delta>t$。把增量每 $m$ 个分为一组，只要有一组全都大于 $\delta$，到该组末累积和就已超过 $t$。于是 $P(K(t)>jm)\le(1-p^m)^j$，保证 $\mathbb E K(t)<\infty$。由 Wald 等式，$\mathbb E S_{K(t)}=\mathbb E X_1\,\mathbb E K(t)>t$。相关极限见[更新定理（Renewal theorem）](Renewal-theorem.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，第 92–93、257 页，Theorems 2.6.2、4.8.6（Wald’s equation）及 Theorem 2.6.3 的证明。

[^2]: 个人笔记，*Lecture Notes on Stochastic Processes*，第 50 页，Theorem 2.80。

[^3]: Frank E. Beichelt，*Stochastic Processes in Science, Engineering, and Finance*，2006，Theorem 1.3 后式 (1.125) 至 (1.127) 的讨论，分别使用 Wald’s identity 和 Wald’s equation。
