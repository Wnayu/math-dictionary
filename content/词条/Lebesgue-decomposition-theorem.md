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



Lebesgue 分解把一个测度相对于给定参考测度拆成绝对连续部分和奇异部分。这种分解依赖参考测度，与按正负号分解的 [Jordan 分解（Jordan decomposition）](Jordan-decomposition-theorem.md)不同。[^1]

## 定理

设 $\mu$ 是 $\sigma$-有限非负测度，$\nu$ 是 $\sigma$-有限有符号测度。则存在唯一的 $\sigma$-有限有符号测度 $\nu_{\mathrm{ac}},\nu_{\mathrm s}$，使
$$
\nu=\nu_{\mathrm{ac}}+\nu_{\mathrm s},\qquad
\nu_{\mathrm{ac}}\ll\mu,\quad\nu_{\mathrm s}\perp\mu.
$$
下标 $\mathrm{ac}$、$\mathrm s$ 分别标记绝对连续部分与奇异部分；$\ll$、$\perp$ 的定义分别见[测度的绝对连续性（Absolute continuity of measures）](Absolute-continuity-of-measures.md)与[互相奇异的测度（Mutually singular measures）](Mutually-singular-measures.md)。绝对连续部分具有密度 $d\nu_{\mathrm{ac}}=f\,d\mu$，即 $\nu_{\mathrm{ac}}=f\mu$（见[密度定义的测度（Measure defined by a density）](Weighted-measure.md)），$f$ 在 $\mu$-几乎处处意义下唯一，且其正负部分至少一个可积。若 $\nu$ 有限，则 $f$ 属于[可积函数空间（Lp space）](Lp-space.md) $L^1(\mu)$；若 $\nu\geq0$，则两部分均非负。有限复测度也有相应的唯一分解，密度为复值 $L^1$ 函数。[^1][^2]

> [!proof]- 证明
> 沿用个人笔记的构造与拼接论证。[^3]
>
> 存在性。 [RN 定理证明（proof of the Radon–Nikodym theorem）](Radon-Nikodym-theorem.md)的前两步在没有假设 $\nu\ll\mu$ 时，已经对有限非负 $\mu,\nu$ 构造了
> $$
> \nu=f\mu+\rho,\qquad f\ge0,\quad\rho\ge0,\quad\rho\perp\mu.
> $$
> 因此该有限情形可直接取 $\nu_{\mathrm{ac}}=f\mu$、$\nu_{\mathrm s}=\rho$，密度最大化的计算集中在该词条。
>
> 对一般 $\sigma$-有限非负测度，取 $\mu,\nu$ 都有限的可数不交分块 $D_n$。每块的分解写为 $\nu|_{D_n}=f_n\mu|_{D_n}+\rho_n$；选择 $\mu$-零集 $S_n\subseteq D_n$，使 $\rho_n$ 集中在 $S_n$ 上。令 $f=\sum_nf_n1_{D_n}$、$S=\bigcup_nS_n$、$\rho=\sum_n\rho_n$，则 $\mu(S)=0$ 且 $\rho(X\setminus S)=0$，可数可加性给出 $\nu=f\mu+\rho$。而且两部分均不超过 $\nu$，所以仍 $\sigma$-有限。
>
> 有符号情形分别分解 $\nu^+,\nu^-$。由两者中至少一个总质量有限，相应绝对连续部分与奇异部分的相减都不会出现 $\infty-\infty$；其全变差受 $|\nu|$ 控制。两部分密度的支集可限制在 Hahn 两块上，因此合成密度的正负部至少一个可积。有限复测度分别分解实部与虚部，密度属于 $L^1$。
>
> 唯一性。 设另有 $\nu=\widetilde\nu_{\mathrm{ac}}+\widetilde\nu_{\mathrm s}$。先取可数不交分块，使两组分解的四个全变差在每块上都有限（把各自的 $\sigma$-有限覆盖相交并不交化即可）。在任意一块 $D$ 上，合法的有限测度相减给出
> $$
> (\nu_{\mathrm{ac}}-\widetilde\nu_{\mathrm{ac}})|_D
> =(\widetilde\nu_{\mathrm s}-\nu_{\mathrm s})|_D.
> $$
> 左边绝对连续，右边集中在两个 $\mu$-零集的并上，因而同时绝对连续且奇异，只能为零。于是两组分解在每块相同，再用可数可加性得到全空间上的唯一性。此步骤没有在无限质量集合上直接相减。

## 同一测度随参照而变

在 $[0,1]$ 上写 $\nu=m+\delta_0$。相对于 Lebesgue 测度 $m$，奇异部分为 $\delta_0$。改用 $\lambda=m+2\delta_0$，则 $\nu\ll\lambda$，密度在 $0$ 处为 $1/2$，其余地方为 $1$。这两个分解都唯一，各自针对选定的参考测度。

## 绝对连续、纯点与奇异连续部分

在 $[0,1]$ 上，
$$
\nu=2x\,dx+\delta_0+\mu_C
$$
相对于 Lebesgue 测度的绝对连续部分是 $2x\,dx$，奇异部分是 $\delta_0+\mu_C$，其中 $dx$ 是[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)，$2x\,dx$ 按上面的密度测度解释，$\delta_0$ 是原点的[Dirac 测度（Dirac measure）](Dirac-measure.md)，$\mu_C$ 为[Cantor 函数（Cantor function）](Cantor-function.md)生成的 Cantor 概率测度。

对 $\mathbb R^d$ 上的有限非负 Borel 测度，还可把奇异部分分成纯点部分和奇异连续部分，得到
$$
\nu=\nu_{\mathrm{ac}}+\nu_{\mathrm{pp}}+\nu_{\mathrm{sc}}.
$$
这里下标 $\mathrm{pp}$ 表示纯点部分，$\mathrm{sc}$ 表示奇异连续部分。具体构造、唯一性以及“连续”所指的无单点质量条件，集中在[测度的离散与连续分解（Discrete and continuous decomposition of measures）](Discrete-continuous-decomposition.md)。[^1][^3]

**注**：个人笔记还给出[有限集序列上的渐近分解（Finitary Lebesgue decomposition）](Finitary-Lebesgue-decomposition.md)；那里需要抽取子列，不能与这里的唯一测度分解混同。

## 相关词条

[绝对连续（absolute continuity）](Absolute-continuity-of-measures.md) · [互相奇异（mutually singular）](Mutually-singular-measures.md) · [Cantor函数（Cantor function）](Cantor-function.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，2nd ed.，Wiley，1999，Theorems 3.8、3.12；第106页。

[^2]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，Theorem 13.5；Exercise 13.13。

[^3]: 个人笔记，*Notes on Real Analysis*，Theorem 1.46；Exercise 1.47；Corollary 1.49；Exercise 1.50；Example 1.51。
