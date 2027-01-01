---
title: "可预测过程（Predictable process）"
aliases:
  - "可预测过程"
  - "Predictable process"
  - "渐进可测过程"
  - "Progressively measurable process"
  - "可选过程"
  - "Optional process"
type: concept
tags:
  - probability
  - stochastic-calculus
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



可预测过程（predictable process）、可选过程（optional process）和渐进可测过程（progressively measurable process）都对时间 $t$ 与样本点 $\omega$ 的联合可测性提出要求。以下在满足通常条件的[滤过概率空间（filtered probability space）](Filtration.md)上讨论实值过程。[^1][^2][^3]

## 定义

用 $\mathcal P$ 表示使所有左连续适应实过程可测的最小 $\sigma$-代数，称为可预测 $\sigma$-代数（predictable $\sigma$-field），定义在 $\Omega\times[0,\infty)$ 上。若 $H:(\omega,t)\mapsto H_t(\omega)$ 关于 $\mathcal P$ 可测，称 $H$ 可预测。等价地，$\mathcal P$ 由
$$
A\times\{0\},\quad A\in\mathcal F_0,
\qquad A\times(s,t],\quad A\in\mathcal F_s,\ 0\le s<t
$$
生成。[^3][^4] 若 $0=t_0<\cdots<t_m$，$H_i$ 有界且 $\mathcal F_{t_i}$-可测，则 $H_u=\sum_{i=0}^{m-1} H_i\mathbf1_{(t_i,t_{i+1}]}(u)$ 为初等过程（elementary process），由上述生成集可见它可预测。[^2]

可选 $\sigma$-代数（optional $\sigma$-field）$\mathcal O$ 是使所有适应的右连续有左极限过程可测的最小 $\sigma$-代数。若 $H$ 关于 $\mathcal O$ 可测，称为可选过程。[^3] $H$ 渐进可测，是指对每个 $T\ge0$，其限制 $\Omega\times[0,T]\to\mathbb R$ 关于 $\mathcal F_T\otimes\mathcal B([0,T])$ 可测；这里 $\mathcal B([0,T])$ 是区间的 [Borel σ-代数（Borel sigma-algebra）](Borel-sigma-algebra.md)。[^2]

## 例：初等可预测过程

固定 $0<s<t$，令 $H_u=\mathbf1_A\mathbf1_{(s,t]}(u)$，$A\in\mathcal F_s$。若 $M$ 为平方可积鞅，初等随机积分为 $\int_0^t H_u\,dM_u=\mathbf1_A(M_t-M_s)$。由 $A\in\mathcal F_s$ 和鞅性质，
$$
\begin{aligned}
&\mathbb E[\mathbf1_A(M_t-M_s)\mid\mathcal F_s]\\
&\quad=\mathbf1_A(\mathbb E[M_t\mid\mathcal F_s]-M_s)=0.
\end{aligned}
$$

## 可预测性、可选性与渐进可测性

左连续的适应过程可预测。可预测过程和可选过程都渐进可测。渐进可测性蕴含适应性和 $\mathcal F\otimes\mathcal B([0,\infty))$-可测性。右连续的适应过程渐进可测，连续的适应过程同时属于这三类。[^2][^3]

> [!proof]- 证明：右连续适应过程的渐进可测性
> 固定 $T>0$。在 $[0,T]$ 上取分点 $t_j=jT/2^n$，置 $H^{(n)}_0=H_0$，$H^{(n)}_u=H_{t_{j+1}}$（$t_j<u\le t_{j+1}$）。这些右端点均不超过 $T$，故 $H^{(n)}$ 关于 $\mathcal F_T\otimes\mathcal B([0,T])$ 可测。右连续性给出 $H^{(n)}\to H$ 逐点成立，得到渐进可测性。这些近似本身不一定可预测。
>
> 对左连续的适应过程，在同样的区间上改取 $H_{t_j}$，也得到渐进可测性。因此生成 $\mathcal P$ 和 $\mathcal O$ 的两类过程都是渐进可测的，故分别关于它们可测的过程也渐进可测。再对 $T=t$ 取时间截面得到适应性，对整数 $T$ 取可数并即得联合可测性。

## 左极限过程

若 $X$ 是适应的右连续有左极限过程，约定 $X_{0-}=X_0$，则 $X_-$ 左连续适应，因而可预测。跳跃积分中使用 $X_{t-}$，让被积量取跳跃发生前的值，见[补偿 Poisson 积分（Compensated Poisson integral）](Compensated-Poisson-integral.md)。

**注**：对连续平方可积鞅 $M$，若渐进可测的 $H$ 满足 $\mathbb E\int H_t^2\,d\langle M\rangle_t<\infty$，则其等价类有可预测代表。这里的等价是指 $\mathbb E\int |H_t-\widetilde H_t|^2\,d\langle M\rangle_t=0$，可由初等过程的稠密性及几乎处处收敛子列得到。[^2][^3] 连续局部鞅的情形按停时局部化。带跳过程的被积条件见[随机积分（Stochastic integral）](Stochastic-integral.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，第 93、216、218 页，predictable process 与 predictable σ-algebra。§4.1 的带标记过程取标记空间为单点。

[^2]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，Definition 3.3、Proposition 3.4，第 42–43 页，Definition 5.2、Proposition 5.3，第 100 页（elementary process 及稠密性）。

[^3]: Daniel Revuz 与 Marc Yor，*Continuous Martingales and Brownian Motion*，第 3 版，Grundlehren der mathematischen Wissenschaften 293，Springer，1999，第 IV 章 §5，第 171–172 页，Proposition (5.1)、Definitions (5.2)–(5.3)（predictable、optional）。

[^4]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 410 页，Lemma 22.1（predictable σ-field）。
