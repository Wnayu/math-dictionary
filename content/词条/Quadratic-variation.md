---
title: "二次变差（Quadratic variation）"
aliases:
  - "二次变差"
  - "Quadratic variation"
  - "Quadratic variation process"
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



二次变差（quadratic variation）是随机过程在时间分割上的平方增量和的极限。以下先用鞅性质刻画连续情形，再给出分割逼近和有跳跃时的公式。[^1][^2][^3]

## 定义

设滤过满足通常条件。对实值连续[局部鞅（local martingale）](Local-martingale.md) $M$，$[M]$ 是从零出发的连续适应递增过程，使 $M_t^2-[M]_t$ 为连续局部鞅。它在[不可区分（indistinguishable）](Stochastic-process.md)意义下唯一。Le Gall 将它记为 $\langle M,M\rangle$；下文写 $[M]=[M,M]$，并在连续情形认同 $[M]=\langle M\rangle$。[^1]

若 $X=X_0+M+A$ 是连续[半鞅（semimartingale）](Semimartingale.md)，其中 $M$ 是连续局部鞅，$M_0=A_0=0$，$A$ 在紧时间区间上有界变差，则定义 $[X]=[M]$。固定 $T>0$。设 $\pi_n$ 是 $[0,T]$ 的确定性分割，用 $[u,v]\in\pi_n$ 表示相邻分点形成的区间。若网格宽度 $|\pi_n|=\max_{[u,v]\in\pi_n}(v-u)\to0$，则对 $0\le t\le T$，
$$
\sum_{[u,v]\in\pi_n}(X_{v\wedge t}-X_{u\wedge t})^2
\xrightarrow{P}[X]_t.
$$
Le Gall 的式 (4.3) 和 Proposition 4.21 对固定时刻、逐次加细的分割作陈述。对以上确定性分割，还可得到紧区间上一致依概率收敛（uniform convergence on compact intervals in probability），即对每个 $\varepsilon>0$，误差在 $0\le t\le T$ 上的绝对值上确界超过 $\varepsilon$ 的概率趋于零。[^1]

> [!proof]- 确定性分割上的一致依概率收敛
> 令 $H_s^{(n)}=X_u$（$u<s\le v$，$[u,v]\in\pi_n$）。将平方差逐项展开，再用 [Itô 公式（Itô formula）](Ito-formula.md)，可得
> $$
> \sum_{[u,v]\in\pi_n}(X_{v\wedge t}-X_{u\wedge t})^2-[X]_t
> =2\int_0^t(X_s-H_s^{(n)})\,dX_s.
> $$
> 因 $X$ 连续，$D_n=\sup_{0<s\le T}|X_s-H_s^{(n)}|\to0$ 几乎必然。有限变差部分的积分绝对值不超过 $D_n$ 乘以 $A$ 在 $[0,T]$ 上的总变差。对鞅部分，先在 $|X-X_0|$ 或 $[M]$ 首次达到 $k$ 时停止，记此停时为 $\tau_k$。由 [Doob 最大不等式（Doob maximal inequality）](Doob-maximal-inequality.md)和 [Itô 等距（Itô isometry）](Ito-isometry.md)，
> $$
> E\sup_{t\le T}\left|\int_0^{t\wedge\tau_k}(X_s-H_s^{(n)})\,dM_s\right|^2
> \le 4E\int_0^{T\wedge\tau_k}|X_s-H_s^{(n)}|^2\,d[M]_s\longrightarrow0.
> $$
> 右端的积分至多为 $4k^3$，故可用支配收敛。再令 $k\to\infty$，由 $P(\tau_k\le T)\to0$ 得结论。这个论证依赖于分割产生的阶梯过程可用于随机积分，不能直接用于任意依赖整条样本路径的分割。

## Brownian 运动的二次变差

标准 [Brownian 运动（Brownian motion）](Brownian-motion.md)满足 $[B]_t=t$。

> [!proof]- 证明：确定性分割的平方和
> 对 $0=t_0<\cdots<t_n=t$，记 $Q_\pi=\sum_i(B_{t_i}-B_{t_{i-1}})^2$。独立正态增量给出
> $$
> E Q_\pi=t,\qquad \operatorname{Var}(Q_\pi)=2\sum_i(t_i-t_{i-1})^2\le2t|\pi|.
> $$
> 因而 $Q_\pi\to t$ 在 $L^2$ 中成立。特别地，取 $2^n$ 等分，方差关于 $n$ 可求和，由 Chebyshev 不等式和 Borel–Cantelli 引理得几乎必然收敛。又 $B_t^2-t$ 是鞅，唯一性识别出 $[B]_t=t$。

## 例：等距分割下的均方误差

将 $[0,1]$ 等分为 $n$ 段。标准布朗运动的平方增量和 $Q_n$ 与 $n^{-1}\sum_{k=1}^n Z_k^2$ 同分布，其中 $Z_k$ 为独立标准正态变量。由 $\mathbb E Z_k^4=3$ 得 $\mathbb E Q_n=1$、$\operatorname{Var}(Q_n)=2/n$。这给出了均方收敛，却不要求某一条路径的误差随网格加密而单调减小。

## 连续有限变差过程与带跳过程

对连续有限变差路径 $a$，记 $\Delta a_i=a(t_i)-a(t_{i-1})$。当网格宽度趋于零时，由一致连续性，
$$
\sum_i|\Delta a_i|^2\le \max_i|\Delta a_i|\sum_i|\Delta a_i|\longrightarrow0.
$$
对一般右连续有左极限的实值[半鞅（Semimartingale）](Semimartingale.md)，用左极限 $X_{s-}$ 定义
$$
[X]_t=X_t^2-X_0^2-2\int_0^t X_{s-}\,dX_s.
$$
它的跳跃满足 $\Delta[X]_s=(\Delta X_s)^2$。因而 $[X]_t=[X]^c_t+\sum_{0<s\le t}(\Delta X_s)^2$，其中 $[X]^c$ 是扣除这些跳跃后的连续部分。[^3] 对 Lévy 型随机积分，这正是 Applebaum 式 (4.15) 的对角项。[^2] 例如 [Poisson 过程（Poisson process）](Poisson-process.md) $N$ 的路径虽为有限变差路径，仍有 $[N]_t=N_t$。对补偿过程 $M_t=N_t-\lambda t$，$[M]_t=N_t$，而[可预测二次变差（Predictable quadratic variation）](Predictable-quadratic-variation.md)为 $\lambda t$。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 32 页，Proposition 2.16。第 79 页，Theorem 4.9 与式 (4.3)。第 90–91 页，Proposition 4.21。第 113 页，Theorem 5.10。

[^2]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§4.4.3，第 257 页，式 (4.15)，适用于式 (4.13) 的 Lévy 型随机积分。

[^3]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 438 页，式 (1) 及 Theorem 23.6(ii)、(iv)、(viii)（一般半鞅）。
