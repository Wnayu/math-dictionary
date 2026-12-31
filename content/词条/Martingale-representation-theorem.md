---
title: "鞅表示定理（Martingale representation theorem）"
aliases:
  - "鞅表示定理"
  - "Martingale representation theorem"
  - "Brownian martingale representation"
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



鞅表示定理（martingale representation theorem）在 Brownian 运动生成的完备自然滤过中，把平方可积鞅表示为常数与相对于该 Brownian 运动的随机积分之和。[^1][^2]

## Brownian 运动自然滤过下的鞅表示定理

设 $B$ 为 $d$ 维标准 [Brownian 运动（Brownian motion）](Brownian-motion.md)，$\mathcal F_t$ 为其完备[自然滤过（natural filtration）](Filtration.md)，固定 $T<\infty$。对每个 $Z\in L^2(\mathcal F_T)$，存在[可预测（predictable）](Predictable-process.md)的 $\mathbb R^d$ 值过程 $H$，满足 $E\int_0^T|H_s|^2ds<\infty$，使
$$
Z=EZ+\int_0^T H_s\cdot dB_s.
$$
$H$ 在 $dt\otimes P$ 几乎处处意义下唯一。对 $0\le t\le T$，$M_t=\mathbb E[Z\mid\mathcal F_t]$ 有连续版本 $M_t=\mathbb E Z+\int_0^t H_s\cdot dB_s$。Le Gall 的陈述以渐进可测过程为被积函数，平方可积时可按初等过程的稠密性选取可预测代表。[^1][^3]

对于同一滤过中的[连续局部鞅（continuous local martingale）](Local-martingale.md)，形式为 $M_t=M_0+\int_0^t H_s\cdot dB_s$，其中 $M_0$ 几乎必然为常数，每一有限 $t$ 有 $\int_0^t |H_s|^2\,ds<\infty$ 几乎必然。可先对局部化后有界的鞅应用平方可积版本，由唯一性使相邻停止区间上的被积函数一致。[^1]

> [!proof]- 平方可积情形的证明
> 在复值 $L^2(\mathcal F_T)$ 中考虑常数与 $\int_0^T H_s\cdot dB_s$ 的和。两项正交，且由[Itô 等距（Itô isometry）](Ito-isometry.md)及可预测 $L^2$ 空间的完备性，所得子空间是闭的。对确定性实向量阶梯函数 $h$，置
> $$
> Z_t(h)=\exp\!\left(i\int_0^t h_s\cdot dB_s+\frac12\int_0^t |h_s|^2\,ds\right).
> $$
> 它在 $[0,T]$ 上有界。由 Itô 公式，$dZ_t(h)=iZ_t(h)h_t\cdot dB_t$，所以 $Z_T(h)$ 属于该子空间。
> 这些终值与有限个 Brownian 增量的指数函数 $\exp(i\sum_j u_j\cdot(B_{t_j}-B_{t_{j-1}}))$ 只差确定非零因子。它们的线性张成稠密：若 $Y\in L^2$ 与所有这样的指数函数正交，则由有限维有限复测度 Fourier 变换的唯一性（对增量向量 $V$ 取测度 $A\mapsto\mathbb E[Y\mathbf1_{\{V\in A\}}]$），$E[Y\mathbf1_A]=0$ 对每个有限维柱集 $A$ 成立；单调类定理把结论扩展到整个自然滤过的终端 $\sigma$-代数，再由零集上的积分为零扩展到完备化，从而 $Y=0$。闭且稠密的子空间即全空间。实值终端变量取表示式的实部即可，唯一性再次由等距得出。

## 例：Brownian 运动在终点的平方

一维时取 $Z=B_T^2$。由 Itô 公式，$B_T^2=T+2\int_0^T B_s\,dB_s$，且 $\mathbb E\int_0^T4B_s^2\,ds=2T^2$。所以 $H_s=2B_s$，相应条件均值为 $B_t^2+T-t$。

在一维 [Lévy 过程（Lévy process）](Levy-process.md) 的完备自然滤过下，Applebaum 的表示式还含有相对于[补偿 Poisson 随机测度（compensated Poisson random measure）](Poisson-random-measure.md)的积分。取布朗系数为一、跳跃测度为零时，只剩下这里的布朗积分。[^2]

## 反例：由两个独立 Brownian 运动生成的滤过

设 $B,W$ 为两个独立的一维标准 Brownian 运动，取二者共同生成的完备自然滤过。$W$ 是该滤过下的鞅。若 $W_t=\int_0^t H_s\,dB_s$，则由[二次协变差（Quadratic covariation）](Quadratic-covariation.md)公式，$0=[W,B]_t=\int_0^t H_s\,ds$ 对所有 $t$ 成立。故 $H=0$ 在 $dt\otimes P$ 几乎处处成立，与 $[W]_t=t$ 矛盾。

鞅表示也是 [Girsanov 定理（Girsanov theorem）](Girsanov-theorem.md)中密度过程在 Brownian 自然滤过下可写成连续随机积分的重要依据。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Springer，2016，§5.4，第 127–131 页，Theorem 5.18、Lemma 5.19（一维）与第 131 页 Multidimensional extension（多维）。

[^2]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge University Press，2009，§5.3，第 303–305 页，Theorems 5.3.5–5.3.6，式 (5.13)–(5.14)。

[^3]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Springer，2016，第 100 页，Definition 5.2、Proposition 5.3。
