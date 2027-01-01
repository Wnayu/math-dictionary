---
title: "Brownian 运动的常返与暂留（Brownian recurrence and transience）"
aliases:
  - "Brownian 运动的常返与暂留"
  - "Brownian recurrence and transience"
  - "Brownian transience"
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



对欧氏空间中的 Brownian 运动，常返（recurrence）指几乎必然对每个非空开集 $U$，时刻集 $\{t\ge0:B_t\in U\}$ 无界。暂留（transience）指几乎必然最终离开每个有界集，即 $|B_t|\to\infty$。[^1][^2]

## 常返与暂留的维数条件

设 $P_x$ 表示从 $x\in\mathbb R^d$ 出发的标准[Brownian 运动（Brownian motion）](Brownian-motion.md)的概率律。

- 若 $d=1$，几乎必然对每个实数 $a$ 及每个 $T>0$，存在 $t>T$ 使 $B_t=a$。
- 若 $d=2$，过程常返，但当 $x\ne a$ 时，$P_x(\exists t\ge0:B_t=a)=0$。
- 若 $d\ge3$，过程暂留。[^1][^2]

## 环域退出概率

设 $d\ge2$，$0<r<|x|<R$，记 $\tau_a=\inf\{t\ge0:|B_t|=a\}$ 为到达半径 $a$ 的球面的首达时刻。则[^1]
$$
P_x(\tau_r<\tau_R)=
\begin{cases}
\dfrac{\log R-\log|x|}{\log R-\log r},&d=2,\\[6pt]
\dfrac{|x|^{2-d}-R^{2-d}}{r^{2-d}-R^{2-d}},&d\ge3.
\end{cases}
$$

> [!proof]- 证明
> 令 $\tau=\tau_r\wedge\tau_R$。一维 Brownian 运动几乎必然无上界，将其用于第一个坐标可知 $\tau<\infty$ 几乎必然。令 $f(y)=\log|y|$（$d=2$）或 $f(y)=|y|^{2-d}$（$d\ge3$）。由径向函数的 Laplace 算子公式，若 $f(y)=g(|y|)$，则 $\Delta f(y)=g''(|y|)+(d-1)g'(|y|)/|y|=0$。因此 $f(B_{t\wedge\tau})$ 是有界鞅。令 $t\to\infty$，由退出点的两个可能半径得
> $$
> f(x)=g(r)P_x(\tau_r<\tau_R)+g(R)P_x(\tau_R<\tau_r).
> $$
> 解出第一个概率便得到上式。这也正是环域上相应的[Dirichlet 问题（Dirichlet problem）](Dirichlet-problem.md)的解。
>
> 令 $R\to\infty$，由路径在紧区间上有界，$\{\tau_r<\tau_R\}$ 递增至 $\{\tau_r<\infty\}$。其概率在二维为 $1$，在 $d\ge3$ 时为 $(r/|x|)^{d-2}$。另一方面，固定 $R$ 后令 $r\downarrow0$，在到达外球面前击中原点的概率不超过上述概率的极限 $0$。再对整数 $R>|x|$ 取并，并作空间平移，就得到不击中给定点的结论。
>
> 二维时，固定任一开球和整数 $n$，条件于 $B_n$。若它在球外，取同心且半径为原半径一半的圆，以上计算表明在 $n$ 之后几乎必然会达到该圆。若已在开球中，则由连续性仍会在 $n$ 之后访问该球。对所有整数 $n$ 以及有理中心、有理半径的球取可数交，即得常返性。也可由[强 Markov 性（Strong Markov property）](Strong-Markov-property.md)在退出大球与返回小球的停时反复使用同一计算。
>
> 若 $d\ge3$，对 $R>\max\{r,|x|\}$，由强 Markov 性，从 $\tau_R$ 起再到达半径 $r$ 的概率为 $(r/R)^{d-2}$。任意晚的时刻仍访问半径 $r$ 的闭球的概率不超过此值。令 $R\to\infty$，再对整数 $r$ 取可数交，即得暂留性。
>
> 一维时另记 $T_a=\inf\{t:B_t=a\}$，这里是击中点 $a$，与前面的球面停时不同。从 $0$ 出发且 $a>0$ 时，由[反射原理（Reflection principle）](Reflection-principle.md)，$P_0(T_a\le t)=2P_0(B_t\ge a)\to1$。由对称性和空间平移，对任意初值也能几乎必然击中每个固定水平。对各正、负整数水平取可数交，再由连续性及每个紧时间区间上路径有界，便得到所有实数水平都在任意晚的时刻被达到。[^2]

在离散状态空间中，单点本身就是开集。因而二维格点上的简单对称[随机游动（Random walk）](Random-walk.md)返回一个点，与平面 Brownian 运动返回任意指定的开邻域，所说的返回集合不同。

## 例：到达单位闭球的概率

从距原点 $2$ 的位置出发，考察以后能否进入单位闭球。令外球半径 $R\to\infty$。在二维，$(\log R-\log2)/\log R\to1$。在三维，$(1/2-1/R)/(1-1/R)\to1/2$。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，§7.4（Transience and Recurrence of Brownian Motion），第 196–197 页，式 (7.4) 与 Theorem 7.17。

[^2]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§7.2，第 364 页，Theorem 7.2.8。§9.1，第 422–423 页，Lemma 9.1.3 与 Theorem 9.1.4。
