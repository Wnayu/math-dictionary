---
title: "Lebesgue 分解定理（Lebesgue decomposition theorem）"
aliases:
  - "Lebesgue 分解定理"
  - "Lebesgue decomposition theorem"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Lebesgue 分解（Lebesgue decomposition）把一个测度分为关于给定测度的绝对连续部分和奇异部分。分解依赖于所给的测度。按正负号分解有符号测度则见[Jordan 分解定理（Jordan decomposition theorem）](Jordan-decomposition-theorem.md)。[^1][^4]

## 定理

在同一可测空间 $(X,\mathcal A)$ 上，设 $\mu$ 是 $\sigma$-有限非负测度，$\nu$ 是 $\sigma$-有限有符号测度。则存在唯一的一对 $\sigma$-有限有符号测度 $\nu_{\mathrm{ac}},\nu_{\mathrm s}$，使[^1][^2][^4]
$$
\nu=\nu_{\mathrm{ac}}+\nu_{\mathrm s},\qquad
\nu_{\mathrm{ac}}\ll\mu,\quad\nu_{\mathrm s}\perp\mu.
$$
$\nu_{\mathrm{ac}}$ 称为绝对连续部分（absolutely continuous component），$\nu_{\mathrm s}$ 称为奇异部分（singular component）。符号 $\ll$ 和 $\perp$ 分别见[测度的绝对连续性（Absolute continuity of measures）](Absolute-continuity-of-measures.md)与[互相奇异的测度（Mutually singular measures）](Mutually-singular-measures.md)。[^4]

绝对连续部分具有密度 $d\nu_{\mathrm{ac}}=f\,d\mu$，即 $\nu_{\mathrm{ac}}(E)=\int_E f\,d\mu$。这里 $f$ 在 $\mu$-几乎处处意义下唯一，且 $f^+$ 和 $f^-$ 至少一个可积。若 $\nu$ 有限，则 $f\in L^1(\mu)$。若 $\nu\ge0$，则两部分均非负。对复测度也存在唯一的上述分解，密度属于 $L^1(\mu;\mathbb C)$。[^1][^3]

> [!proof]- 证明：存在性
> 先按笔记习题 1.47 将有限情形的结果推广到 $\sigma$-有限非负测度，再处理有符号测度和复测度。[^3]
>
> 对有限非负测度 $\mu,\nu$，在[Radon–Nikodym 定理（Radon–Nikodym theorem）](Radon-Nikodym-theorem.md)证明的前两步中，无需假设 $\nu\ll\mu$，就已经构造了
> $$
> \nu=f\mu+\rho,\qquad f\ge0,\quad\rho\ge0,\quad\rho\perp\mu.
> $$
> 此时可取 $\nu_{\mathrm{ac}}=f\mu$、$\nu_{\mathrm s}=\rho$，其中 $f\mu$ 的定义见[具有密度的测度（measure with density）](Weighted-measure.md)。
>
> 对 $\sigma$-有限非负测度，取 $X=\bigsqcup_n D_n$，使每个 $D_n$ 的 $\mu$、$\nu$ 测度都有限。在每个 $D_n$ 上分解 $\nu|_{D_n}=f_n(\mu|_{D_n})+\rho_n$，取 $\mu$-零集 $S_n\subseteq D_n$，使 $\rho_n$ 集中在 $S_n$ 上。在 $D_n$ 之外将 $f_n,\rho_n$ 延拓为零。令 $f=\sum_nf_n$、$S=\bigcup_nS_n$、$\rho=\sum_n\rho_n$，则 $\mu(S)=0$ 且 $\rho(X\setminus S)=0$。可数可加性给出 $\nu=f\mu+\rho$。两部分均不超过 $\nu$，所以仍为 $\sigma$-有限测度。
>
> 对有符号测度，分别分解 $\nu^+,\nu^-$。因两者中至少一个总质量有限，相应的绝对连续部分与奇异部分分别相减时都不会出现 $\infty-\infty$。所得两部分的全变差都不超过 $|\nu|$。在 Hahn 分解中，将 $\nu^+$ 和 $\nu^-$ 的绝对连续部分的密度分别取为在负集和正集上为零，合成的密度便有正部、负部至少一个可积。对复测度分别分解实部与虚部，所得密度属于 $L^1(\mu;\mathbb C)$。

> [!proof]- 证明：用限制测度证明唯一性
> 设 $\nu=\alpha+\rho=\widetilde\alpha+\widetilde\rho$ 是两组这样的分解。令 $S$ 为两个奇异部分分别集中的 $\mu$-零集之并。对任意 $E\in\mathcal A$ 有
> $$
> \begin{aligned}
> \alpha(E)&=\nu(E\setminus S)=\widetilde\alpha(E),\\
> \rho(E)&=\nu(E\cap S)=\widetilde\rho(E).
> \end{aligned}
> $$
> 第一式利用两个绝对连续部分在 $S$ 上都为零，两个奇异部分在 $S^c$ 上都为零。第二式同理。这一证明无需对两个可能无限的量作减法。

