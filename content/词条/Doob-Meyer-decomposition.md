---
title: "Doob–Meyer 分解（Doob–Meyer decomposition）"
aliases:
  - "Doob–Meyer 分解"
  - "Doob–Meyer decomposition"
  - "D 类过程"
  - "Class D process"
  - "可预测补偿过程"
  - "Predictable compensator"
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



Doob–Meyer 分解（Doob–Meyer decomposition）将 D 类下鞅写成一个鞅与一个从零出发的可预测递增过程之和。以下陈述为有限时间区间的版本。[^1][^3]

## 有限时间区间上的 Doob–Meyer 分解

固定有限时域 $[0,T]$，滤过满足[通常条件（usual conditions）](Filtration.md)。设 $Y$ 是右连续有左极限的[下鞅（submartingale）](Martingale.md)，并属于 D 类（class D），即
$$
\{Y_\tau:\tau\text{ 为停时且 }0\le\tau\le T\}
$$
是[一致可积（uniformly integrable）](Uniform-integrability.md)族。则存在唯一分解
$$
Y_t=Y_0+M_t+A_t,
$$
其中 $M$ 为一致可积鞅，$M_0=0$，$A$ 是[可预测（predictable）](Predictable-process.md)、右连续、递增的过程，$A_0=0$ 且 $\mathbb E A_T<\infty$。唯一性指任意两组分解的相应过程在同一概率为一的事件上对所有时刻均相等。按 Kallenberg 的术语，$A$ 称为 $Y$ 的补偿过程（compensator）。[^1][^3]

**注**：在 $[0,T]$ 上须考虑所有取值于该区间的停时。Applebaum 在 $[0,\infty)$ 上的 D 类定义则取所有几乎必然有限的停时。把 $Y$ 在 $T$ 之后延拓为 $Y_T$，任意有限停时处的值变为 $Y_{\tau\wedge T}$，就得到上述版本。[^1] 若把可预测性削弱为适应性，唯一性可能失效。例如强度 $\lambda>0$ 的 [Poisson 过程（Poisson process）](Poisson-process.md) $N$ 既可写成 $0+N_t$，也可写成 $(N_t-\lambda t)+\lambda t$。两种递增部分均适应，只有后一种可预测。

## 离散时间的 Doob 分解

按 Durrett 的 Doob 分解（Doob’s decomposition），[^4] 若 $(Y_n)_{n=0}^N$ 是可积下鞅，令
$$
A_0=0,\qquad A_n=\sum_{k=1}^n E[Y_k-Y_{k-1}\mid\mathcal F_{k-1}],
\qquad M_n=Y_n-Y_0-A_n.
$$
则 $A_n$ 递增，每个增量 $A_n-A_{n-1}$ 在 $\mathcal F_{n-1}$ 已可测，而 $M$ 为从零出发的鞅。

> [!proof]- 证明
> 先看分解为何必须具有这个形式。若 $Y_n=Y_0+M_n+A_n$，$M$ 为鞅且 $A_n$ 为 $\mathcal F_{n-1}$-可测，则
> $$
> E[Y_n\mid\mathcal F_{n-1}]
> =Y_0+M_{n-1}+A_n
> =Y_{n-1}+A_n-A_{n-1}.
> $$
> 因此可预测部分的增量必须满足
> $$
> A_n-A_{n-1}=E[Y_n-Y_{n-1}\mid\mathcal F_{n-1}].
> $$
> 从 $A_0=0$ 累加，正好得到正文中的公式。[^2]
>
> 现在按该公式定义 $A$ 和 $M$。下鞅性质使每个增量非负，所以 $A$ 递增。各增量可积且为 $\mathcal F_{n-1}$-可测，有限和保证 $A_n$ 可积并可预测；$M_n$ 因而适应且可积。直接计算
> $$
> E[M_n-M_{n-1}\mid\mathcal F_{n-1}]
> =E[Y_n-Y_{n-1}\mid\mathcal F_{n-1}]-(A_n-A_{n-1})=0,
> $$
> 故 $M$ 是从零出发的鞅。
>
> 若有另一分解 $Y_n=Y_0+\widetilde M_n+\widetilde A_n$，上述必要等式给出 $\Delta\widetilde A_n=\Delta A_n$。由相同初值逐项累加得 $\widetilde A=A$，再由分解式得 $\widetilde M=M$，证明唯一性。

上述证明用到离散的相邻时刻。连续时间定理的证明可参见 Kallenberg 第 22 章中 Theorem 22.5 及其后的引理。[^3]

## 例：简单对称随机游动的绝对值

从零出发的简单对称随机游动满足 $\mathbb E[|S_{k+1}|-|S_k|\mid\mathcal F_k]=\mathbf1_{\{S_k=0\}}$。在非零位置，向左和向右的变化抵消。在零点，无论走哪边距离都增加一。因此 $|S_n|-\sum_{k=0}^{n-1}\mathbf1_{\{S_k=0\}}$ 是鞅。

## 平方可积鞅的可预测二次变差

若 $M$ 是从零出发、右连续有左极限的平方可积鞅，则 $M^2$ 是下鞅。对任意 $\tau\le T$，由可选停止定理与条件 Jensen 不等式，$M_\tau^2\le\mathbb E[M_T^2\mid\mathcal F_\tau]$。右端随 $\tau$ 变动构成一致可积族，故 $M^2$ 属于 D 类。[^4] 分解中的递增过程记为 $\langle M\rangle$，称[可预测二次变差（Predictable quadratic variation）](Predictable-quadratic-variation.md)。例如强度 $\lambda$ 的 Poisson 过程 $N$ 满足 $\langle N-\lambda\cdot\rangle_t=\lambda t$，而[二次变差（Quadratic variation）](Quadratic-variation.md)为 $N_t$。

[概率论](../概率论导航.md)

## 参考文献

[^1]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§2.2.1，第 93–94 页，class D、Theorem 2.2.3、Meyer’s angle-bracket process。

[^2]: 个人笔记，*Lecture Notes on Stochastic Processes*，第 32 页，Theorem 2.34、Remark 2.35 及式 (2.15)–(2.18)。

[^3]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 412 页，Theorem 22.5 及其后对 compensator 的说明。该定理采用局部下鞅的表述。

[^4]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，第 225、244 页，Theorem 4.3.2（Doob’s decomposition）和 Theorem 4.6.1（固定可积变量的条件期望族）。
