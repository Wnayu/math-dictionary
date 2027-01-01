---
title: "Gronwall 不等式（Gronwall inequality）"
aliases: ["Gronwall不等式", "Gronwall inequality"]
type: "theorem"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



Gronwall 不等式（Gronwall’s inequality）给出满足下述积分不等式的非负函数的上界。[^1]

## 命题

设 $u:[0,T]\to[0,\infty)$ 可测且局部有界，$a\ge0$，$b\ge0$ 可积。若对每个 $t\le T$，
$$
u(t)\le a+\int_0^t b(s)u(s)\,ds,
$$
则 $u(t)\le a\exp(\int_0^t b(s)ds)$。特别地，$a=0$ 时 $u$ 恒为零。[^1]

> [!proof]- 证明
> 先设 $a>0$，令 $v(t)=a+\int_0^t b(s)u(s)ds$。它绝对连续，且几乎处处满足 $v'=bu\le bv$。因为 $v\ge a>0$，$\log v$ 也绝对连续，故 $\log v(t)-\log a\le\int_0^tb$。又 $u\le v$，得到所求。$a=0$ 时先把右侧常数增为任意 $\varepsilon>0$，再令 $\varepsilon\downarrow0$。这里使用[绝对连续函数的微积分基本定理（Fundamental theorem for absolutely continuous functions）](Fundamental-theorem-of-Lebesgue-calculus.md)。

## 等号成立的情形

对可积的 $b\ge0$，令 $u(t)=a\exp(\int_0^t b(s)\,ds)$。该函数绝对连续，且 $u'(t)=b(t)u(t)$ 几乎处处成立。因此 $u(t)=a+\int_0^t b(s)u(s)\,ds$。在没有更多条件时，指数上界本身就能由某个函数达到。

## 应用：路径唯一性

设[随机微分方程（Stochastic differential equation）](Stochastic-differential-equation.md)的两个解由相同噪声驱动、有相同初值。令 $u(t)=\mathbb E\sup_{s\le t}|X_s-Y_s|^2$。若 $u$ 在 $[0,T]$ 上有界且 $u(t)\le C_T\int_0^tu(s)\,ds$，则 $u(t)=0$，从而两解在 $[0,T]$ 上不可区分。例如，对空间变量一致 Lipschitz 的系数，可用 [Itô 等距（Itô isometry）](Ito-isometry.md)、[Doob 极大不等式（Doob maximal inequality）](Doob-maximal-inequality.md)推得此式。若尚未证明二阶矩有界，可先将两个解停在首次离开有界球的时刻。[^2]

## Picard 迭代

在 Picard 迭代（Picard iteration）中，若相邻两次迭代的差满足 $u_{n+1}(t)\le C\int_0^t u_n(s)\,ds$，其中 $u_n\ge0$，$u_0(t)\le K$，则归纳得 $u_n(t)\le K(Ct)^n/n!$。对每个固定 $T$，$\sum_n\sqrt{u_n(T)}$ 收敛。见[随机微分方程的存在唯一性（Existence and uniqueness of SDEs）](Existence-and-uniqueness-of-SDEs.md)的证明。[^2]

[概率论](../概率论导航.md)

## 参考文献

[^1]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§6.1，第 358 页，Proposition 6.1.4（Gronwall’s inequality），式 (6.5)。

[^2]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，§8.2，第 212–216 页，Theorem 8.3、Lemma 8.4 与 Picard’s approximation method。
