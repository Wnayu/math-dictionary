---
title: "Feynman–Kac 公式（Feynman–Kac formula）"
aliases:
  - "Feynman–Kac 公式"
  - "Feynman–Kac formula"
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



Feynman–Kac 公式（Feynman–Kac formula）用随机过程的期望表示线性抛物型方程的解。先写 Durrett §9.4 的 Brownian 运动情形，再用同一方法推导一般扩散的终值公式。

## Brownian 运动的 Feynman–Kac 公式

设 $q,g$ 是 $\mathbb R^d$ 上的有界连续函数。若 $v$ 是 $\partial_s v=\tfrac12\Delta v+qv$ 的经典解，在 $s=0$ 连续取初值 $g$，且在每个 $[0,T]\times\mathbb R^d$ 上有界，则[^1]
$$
v(s,x)=E_x\!\left[g(B_s)\exp\!\left(\int_0^s q(B_r)\,dr\right)\right],
$$
其中 $B$ 为从 $x$ 出发的 [Brownian 运动（Brownian motion）](Brownian-motion.md)。把时间改为 $s=T-t$，并令 $q=-c$，便得到下式在 $b=0,\sigma=I,f=0$ 且 $c$ 与时间无关时的形式。[^2]

## 扩散过程的终值问题

设 $X$ 满足[随机微分方程（Stochastic differential equation）](Stochastic-differential-equation.md)，$b,\sigma$ 连续，在有限时间区间上满足关于空间变量的一致 Lipschitz 条件和线性增长条件。令
$$
L_tu(t,x)=b(t,x)\cdot\nabla_x u(t,x)+\tfrac12\operatorname{tr}\!\big((\sigma\sigma^{\mathsf T})(t,x)D_x^2u(t,x)\big).
$$
固定 $T<\infty$，设 $c,f$ 在 $[0,T]\times\mathbb R^d$ 上有界连续，$g$ 在 $\mathbb R^d$ 上有界连续，且有界函数 $u\in C^{1,2}([0,T)\times\mathbb R^d)\cap C([0,T]\times\mathbb R^d)$ 满足
$$
\partial_tu+L_tu-cu+f=0,\qquad u(T,x)=g(x).
$$
则
$$
u(t,x)=E_{t,x}\left[e^{-\int_t^T c(r,X_r)dr}g(X_T)
+\int_t^T e^{-\int_t^s c(r,X_r)dr}f(s,X_s)ds\right].
$$
$E_{t,x}$ 表示从时刻 $t$、状态 $x$ 出发的解的期望。这里的 $f$ 是方程右端移到左侧后的非齐次项。

> [!proof]- 证明
> 令 $D_s=\exp(-\int_t^s c(r,X_r)dr)$。对 $D_su(s,X_s)$ 使用含时间变量的 [Itô 公式（Itô formula）](Ito-formula.md)和[随机分部积分（Stochastic integration by parts）](Stochastic-integration-by-parts.md)，上述偏微分方程 使漂移等于 $-D_sf(s,X_s)ds$。因此
> $$
> D_su(s,X_s)+\int_t^sD_rf(r,X_r)dr
> $$
> 是局部鞅。$u,c,f$ 有界且时域有限，使整个过程的绝对值有确定上界，因此是真鞅。先在 $s<T$ 取期望，再令 $s\uparrow T$，连续性与[控制收敛定理（Dominated convergence theorem）](Dominated-convergence-theorem.md)给出公式。右端与 $u$ 无关，故有界经典解至多有一个。

## 例：余弦函数作为终值

取一维布朗运动，令 $c\ge0$ 为常数、$f=0$、$g(x)=\cos x$。利用 $\mathbb E e^{iB_h}=e^{-h/2}$ 得
$$
u(t,x)=e^{-c(T-t)}\mathbb E[\cos(x+B_{T-t})]=e^{-(c+1/2)(T-t)}\cos x.
$$
代回有 $\partial_tu=(c+1/2)u$、$\partial_{xx}u=-u$，恰好满足 $\partial_tu+\tfrac12\partial_{xx}u-cu=0$ 和终值条件。

## 热方程

取 $b=0,\sigma=I,c=f=0$，得到 $u(t,x)=E[g(x+B_{T-t})]$，即终值与 Gaussian 热核的卷积。该例可直接微分热核验证 $\partial_tu+\tfrac12\Delta u=0$。

以上推导以经典解存在为前提。例如一维情形 $b=\sigma=c=f=0$ 且 $g(x)=\min\{1,|x|\}$，期望仍为 $g(x)$，在 $x=0$ 处甚至不可微。退出时刻对应的边值问题见 [Dirichlet 问题（Dirichlet problem）](Dirichlet-problem.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§9.4，第 428–429 页，Feynman–Kac Formula，Theorems 9.4.1、9.4.2 与式 (9.4.2)。上文的 $q,g$ 分别对应书中的 $c,f$。

[^2]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 181、206–207 页，Exercises 6.26、7.28，指数中带负号的 Feynman–Kac 公式。