> [!proof]- 唯一性的另一证明
> 设另有 $\nu=\widetilde\nu_{\mathrm{ac}}+\widetilde\nu_{\mathrm s}$。由各自的 $\sigma$-有限性可取可数可测划分，使四个测度的全变差在每一块上都有限。在任意一块 $D$ 上作有限测度的减法，得到[^3]
> $$
> (\nu_{\mathrm{ac}}-\widetilde\nu_{\mathrm{ac}})|_D
> =(\widetilde\nu_{\mathrm s}-\nu_{\mathrm s})|_D.
> $$
> 左边绝对连续，右边集中在两个 $\mu$-零集的并上，同时绝对连续且奇异的测度只能为零。于是两个分解在每一块上相同，再由可数可加性得到整个空间上的唯一性。

## 例：关于不同测度的 Lebesgue 分解

在 $[0,1]$ 上令 $\nu=m+\delta_0$，其中 $m$ 是 Lebesgue 测度。关于 $m$，绝对连续部分为 $m$，奇异部分为 $\delta_0$。若改用 $\lambda=m+2\delta_0$，则
$$
\nu\ll\lambda,\qquad
\frac{d\nu}{d\lambda}=\mathbf1_{(0,1]}+\tfrac12\mathbf1_{\{0\}}.
$$
事实上，等式右端在 $E$ 上关于 $\lambda$ 的积分为 $m(E)+\mathbf1_E(0)=\nu(E)$。因此关于 $\lambda$ 的奇异部分为零。

若 $\nu$ 不是 $\sigma$-有限测度，分解可能不存在。Folland 习题 13(b) 取 $[0,1]$ 上的计数测度 $\nu=\#$，以 $m$ 为 Lebesgue 测度。任何绝对连续部分在每个单点上均为零，故奇异部分在每个单点上均须为 $1$。它不可能集中在某个 $m$-零集上。[^1]

## 绝对连续、纯点与奇异连续部分

在 $[0,1]$ 上，
$$
\nu=2x\,dx+\delta_0+\mu_C
$$
关于[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md) $dx$ 的绝对连续部分为 $2x\,dx$，奇异部分为 $\delta_0+\mu_C$。这里 $\delta_0$ 是原点处的[Dirac 测度（Dirac measure）](Dirac-measure.md)，$\mu_C$ 是由[Cantor 函数（Cantor function）](Cantor-function.md)确定的概率测度。两者都集中在 Cantor 集上，后者在每个单点上的测度均为零。

对 $\mathbb R^d$ 上的有限非负 Borel 测度，还可把奇异部分分成纯点部分和奇异连续部分，得到
$$
\nu=\nu_{\mathrm{ac}}+\nu_{\mathrm{pp}}+\nu_{\mathrm{sc}}.
$$
这里 $\nu_{\mathrm{pp}}$ 为纯点部分（pure point component），$\nu_{\mathrm{sc}}$ 为奇异连续部分（singular continuous component）。上例中两者分别为 $\delta_0$、$\mu_C$。定义与证明见[离散测度与连续测度（discrete and continuous measures）](Discrete-continuous-decomposition.md)。[^1][^3][^4]

**注**：Terence Tao 还讨论了[Lebesgue 分解的有限类比（a finitary analogue of the Lebesgue decomposition）](Finitary-Lebesgue-decomposition.md)。那里对一列有限集上的概率测度抽取子列，三个分量满足关于整条子列的条件。[^4]

## 相关词条

[测度的绝对连续性（Absolute continuity of measures）](Absolute-continuity-of-measures.md) · [互相奇异的测度（Mutually singular measures）](Mutually-singular-measures.md) · [Cantor 函数（Cantor function）](Cantor-function.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.2，第 90–92 页，Theorem 3.8 和 Lebesgue decomposition 的定义、Exercise 13(b)，§3.3，第 93 页，Theorem 3.12，§3.5，第 106 页，Borel 测度的分解。

[^2]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§13.3，第 115–116 页，Theorem 13.5（有限非负测度），第 116、118 页，Exercises 13.2、13.13。

[^3]: 个人笔记，*Notes on Real Analysis*，§1.4，第 23–25 页，Theorem 1.46、Exercise 1.47、Corollary 1.49、Exercise 1.50、Example 1.51。

[^4]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.2，第 21–23 页，Corollary 1.2.6、Exercise 1.2.9、Theorem 1.2.9。
