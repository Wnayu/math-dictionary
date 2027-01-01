---
title: "半鞅（Semimartingale）"
aliases:
  - "半鞅"
  - "Semimartingale"
  - "连续半鞅"
  - "Continuous semimartingale"
  - "有限变差过程"
  - "Finite-variation process"
  - "特殊半鞅"
  - "Special semimartingale"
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



半鞅（semimartingale）可以写成局部鞅与有限变差过程之和，是 Itô 随机积分中常用的积分过程。连续情形和允许跳跃的情形在分解唯一性上有区别。[^1][^2][^3]

## 定义

在满足通常条件的[滤过（filtration）](Filtration.md)下，连续适应过程 $X$ 若可写成
$$
X_t=X_0+M_t+A_t,
$$
其中 $M$ 是从零出发的连续[局部鞅（local martingale）](Local-martingale.md)，$A$ 是从零出发的连续适应过程，且几乎每条路径在每个有限区间上[有界变差（bounded variation）](Bounded-variation.md)，则称 $X$ 为连续半鞅。这样的 $A$ 称为连续有限变差过程（continuous process of finite variation）。该分解在不可区分意义下唯一。[^1]

一般地，设 $X$ 是右连续且有左极限的实值适应过程。如果 $X=X_0+M+A$，其中 $M$ 是从零出发的局部鞅，$A$ 是从零出发的适应有限变差过程，二者均右连续且有左极限，则称 $X$ 为半鞅。这里的有限变差指几乎必然在每个紧时间区间上具有有限变差。[^2]

若可取 $A$ 为[可预测过程（Predictable process）](Predictable-process.md)，则称 $X$ 为特殊半鞅（special semimartingale），此时要求 $A$ 可预测的分解称为典范分解（canonical decomposition），且唯一。[^3] 事实上，两个分解中的可预测部分之差是从零出发的可预测有限变差局部鞅，因此连续并恒为零。

若不要求可预测性，速率为 $\lambda>0$ 的 [Poisson 过程（Poisson process）](Poisson-process.md)就有两种不同的分解，$N_t=0+N_t=(N_t-\lambda t)+\lambda t$。前一种取局部鞅为零，后一种取补偿 Poisson 过程为局部鞅。

## 例：Brownian 运动及其时间积分

令 $B$ 是标准 [Brownian 运动（Brownian motion）](Brownian-motion.md)，取 $X_t=B_t+\int_0^t B_s\,ds$。后一项在 $[0,T]$ 上的总变差是 $\int_0^T|B_s|\,ds$，由样本路径的连续性知其有限。前一项为连续鞅，所以 $X$ 是连续半鞅。它的二次变差仍为 $t$。

## 连续半鞅分解的唯一性

> [!proof]- 证明
> 若有两种连续分解，则 $N=M-M'=A'-A$ 是从零出发的连续局部鞅，且有限变差。取 $\tau_k=k\wedge\inf\{s:\operatorname{Var}_{[0,s]}(N)\ge k\}$，其中 $\operatorname{Var}$ 表示总变差。连续性保证 $N^{\tau_k}$ 有界，故为鞅。下文暂记停止后的过程为 $N$。对确定性分割，鞅增量正交给出
> $$
> E N_t^2=E\sum_i(\Delta N_i)^2.
> $$
> 右边被 $\max_i|\Delta N_i|\operatorname{Var}_{[0,t]}(N)$ 控制；连续性和有界总变差使它趋于零，并允许支配收敛。因此 $N_t=0$ 几乎必然。对有理 $t$ 取共同零集、再用连续性及解除停时，得到 $N\equiv0$。

## Itô 过程与连续半鞅的运算

连续适应的有限变差过程、Brownian 运动以及形如 $X_t=X_0+\int_0^t b_s\,ds+\int_0^t\sigma_s\,dB_s$ 的 Itô 过程均为连续半鞅。最后一式要求 $X_0$ 为 $\mathcal F_0$ 可测，$b,\sigma$ 取渐进可测，且对每个 $T<\infty$，$\int_0^T(|b_s|+|\sigma_s|^2)\,ds<\infty$ 几乎必然。它的[二次变差（Quadratic variation）](Quadratic-variation.md)满足 $[X]_t=\int_0^t|\sigma_s|^2\,ds$。

连续半鞅的线性组合、乘积和 $C^2$ 函数像仍为连续半鞅，分解见 [Itô 公式（Itô formula）](Ito-formula.md)。若 $H$ 是局部有界的可预测过程，则[随机积分（Stochastic integral）](Stochastic-integral.md) $\int H\,dX=\int H\,dM+\int H\,dA$ 也给出连续半鞅。[^1]

连续且适应本身并不充分。例如，在只有一个样本点的概率空间上，局部鞅必为常数。取 $X_0=0$、$X_t=t\sin(1/t)$（$t>0$）。在 $t_n=1/(\pi/2+n\pi)$ 处其取值为 $(-1)^nt_n$，相邻两值之差的绝对值为 $t_n+t_{n+1}$，总和发散。故它连续适应但无上述分解。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 78、90 页，Theorem 4.8、Definition 4.19。第 106–113 页，Theorem 5.6、§5.1 的连续半鞅积分及 Theorem 5.10。

[^2]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§2.7，第 137 页，半鞅定义及 Proposition 2.7.1。

[^3]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 418 页，Proposition 22.16。第 436 页，special semimartingale 与 canonical decomposition 的定义。
