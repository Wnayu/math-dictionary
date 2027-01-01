---
title: "占用密度公式（Occupation density formula）"
aliases:
  - "占用密度公式"
  - "Occupation density formula"
  - "Occupation time formula"
  - "占用时间公式"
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



占用密度公式（occupation density formula，Le Gall 称 density of occupation time formula）说明把时间测度 $d[X]_s$ 通过 $s\mapsto X_s$ 推到空间后，所得测度关于 Lebesgue 测度的密度是局部时。[^1][^2][^3]

## 定理

设 $X$ 为实值连续[半鞅（semimartingale）](Semimartingale.md)，$L_t^a$ 为[局部时（local time）](Local-time.md)，取关于 $a$ 右连续、关于 $t$ 连续的可测版本。记 $[X]$ 为[二次变差（Quadratic variation）](Quadratic-variation.md)。几乎必然，对每个 $t\ge0$ 及非负 Borel 函数 $g$，
$$
\int_0^t g(X_s)\,d[X]_s=\int_{\mathbb R}g(a)L_t^a\,da.
$$
左右两边都允许取 $+\infty$。对实值 Borel 函数 $g$，只要把 $g$ 换为 $|g|$ 后任意一边有限，分解为正、负部即可得到同一等式。[^1]

更一般地，对非负 Borel 函数 $F:[0,\infty)\times\mathbb R\to[0,\infty]$，
$$
\int_0^t F(s,X_s)\,d[X]_s=\int_{\mathbb R}\int_0^t F(s,a)\,d_sL_s^a\,da.
$$
这里 $d_sL_s^a$ 是递增函数 $s\mapsto L_s^a$ 所诱导的 Lebesgue–Stieltjes 测度。在时间区间 $(u,v]$ 上其质量为 $L_v^a-L_u^a$。

> [!proof]- 证明
> 先取非负连续紧支集函数 $g$，令 $f(x)=\int_{\mathbb R}(x-a)^+g(a)\,da$。则 $f$ 是 $C^2$ 凸函数，$f''=g$。将 [Itô 公式（Itô formula）](Ito-formula.md)与 Le Gall 的 Theorem 9.6 在这种情形下给出的广义 Itô 公式相比较，后者为[^1]
> $$
> f(X_t)=f(X_0)+\int_0^t f'_-(X_s)dX_s+\tfrac12\int_{\mathbb R}L_t^a f''(a)da
> $$
> 两式中一阶项相同，消去后便得到第一式。广义公式也可以由对正部的 [Tanaka 公式（Tanaka formula）](Tanaka-formula.md)按 $g(a)\,da$ 积分而得，局部化后的随机积分换序见原书 Theorem 9.6 的证明。
>
> 对每个整数 $m$，在支集包含于 $[-m,m]$ 的非负连续函数中取一致范数下的可数稠密子集。先对这些函数和非负有理时刻取共同的满概率事件。两边关于 $t$ 都连续，右边的连续性也可由 $L_t^a$ 随 $t$ 连续递增及其在紧矩形上的有界性得到。故等式延伸到每个 $t$。再由一致逼近，两边作为局部有限 Borel 测度在所有连续紧支集函数上相等。因此测度相同，得到对全部非负 Borel 函数同时成立的结论。
>
> 对 $F(s,a)=\mathbf1_{(u,v]}(s)\mathbf1_D(a)$，只需把第一式在 $t\wedge v$ 与 $t\wedge u$ 处相减。有限时间区间上两边的测度总质量均为 $[X]_t$，由矩形上的[测度唯一性（Uniqueness of measures）](Uniqueness-of-measures.md)及单调收敛，得一般非负 $F$ 的公式。

## 例：空间缩放与归一化

令 $g\equiv1$，得到 $\int_{\mathbb R} L_t^a(X)\,da=[X]_t$。例如 对标准 [Brownian 运动（Brownian motion）](Brownian-motion.md)取 $X_t=2B_t$ 时右端为 $4t$。作空间换元 $a=2u$，由局部时定义 $L_t^{2u}(2B)=2L_t^u(B)$，局部时的高度和横轴尺度各贡献一个因子 $2$。

## 单点和单侧邻域的占用测度

取 $g=\mathbf1_{\{a\}}$ 得 $\int_0^t\mathbf1_{\{X_s=a\}}d[X]_s=0$。取 $g=\mathbf1_{[a,a+\varepsilon]}$，除以 $\varepsilon$ 并用局部时关于 $a$ 的右连续性，得到局部时的单侧邻域近似。

若 $dX_t=b_tdt+\sigma_t\,dB_t$，则左端为 $\int_0^t g(X_s)\sigma_s^2\,ds$。当 $[X]_t=t$ 时，才对所有时间区间都有 $d[X]_s=ds$。Applebaum 第 1 章讨论的是以 $ds$ 计量的占用密度。[^2]

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 244–246 页，Theorem 9.6 及 Corollary 9.7（Density of occupation time formula，包括时间依赖形式）。第 247 页，Proposition 9.9。

[^2]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§1.5.3，第 70–71 页，occupation density formula（按通常时间积分）。

[^3]: Daniel Revuz 与 Marc Yor，*Continuous Martingales and Brownian Motion*，第 3 版，Grundlehren der mathematischen Wissenschaften 293，Springer，1999，第 VI 章 §1，第 224 页，Corollary (1.6)（Occupation times formula）。
