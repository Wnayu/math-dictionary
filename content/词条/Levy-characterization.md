---
title: "Lévy 的 Brownian 运动刻画（Lévy characterization of Brownian motion）"
aliases:
  - "Lévy 的 Brownian 运动刻画"
  - "Lévy characterization of Brownian motion"
  - "Lévy characterization"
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



Lévy 的 Brownian 运动刻画（Lévy’s characterization of Brownian motion）以连续局部鞅及其分量之间的[二次协变差（Quadratic covariation）](Quadratic-covariation.md)刻画 Brownian 运动。下述标准情形采用 Le Gall 的版本。Applebaum 的版本在给定协方差矩阵的条件下用鞅表述。[^1][^2]

## 定理

在满足通常条件的滤过概率空间上，设 $X=(X^1,\ldots,X^d)$ 连续适应、$X_0=0$。则 $X$ 是相对于给定滤过的标准 $d$ 维 [Brownian 运动（Brownian motion）](Brownian-motion.md)，当且仅当各 $X^i$ 是连续[局部鞅（Local martingale）](Local-martingale.md)，并且对 $1\le i,j\le d$、$t\ge0$，
$$
[X^i,X^j]_t=\delta_{ij}t.
$$
$\delta_{ij}$ 是 Kronecker 符号，$i=j$ 时为 $1$，否则为 $0$。这里连续局部鞅的 $[X^i,X^j]$ 就是原书的 $\langle X^i,X^j\rangle$。[^1]

> [!proof]- 证明
> 若 $X$ 是标准 Brownian 运动，由增量的独立性和一、二阶矩可知 $X^i$ 和 $X^iX^j-\delta_{ij}t$ 都是鞅，由协变差的唯一性得必要性。反过来，对任意 $u\in\mathbb R^d$，$u\cdot X$ 的[二次变差（Quadratic variation）](Quadratic-variation.md)为 $\sum_{i,j}u_i u_j[X^i,X^j]_t=|u|^2t$。对实部、虚部分别应用[Itô 公式（Itô formula）](Ito-formula.md)，二阶项与时间导数项相消，故
> $$
> Z_t=\exp(iu\cdot X_t+\tfrac12|u|^2t)
> $$
> 是复局部鞅；在任意有限时间区间上其模有确定上界，因此是鞅。对 $s<t$ 用 $E[Z_t\mid\mathcal F_s]=Z_s$ 除以 $Z_s$，即得
> $$
> E[e^{iu\cdot(X_t-X_s)}\mid\mathcal F_s]=e^{-|u|^2(t-s)/2}.
> $$
> 右边是 $N(0,(t-s)I_d)$ 的[特征函数（characteristic function）](Characteristic-function.md)，且不依赖过去。将等式乘 $\mathbf1_A$，$A\in\mathcal F_s$，取期望，再用特征函数唯一性，得到 $X_t-X_s$ 具有该 Gaussian 分布且独立于 $\mathcal F_s$。递归应用得到所有不交区间增量独立，结合连续性即为 Brownian 运动。

## 例：取值为正负一的被积过程

设 $B$ 是标准布朗运动，取 $H_s=1$ 当 $B_s\ge0$，否则 $H_s=-1$。由于 $B$ 连续适应，$H$ 是[可预测过程（Predictable process）](Predictable-process.md)。过程 $M_t=\int_0^tH_s\,dB_s$ 是连续平方可积鞅，且 $[M]_t=\int_0^t H_s^2\,ds=t$。由刻画定理，$M$ 也是相对于原滤过的布朗运动。

## 一维情形

在 $X_0=0$ 的条件下，一维情形等价于 $X$ 和 $X^2-t$ 都是连续局部鞅。只知道 $[X]_t=t$ 不够，例如 $X_t=B_t+t$ 具有该二次变差，但 $t$ 是非常数的有限变差函数，故 $X$ 不是局部鞅。也不能仅由 $X_t\sim N(0,t)$ 推出结论。取同一个 $Z\sim N(0,1)$ 并令 $X_t=\sqrt t\,Z$，则 $\operatorname{Cov}(X_s,X_t-X_s)=\sqrt s(\sqrt t-\sqrt s)>0$（$0<s<t$）。

若把单位矩阵换成给定的对称半正定矩阵 $a$（即对所有 $u$ 有 $u^\mathsf{T}au\ge0$），相应的协变差为 $a_{ij}t$，条件特征函数中的 $|u|^2$ 则改为 $u^\mathsf{T}au$，见 Applebaum。[^2] 此刻画的应用见[Girsanov 定理（Girsanov theorem）](Girsanov-theorem.md)、[Dambis–Dubins–Schwarz 定理（Dambis–Dubins–Schwarz theorem）](Dambis-Dubins-Schwarz-theorem.md)及[强解与弱解（Strong and weak solutions）](Strong-and-weak-solutions.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，§5.3.1，第 119–120 页，Theorem 5.12（连续局部鞅，标准协方差）。

[^2]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§2.2.1，第 94–95 页，Theorem 2.2.7。另见 §4.4，第 261–262 页，Theorem 4.4.19（Lévy’s characterisation，给定对称半正定协方差矩阵的鞅）。第 xxix 页 Notation 规定 positive definite 允许二次型取零，严格正定另称 strictly positive definite。
