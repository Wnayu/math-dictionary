---
title: "Brownian 桥（Brownian bridge）"
aliases: ["Brownian 桥", "Brownian bridge", "布朗桥", "标准Brownian桥", "Standard Brownian bridge"]
type: concept
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



标准 Brownian 桥（standard Brownian bridge）是从原点出发的一维 Brownian 运动在时刻 $1$ 回到原点的条件分布所对应的过程。事件 $\{B_1=0\}$ 的概率为零，下文用连续路径上的概率核给出具体的条件分布版本。[^3][^1][^2]

## 定义

标准 Brownian 桥是 $[0,1]$ 上的路径连续的中心[高斯过程（Gaussian process）](Gaussian-process.md) $\beta$，协方差
$$
\mathbb E[\beta_s\beta_t]=\min(s,t)-st.
$$
特别地 $\beta_0=\beta_1=0$ 几乎必然。若 $B$ 为一维标准[Brownian 运动（Brownian motion）](Brownian-motion.md)，定义 $\beta_t=B_t-tB_1$ 就得到该过程。

> [!proof]- 协方差及独立性的证明
> 线性变换保持联合高斯，且
> $$
> \operatorname{Cov}(B_s-sB_1,B_t-tB_1)
> =\min(s,t)-st-st+st=\min(s,t)-st.
> $$
> 又 $\operatorname{Cov}(\beta_t,B_1)=t-t=0$；联合高斯的零交叉协方差给出任意有限桥坐标与 $B_1$ 独立，再由柱集生成可测结构推出整个连续桥与 $B_1$ 独立。

## 方差

取 $s=t$ 得 $\operatorname{Var}(\beta_t)=t(1-t)$。它在 $t=1/2$ 处达到最大值 $1/4$，而 $\operatorname{Var}(B_{1/2})=1/2$。

## 给定终点的条件分布

令 $C=C([0,1],\mathbb R)$，$e(t)=t$，在 $C$ 上定义
$$
K(y,A)=P(\beta+ye\in A),\qquad A\in\mathcal B(C).
$$
映射 $(f,y)\mapsto f+ye$ 连续，故每个 $K(\cdot,A)$ 可测。由 $B=\beta+B_1e$ 及上述独立性，对任意 Borel 集 $D\subseteq\mathbb R$ 有
$$
P(B\in A,B_1\in D)=\int_D K(y,A)\,P_{B_1}(dy).
$$
因此 $K$ 是给定 $B_1$ 的[正则条件分布（Regular conditional distribution）](Regular-conditional-distribution.md)的一个版本。这个版本在 $y=0$ 处取值为标准 Brownian 桥的分布。一般的正则条件分布只在 $P_{B_1}$ 几乎处处意义下唯一。

由尺度变换，在 $[0,T]$（$T>0$） 上从 $x$ 到 $y$ 的桥可写为
$$
x+\frac tT(y-x)+\sqrt T\,\beta_{t/T}.
$$
其均值为线性插值，协方差为 $\min(s,t)-st/T$。当 $T=1$ 时，中点均值为 $(x+y)/2$，方差仍为 $1/4$。

## 增量的协方差

桥的增量通常不独立。例如 $0<s<t<1$ 时
$$
\operatorname{Cov}(\beta_s,\beta_t-\beta_s)=-s(t-s)\ne0.
$$
另一个出现 Brownian 桥的场合是经验分布。若样本独立同分布且分布函数 $F$ 连续，令 $F_n$ 为[经验分布（Empirical distribution）](Empirical-distribution.md)的分布函数，则 $\sqrt n\sup_x|F_n(x)-F(x)|$ 依分布收敛于 $\sup_{0\le t\le1}|\beta_t|$。Durrett 在 Theorem 8.4.3 中用[Donsker 定理（Donsker theorem）](Donsker-theorem.md)导出这一结论。[^3]

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 38 页，Exercise 2.27（Brownian bridge）。

[^2]: Russell Lyons，*Stochastic Calculus: Lecture notes based on the book by J.-F. Le Gall*，课程讲义，2025 年 8 月 10 日，第 103 页，未编号 Exercise “Brownian bridges”。

[^3]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§8.4，第 410–413 页，Theorem 8.4.3 及式 (8.4.3)–(8.4.4)。上文用条件概率核说明原书的条件分布。
