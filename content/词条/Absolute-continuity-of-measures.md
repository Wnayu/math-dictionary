---
title: "测度的绝对连续性（Absolute continuity of measures）"
aliases:
  - "测度的绝对连续性"
  - "Absolute continuity of measures"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



测度 $\nu$ 关于 $\mu$ 绝对连续（absolutely continuous with respect to $\mu$），是指每个 $\mu$-零集也是 $\nu$-零集。若 $\mu,\nu$ 都是 $\sigma$-有限非负测度，[Radon–Nikodym 定理（Radon–Nikodym theorem）](Radon-Nikodym-theorem.md)给出等价的密度表示。[^1][^2]

## 定义

在同一个[可测空间（Measurable space）](Measurable-space.md) $(X,\mathcal A)$ 上，设 $\mu$ 为非负测度，$\nu$ 为非负、有符号或复测度。若
$$
\mu(E)=0\quad\Longrightarrow\quad\nu(E)=0
\qquad(E\in\mathcal A),
$$
则称 $\nu$ 关于 $\mu$ 绝对连续，记作 $\nu\ll\mu$。对有符号或复测度，这等价于 $|\nu|\ll\mu$，其中 $|\nu|$ 是[全变差测度（Total variation measure）](Total-variation-measure.md)。[^2]

> [!proof]- 证明
> 若 $\mu(E)=0$，则对每个可测子集 $A\subseteq E$ 都有 $\mu(A)=0$。由 $\nu\ll\mu$ 得 $\nu(A)=0$，因而对 $E$ 的每个有限可测划分 $E=\bigsqcup_j E_j$ 都有 $\sum_j|\nu(E_j)|=0$。取上确界得 $|\nu|(E)=0$。反向由 $|\nu(E)|\le|\nu|(E)$ 即得。
>
> 单独一个等式 $\nu(E)=0$ 不足以推出 $|\nu|(E)=0$。例如 $\nu=\delta_0-\delta_1$ 在 $E=\{0,1\}$ 上有 $\nu(E)=0$，而 $|\nu|(E)=2$。

**注**：这里只讨论测度之间的关系，与[函数的绝对连续性（absolute continuity of functions）](Absolute-continuity-of-functions.md)须区别。[^2]

## 例：无界的可积密度

在 $(0,1)$ 上取 Lebesgue 测度 $m$，令 $d\nu=x^{-1/2}\,dx$。对 $0<a\le1$，将 $E$ 按 $x<a$ 与 $x\ge a$ 分开，得到 $\nu(E)\le2\sqrt a+m(E)/\sqrt a$。当 $m(E)>0$ 时取 $a=m(E)$，便有 $\nu(E)\le3\sqrt{m(E)}$。

还可以给出最优估计 $\nu(E)\le 2\sqrt{m(E)}$，在 $E=(0,a)$ 时等号成立。

> [!proof]- 证明
> 设 $a=m(E)>0$，$I=(0,a)$。由 $m(E\setminus I)=m(I\setminus E)$ 及 $x^{-1/2}$ 的单调性，
> $$
> \int_{E\setminus I}x^{-1/2}\,dx
> \le a^{-1/2}m(E\setminus I)
> =a^{-1/2}m(I\setminus E)
> \le\int_{I\setminus E}x^{-1/2}\,dx.
> $$
> 两边加上 $\nu(E\cap I)$ 即得 $\nu(E)\le\nu(I)=2\sqrt a$。若 $m(E)=0$，则上述积分为零。

## 有限测度的 ε–δ 条件

若 $\nu$ 是有限非负测度、有限有符号测度或复测度，则 $\nu\ll\mu$ 的充要条件是对每个 $\varepsilon>0$ 存在 $\delta>0$，使所有 $E\in\mathcal A$ 满足[^1][^2]
$$
\mu(E)<\delta\quad\Longrightarrow\quad|\nu(E)|<\varepsilon.
$$
将右端换成 $|\nu|(E)<\varepsilon$ 得到等价条件。这里不要求 $\mu$ 为 $\sigma$-有限。当 $\nu$ 是有符号测度时，若只写 $\nu(E)<\varepsilon$，则 $\nu=-\delta_0$ 对任意 $\mu$ 都满足这一单边不等式，但它对实轴上的 Lebesgue 测度并不绝对连续。[^3]

