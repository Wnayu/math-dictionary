---
title: "强解与弱解（Strong and weak solutions）"
aliases:
  - "强解与弱解"
  - "Strong and weak solutions"
  - "Strong solution"
  - "强解"
  - "Weak solution"
  - "弱解"
  - "Pathwise uniqueness"
  - "路径唯一性"
  - "Uniqueness in law"
  - "依分布唯一性"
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



给定初值后，弱解（weak solution）允许在构造解时同时选取驱动过程。Le Gall 所说的强解（strong solution）还要求解适应于驱动过程的完备化自然滤过。[^1][^3]

## 定义

固定系数与确定初值 $x$，考虑[随机微分方程（stochastic differential equation）](Stochastic-differential-equation.md) $dX=b(t,X)dt+\sigma(t,X)dB$。

- 弱解（weak solution）允许把概率空间、滤过、Brownian 运动 $B$ 和过程 $X$ 一同作为待构造对象。
- 对确定初值，若 $X_t$ 对 $\sigma(B_s:0\le s\le t)$ 的完备化可测，且这一点对每个 $t$ 都成立，称 $X$ 为强解（strong solution）。
- 路径唯一性（pathwise uniqueness）是指在同一滤过概率空间上，若两个解由同一 Brownian 运动驱动且初值几乎必然相等，则两解不可区分。
- 依分布唯一性（uniqueness in law，Le Gall 称 weak uniqueness）是指同一初值下所有弱解的 $X$ 在连续路径空间上有相同的分布。[^1][^3]

给定初始分布 $\mu$ 时，依分布唯一性比较初始分布同为 $\mu$ 的解。路径唯一性还要求两个初值几乎必然相等。若初值 $\xi$ 随机，由 $\xi$ 与 $B$ 共同生成的完备化滤过给出相应的适应性要求，$\xi$ 取为 $\mathcal F_0$ 可测。Kallenberg 在给定空间与滤过上定义强解，另用 Lemma 18.15 讨论由 $(\xi,B)$ 表示的解。[^3] 由弱存在和路径唯一性推出强存在的结论见 [Yamada–Watanabe 定理（Yamada–Watanabe theorem）](Yamada-Watanabe-theorem.md)。

## 例：常系数方程的强解

对于 $dX_t=b\,dt+\sigma\,dB_t$、$X_0=x$，给定任意标准布朗运动就可以写出 $X_t=x+bt+\sigma B_t$。将同一噪声下两解相减，差恒为零。这个模型同时具有强解的存在性和路径唯一性。

Applebaum 在 Lévy 驱动的情形将驱动过程与解一起纳入弱解的构造。把跳跃项设为零，可以对照布朗噪声下“给定噪声”和“连同噪声构造”的差异。[^2]

## 例：依分布唯一而路径唯一性不成立

取 $\operatorname{sgn}_{-}(z)=1$ 当 $z>0$，否则为 $-1$，考虑
$$
dX_t=\operatorname{sgn}_{-}(X_t)dB_t,\qquad X_0=0.
$$
从标准 Brownian 运动 $\beta$ 出发，令 $B_t=\int_0^t\operatorname{sgn}_{-}(\beta_s)d\beta_s$。其二次变差为 $t$，由 [Lévy 刻画（Lévy characterization）](Levy-characterization.md)，$B$ 是 Brownian 运动；积分结合律给出 $\beta=\int\operatorname{sgn}_{-}(\beta)dB$，所以弱解存在。

任何解的二次变差都是 $t$，因此都具有 Brownian 分布，依分布唯一性成立。但是 $\beta$ 和 $-\beta$ 在同一驱动 $B$ 下均为解，且不相同，因此路径唯一性失败。零点处符号不相反的差异不影响积分，因为 Brownian 零点集的 Lebesgue 测度为零，见[占用密度公式（Occupation density formula）](Occupation-density-formula.md)。[^1]

不存在强解。 对任意解 $X$，由 [Tanaka 公式（Tanaka formula）](Tanaka-formula.md)和积分结合律，
$$
|X_t|=B_t+L_t^0(X).
$$
局部时 $L_t^0(X)$ 是 $(2\varepsilon)^{-1}\int_0^t \mathbf 1_{\{|X_s|<\varepsilon\}}\,ds$ 当 $\varepsilon\downarrow0$ 时的依概率极限，故 $B$ 到时刻 $t$ 的信息包含在 $|X|$ 的完备化自然滤过中。另一方面，$L_t^0(X)=\sup_{s\le t}(-B_s)$，所以两者生成的完备化滤过相同。[^1]

当 $t>0$ 时，$X$ 和 $-X$ 同分布，绝对值路径在变号下不变，且 $P(X_t=0)=0$。故给定绝对值路径，$X_t>0$ 的条件概率为 $1/2$。这一事件不可能由 $B$ 的过去确定。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，§8.1，第 211–212 页，Definition 8.2 及随后的例子。第 9 章式 (9.18) 及其证明，注意原书驱动过程的符号。

[^2]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009。§6.2，第 365 页及 §6.7.3，第 409–410 页，Lévy 驱动方程的强解和弱解。

[^3]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 336–337 页，strong and weak solutions、uniqueness in law、pathwise uniqueness。第 347 页，Lemma 18.15。
