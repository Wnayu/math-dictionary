---
title: "Radon–Nikodym 导数（Radon–Nikodym derivative）"
aliases:
  - "Radon–Nikodym 导数"
  - "Radon–Nikodym derivative"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Radon–Nikodym 导数（Radon–Nikodym derivative）是测度 $\nu$ 关于测度 $\mu$ 的密度。记号 $d\nu/d\mu$ 表示由一族积分等式确定的函数，在下述唯一性条件下，两个在 $\mu$-几乎处处相等的函数代表同一个导数。[^1][^3]

## 定义

设 $\mu$ 是可测空间 $(X,\mathcal A)$ 上的非负测度，$\nu$ 为同一空间上的非负、有符号或复测度。若对每个 $E\in\mathcal A$ 都有
$$
\nu(E)=\int_Ef\,d\mu\qquad(E\in\mathcal A),
$$
则记 $f=d\nu/d\mu$ 或 $d\nu=f\,d\mu$。这里对 $f$ 的要求随 $\nu$ 而定。[^1][^2][^3][^4]

- 对非负测度，取可测函数 $f:X\to[0,+\infty]$。
- 对有符号测度，要求 $f$ 为扩展实值可测函数，且 $\int f^+\,d\mu$ 和 $\int f^-\,d\mu$ 至少有一个有限。若 $\nu$ 有限，则 $f\in L^1(\mu;\mathbb R)$。
- 对复测度，要求 $f\in L^1(\mu;\mathbb C)$。

当 $\mu$ 为 $\sigma$-有限测度时，满足这些条件的密度在 $\mu$-几乎处处意义下唯一。关于密度的构造及可积性，见[具有密度的测度（measure with density）](Weighted-measure.md)和[Lebesgue 空间（Lp space）](Lp-space.md)。

**注**：[Radon–Nikodym 定理（Radon–Nikodym theorem）](Radon-Nikodym-theorem.md)给出密度的存在条件。若 $\nu$ 是 $\mathbb R^d$ 上的局部有限正 Radon 测度，怎样从小球上的测度值求出其绝对连续部分的密度，见[测度微分（Differentiation of measures）](Differentiation-of-measures.md)。

## 例：同一测度关于两个测度的密度

在 $(0,1)$ 上令 $d\nu=2x\,dx$ 和 $d\lambda=3x^2\,dx$。则 $\lambda$ 关于 Lebesgue 测度的密度是 $3x^2$，关于 $\nu$ 的密度是 $3x/2$。对每个可测集 $E$，$\int_E(3x/2)\,d\nu=\int_E(3x/2)2x\,dx=\lambda(E)$。

## 对具有密度的测度积分与链式法则

若 $\nu,\mu$ 为 $\sigma$-有限非负测度且 $\nu\ll\mu$（[绝对连续（absolute continuity）](Absolute-continuity-of-measures.md)），则对非负可测 $g$ 或 $g\in L^1(\nu)$ 有[^1][^3]
$$
\int g\,d\nu=\int g\frac{d\nu}{d\mu}\,d\mu.
$$
若进一步 $\mu\ll\lambda$，$\lambda$ 也为 $\sigma$-有限非负测度，则
$$
\frac{d\nu}{d\lambda}
=\frac{d\nu}{d\mu}\frac{d\mu}{d\lambda}
\quad\lambda\text{-a.e.}
$$
这就是链式法则（chain rule）。可选取处处有限的密度代表，并在 $d\mu/d\lambda=0$ 处取乘积为零。若 $\mu,\lambda$ 是等价测度（equivalent measures），即 $\mu\ll\lambda$ 且 $\lambda\ll\mu$，则[^1]
$$
\frac{d\mu}{d\lambda}\frac{d\lambda}{d\mu}=1
\quad\mu\text{-a.e.}\ \text{and}\ \lambda\text{-a.e.}
$$

积分公式可从指示函数出发，经简单函数逼近和单调收敛得到，详见[具有密度的测度（measure with density）](Weighted-measure.md)。

> [!proof]- 链式法则
> 记 $f=d\nu/d\mu$、$h=d\mu/d\lambda$。对任意可测集 $E$，使用换测度积分公式得到
> $$
> \nu(E)=\int_E f\,d\mu=\int_E fh\,d\lambda.
> $$
> 因此 $fh$ 是 $\nu$ 关于 $\lambda$ 的密度。由几乎处处唯一性得链式法则。将 $\nu$ 取为 $\lambda$ 后，左端是 $d\lambda/d\lambda=1$。由于等价测度有相同的零集，所得等式也在 $\mu$-几乎处处成立。

