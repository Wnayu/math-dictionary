---
title: "Yamada–Watanabe 定理（Yamada–Watanabe theorem）"
aliases:
  - "Yamada–Watanabe 定理"
  - "Yamada–Watanabe theorem"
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



Yamada–Watanabe 定理由弱解的存在性和路径唯一性推出强解的存在性与依分布唯一性。[^1][^2]

## 陈述

考虑由有限维 [Brownian 运动（Brownian motion）](Brownian-motion.md)驱动的[随机微分方程（Stochastic differential equation）](Stochastic-differential-equation.md)，系数局部有界且 Borel 可测。若对每个确定初值 $x$ 都有弱解，并且路径唯一性成立，则对每个 $x$ 依分布唯一。在任意给定的带完备滤过的概率空间上，给定相对于此滤过的 Brownian 运动 $B$，存在唯一的强解。[^1] 解与唯一性的含义见[强解与弱解（Strong and weak solutions）](Strong-and-weak-solutions.md)。

固定初始分布 $\mu$ 时，仅需对该 $\mu$ 假设弱存在与路径唯一性。此时存在可测函数 $F_\mu$，使任一相应解满足 $X=F_\mu(X_0,B)$ 几乎必然。确定初值对应 $\mu=\delta_x$。[^2]

## 例：Langevin 方程

考虑 [Ornstein–Uhlenbeck 过程（Ornstein–Uhlenbeck process）](Ornstein-Uhlenbeck-process.md)的一个特例 $dX_t=-X_t\,dt+dB_t$、$X_0=0$。在任一携带标准布朗运动的空间上，$X_t=e^{-t}\int_0^t e^s\,dB_s$ 提供弱存在。若 $X,Y$ 由同一布朗运动驱动，则 $X_t-Y_t=-\int_0^t(X_s-Y_s)\,ds$，由 [Gronwall 不等式（Gronwall inequality）](Gronwall-inequality.md)得路径唯一。本例还可从显式公式直接看出强解。[^2]

## 证明

> [!proof]- 证明（固定初始分布）
> 取弱解 $(X,B)$，令 $\xi=X_0$。由 Kallenberg 的 Lemma 18.16，在扩充的空间上可以构造 $Y$，使 $(Y,B)$ 与 $(X,B)$ 同分布、$Y_0=\xi$，且给定 $(\xi,B)$ 后 $X$ 与 $Y$ [条件独立（Conditional independence）](Conditional-independence.md)。该引理还保证在加入 $Y$ 的历史后，$B$ 仍是相对于新滤过的 Brownian 运动，两个过程都满足原方程。[^2]
>
> 路径唯一性给出 $X=Y$ 几乎必然。对固定 $t$ 和 Borel 集 $A$，令 $p=P(X_t\in A\mid \xi,B)$。由条件独立性，$p=p^2$，从而 $\mathbf1_{\{X_t\in A\}}=p$ 几乎必然。由于 $t$ 之后的 Brownian 增量独立于 $(\xi,B|_{[0,t]},X_t)$，有 $p=P(X_t\in A\mid \xi,B|_{[0,t]})$。因此 $X$ 适应于 $\xi$ 和 $B$ 生成的完备化滤过。
>
> 由 Lemma 18.15，可将 $X$ 写为 $F_\mu(\xi,B)$ 并将此表示移到任何给定的、具有相同初始分布的空间，所得过程仍适应且满足方程。对任一弱解，在它的空间上作此构造，路径唯一性迫使两者相等。由于 $(\xi,B)$ 的分布是 $\mu$ 与 Wiener 测度的乘积，$X$ 的分布也唯一。

Le Gall 在第 212 页陈述定理。上面的证明采用 Kallenberg 的 Lemmas 18.15–18.17。若系数关于空间变量一致 Lipschitz，也可直接使用[随机微分方程的存在唯一性（Existence and uniqueness of SDEs）](Existence-and-uniqueness-of-SDEs.md)中的 Picard 迭代。

## 弱解与路径唯一性

路径唯一性只比较已经存在的解。反过来，弱解存在且依分布唯一也不能推出路径唯一性。例子是 $dX_t=\operatorname{sgn}_{-}(X_t)\,dB_t$，$X_0=0$，其中 $\operatorname{sgn}_{-}(z)=2\mathbf1_{\{z>0\}}-1$。见[强解与弱解（Strong and weak solutions）](Strong-and-weak-solutions.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，§8.1，第 210–212 页，Definitions 8.1、8.2 及 Theorem（Yamada–Watanabe）。

[^2]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 337 页，式 (5)–(6)（Langevin equation）。第 347–348 页，Theorem 18.14、Lemmas 18.15–18.17。
