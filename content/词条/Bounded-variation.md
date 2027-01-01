---
title: "有界变差函数（Functions of bounded variation）"
aliases:
  - "有界变差函数"
  - "Functions of bounded variation"
  - "BV"
  - "NBV"
  - "规范化有界变差函数"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



有界变差函数（function of bounded variation）的定义考察一个区间上各段增量的绝对值之和。即使两端的函数值相同，这个和也可能很大。实值有界变差函数可以写成两个有界单调不减函数之差。[^1][^2]

## 定义

设 $a<b$，$F:[a,b]\to\mathbb C$。定义 $F$ 在 $[a,b]$ 上的总变差（total variation）为
$$
V_a^b(F)=\sup_{a=x_0<\cdots<x_k=b}
\sum_{j=1}^k|F(x_j)-F(x_{j-1})|.
$$
上确界取遍区间的所有有限分割（partition）。若它有限，则称 $F$ 在 $[a,b]$ 上有界变差，记作 $F\in BV([a,b])$。当 $F$ 有界变差时，令 $T(a)=0$、$T(x)=V_a^x(F)$ 对 $x>a$ 成立。则总变差函数（total variation function）$T$ 单调不减，且[^1][^2]
$$
|F(y)-F(x)|\leq T(y)-T(x)\qquad(a\leq x<y\leq b).
$$
在这里分割用有序端点列表示。插入一个分点后，三角不等式保证和不会减小，所以计算 $V_a^y(F)$ 时可以要求分割包含 $x$。在 $x$ 左右分别取上确界，得到
$$
T(y)-T(x)=V_x^y(F)\ge |F(y)-F(x)|.
$$
在 $\mathbb R$ 上，$F\in BV(\mathbb R)$ 的条件为 $\sup_{a<b} V_a^b(F)<\infty$。若 $F$ 在每个紧区间上都有界变差，称为局部有界变差（locally bounded variation），记作 $F\in BV_{\mathrm{loc}}(\mathbb R)$。[^3]

## 例：绝对值函数的总变差

令 $F(x)=|x|$，$-1\le x\le1$。分割中加入 $0$ 只会使绝对增量和增加或不变。左右两段上 $F$ 分别单调，故加入 $0$ 后总和恒为 $1+1=2$，而净增量 $F(1)-F(-1)=0$。

## Jordan 分解

对实值函数，$F\in BV([a,b])$ 当且仅当它是两个有界单调不减函数之差。以下表示称为 $F$ 的 Jordan 分解（Jordan decomposition）。[^1]
$$
F=\frac{T+F}{2}-\frac{T-F}{2}.
$$
> [!proof]- 证明
> 若 $F\in BV([a,b])$，则 $|F(x)|\le |F(a)|+T(b)$。由上面的增量不等式，$T+F$ 和 $T-F$ 都有界且单调不减。反之，若 $F=U-V$，其中 $U,V$ 有界且单调不减，对每个分割有
> $$
> \sum_j|F(x_j)-F(x_{j-1})|
> \le U(b)-U(a)+V(b)-V(a)<\infty.
> $$
> 对分割取上确界即得有界变差。

复值函数 $F$ 有界变差当且仅当实部和虚部各自有界变差。这由 $\max(|\operatorname{Re}z|,|\operatorname{Im}z|)\le |z|\le|\operatorname{Re}z|+|\operatorname{Im}z|$ 得到。因此有界变差函数在内点有左右极限，在端点有相应的单侧极限，不连续点至多可数，且几乎处处可微。可微性见[单调函数的几乎处处可微性（Almost-everywhere differentiability of monotone functions）](Monotone-function-differentiation.md)。[^1]

## 规范化有界变差函数与复测度

设 $F\in BV(\mathbb R)$ 且[右连续（right continuous）](Lebesgue-Stieltjes-measure.md)，并满足 $F(-\infty):=\lim_{x\to-\infty}F(x)=0$。Folland 将满足这两个附加条件的函数组成的空间记作 $NBV$，其中 $N$ 表示规范化（normalized）。此时存在唯一的复 Borel 测度 $\mu_F$ 使[^1]
$$
\mu_F((a,b])=F(b)-F(a),\qquad
F(x)=\mu_F((-\infty,x]).
$$
反过来，每个复 Borel 测度都给出这样的 $F$。积分记号 $\int g\,dF$ 表示 $\int g\,d\mu_F$，称为 Lebesgue–Stieltjes 积分（Lebesgue–Stieltjes integral）。实值 $F$ 对应有限有符号测度，非降实函数对应有限非负测度。定义
$$
T_F(x)=V_{-\infty}^x(F):=\lim_{a\to-\infty}V_a^x(F).
$$
则 $T_F$ 右连续、单调不减且在负无穷处极限为零，相应测度满足 $|\mu_F|=\mu_{T_F}$。这里 $|\mu_F|$ 是[全变差测度（Total variation measure）](Total-variation-measure.md)，$\mu_{T_F}$ 是由 $T_F$ 确定的[Lebesgue–Stieltjes 测度（Lebesgue–Stieltjes measure）](Lebesgue-Stieltjes-measure.md)。[^1]

