---
title: "随机分部积分（Stochastic integration by parts）"
aliases:
  - "随机分部积分"
  - "Stochastic integration by parts"
  - "Itô product formula"
  - "Itô 乘积公式"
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



随机分部积分公式（integration by parts）也称 Itô 乘积公式（Itô’s product formula）。它把半鞅的乘积写成初值、两个随机积分与二次协变差之和。[^1][^2][^3]

## 连续半鞅的乘积公式

若 $X,Y$ 是连续[半鞅（semimartingales）](Semimartingale.md)，则
$$
X_tY_t=X_0Y_0+\int_0^tX_s\,dY_s+\int_0^tY_s\,dX_s+[X,Y]_t.
$$
这里 $[X,Y]$ 是[二次协变差（quadratic covariation）](Quadratic-covariation.md)。[^1]

> [!proof]- 证明
> 对二维连续半鞅 $(X,Y)$ 应用 [Itô 公式（Itô formula）](Ito-formula.md)，取 $f(x,y)=xy$。一阶导数为 $y,x$，纯二阶导数为零，两个混合二阶导数均为 $1$，所以二阶项为 $\tfrac12([X,Y]+[Y,X])=[X,Y]$。

## 其中一个过程具有有限变差时

若 $Y$ 连续且有限变差，则 $[X,Y]=0$，上式中只剩两个积分。因此求解线性[随机微分方程（Stochastic differential equation）](Stochastic-differential-equation.md) 时，可以用确定性积分因子；例如
$$
d(e^{\theta t}X_t)=e^{\theta t}dX_t+\theta e^{\theta t}X_tdt.
$$
若两项都有 Brownian 波动，修正项一般不能省略。例如 $X=Y=B$ 时它等于 $t$。

## 一般半鞅的乘积公式

对右连续有左极限的实值半鞅 $X,Y$，积分中的被积过程取左极限。由 Kallenberg 第 23 章式 (1)，[^3]
$$
X_tY_t=X_0Y_0+\int_0^tX_{s-}\,dY_s+\int_0^tY_{s-}\,dX_s+[X,Y]_t,
$$
其中 $[X,Y]_t=[X,Y]^c_t+\sum_{0<s\le t}\Delta X_s\Delta Y_s$，$\Delta X_s=X_s-X_{s-}$，$[X,Y]^c$ 为连续部分。Applebaum 的 Theorem 4.4.13 在 Lévy 型随机积分情形给出此式，此时连续部分等于两个 Brownian 积分的协变差，记为 $[X^c,Y^c]$。连续漂移不影响该项。[^2]

> [!proof]- 证明
> 对 $(X,Y)$ 在带跳的半鞅变量替换公式中取 $f(x,y)=xy$。二阶项为 $[X,Y]^c_t$，而每个跳跃时刻的余项为
> $$
> X_sY_s-X_{s-}Y_{s-}-X_{s-}\Delta Y_s-Y_{s-}\Delta X_s=\Delta X_s\Delta Y_s.
> $$
> 二者相加正好是完整的二次协变差。[^3] Lévy 型积分的展开见[带跳 Itô 公式（Itô formula with jumps）](Jump-Ito-formula.md)。

左极限过程是[可预测过程（Predictable process）](Predictable-process.md)。若把左极限换成跳跃后的值，逐跳求和会多出跳跃乘积。

## 例：同时跳跃的两个过程

设 $X_t=2\mathbf1_{\{t\ge1\}}$，$Y_t=3\mathbf1_{\{t\ge1\}}$。在 $1$ 时刻，两条路径的左极限都为零，故两个以左极限为系数的积分都为零。乘积却从零跳到 $6$。所缺的正是 $\Delta X_1\Delta Y_1=6$，由协变差项给出。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 113 页 Theorem 5.10 及第 116 页由此推出的分部积分公式。

[^2]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§4.4.3，第 257–258 页，式 (4.15) 与 Theorem 4.4.13（Itô’s product formula）。

[^3]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 285 页，Theorem 15.17（integration by parts）。第 438–439 页，式 (1) 与 Theorems 23.6–23.7。
