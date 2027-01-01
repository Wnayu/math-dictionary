---
title: "Lebesgue 积分的微积分基本定理（Fundamental theorem of calculus for Lebesgue integrals）"
aliases:
  - "Lebesgue 积分的微积分基本定理"
  - "Fundamental theorem of calculus for Lebesgue integrals"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Lebesgue 积分的微积分基本定理（Fundamental Theorem of Calculus for Lebesgue Integrals）给出两个方向的结论。可积函数的不定积分几乎处处可微，导数几乎处处等于被积函数。一个函数的每一段增量都能由可积导数的积分给出，当且仅当它绝对连续。[^1]

## 定理

设 $-\infty<a<b<\infty$，$F:[a,b]\to\mathbb C$。$L^1([a,b])$ 是关于[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md) $m$ 的可积函数空间，$dt$、$dm$ 均表示对该测度积分。以下三个条件等价。[^1]

1. $F$ 是 $[a,b]$ 上的[绝对连续函数（absolutely continuous function）](Absolute-continuity-of-functions.md)。
2. 存在 $f\in L^1([a,b])$，使对每个 $x\in[a,b]$，
   $$
   F(x)-F(a)=\int_a^x f(t)\,dt.
   $$
3. $F$ 几乎处处可微，$F'\in L^1([a,b])$，且对每个 $x\in[a,b]$，
   $$
   F(x)-F(a)=\int_a^xF'(t)\,dt.
   $$

在第二个条件中有 $f=F'$ 几乎处处。这里 $F'(x)=\lim_{h\to0}[F(x+h)-F(x)]/h$，只在区间内点考察。复值 $F$ 按实部、虚部分别求导。若导数在某个零集上不存在，可在该零集上补定义为零，这不改变积分。

**注**：在条件 3 中，导数只要求几乎处处存在，但积分等式要求对每个 $x\in[a,b]$ 成立。只要求导数几乎处处存在且可积，并不能保证这个等式。

> [!proof]- 从条件 2 推出条件 1 和 3
> 设 $F(x)=F(a)+\int_a^x f(t)\,dt$，其中 $f\in L^1([a,b])$。对任意有限个两两不交的开区间 $(a_j,b_j)\subset[a,b]$，有
> $$
> \sum_j|F(b_j)-F(a_j)|
> \leq\int_{\cup_j(a_j,b_j)}|f|\,dm.
> $$
> 右侧可由 $f$ 的可积性在总长度充分小时控制于任意给定的 $\varepsilon$ 之下，具体估计见[绝对连续函数（Absolutely continuous functions）](Absolute-continuity-of-functions.md)。这就得到条件 1。
>
> 将 $f$ 在 $[a,b]$ 外延拓为零。对每个属于 $(a,b)$ 的[Lebesgue 点（Lebesgue point）](Lebesgue-point.md) $x$，有
> $$
> \frac{F(x+h)-F(x)}h
> =\frac{1}{|h|}\int_{\min(x,x+h)}^{\max(x,x+h)} f(t)\,dt
> \longrightarrow f(x).
> $$
> 这里 $h$ 足够小且非零。由[Lebesgue 微分定理（Lebesgue differentiation theorem）](Lebesgue-differentiation-theorem.md)，几乎每个内点都是 Lebesgue 点，故 $F'=f$ 几乎处处，代回积分即得条件 3。

> [!proof]- 从条件 1 推出条件 2
> 设 $F$ 绝对连续。在 $\mathbb R$ 上定义
> $$
> H(x)=
> \begin{cases}
> 0,&x<a,\\
> F(x)-F(a),&a\le x\le b,\\
> F(b)-F(a),&x>b.
> \end{cases}
> $$
> 将任一组不交区间截在 $[a,b]$ 内，各增量不变，总长度只会减小，不相交性也保留，故 $H$ 在整个实轴上绝对连续。由紧区间上绝对连续推出有界变差，且 $H$ 在区间外为常数，故 $H$ 是规范化的[有界变差函数（Functions of bounded variation）](Bounded-variation.md)，即 $H\in NBV$。[^1]
>
> Folland 命题 3.32 给出 $\mu_H\ll m$，这一命题的独立证明见绝对连续函数词条。由[Radon–Nikodym 定理（Radon–Nikodym theorem）](Radon-Nikodym-theorem.md)，存在 $g\in L^1(\mathbb R;\mathbb C)$，使 $d\mu_H=g\,dm$。对每个 $a\le x\le b$，
> $$
> F(x)-F(a)=H(x)-H(a)=\mu_H((a,x])=\int_a^x g(t)\,dt.
> $$
> 取 $f=g|_{[a,b]}$ 即得条件 2。对实值函数，也可以先把它分解为两个单调不减的绝对连续函数，分别对相应的正测度使用相同的论证。[^2]

条件 3 直接给出条件 2，只须取 $f=F'$。

## 例：分段线性的不定积分

取 $g=\mathbf1_{(1/3,1]}$，$F(x)=\int_0^x g(t)\,dt$。在 $[0,1]$ 上 $F(x)=\max(x-1/3,0)$。在 $1/3$ 处，左导数为 $0$、右导数为 $1$，所以普通导数不存在。$F$ 仍绝对连续，且 $F'=g$ 几乎处处。改变 $g(1/3)$ 对 $F$ 没有影响。

## 几乎处处可微与绝对连续

[Cantor 函数（Cantor function）](Cantor-function.md) $C$ 满足 $C'=0$ 几乎处处，故 $C'\in L^1([0,1])$，但 $\int_0^1 C'(t)\,dt=0$，而 $C(1)-C(0)=1$。相应的 Lebesgue–Stieltjes 测度是[奇异连续测度（singular continuous measure）](Discrete-continuous-decomposition.md)。若 $F$ 绝对连续且 $F'=0$ 几乎处处，则条件 3 给出 $F(x)=F(a)$ 对所有 $x$ 成立。[^2]

再如，$\sqrt{x}=\int_0^x (2\sqrt t)^{-1}\,dt$ 对 $0\le x\le1$ 成立。因此平方根函数绝对连续，尽管导数在原点附近无界。

## 相关词条

[绝对连续函数（Absolutely continuous functions）](Absolute-continuity-of-functions.md) · [Lebesgue 微分定理（Lebesgue differentiation theorem）](Lebesgue-differentiation-theorem.md) · [Lebesgue–Stieltjes 分部积分（Lebesgue–Stieltjes integration by parts）](Integration-by-parts.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.5，第 105–106 页，Propositions 3.30、3.32、Corollary 3.33、Lemma 3.34、Theorem 3.35（The Fundamental Theorem of Calculus for Lebesgue Integrals）。

[^2]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 132 页，Remark 14.9，第 136–137 页，Lemma 14.15、Theorem 14.16。
