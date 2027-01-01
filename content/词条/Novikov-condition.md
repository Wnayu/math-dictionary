---
title: "Novikov 条件（Novikov condition）"
aliases:
  - "Novikov 条件"
  - "Novikov condition"
  - "Novikov criterion"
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



Novikov 条件（Novikov’s criterion）是连续局部鞅的二次变差所满足的指数可积条件。它保证相应的随机指数是鞅，因此可用作改变概率测度的密度。[^2][^1]

## 定理

设 $M$ 是从零出发的实值连续[局部鞅（local martingale）](Local-martingale.md)，$0<T<\infty$。若
$$
E\exp\!\left(\frac12[M]_T\right)<\infty,
$$
则停止在 $T$ 的[随机指数（stochastic exponential）](Stochastic-exponential.md) $\mathcal E(M)_{t\wedge T}$ 是[一致可积（uniformly integrable）](Uniform-integrability.md)鞅，特别地 $E\mathcal E(M)_T=1$。若 $B$ 是 $d$ 维标准 [Brownian 运动（Brownian motion）](Brownian-motion.md)，$\theta$ 可预测且 $\int_0^T|\theta_s|^2ds<\infty$ 几乎必然，取 $M=\int\theta\cdot dB$ 时，条件为 $E\exp(\tfrac12\int_0^T|\theta_s|^2ds)<\infty$。[^1]

> [!proof]- 证明
> 将所有过程在 $T$ 停止。由假设，$E([M]_T)<\infty$，故 $M$ 是平方可积鞅（Le Gall，Theorem 4.13）。由 Cauchy–Schwarz 不等式和非负局部鞅的上鞅性，
> $$
> E e^{M_T/2}=E\left[\mathcal E(M)_T^{1/2}e^{[M]_T/4}\right]
> \le (E\mathcal E(M)_T)^{1/2}(Ee^{[M]_T/2})^{1/2}<\infty.
> $$
> 对任意停时 $\tau\le T$，条件 Jensen 给出 $e^{M_\tau/2}\le E[e^{M_T/2}\mid\mathcal F_\tau]$，右端是同一可积变量的条件期望所组成的一致可积族，故左端也一致可积。
> 取 $0<a<1$，有恒等式
> $$
> \mathcal E(aM)_\tau=\mathcal E(M)_\tau^{a^2}\left(e^{aM_\tau/(1+a)}\right)^{1-a^2}.
> $$
> 注意 $a^2+2a(1-a)+(1-a)^2=1$。对事件 $A$，分别以这三个数的倒数为 Hölder 指数，对 $\mathcal E(M)_\tau$、$e^{M_\tau/2}$ 和常数 $1$ 的相应幂使用 Hölder 不等式，得到
> $$
> E[\mathbf1_A\mathcal E(aM)_\tau]
> \le \big(E[\mathbf1_A\mathcal E(M)_\tau]\big)^{a^2}
> \big(E[\mathbf1_A e^{M_\tau/2}]\big)^{2a(1-a)}
> P(A)^{(1-a)^2}
> \le \big(E[\mathbf1_Ae^{M_\tau/2}]\big)^{2a(1-a)}.
> $$
> 第二个不等号用到了 $E\mathcal E(M)_\tau\le1$。取 $A=\Omega$ 先得一致的 $L^1$ 界。右边对 $\tau\le T$ 在 $P(A)\to0$ 时一致趋零，故停止值族 $\mathcal E(aM)_\tau$ 一致可积。通过局部化的鞅等式取极限，它是真鞅，于是 $E\mathcal E(aM)_T=1$。保留第一步 Hölder 估计中的各因子，在 $A=\Omega,\tau=T$ 上给出
> $$
> 1\le(E\mathcal E(M)_T)^{a^2}(Ee^{M_T/2})^{2a(1-a)}.
> $$
> 令 $a\uparrow1$ 得 $E\mathcal E(M)_T\ge1$；上鞅性给出反向不等式，所以等于 $1$。非负上鞅在终点保持初始期望，故在整个区间上是由终值封闭的鞅，并一致可积。

## 例：有界的被积过程

若 $|\theta_t|\le K$，则 $\int_0^T|\theta_s|^2ds\le K^2T$，条件立即成立。这里允许 $\theta$ 随机、依赖过去，而不要求确定性。

若上述指数矩发散，仍需另行检查 $E\mathcal E(M)_T$ 是否等于 $1$。作为换测度假设的应用见 [Girsanov 定理（Girsanov theorem）](Girsanov-theorem.md)。

## 反例：Novikov 条件并非必要条件

令标准正态变量 $Z$ 独立于布朗运动 $B$，并从时刻零起把 $Z$ 加入滤过。取 $M_t=ZB_t$，则 $[M]_t=Z^2t$。由正态密度，$\mathbb E e^{TZ^2/2}=(2\pi)^{-1/2}\int_{\mathbb R} e^{(T-1)x^2/2}\,dx$，当 $T\ge1$ 时为无穷。然而给定 $Z$，$\exp(ZB_t-Z^2t/2)$ 是常系数的指数鞅，条件均值恒为一。用独立增量再对过去条件化，即知它在扩大的滤过下仍是真鞅。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 137–138 页，Theorem 5.23（Novikov’s criterion）。将原定理用于停止在 $T$ 的过程。

[^2]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§5.2，第 290–291 页，Example 5.2.6 后的 Novikov criterion（Brownian 积分版本）。
