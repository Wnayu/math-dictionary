---
title: "二次协变差（Quadratic covariation）"
aliases:
  - "二次协变差"
  - "Quadratic covariation"
  - "Covariation"
  - "Bracket"
type: concept
tags:
  - probability
  - stochastic-calculus
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



二次协变差（quadratic covariation，亦称 covariation）由二次变差极化得到，是[随机分部积分（Stochastic integration by parts）](Stochastic-integration-by-parts.md)中的交叉项。对连续局部鞅，Le Gall 也称其为 bracket。[^1][^2][^3]

## 定义

对实值连续[半鞅（semimartingales）](Semimartingale.md) $X,Y$，通过极化定义
$$
[X,Y]_t=\frac14\bigl([X+Y]_t-[X-Y]_t\bigr).
$$
$[X]$ 是[二次变差（quadratic variation）](Quadratic-variation.md)。$[X,Y]$ 是连续有限变差过程，未必递增。若 $X,Y$ 是连续局部鞅，则 $XY-[X,Y]$ 是连续局部鞅；在从零出发的连续适应有限变差过程中，这个性质唯一确定 $[X,Y]$。[^1]

取 $[0,t]$ 的确定性分割 $\pi=\{0=t_0<\cdots<t_n=t\}$，写 $\Delta_i X=X_{t_i}-X_{t_{i-1}}$。由极化恒等式及平方增量和的收敛性，当 $|\pi|\to0$ 时，$\sum_i\Delta_i X\Delta_i Y\to[X,Y]_t$ 依概率成立。因此二次协变差关于 $X,Y$ 对称且双线性。若一个过程连续且有有限变差，则它与任意连续半鞅的二次协变差均为零，这也可由 Cauchy–Schwarz 不等式得到。

## 例：非单调的二次协变差

设 $B$ 是标准 [Brownian 运动（Brownian motion）](Brownian-motion.md)，$X_t=B_t$，$Y_t=\int_0^t(1-2s)\,dB_s$，$0\le t\le1$。则 $[X,Y]_t=\int_0^t(1-2s)\,ds=t-t^2$。它在 $t=1$ 回到零，但在 $(0,1)$ 上严格为正。只看终点无法判断协变差过程是否恒为零。

## 两个 Brownian 运动的二次协变差

若 $B^1,B^2$ 是独立标准 Brownian 运动，则 $[B^1,B^2]=0$。令 $X=B^1$、$Y=\rho B^1+\sqrt{1-\rho^2}B^2$，$-1\le\rho\le1$，则 $[X,Y]_t=\rho t$。取 $Y=-X$ 可见二次协变差不一定非负。

> [!proof]- 证明：独立 Brownian 运动的协变差为零
> 分割乘积和均值为零；不同区间独立，故其方差为 $\sum_i(\Delta t_i)^2\le t|\pi|\to0$。因此其依概率极限为零。一般的相关例由双线性得到。

## 随机积分的二次协变差

设 $M,N$ 是实值连续[局部鞅（Local martingale）](Local-martingale.md)。若 $H,K$ 可预测且对所有 $T<\infty$，$\int_0^T H_s^2\,d[M]_s<\infty$ 和 $\int_0^T K_s^2\,d[N]_s<\infty$ 几乎必然成立，则相应[随机积分（Stochastic integral）](Stochastic-integral.md)满足
$$
\left[\int_0^\cdot H_s\,dM_s,\int_0^\cdot K_s\,dN_s\right]_t
=\int_0^t H_sK_s\,d[M,N]_s.
$$
右边是有限变差过程诱导的 Lebesgue–Stieltjes 积分。由 Kunita–Watanabe 不等式，其绝对变差由上述两个积分的平方根之积控制。[^1]

> [!proof]- 证明
> Le Gall 的式 (5.10) 给出 $[H\cdot M,Z]_t=\int_0^t H_s\,d[M,Z]_s$，其中 $H\cdot M$ 表示以 $H$ 对 $M$ 作的随机积分，$Z$ 为连续局部鞅。取 $Z=K\cdot N$，再由对称性对 $[K\cdot N,M]$ 使用同一公式，即得结论。在平方可积情形，取期望即给出 [Itô 等距（Itô isometry）](Ito-isometry.md)的交叉项公式。

对一般半鞅同样可用极化定义 $[X,Y]$，且 $\Delta[X,Y]_s=\Delta X_s\Delta Y_s$。[^3] 对从零出发的平方可积鞅有 $\operatorname{Cov}(X_t,Y_t)=E([X,Y]_t)$，其中左边是随机变量的[协方差（covariance）](Covariance.md)，右边取了随机过程在时刻 $t$ 的期望。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 87–88 页，Definition 4.14、Propositions 4.15、4.18。第 105–106 页，式 (5.5)、(5.7)、(5.10)，Theorem 5.6。

[^2]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§4.4.3，第 257–259 页，式 (4.15)、Theorem 4.4.13 与 Exercise 4.4.15。

[^3]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 438 页，式 (1)，Theorem 23.6（covariation）。
