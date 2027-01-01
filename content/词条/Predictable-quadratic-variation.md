---
title: "可预测二次变差（Predictable quadratic variation）"
aliases:
  - "可预测二次变差"
  - "Predictable quadratic variation"
  - "Angle-bracket process"
  - "尖括号过程"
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



可预测二次变差（predictable quadratic variation）是局部平方可积鞅的平方的可预测补偿过程。连续局部鞅的可预测二次变差与其二次变差相同。对有跳跃的鞅，这两个过程可以不同。[^3]

## 定义

设滤过满足通常条件，$M$ 是从 $0$ 出发、右连续有左极限的实值[局部鞅（Local martingale）](Local-martingale.md)。假设 $M$ 局部平方可积，即存在停时序列 $\tau_n\uparrow\infty$ 几乎必然，使每个 $M^{\tau_n}=(M_{t\wedge\tau_n})_{t\ge0}$ 都是平方可积鞅。则存在唯一的从零出发、可预测、右连续的递增过程 $\langle M\rangle$，使
$$
M_t^2-\langle M\rangle_t
$$
是局部鞅。称 $\langle M\rangle$ 为 $M$ 的可预测二次变差。Applebaum 用记号 $\langle M,M\rangle$，称其为 Meyer’s angle-bracket process（Meyer 尖括号过程）。[^1][^3]

这里的[可预测性（predictability）](Predictable-process.md)不可省去。对两个这样的鞅 $M,N$，可预测协变差（predictable covariation）是使 $MN-\langle M,N\rangle$ 为局部鞅的、从零出发的可预测局部可积变差过程，由极化给出[^3]
$$
\langle M,N\rangle=\tfrac14\bigl(\langle M+N\rangle-\langle M-N\rangle\bigr).
$$

> [!proof]- 存在性与唯一性
> 取 $\sigma_n=n\wedge\tau_n$。停止鞅 $M^{\sigma_n}$ 满足 $M_{t\wedge\sigma_n}=E[M_{\sigma_n}\mid\mathcal F_t]$，其中 $M_{\sigma_n}$ 平方可积。由条件 Jensen 不等式，其平方在各停时的取值由 $E[M_{\sigma_n}^2\mid\mathcal F_{\tau\wedge\sigma_n}]$ 控制，因而属于 D 类。应用 [Doob–Meyer 分解（Doob–Meyer decomposition）](Doob-Meyer-decomposition.md)得到从零出发的可预测递增过程 $A^{(n)}$。由分解的唯一性，$m\ge n$ 时 $(A^{(m)})^{\sigma_n}=A^{(n)}$。令 $n\to\infty$ 得到 $\langle M\rangle$。若有两个这样的过程，它们的差是从零出发的可预测有限变差局部鞅。可预测局部鞅连续，故由连续有限变差局部鞅为常数可知差为零。[^2][^3]

## 离散时间的条件方差公式

对从零出发的离散时间平方可积鞅，设 $\Delta M_k=M_k-M_{k-1}$。展开 $M_k^2$ 并取条件期望，可得[^3]
$$
\langle M\rangle_n
=\sum_{k=1}^n E[(\Delta M_k)^2\mid\mathcal F_{k-1}]
=\sum_{k=1}^n\operatorname{Var}(\Delta M_k\mid\mathcal F_{k-1}).
$$
例如，令 $\varepsilon_k$ 相互独立，分别以概率 $1/2$ 取 $\pm1$，$\mathcal F_k=\sigma(\varepsilon_1,\dots,\varepsilon_k)$，$\mathcal F_0$ 为平凡 $\sigma$-代数。若 $a_k$ 有界且 $\mathcal F_{k-1}$ 可测，取 $M_n=\sum_{k=1}^n a_k\varepsilon_k$，则 $\langle M\rangle_n=\sum_{k=1}^n a_k^2$。

## 连续局部鞅与补偿 Poisson 过程

连续局部鞅 $M$ 的 $[M]$ 连续适应，因而可预测，所以 $\langle M\rangle=[M]$。这解释了 Le Gall 在连续理论中用 $\langle M,M\rangle$ 表示[二次变差（quadratic variation）](Quadratic-variation.md)的约定。[^2]

若 $N$ 是强度 $\lambda$ 的 [Poisson 过程（Poisson process）](Poisson-process.md)，相对于其增广自然滤过取 $M_t=N_t-\lambda t$，则
$$
[M]_t=N_t,\qquad \langle M\rangle_t=\lambda t.
$$

> [!proof]- 证明：补偿 Poisson 过程
> $M$ 只在 $N$ 的跳点跳跃，每次跳幅为 $1$，连续漂移没有二次变差，故 $[M]_t=N_t$。对 $s<t$，独立增量给出 $E[M_t-M_s\mid\mathcal F_s]=0$ 和 $E[(M_t-M_s)^2\mid\mathcal F_s]=\lambda(t-s)$。展开平方后得到 $E[M_t^2-\lambda t\mid\mathcal F_s]=M_s^2-\lambda s$。由于 $\lambda t$ 可预测，定义与唯一性给出尖括号公式。

因此 $[M]-\langle M\rangle=N_t-\lambda t$ 是局部鞅。当 $\lambda>0$ 时，它并非恒定过程，且在每个紧区间上有有限变差。这说明“连续有限变差局部鞅是常数”中的连续性不能直接删除。

[概率论](../概率论导航.md)

## 参考文献

[^1]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，第 85 页，Exercise 2.1.4。第 93–94 页，Theorem 2.2.3（Doob–Meyer 1）及随后的 Meyer’s angle-bracket process。

[^2]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 78–79 页，Theorems 4.8–4.9（连续情形）。

[^3]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 230 页（离散公式）。第 418 页，Proposition 22.16。第 434 页，Proposition 23.1 及其前的定义。第 438 页，Theorem 23.6(vii)。