> [!proof]- 证明
> 采用 Bass 命题 13.2 的证明。若 $\mu(E)=0$，则对每个 $\varepsilon>0$ 都有 $|\nu(E)|<\varepsilon$，故 $\nu(E)=0$。[^1][^3]
>
> 反过来，设 $\nu\ll\mu$。若结论对 $|\nu|$ 不成立，可选 $\varepsilon_0>0$ 及 $E_k$，使 $\mu(E_k)<2^{-k}$ 而 $|\nu|(E_k)\ge\varepsilon_0$。令 $A_n=\bigcup_{k\ge n}E_k$、$A=\bigcap_n A_n$。由 $\mu(A)\le\sum_{k\ge n}2^{-k}$ 得 $\mu(A)=0$。但 $|\nu|$ 有限，故从上连续性给出
> $$
> |\nu|(A)=\lim_n|\nu|(A_n)\ge\varepsilon_0,
> $$
> 与 $|\nu|\ll\mu$ 矛盾。再用 $|\nu(E)|\le|\nu|(E)$ 即得原条件。

## 密度与绝对连续性

若 $f\ge0$ 可测，则 $\nu(E)=\int_E f\,d\mu$ 满足 $\nu\ll\mu$。记号 $f\mu$ 和 $d\nu=f\,d\mu$ 见[具有密度的测度（measure with density）](Weighted-measure.md)。[^2]

在 $(0,1)$ 上令 $\nu(E)=\int_E x^{-1}\,dx$，$m$ 为[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)。则 $\nu\ll m$，且 $\nu$ 在每个 $(1/n,1)$ 上有限，因而是 $\sigma$-有限的。然而 $m((0,a))=a$ 可任意小，$\nu((0,a))=\infty$ 对每个 $0<a\le1$ 都成立。这是 Folland 习题 10 给出的反例。[^2]

## 等价测度与互相奇异的测度

设 $\mu,\nu$ 都非负。若 $\nu\ll\mu$ 且 $\mu\ll\nu$，则称它们是等价测度（equivalent measures），即具有完全相同的[零集（Null set）](Null-set.md)。若 $\nu=f\mu$ 且 $f\ge0$，两者等价当且仅当 $f>0$ 在 $\mu$-几乎处处成立。事实上，$\{f=0\}$ 总是 $\nu$-零集，而 $\int_E f\,d\mu=0$ 蕴含 $f$ 在 $E$ 上 $\mu$-几乎处处为零。[^1][^4]

若 $\nu\ll\mu$ 且 $\nu\perp\mu$，则 $\nu=0$。这一结论对有符号或复测度 $\nu$ 也成立，证明见[互相奇异的测度（Mutually singular measures）](Mutually-singular-measures.md)。

## 相关词条

[Radon–Nikodym 导数（Radon–Nikodym derivative）](Radon-Nikodym-derivative.md) · [互相奇异的测度（Mutually singular measures）](Mutually-singular-measures.md) · [绝对连续函数（Absolutely continuous functions）](Absolute-continuity-of-functions.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§13.1，第 112 页，Definition 13.1、Proposition 13.2，另见第 117 页 Exercise 13.5（equivalent measures）。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.2，第 88–89、92 页，absolute continuity、Theorem 3.5、Corollary 3.6、Exercises 8、10，§3.3，第 94 页，Exercise 19。

[^3]: 个人笔记，*Notes on Real Analysis*，§1.4，第 24–25 页，Corollary 1.48 及与 Bass 的证明比较。

[^4]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§1.1.3，第 9–10 页，equivalent measures。