> [!proof]- 对应关系与全变差公式的证明
> 若 $\mu$ 为复 Borel 测度，则 $F(x)=\mu((-\infty,x])$ 右连续，在负无穷处趋于零。任意分割和不超过全变差 $|\mu|(\mathbb R)$，故 $F\in NBV$。
>
> 反过来，设 $F\in NBV$。先核对 $T_F$ 的负无穷处的极限与右连续性。给定 $x$，取 $a<x$ 使 $V_a^x(F)>T_F(x)-\varepsilon$。由变差的可加性 $T_F(a)<\varepsilon$，故 $T_F(-\infty)=0$。再令 $L=T_F(x+)$。对 $y>x$，在 $[x,y]$ 的分割中把第一段分出，其余各段的变差之和不超过 $T_F(y)-L$，所以
> $$
> T_F(y)-T_F(x)\le\sup_{x<t\le y}|F(t)-F(x)|+T_F(y)-L.
> $$
> 令 $y\downarrow x$ 得 $L=T_F(x)$。
>
> 对实值 $F$，取 $P=(T_F+F)/2$、$N=(T_F-F)/2$，则 $P,N$ 都是 $NBV$ 中的单调不减函数，令 $\mu_F=\mu_P-\mu_N$。对复值 $F$ 分别处理实部和虚部。所得复测度在每个 $(a,b]$ 上有规定的增量。有限复测度由这些增量唯一确定，因为它们在区间代数上的值由有限可加性和单调极限确定，再用[单调类定理（Monotone class theorem）](Monotone-class-theorem.md)即可。
>
> 证明全变差公式。由增量估计，在每个半开区间 $I$ 上有 $|\mu_F(I)|\le\mu_{T_F}(I)$。取极限得到无界区间的相应估计，再用三角不等式推广到这些区间的有限不交并。满足这个不等式的集合族对单调极限封闭，故估计对所有 Borel 集成立。由全变差的极小性，$|\mu_F|\le\mu_{T_F}$。
>
> 反之，对区间 $(a,b]$ 的每个分割，绝对增量之和不超过 $|\mu_F|((a,b])$，取上确界得到 $\mu_{T_F}((a,b])\le|\mu_F|((a,b])$。两个有限测度在半开区间上一致，因而相同。

## 变差与导数积分的关系

单调不减的 $F$ 在 $[a,b]$ 上满足 $V_a^b(F)=F(b)-F(a)$。若 $F$ 在该区间上[绝对连续（absolutely continuous）](Absolute-continuity-of-functions.md)，则
$$
V_a^b(F)=\int_a^b|F'(t)|\,dt.
$$

> [!proof]- 证明
> 将 $F-F(a)$ 在区间外按端点值作常值延拓得到 $G\in NBV$。由[Lebesgue 积分的微积分基本定理（Fundamental theorem of calculus for Lebesgue integrals）](Fundamental-theorem-of-Lebesgue-calculus.md)，$d\mu_G=F'\mathbf1_{(a,b)}\,dm$，其中 $m$ 是 Lebesgue 测度，$F'$ 在区间外取零。故
> $$
> V_a^b(F)=T_G(b)-T_G(a)=|\mu_G|((a,b])=\int_a^b|F'(t)|\,dt.
> $$

[Cantor 函数（Cantor function）](Cantor-function.md)的总变差为 $1$，导数却几乎处处为零，说明仅有连续性与有界变差不能推出这个积分公式。[^1]

## 局部有界变差与全局有界变差

因 $|\sin x-\sin y|\le |x-y|$，函数 $\sin x$ 在 $[a,b]$ 上的总变差至多为 $b-a$。取分点 $x_j=\pi/2+j\pi$，每对相邻分点间 $\sin x$ 都单调，且相邻函数值之差的绝对值均为 $2$，故 $V_{x_0}^{x_k}(\sin)=2k$，从而 $\sin\notin BV(\mathbb R)$。[^1]

## 连续但无界变差的函数

取 $F(0)=0$、$F(x)=x\sin(1/x)$（$x\ne0$）。它在零点连续，但在包含 $0$ 的每个正长度区间上变差无穷。[^1]

> [!proof]- 证明
> 令 $x_j=(\pi/2+j\pi)^{-1}$，则 $x_j\downarrow0$ 且 $F(x_j)=(-1)^jx_j$。对固定的 $J$ 和任意 $n>J$，按递增次序把 $x_n,\ldots,x_J$ 加入分割，所得变差至少为 $\sum_{j=J}^{n-1}(x_j+x_{j+1})$，这个和随 $n$ 趋于无穷。对零点左侧用 $F(-x)=F(x)$ 即可。

## 相关词条

[绝对连续函数（Absolutely continuous functions）](Absolute-continuity-of-functions.md) · [单调函数的几乎处处可微性（Almost-everywhere differentiability of monotone functions）](Monotone-function-differentiation.md) · [全变差测度（Total variation measure）](Total-variation-measure.md) · [Lebesgue–Stieltjes 分部积分（Lebesgue–Stieltjes integration by parts）](Integration-by-parts.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.5，第 101–107 页，式 (3.24)、Examples 3.25、Lemma 3.26、Theorem 3.27、Lemma 3.28、Theorem 3.29、Lebesgue–Stieltjes 积分的记号与 Exercises 27–29。

[^2]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§14.4，第 132–133 页，式 (14.4) 及有限区间的变差。

[^3]: Rudi Weikard，*Real Analysis*，MA 645/646 讲义，2024 年 3 月 25 日版，[§7.1，Functions of bounded variation](https://www.uab.edu/cas/mathematics/images/Documents/reals.pdf)，§§7.1.1–7.1.2，locally bounded variation。
