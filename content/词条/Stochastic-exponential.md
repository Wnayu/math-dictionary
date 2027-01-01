---
title: "随机指数（Stochastic exponential）"
aliases:
  - "随机指数"
  - "Stochastic exponential"
  - "Doléans exponential"
  - "Doléans–Dade exponential"
  - "指数鞅"
  - "Exponential martingale"
  - "随机对数"
  - "Stochastic logarithm"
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



随机指数（stochastic exponential，亦称 Doléans–Dade exponential）是乘法型随机方程 $dZ_t=Z_{t-}\,dM_t$、$Z_0=1$ 的解。以下先给出连续局部鞅的公式，再列出跳跃对它的影响。[^2][^1]

## 定义

设 $M$ 是从零出发的实值连续[局部鞅（local martingale）](Local-martingale.md)，定义其随机指数为
$$
\mathcal E(M)_t=\exp\!\left(M_t-\frac12[M]_t\right).
$$
它严格为正、从 $1$ 出发，并满足
$$
\mathcal E(M)_t=1+\int_0^t\mathcal E(M)_s\,dM_s.
$$
因此它是连续局部鞅。若它是鞅，则称之为指数鞅（exponential martingale）。[^1]

> [!proof]- 证明
> 对 $f(x,a)=e^{x-a/2}$ 与半鞅 $(M,[M])$ 应用 [Itô 公式（Itô formula）](Ito-formula.md)。有限变差变量 $[M]$ 不贡献二次协变差。两项 $-\tfrac12\mathcal E(M)d[M]$ 与 $\tfrac12\mathcal E(M)d[M]$ 相消，剩余 $d\mathcal E(M)=\mathcal E(M)dM$。

## 例：Brownian 运动的随机指数

令 $B$ 为标准 [Brownian 运动（Brownian motion）](Brownian-motion.md)，$\theta\in\mathbb R$，$M_t=\theta B_t$。普通指数的均值为 $\mathbb E e^{\theta B_t}=e^{\theta^2t/2}$。乘上 $e^{-\theta^2t/2}$ 后均值变成一。对 $s<t$，利用 $B_t-B_s$ 独立于 $\mathcal F_s$ 并作同样的计算，可以验证整个过程的鞅性质。

## 随机指数的鞅性质

非负局部鞅是上鞅，故 $E\mathcal E(M)_t\le1$。在 $[0,T]$ 上，$\mathcal E(M)$ 为鞅当且仅当 $E\mathcal E(M)_T=1$。事实上，若等号成立，则任意 $0\le s\le t\le T$ 时 $\mathcal E(M)_s-E[\mathcal E(M)_t\mid\mathcal F_s]$ 非负，且由期望单调性其期望为零。一个常用的充分条件是 [Novikov 条件（Novikov condition）](Novikov-condition.md)。

若 $H$ 可预测且 $\int_0^T H_s^2\,ds<\infty$ 对每个有限 $T$ 几乎必然成立，则取 $M=\int H\,dB$ 得
$$
\mathcal E(M)_t=\exp\!\left(\int_0^t H_s\,dB_s-\frac12\int_0^t H_s^2ds\right).
$$
满足上述期望等式时，这一表达式是 [Girsanov 定理（Girsanov theorem）](Girsanov-theorem.md)中的常用密度。

## 随机对数

若 $Z$ 是严格正的连续局部鞅且 $Z_0=1$，定义它的随机对数（stochastic logarithm）为 $L_t=\int_0^t Z_s^{-1}\,dZ_s$，则 $Z=\mathcal E(L)$。[^1][^3]

> [!proof]- 证明
> 在 $Z$ 首次离开 $(1/n,n)$ 之前对 $\log Z$ 用 Itô 公式，再令 $n\to\infty$。由连续性和严格正性，路径在每个紧时间区间上有正的下界。因此
> $$
> \log Z_t=\int_0^t Z_s^{-1}\,dZ_s-\frac12\int_0^t Z_s^{-2}\,d[Z]_s=L_t-\frac12[L]_t.
> $$
> 取普通指数得到 $Z=\mathcal E(L)$。反过来，$dZ=Z\,dM$ 给出 $\int_0^t Z_s^{-1}\,dZ_s=M_t$，所以这两个运算在上述范围内互逆。

## 带跳跃的情形

若 $Y$ 为从零出发的实值 Lévy 型随机积分，并满足 Applebaum 的假设 $\inf_{s>0}\Delta Y_s>-1$ 几乎必然，则该书的式 (5.1) 为[^2]
$$
\mathcal E(Y)_t=
\exp\!\left(Y_t-\tfrac12[Y]^c_t\right)
\prod_{0<s\le t}(1+\Delta Y_s)e^{-\Delta Y_s}.
$$
这里 $[Y]^c$ 为二次变差的连续部分。每次跳跃时 $\mathcal E(Y)_s/\mathcal E(Y)_{s-}=1+\Delta Y_s$，符合方程中的左极限取值。例如对 [Poisson 过程（Poisson process）](Poisson-process.md) $N$，有 $\mathcal E(N)_t=2^{N_t}$。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 118 页，Proposition 5.11。第 133–134 页，Proposition 5.21（严格正连续局部鞅的指数表示）。

[^2]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§5.1，第 281–284 页，式 (5.1)、条件 (SE)、Theorem 5.1.3，§5.2 第 290 页，Examples 5.2.5–5.2.6。

[^3]: Martin Larsson 与 Johannes Ruf，[Stochastic Exponentials and Logarithms on Stochastic Intervals — A Survey](https://arxiv.org/abs/1702.03573)，Definition 3.6、Theorem 3.7 及 Addendum。上文仅取处处严格正的连续情形。
