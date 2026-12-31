---
title: "更新过程（Renewal process）"
aliases: ["更新过程", "Renewal process", "更新函数", "Renewal function", "更新测度", "Renewal measure", "年龄", "Age", "剩余寿命", "Residual lifetime", "延迟更新过程"]
type: concept
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



更新过程（renewal process）由相继更新之间的等待时间确定。不同文献对是否把初始时刻记为一次更新有不同的约定。[^1][^2]

## 更新时刻、更新计数与更新测度

令 $\xi_1,\xi_2,\ldots$ 为独立同分布的严格正随机变量，称为更新间隔（interarrival times），共同分布函数为 $F$。设 $S_0=0$、$S_n=\sum_{k=1}^n\xi_k$，更新计数定义为
$$
N(t)=\max\{n\ge0:S_n\le t\},\qquad t\ge0.
$$
取 $\delta>0$ 使 $P(\xi_1>\delta)>0$。由独立性及 Borel–Cantelli 引理，几乎必然有无穷多个 $\xi_n>\delta$，因而 $S_n\to\infty$ 且每个有限时段的更新次数有限。对 Borel 集 $A\subseteq[0,\infty)$，定义更新测度（renewal measure）及其分布函数[^1]
$$
U(A)=\sum_{n=0}^\infty P(S_n\in A),\qquad U(t)=U([0,t])=1+\mathbb EN(t).
$$
初始时刻 $S_0=0$ 在 $U$ 中计入一次，在 $N$ 中不计。Durrett 及个人讲义采用 $N_t=\inf\{n:S_n>t\}=N(t)+1$，所以 $U(t)=\mathbb EN_t$。[^1][^2] Whitt 称 $m(t)=\mathbb EN(t)$ 为更新函数（renewal function）。在本文的约定下，$m(t)=U(t)-1$。[^3]

## 年龄、剩余寿命与周期长度

时刻 $t$ 所在的更新区间为 $[S_{N(t)},S_{N(t)+1})$。年龄（age）为 $A(t)=t-S_{N(t)}$，剩余寿命（residual lifetime）为 $R(t)=S_{N(t)+1}-t$，区间长度为 $A(t)+R(t)=\xi_{N(t)+1}$。[^1][^2] 若 $t$ 恰为更新时刻，则 $A(t)=0$，$R(t)$ 等于新开始的整个间隔长度。

若把初始更新时刻改为独立于 $(\xi_i)$ 的非负随机变量 $D$，令 $S_n^{(D)}=D+S_n$，就得到延迟更新过程（delayed renewal process）。[^1]

对原来的 $S_0=0$，若更新间隔服从参数 $\lambda>0$ 的指数分布，则 $N$ 为强度 $\lambda$ 的[Poisson 过程（Poisson process）](Poisson-process.md)。一般更新过程未必有独立增量。例如 $\xi_i$ 各以概率 $1/2$ 取 $1$ 或 $2$，则在 $N(1)=0$ 的条件下，第二个单位时间内一定有更新。而在 $N(1)=1$ 的条件下，第二个单位时间内有更新的概率为 $1/2$。

## 例：给定三个相邻的更新间隔

若前三次等待时间是 $2,5,3$，更新时刻为 $2,7,10$。在时刻 $8$ 有 $N(8)=2$，距上一次过去 $1$ 个时间单位，到下一次还需 $2$ 个时间单位。这一刻所在周期的长度是 $1+2=3$。在时刻 $7$ 本身采用右连续的计数约定，年龄为零。

## 更新方程

记 $F$ 也表示更新间隔的分布测度，$F^{*0}=\delta_0$。由 $S_n$ 的分布为 $F^{*n}$，更新测度满足 $U=\delta_0+F*U$，相应的更新方程（renewal equation）为[^1][^2]
$$
U(t)=1+\int_{[0,t]}U(t-s)\,F(ds).
$$
这里 $F(ds)$ 表示等待时间的概率分布测度，[卷积（Convolution）](Convolution-of-measures.md)把两段等待时间相加。方程来自先分离 $n=0$ 项，再按第一次等待时间条件化。

长期更新速率、Blackwell 定理及关键更新定理见[更新定理（Renewal theorem）](Renewal-theorem.md)。

涉及随机项数的增量和时，可用[Wald 恒等式（Wald identity）](Wald-identity.md)，但必须核对停时性及平均停时有限等条件。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§2.6，第 91–94、98、104 页，renewal measure、delayed renewal process、Example 2.6.5、Exercise 2.6.4（age、residual lifetime）。

[^2]: 个人笔记，*Lecture Notes on Stochastic Processes*，第 89、93、100 页，Definition 4.1、Remark 4.2、Definition 4.16 和式 (4.9)。

[^3]: Ward Whitt，[The Excess, the Age and the Lifetime](https://www.columbia.edu/~ww2040/6711F13/lect1015.pdf#page=3)，IEOR 6711，2013，式 (5) 及其后的 renewal function。
