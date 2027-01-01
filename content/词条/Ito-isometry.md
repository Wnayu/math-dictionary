---
title: "Itô 等距（Itô isometry）"
aliases:
  - "Itô 等距"
  - "Itô isometry"
type: theorem
tags:
  - probability
  - stochastic-calculus
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



Itô 等距（Itô’s isometry）给出随机积分二阶矩与被积过程平方积分之间的等式。它使初等过程上的随机积分可以按均方收敛延拓。[^2][^1]

## 定理

固定 $T>0$。设 $M$ 是从零出发的连续平方可积[鞅（martingale）](Martingale.md)，$H$ [可预测（predictable）](Predictable-process.md)，且 $E\int_0^T H_s^2d[M]_s<\infty$。则[随机积分（Stochastic integral）](Stochastic-integral.md) $I_t=\int_0^tH_s\,dM_s$ 是平方可积鞅，且
$$
E[I_T]=0,\qquad E[I_T^2]=E\int_0^T H_s^2\,d[M]_s.
$$
特别地，对标准 [Brownian 运动（Brownian motion）](Brownian-motion.md)，$d[B]_s=ds$。[^1]

> [!proof]- 证明
> 先设 $H=\sum_iH_i\mathbf1_{(t_i,t_{i+1}]}$，其中 $0=t_0<\cdots<t_n=T$，$\Delta M_i=M_{t_{i+1}}-M_{t_i}$，系数有界且 $\mathcal F_{t_i}$ 可测。不同区间的项正交，因为当 $i<j$ 时，$H_i\Delta M_iH_j$ 为 $\mathcal F_{t_j}$ 可测，而 $E[\Delta M_j\mid\mathcal F_{t_j}]=0$。故
> $$
> E I_T^2=\sum_iE[H_i^2(\Delta M_i)^2].
> $$
> 由 $M^2-[M]$ 是鞅以及 $E[M_{t_{i+1}}-M_{t_i}\mid\mathcal F_{t_i}]=0$，得到
> $$
> E[(\Delta M_i)^2\mid\mathcal F_{t_i}]=E[[M]_{t_{i+1}}-[M]_{t_i}\mid\mathcal F_{t_i}].
> $$
> 因而平方和等于 $E\int_0^T H_s^2d[M]_s$。零均值由同一个条件期望计算得到。对一般 $H$，取阶梯近似 $H^{(n)}$ 在此平方积分范数中收敛；等距使积分成为 $L^2$ Cauchy 列。取极限即得等式，鞅性由条件期望的 $L^2$ 连续性保持。

## 例：确定性被积函数

取 $H_s=s$，则 $\mathbb E[(\int_0^T s\,dB_s)^2]=\int_0^T s^2\,ds=T^3/3$。若改为 $H_s=s\mathbf1_{(T/2,T]}(s)$，方差为 $T^3/3-(T/2)^3/3=7T^3/24$，是原方差的 $7/8$。

## 两个随机积分乘积的期望

若 $H,K$ 均可预测且 $E\int_0^T(H_s^2+K_s^2)\,d[M]_s<\infty$，对 $H+K$ 和 $H-K$ 分别用等距公式再相减，得到[^1]
$$
E\left[\left(\int_0^T H_s\,dM_s\right)\left(\int_0^T K_s\,dM_s\right)\right]
=E\int_0^T H_sK_s\,d[M]_s.
$$
若仅要求 $\int_0^TH_s^2\,d[M]_s<\infty$ 几乎必然，则积分可以通过局部化定义，但未必可积。例如在初始时刻给定一个与 $B$ 独立的有限正随机变量 $Y$，令 $P(Y>y)=1/y$（$y\ge1$），并把 $\sigma(Y)$ 加入 Brownian 运动的初始信息。取 $H_s=Y$，则 $\int_0^T H_s^2ds=TY^2<\infty$ 几乎必然，而积分 $YB_T$ 的绝对值期望为 $EY\,E|B_T|=\infty$，故该积分过程不是鞅。

## 例：以 Brownian 运动为被积过程

取 $H_s=B_s$，则 $E\int_0^T B_s^2ds=T^2/2$，因此 $E[(\int_0^T B_s\,dB_s)^2]=T^2/2$。这与 $\int_0^T B_s\,dB_s=(B_T^2-T)/2$ 的 四阶矩计算相符，因为 $E(B_T^2-T)^2=3T^2-2T^2+T^2=2T^2$。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 85–86 页，Theorem 4.13。第 101、105 页，Theorem 5.4 与式 (5.6)–(5.8)。

[^2]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§4.2.1，第 221–224 页，Lemma 4.2.2、Theorem 4.2.3(2)，Itô’s isometry 见第 223 页。§4.3.1，第 229–230 页，Brownian 积分。
