---
title: "Lebesgue–Stieltjes 分部积分（Lebesgue–Stieltjes integration by parts）"
aliases:
  - "Lebesgue–Stieltjes 分部积分"
  - "Lebesgue–Stieltjes integration by parts"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Lebesgue–Stieltjes 积分的分部积分公式（integration by parts for Lebesgue–Stieltjes integrals）把乘积的增量表示为两个积分之和。当两个函数有共同跳跃点时，需要说明在这些点上取函数值还是左极限。[^1]

## 至少一个函数连续的情形

设 $F,G\in NBV(\mathbb R)$，即二者都是右连续、在负无穷处极限为零的[有界变差函数（Functions of bounded variation）](Bounded-variation.md)。若至少有一个函数连续，则对 $-\infty<a<b<\infty$ 有[^1]
$$
\int_{(a,b]}F\,dG+\int_{(a,b]}G\,dF
=F(b)G(b)-F(a)G(a).
$$
这里 $\int F\,dG$ 表示 $\int F\,d\mu_G$，其中复 Borel 测度 $\mu_G$ 由 $\mu_G((u,v])=G(v)-G(u)$ 确定。$\mu_F$ 的定义相同。对单调不减的 $G$，这就是[Lebesgue–Stieltjes 测度（Lebesgue–Stieltjes measure）](Lebesgue-Stieltjes-measure.md)。因两个函数都有界，相应测度的全变差有限，所以积分均存在。

记 $F(x-)=\lim_{t\uparrow x}F(t)$，$\Delta F(x)=F(x)-F(x-)$，则 $\mu_F(\{x\})=\Delta F(x)$。$G$ 的记号相同。

> [!proof]- 证明
> 先保留所有左极限，不加连续性假设。把 $F,G$ 的实部和虚部分别分解为两个单调不减的 $NBV$ 函数之差，便可逐项对有限非负测度使用[Fubini 定理（Fubini theorem）](Fubini-theorem.md)，再由线性合并。对三角区域 $\{(x,y):a<x\le y\le b\}$，先按 $x$ 积分得到
> $$
> \int_{(a,b]}[F(y)-F(a)]\,dG(y)
> $$
> 先按 $y$ 积分时，对固定的 $x\in(a,b]$ 取 $y\in[x,b]$，所以得到
> $$
> \int_{(a,b]}[G(b)-G(x-)]\,dF(x).
> $$
> 令两式相等并移项，即得
> $$
> \int_{(a,b]}F\,dG+\int_{(a,b]}G(x-)\,dF(x)
> =F(b)G(b)-F(a)G(a).
> $$
> 若 $G$ 连续，则 $G(x-)=G(x)$。若 $F$ 连续，交换 $F$ 与 $G$ 即可。[^1]

## 例：一个连续函数与一个阶跃函数

令 $F(x)=\max(0,\min(x,1))$，$G(x)=\mathbf1_{[c,\infty)}(x)$，其中 $0<c<1$。则 $dG=\delta_c$，$dF=\mathbf1_{(0,1)}\,dx$。在 $(0,1]$ 上有 $\int F\,dG=F(c)=c$、$\int G\,dF=\int_c^1dx=1-c$。两式之和恰等于端点乘积之差 $1$。

## 共同跳跃与区间端点

由上面的左极限公式，对任意 $F,G\in NBV(\mathbb R)$ 得
$$
\begin{aligned}
\int_{(a,b]}F\,dG+\int_{(a,b]}G\,dF
&=F(b)G(b)-F(a)G(a)\\
&\quad+\sum_{a<x\le b}\Delta F(x)\Delta G(x).
\end{aligned}
$$

> [!proof]- 跳跃项的计算
> $G$ 只有至多可数个跳跃点，所以
> $$
> \int_{(a,b]}(G(x)-G(x-))\,dF(x)
> =\sum_{a<x\le b}\Delta G(x)\mu_F(\{x\}).
> $$
> 右端绝对收敛，因为 $\sum_x|\Delta F(x)|\le|\mu_F|(\mathbb R)$ 且 $\sup_x|\Delta G(x)|\le|\mu_G|(\mathbb R)$。将 $\mu_F(\{x\})=\Delta F(x)$ 代入即可。

取 $F=G=\mathbf1_{[0,\infty)}$，且 $a<0<b$。两个积分各为 $1$，端点乘积之差为 $1$。余下的 $1$ 正是 $\Delta F(0)\Delta G(0)$。若在 $(a,b]$ 内没有共同跳跃点，修正项为零。

## 闭区间上的分部积分

Folland 习题 34(a) 对任意 $F,G\in NBV(\mathbb R)$ 给出下式。[^1]
$$
\begin{aligned}&\int_{[a,b]}\frac{F(x)+F(x-)}2\,dG(x)\\
&\quad+\int_{[a,b]}\frac{G(x)+G(x-)}2\,dF(x)\\
&=F(b)G(b)-F(a-)G(a-).\end{aligned}
$$

> [!proof]- 证明
> 将半开区间上的左极限公式分别用于 $(F,G)$ 和 $(G,F)$，相加后除以 $2$。再把积分区间从 $(a,b]$ 改成 $[a,b]$，左侧新增
> $$
> \begin{aligned}
> &\tfrac12[F(a)+F(a-)]\Delta G(a)
> +\tfrac12[G(a)+G(a-)]\Delta F(a)\\
> &=F(a)G(a)-F(a-)G(a-).
> \end{aligned}
> $$
> 与原来的右端相加即得结论。

若在 $[a,b]$ 上没有共同跳跃点，则两项中的平均值可分别改为 $F(x)$、$G(x)$，右端仍为 $F(b)G(b)-F(a-)G(a-)$。这是习题 34(b) 的结论。[^1]

## 绝对连续情形

若 $F,G\in AC([a,b])$，即二者属于[绝对连续函数（Absolutely continuous functions）](Absolute-continuity-of-functions.md)类，则 $FG$ 也绝对连续，且
$$
\int_a^b(FG'+GF')\,dx=F(b)G(b)-F(a)G(a).
$$
这里 $dx$ 表示[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)，$F',G'$ 在几乎处处有定义。[^1][^2]

> [!proof]- 证明
> $F,G$ 在紧区间上连续有界，且
> $$
> |F(v)G(v)-F(u)G(u)|
> \le\|F\|_\infty|G(v)-G(u)|+\|G\|_\infty|F(v)-F(u)|.
> $$
> 对不交区间求和，分别应用 $F,G$ 的绝对连续性，得 $FG$ 绝对连续。在二者都可微的点，$(FG)'=F'G+FG'$。这一等式几乎处处成立，两项均可积，对 $FG$ 应用[Lebesgue 积分的微积分基本定理（Fundamental theorem of calculus for Lebesgue integrals）](Fundamental-theorem-of-Lebesgue-calculus.md)即可。

## 相关词条

[有界变差函数（Functions of bounded variation）](Bounded-variation.md) · [Lebesgue–Stieltjes 测度（Lebesgue–Stieltjes measure）](Lebesgue-Stieltjes-measure.md) · [Lebesgue 积分的微积分基本定理（Fundamental theorem of calculus for Lebesgue integrals）](Fundamental-theorem-of-Lebesgue-calculus.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.5，第 107–108 页，Lebesgue–Stieltjes integrals、Theorem 3.36、Exercises 34(a)–(b)、35。共同跳跃的求和公式由定理证明中的三角区域计算推出。

[^2]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 137–138 页，Exercise 14.1，绝对连续函数乘积与分部积分。
