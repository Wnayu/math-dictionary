---
title: "绝对连续函数（Absolutely continuous functions）"
aliases:
  - "绝对连续函数"
  - "Absolutely continuous functions"
  - "AC"
  - "函数的绝对连续性"
  - "局部绝对连续"
  - "Local absolute continuity"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



函数的绝对连续性（absolute continuity）要求，当有限个互不相交区间的总长度足够小时，函数在这些区间上的增量绝对值之和也任意小。它是用积分恢复紧区间上函数增量的充要条件。[^1]

## 定义

设 $a<b$，$F:[a,b]\to\mathbb C$。若对每个 $\varepsilon>0$ 存在 $\delta>0$，使每个有限的两两不交开区间族 $(a_j,b_j)\subseteq[a,b]$ 都满足
$$
\sum_j(b_j-a_j)<\delta
\quad\Longrightarrow\quad
\sum_j|F(b_j)-F(a_j)|<\varepsilon,
$$
则称 $F$ 在 $[a,b]$ 上绝对连续（absolutely continuous），记作 $F\in AC([a,b])$。允许相邻区间有共同端点。$\delta$ 与区间个数、位置都无关。[^1][^2]

只取一个区间便知绝对连续推出[一致连续（uniform continuity）](Metric-space.md)。在紧区间上绝对连续还推出[有界变差（bounded variation）](Bounded-variation.md)。

## 不定积分的绝对连续性

设 $g\in L^1([a,b])$，$F(x)=\int_a^x g(t)\,dt$。这里以 $m$ 表示[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)，$L^1$ 记号见[Lebesgue 空间（Lp space）](Lp-space.md)。则 $F$ 绝对连续。[^1]

> [!proof]- 证明
> 设 $E=\bigcup_j(a_j,b_j)$ 为上述两两不交的开区间之并。给定 $\varepsilon>0$，利用可积性选 $M>0$，使 $\int_{\{|g|>M\}}|g|\,dm<\varepsilon/2$。若 $\sum_j(b_j-a_j)=m(E)<\varepsilon/(2M)$，则
> $$
> \begin{aligned}
> \sum_j|F(b_j)-F(a_j)|&\le\int_E|g|\,dm\\
> &\le M m(E)+\int_{\{|g|>M\}}|g|\,dm<\varepsilon.
> \end{aligned}
> $$

## 积分表示与测度的绝对连续性

反过来，对 $F:[a,b]\to\mathbb C$，绝对连续性等价于存在 $f\in L^1([a,b])$，使
$$
F(x)=F(a)+\int_a^x f(t)\,dt\qquad(a\leq x\leq b).
$$
此时 $F'=f$ 几乎处处。等价性的证明见[Lebesgue 积分的微积分基本定理（Fundamental theorem of calculus for Lebesgue integrals）](Fundamental-theorem-of-Lebesgue-calculus.md)。[^1]

设 $F\in NBV(\mathbb R)$，即 $F$ 为右连续、在负无穷处极限为零的[有界变差函数（Functions of bounded variation）](Bounded-variation.md)。设 $\mu_F((u,v])=F(v)-F(u)$。则 $F$ 在 $\mathbb R$ 上绝对连续，当且仅当 $\mu_F\ll m$（[测度的绝对连续性（Absolute continuity of measures）](Absolute-continuity-of-measures.md)）。这里在 $\mathbb R$ 上取的是同一个 $\delta$ 对所有有限区间族都适用的定义。[^1]

> [!proof]- Folland 命题 3.32 的证明
> 若 $\mu_F\ll m$，则 $|\mu_F|\ll m$。因全变差有限，可取 $\delta>0$ 使 $m(E)<\delta$ 推出 $|\mu_F|(E)<\varepsilon$。对两两不交的 $(a_j,b_j)$，相应的半开区间 $(a_j,b_j]$ 仍两两不交。令 $E=\bigcup_j(a_j,b_j]$，则
> $$
> \sum_j|F(b_j)-F(a_j)|\le\sum_j|\mu_F|((a_j,b_j])=|\mu_F|(E).
> $$
>
> 反过来，设 $F$ 绝对连续，并对给定的 $\varepsilon>0$ 取相应的 $\delta$。对有界的 Borel 零集 $E$，由 $m$ 和有限 Borel 测度 $|\mu_F|$ 的外正则性，取有界开集 $U\supseteq E$，使 $m(U)<\delta$ 且 $|\mu_F|(U\setminus E)<\varepsilon$。可将分别满足两个条件的开集与包含 $E$ 的有界开区间取交。
>
> 把 $U$ 写成至多可数个两两不交的开区间 $(a_j,b_j)$ 的并。因 $F$ 连续，$\mu_F((a_j,b_j))=F(b_j)-F(a_j)$。先估计任意有限个区间的增量绝对值之和，再取极限，得 $|\mu_F(U)|\le\varepsilon$。于是 $|\mu_F(E)|\le|\mu_F(U)|+|\mu_F|(U\setminus E)\le2\varepsilon$，令 $\varepsilon\downarrow0$ 得 $\mu_F(E)=0$。一般的 Borel 零集可先与 $[-n,n]$ 取交再令 $n\to\infty$。

