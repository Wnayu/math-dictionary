---
title: "随机微分方程的存在唯一性（Existence and uniqueness of SDEs）"
aliases:
  - "随机微分方程的存在唯一性"
  - "Existence and uniqueness of SDEs"
  - "Picard iteration for SDEs"
  - "SDE 的 Picard 迭代"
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



空间变量的全局 Lipschitz 条件给出[路径唯一性（pathwise uniqueness）](Strong-and-weak-solutions.md)。在下面的条件下，Picard 迭代还给出每个有限时间区间上的强解。[^1]

## Lipschitz 条件下的存在性与唯一性

固定 $T<\infty$。设 $b,\sigma$ 关于 $(t,x)$ 连续，存在 $K_T<\infty$，对 $0\le t\le T$ 和所有 $x,y\in\mathbb R^d$ 有
$$
|b(t,x)-b(t,y)|+\|\sigma(t,x)-\sigma(t,y)\|_{\mathrm{HS}}\le K_T|x-y|,
$$
$$
|b(t,x)|+\|\sigma(t,x)\|_{\mathrm{HS}}\le K_T(1+|x|).
$$
给定带完备滤过的概率空间、相对于该滤过的 $m$ 维 [Brownian 运动（Brownian motion）](Brownian-motion.md)和确定初值 $x$，则 [SDE（stochastic differential equation）](Stochastic-differential-equation.md)存在强解且路径唯一，且 $E\sup_{t\le T}|X_t|^2<\infty$。若每个有限 $T$ 都满足这些条件，解可一致拼接为全局解。[^1] 这里把 Le Gall 的一致 Lipschitz 常数限制到 $[0,T]$，允许常数随 $T$ 变化。连续性保证 $|b(t,0)|+\|\sigma(t,0)\|_{\mathrm{HS}}$ 在该区间有界，故线性增长界也可从第一式推出。

> [!proof]- 证明
> 定义 Picard 迭代 $X^0_t=x$，
> $$
> X^{n+1}_t=x+\int_0^t b(s,X_s^n)ds+\int_0^t\sigma(s,X_s^n)dB_s.
> $$
> 对积分有定义且满足 $E\sup_{t\le T}|U_t|^2+E\sup_{t\le T}|V_t|^2<\infty$ 的连续适应过程 $U,V$，用 $(a+b)^2\le2a^2+2b^2$、Cauchy–Schwarz、[Doob 最大不等式（Doob maximal inequality）](Doob-maximal-inequality.md)的二阶情形与 [Itô 等距（Itô isometry）](Ito-isometry.md)，得到
> $$
> E\sup_{u\le t}|\Phi(U)_u-\Phi(V)_u|^2
> \le C_T\int_0^tE\sup_{r\le s}|U_r-V_r|^2ds,
> $$
> 其中 $\Phi$ 为迭代右端的积分映射，可取 $C_T=2(T+4)K_T^2$。线性增长保证每个迭代过程在 $\|U\|=(E\sup_{s\le T}|U_s|^2)^{1/2}$ 下的范数有限。记 $g_n(t)=E\sup_{s\le t}|X^{n+1}_s-X^n_s|^2$，反复积分得 $g_n(T)\le g_0(T)(C_TT)^n/n!$。于是 $\sum_n\sqrt{g_n(T)}<\infty$。由 Cauchy–Schwarz 不等式，$\sum_n\sup_{s\le T}|X^{n+1}_s-X^n_s|$ 的期望有限。故迭代几乎必然一致收敛，在上述范数下也收敛。极限连续且适应于 $B$ 的完备化自然滤过。上式保证 $\Phi(X^n)\to\Phi(X)$，故 $X=\Phi(X)$。
> 对两个任意解取 $\tau_N=\inf\{t:|X_t|\vee|Y_t|\ge N\}$。对上式两个积分都乘以 $\mathbf1_{\{s\le\tau_N\}}$，则 $u(t)=E\sup_{s\le t}|X_{s\wedge\tau_N}-Y_{s\wedge\tau_N}|^2$ 满足 $u(t)\le C_T\int_0^tu(s)\,ds$。由 [Gronwall 不等式（Gronwall inequality）](Gronwall-inequality.md)，$u(T)=0$。令 $N\to\infty$ 即得路径唯一性。[^3] 同样地，将一个解代入积分等式，结合线性增长和极大不等式，得到 $1+E\sup_{s\le t}|X_s|^2\le 1+3|x|^2+6(T+4)K_T^2\int_0^t(1+E\sup_{r\le s}|X_r|^2)\,ds$。再用 Gronwall 不等式即得所述矩界。

## 例：解不唯一的常微分方程

令 $\sigma=0$，取 $dX_t=2\sqrt{|X_t|}\,dt$、$X_0=0$。对任意常数 $c\ge0$，$X_t=(t-c)_+^2$ 都是一条解，恒零也是解。直接求导可见，解可在任意给定的时刻 $c$ 离开零点。这给出了局部 Lipschitz 条件缺失时的非唯一例子。

## 局部 Lipschitz 条件与爆炸时刻

若 Lipschitz 常数只在 $[0,T]\times\{|x|\le N\}$ 上一致，可以先把 $x$ 投影到闭球，再解相应的全局 Lipschitz 方程。路径唯一性使不同半径下的解在较小球的退出时刻之前相同。令半径趋于无穷便得到爆炸时刻之前的解。若另有与 $N$ 无关的线性增长界，上述停止后的二阶矩估计与 $N$ 无关，故 $P(\tau_N\le T)\le C(T,x)/N^2$，从而解不爆炸。[^1][^4] 带跳方程的局部存在唯一性见 Applebaum。[^2]

例如 $dX_t=X_t^2\,dt$，$X_0=1$。系数在每个有界区间上 Lipschitz，但 $X_t=(1-t)^{-1}$ 在 $t=1$ 爆炸。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，§8.2，第 212–216 页，Theorem 8.3、其后的 Remark、Lemma 8.4 及 Picard 逼近。

[^2]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§6.2，第 375–376 页，条件 (C3)、(C4) 与 Theorem 6.2.11。

[^3]: Russell Lyons，*Stochastic Calculus: Lecture notes based on the book by J.-F. Le Gall*，课程讲义，2025 年 8 月 10 日，第 106–107 页，Theorem 8.3 后的未编号 Lemma 及其证明。

[^4]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 338–340 页，Picard iteration 及 Proposition 18.6（explosion）。
