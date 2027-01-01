---
title: "Girsanov 定理（Girsanov theorem）"
aliases:
  - "Girsanov 定理"
  - "Girsanov theorem"
type: theorem
tags:
  - probability
  - stochastic-calculus
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



Girsanov 定理描述等价概率测度变换下连续局部鞅的漂移变化。对 Brownian 运动，漂移修正的符号由密度中随机积分的符号确定。以下采用正号的密度。[^3][^1]

## 有限时间区间上的定理

给定满足通常条件的滤过概率空间 $(\Omega,\mathcal F,(\mathcal F_t),P)$，固定 $0<T<\infty$。设 $B$ 是相对于该滤过的 $d$ 维标准 [Brownian 运动（Brownian motion）](Brownian-motion.md)，$\theta$ 是[可预测（predictable）](Predictable-process.md)的 $\mathbb R^d$ 值过程，$\int_0^T|\theta_s|^2ds<\infty$ 几乎必然。假定
$$
Z_t=\exp\!\left(\int_0^t\theta_s\cdot dB_s-\frac12\int_0^t|\theta_s|^2ds\right),\quad 0\le t\le T,
$$
是真鞅，$E_PZ_T=1$。在 $\mathcal F_T$ 上定义 $Q(A)=E_P[Z_T\mathbf1_A]$。则
$$
W_t=B_t-\int_0^t\theta_sds
$$
是 $Q$ 下相对于同一滤过的标准 Brownian 运动。$Z_T>0$ 还使 $P,Q$ 在 $\mathcal F_T$ 上等价。[^1]

更一般地，若 $Z=\mathcal E(L)$ 是从 $1$ 出发的密度鞅，其中 $L$ 是从零出发的连续 $P$-局部鞅，$\mathcal E$ 表示[随机指数（Stochastic exponential）](Stochastic-exponential.md)，则对任意连续 $P$-局部鞅 $M$，以下过程是连续 $Q$-局部鞅。[^1][^2]
$$
\widetilde M=M-[M,L].
$$

> [!proof]- 证明
> 先令 $M_0=0$。一般情形对 $M-M_0$ 应用此论证即可，这是因为初值不改变协变差。这里按 Le Gall 的约定，对初值不为零的过程把[局部鞅（Local martingale）](Local-martingale.md)条件加在去掉初值后的过程上。
> 由 $dZ=Z\,dL$、[随机分部积分（stochastic integration by parts）](Stochastic-integration-by-parts.md)与协变差规则，
> $$
> d(Z\widetilde M)=\widetilde M\,dZ+Z\,dM-Z\,d[M,L]+d[Z,M]
> =\widetilde M\,dZ+Z\,dM,
> $$
> 因为 $d[Z,M]=Z\,d[L,M]$。取 $\tau_n=T\wedge\inf\{t:|\widetilde M_t|\ge n\}$，由连续性可知 $\widetilde M^{\tau_n}$ 有界且 $\tau_n\uparrow T$ 几乎必然，并将上式用于停止后的 $\widetilde M$。过程 $Z\widetilde M^{\tau_n}$ 仍是局部鞅：停止前的漂移相消，停止后只剩 $\widetilde M_{\tau_n}\,dZ$。又 $|Z\widetilde M^{\tau_n}|\le C_nZ$，而 $Z$ 是由可积终值封闭的鞅，所以该乘积具有一致可积的停止值族，从而是真鞅。对 $0\le s\le t\le T$，由密度定义，$A\in\mathcal F_s$ 时 $E_Q[\mathbf1_A Y]=E_P[\mathbf1_A Z_tY]$。因 $Z_s>0$，得到换测度的条件期望公式
> $$
> E_Q[Y\mid\mathcal F_s]=\frac{E_P[Z_tY\mid\mathcal F_s]}{Z_s},\qquad Y\in L^1(Q),\ Y\text{ 为 }\mathcal F_t\text{ 可测},
> $$
> 将 $Y=\widetilde M_{t\wedge\tau_n}$ 代入并利用乘积鞅性质，得到停止后的 $\widetilde M$ 为 $Q$-鞅；解除局部化给出一般局部鞅结论。对 $M=B^i$ 和 $L=\int\theta\cdot dB$，修正量为 $\int\theta^i ds$。因 $P,Q$ 等价，依概率收敛的分割极限在两种测度下一致。连续有限变差修正不改变二次协变差，因此 $[W^i,W^j]_t=\delta_{ij}t$，再用 [Lévy 刻画（Lévy characterization）](Levy-characterization.md)得到 Brownian 性。

## 例：常数漂移下的正态分布

一维时取常数 $\theta$，以 $Z_T=\exp(\theta B_T-\theta^2T/2)$ 为换测度密度。原来的 $N(0,T)$ 密度乘上 $e^{\theta x-\theta^2T/2}$ 后，指数为 $-(x-\theta T)^2/(2T)$。故新测度下 $B_T$ 的均值为 $\theta T$，中心化应当减去 $\theta T$。

## 随机微分方程的漂移变换

假设 $b,\sigma$ 可预测，并满足 $\int_0^T(|b_s|+\|\sigma_s\|^2)ds<\infty$ 几乎必然。若 $P$ 下 $dX_t=b_tdt+\sigma_t dB_t$，则 $Q$ 下 $dX_t=(b_t+\sigma_t\theta_t)dt+\sigma_t dW_t$。要消除漂移，应选择满足 $\sigma_t\theta_t=-b_t$ 的过程，并核查密度条件。

这里的结论限于 $\mathcal F_T$。例如常数非零漂移在无限时间区间上给出与 Wiener 测度相互奇异的路径分布，见 [Cameron–Martin 定理（Cameron–Martin theorem）](Cameron-Martin-theorem.md)。[Novikov 条件（Novikov condition）](Novikov-condition.md)可保证有限时间区间上的密度过程为鞅。若只有非负局部鞅性，则可能出现 $E_P Z_T<1$，此时 $Z_T\,dP$ 的总质量不足 $1$。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，§5.5，第 134–138 页，Theorem 5.22（连续局部鞅版本）及其 Brownian 运动应用。

[^2]: Russell Lyons，*Stochastic Calculus: Lecture notes based on the book by J.-F. Le Gall*，课程讲义，2025 年 8 月 10 日，第 80–82 页，附录及第 82 页的 Theorem 5.22。

[^3]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§5.2，第 294–295 页，Theorem 5.2.12（Girsanov，Brownian 积分形式）。多维形式由逐坐标应用连续局部鞅版本及 Lévy 刻画得到。
