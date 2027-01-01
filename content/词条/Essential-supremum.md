---
title: "本质上确界（Essential supremum）"
aliases: ["essential supremum", "本质有界", "essentially bounded", "本质下确界", "essential infimum", "L∞", "L-infinity"]
tags: [measure-theory]
type: concept
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



实值可测函数的本质上确界（essential supremum）是其所有几乎处处成立的实数上界的下确界。改变函数在零集上的取值不会改变这一数。[^3]

## 定义

固定测度空间 $(X,\mathcal A,\mu)$。对实值可测函数 $f$，定义
$$
\operatorname*{ess\,sup}_{x\in X}f(x)
=\inf\{a\in\mathbb R:\mu(\{f>a\})=0\},
$$
下确界在扩充实数系中取，约定 $\inf\varnothing=+\infty$。这里 $\{f>a\}=\{x\in X:f(x)>a\}$。本质下确界（essential infimum）为
$$
\operatorname*{ess\,inf}_{x\in X} f(x)=\sup\{b\in\mathbb R:\mu(\{f<b\})=0\}
=-\operatorname*{ess\,sup}_{x\in X}(-f(x)).
$$
若 $s=\operatorname*{ess\,sup} f$ 有限，则 $f\le s$ [几乎处处（Almost everywhere）](Almost-everywhere.md)。事实上，$\{f>s\}=\bigcup_{n\ge1}\{f>s+1/n\}$，且右边每一项都是[零集（Null set）](Null-set.md)。

## 本质有界函数

对实值或复值可测函数 $f$，定义[^4]
$$
\|f\|_\infty=\inf\{M\ge0:|f|\le M\ \mu\text{-a.e.}\}.
$$
若上式有限，就称 $f$ 本质有界（essentially bounded），即存在有限的 $M\ge0$ 使 $|f|\le M$ 几乎处处成立。按几乎处处相等取等价类，就得到 [Lebesgue 空间（Lp space）](Lp-space.md) 中的 $L^\infty$。[^2]

**注**：按上述允许任意实数上界的定义，若 $\mu(X)=0$，则 $\operatorname{ess\,sup}f=-\infty$；但范数只在非负上界中取下确界，故 $\|f\|_\infty=0$。因此 $\|f\|_\infty=\operatorname{ess\,sup}|f|$ 的常用等式在这里以 $\mu(X)>0$ 为前提。

## 例：开区间上的恒等函数

在开区间 $(0,1)$ 上取 Lebesgue 测度和 $f(x)=x$。对每个 $0<a<1$，集合 $\{f>a\}$ 的测度为 $1-a>0$，所以本质上确界为 $1$，虽然 $f$ 从不取到 $1$。由 $\|f\|_p=(p+1)^{-1/p}$ 也可读出 $\lim_{p\to\infty}\|f\|_p=1$。

## 逐点上确界与本质上确界

在配备 [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)的 $[0,1]$ 上令 $f(0)=100$，其余点 $f=1$。则逐点上确界为 $100$，本质上确界为 $1$。计数测度下没有非空零集，因此本质上确界等于逐点上确界。

## 本质一致收敛

设 $f_n,f\in L^\infty$。本质一致收敛（原文用 converges essentially uniformly）是指存在一个与 $n$ 无关的零集 $N$，使 $f_n\to f$ 在 $X\setminus N$ 上[一致收敛（uniform convergence）](Metric-space.md)。这等价于 $\|f_n-f\|_\infty\to0$。[^2][^4]

> [!proof]- 证明
> 对每个 $n$，集 $N_n=\{|f_n-f|>\|f_n-f\|_\infty\}$ 都有测度零。取 $N=\bigcup_{n\ge1}N_n$，在其余各点同时有 $|f_n-f|\le\|f_n-f\|_\infty$。反过来，若在 $X\setminus N$ 上一致收敛，给定 $\varepsilon>0$，则当 $n$ 充分大时，$|f_n-f|\le\varepsilon$ 在 $N$ 外恒成立，所以 $\|f_n-f\|_\infty\le\varepsilon$。

[几乎一致收敛（Almost uniform convergence）](Almost-uniform-convergence.md)允许对每个 $\delta>0$ 分别去掉一个测度小于 $\delta$ 的集合。在 $[0,1]$ 上取 Lebesgue 测度，$x^n$ 在每个 $[0,1-\eta]$（$0<\eta<1$）上一致收敛到 $0$，所以几乎一致收敛到 $0$。但 $\|x^n\|_\infty=1$，因而没有本质一致收敛到 $0$。

## 当指数趋于无穷时

若 $f\in L^{p_0}\cap L^\infty$，其中 $0<p_0<\infty$，则
$$
\lim_{p\to\infty}\|f\|_p=\|f\|_\infty.
$$
若 $f\notin L^\infty$，则 $\|f\|_p\to+\infty$，这里允许幂次积分取值 $+\infty$。这两种情形对应 Exercise 1.3.5。[^2][^1]

> [!proof]- 证明
> 令 $M=\|f\|_\infty$。若 $M=0$，则 $f=0$ 几乎处处。若 $0<M<\infty$ 且 $p>p_0$，则 $\|f\|_p^p\le M^{p-p_0}\|f\|_{p_0}^{p_0}$，故 $\limsup_{p\to\infty}\|f\|_p\le M$。
>
> 无论 $M$ 有限与否，对每个 $0<a<M$，集合 $E_a=\{|f|>a\}$ 的测度为正。若测度有限，则 $\|f\|_p\ge a\mu(E_a)^{1/p}$，右侧趋于 $a$。若测度无穷，则 $\|f\|_p=+\infty$。因此下极限至少为每个这样的 $a$，结论随即得到。

**注**：在 Lebesgue 测度下，$\mathbb R$ 上的常数函数 $1$ 满足 $\|1\|_\infty=1$，但每个有限的 $p>0$ 都给出 $\|1\|_p=+\infty$。这说明第一种情形中的可积性假设不能直接略去。

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，Exercise 2.9；第 38 页。

[^2]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.3.1，第 35–36 页（essentially bounded、converges essentially uniformly、Exercise 1.3.5），§1.11，第 182 页（essential supremum of $|f|$）。

[^3]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 15 章，第 144 页末，essential supremum 与 essential infimum。

[^4]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§6.1，第 184 页，$L^\infty$ 的定义和 Theorem 6.8(c)。