## 与 Lipschitz 函数的关系

若 $F$ 在 $[a,b]$ 上[Lipschitz 连续（Lipschitz continuous）](Metric-space.md)，即 $|F(x)-F(y)|\le L|x-y|$，则增量绝对值之和至多为区间总长度的 $L$ 倍，故 $F$ 绝对连续。

进一步，$F$ 以 $L$ 为 Lipschitz 常数的充要条件是 $F$ 绝对连续且 $|F'|\le L$ 几乎处处。必要性由差商的界得到。反之，由积分表示，$x<y$ 时 $|F(y)-F(x)|\le\int_x^y|F'|\,dm\le L(y-x)$。[^1]

在 $[0,1]$ 上，$\sqrt{x}=\int_0^x(2\sqrt t)^{-1}\,dt$，故平方根函数绝对连续。由于 $(\sqrt x-\sqrt0)/x=1/\sqrt x$ 在 $x\downarrow0$ 时无界，它不是 Lipschitz 连续的。

## 与有界变差函数的关系

若 $F$ 在 $[a,b]$ 上绝对连续，则 $F\in BV([a,b])$。[^1]

> [!proof]- 证明
> 对 $\varepsilon=1$ 取相应的 $\delta$，将区间等分为 $N$ 段，使 $(b-a)/N<\delta$。在任意分割中添入这些等分点，变差和不会减小。而在每一段内，由绝对连续性，变差和小于 $1$。所以原分割的变差和不超过 $N$。

反过来，连续且有界变差的函数未必绝对连续。[Cantor 函数（Cantor function）](Cantor-function.md)单调不减，在 $[0,1]$ 上总变差为 $1$，但导数几乎处处为零。若它绝对连续，积分表示将迫使它为常数。

## 局部绝对连续

在区间 $I$ 上，$F$ 局部绝对连续（locally absolutely continuous）是指它在 $I$ 的每个紧子区间上绝对连续，记作 $F\in AC_{\mathrm{loc}}(I)$。[^2]

- $F(x)=x^2$ 在每个紧区间上都是 Lipschitz 连续的，故在 $\mathbb R$ 上局部绝对连续。但取 $x=n$、$y=n+1/n$，有 $y-x\to0$ 而 $F(y)-F(x)\to2$，所以 $F$ 在整个实轴上不一致连续，因而不绝对连续。
- $F(x)=x$ 在整个实轴上 Lipschitz 连续，故在整个实轴上绝对连续。但 $F'=1$ 不属于 $L^1(\mathbb R)$，且 $V_{-R}^R(F)=2R$。因此上面的全局可积性与有限变差结论需要区间有界或另加假设。

## 相关词条

[Lebesgue 积分的微积分基本定理（Fundamental theorem of calculus for Lebesgue integrals）](Fundamental-theorem-of-Lebesgue-calculus.md) · [有界变差函数（Functions of bounded variation）](Bounded-variation.md) · [测度的绝对连续性（Absolute continuity of measures）](Absolute-continuity-of-measures.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.5，第 105–106 页，式 (3.31)、Proposition 3.32、Corollary 3.33、Lemma 3.34、Theorem 3.35，第 108 页 Exercise 37。

[^2]: Rudi Weikard，*Real Analysis*，MA 645/646 讲义，2024 年 3 月 25 日版，[§§7.3.1–7.3.2，第 45 页](https://www.uab.edu/cas/mathematics/images/Documents/reals.pdf#page=51)，absolutely continuous、locally absolutely continuous、记号 $AC(I)$ 与 $AC_{\mathrm{loc}}(I)$。