## 例：计数测度与 Lebesgue 测度

在至多可数的集合 $X$ 上取幂集为 $\sigma$-代数，以 $\#$ 表示[计数测度（Counting measure）](Counting-measure.md)。对任意非负测度 $\nu$ 和每个 $E\subseteq X$，[^2][^3]
$$
\nu(E)=\sum_{x\in E}\nu(\{x\})=\int_E \nu(\{x\})\,d\#(x),
\qquad
\frac{d\nu}{d\#}(x)=\nu(\{x\}).
$$
由于空集是唯一的计数测度零集，此例中的导数逐点唯一。

在 $[0,1]$ 上取[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md) $m$，令 $\nu(E)=\int_E2x\,dx$，则 $d\nu/dm=2x$。改变 $2x$ 在某个单点的值不改变 $\nu$。

## 与通常导数的关系

设 $m$ 为 $[0,\infty)$ 上的 Lebesgue 测度。若 $\nu$ 关于 $m$ 有连续的密度 $f$，则 $F(x)=\nu([0,x])=\int_0^x f(t)\,dt$ 满足 $F'(x)=f(x)$，在 $0$ 处取右导数。这是 Terence Tao 习题 1.2.3 的情形。即便只在一点改变密度，也不能再断言处处有 $F'(x)=f(x)$。[^2][^3]

## 密度的几乎处处唯一性

设 $\mu$ 是 $\sigma$-有限测度。若非负可测函数 $f,g$ 对每个可测 $E$ 都满足 $\int_E f\,d\mu=\int_E g\,d\mu$，则 $f=g$ 在 $\mu$-几乎处处成立。这里允许两个积分同时为无穷大。[^2][^3]

> [!proof]- 证明
> 取 $X=\bigcup_jD_j$，其中 $\mu(D_j)<\infty$。设
> $$
> A_{j,k,l}=D_j\cap\{g\le l\}\cap\{f\ge g+1/k\},
> \qquad j,k,l\ge1.
> $$
> 对 $A=A_{j,k,l}$，有 $\int_Ag\,d\mu\le l\mu(D_j)<\infty$，同时
> $$
> \int_Ag\,d\mu=\int_A f\,d\mu\ge\int_Ag\,d\mu+\mu(A)/k.
> $$
> 故 $\mu(A)=0$。对 $j,k,l$ 取并得到 $\mu(\{f>g\})=0$，再交换 $f,g$。反向由几乎处处相等的函数积分相同即得。
>
> 对有符号密度，若某个密度在正测度集上取 $+\infty$，另一密度在此集合上也须几乎处处取 $+\infty$，否则可在后者有有限上界的有限正测度子集上比较积分，得到矛盾。对 $-\infty$ 同理。在两者都有限的集合上，再限制到 $D_j\cap\{|f|\le l,\ |g|\le l\}$ 应用上述比较。对复密度分别比较实部、虚部。

若参考测度不 $\sigma$-有限，唯一性可能失败。在单点空间 $X=\{x\}$ 上取 $\mu(X)=\infty$，则 $f(x)=1$ 与 $g(x)=2$ 都给出 $\nu=\mu$，却不在 $\mu$-几乎处处相等。[^2]

## 相关词条

[Radon–Nikodym 定理（Radon–Nikodym theorem）](Radon-Nikodym-theorem.md) · [测度微分（Differentiation of measures）](Differentiation-of-measures.md) · [测度的绝对连续性（Absolute continuity of measures）](Absolute-continuity-of-measures.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.2，第 89–91 页，Theorem 3.8 后关于 Radon–Nikodym derivative 的定义、Proposition 3.9（chain rule）、Corollary 3.10，§3.3，第 93 页，Theorem 3.12。

[^2]: 个人笔记，*Notes on Real Analysis*，§1.4，第 18–19 页，式 (1.3)–(1.5)、Exercises 1.37–1.39。

[^3]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.2，第 14–15 页，式 (1.6)–(1.7)、Exercises 1.2.1–1.2.4。

[^4]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§13.2，第 113 页，Radon–Nikodym derivative、density 及 $d\nu=f\,d\mu$ 的记号。
