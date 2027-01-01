---
title: "离散测度与连续测度（Discrete and continuous measures）"
aliases:
  - "离散测度与连续测度"
  - "Discrete and continuous measures"
  - "离散测度"
  - "Discrete measure"
  - "Continuous measure"
  - "纯点测度"
  - "奇异连续测度"
  - "连续测度"
  - "Pure point measure"
  - "Singular continuous measure"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



按 Folland 的定义，集中于至多可数集的有限 Borel 测度称为离散测度（discrete measure）。每个单点的测度都为零的测度称为连续测度（continuous measure）。Terence Tao 将离散部分称为纯点部分（pure point component）。[^1][^3]

## 离散部分与连续部分

设 $\nu$ 是 $\mathbb R^d$ 上的有限非负 Borel 测度或复 Borel 测度。令
$$
D=\{x:\nu(\{x\})\ne0\}.
$$
集合 $D$ 至多可数，并有唯一分解
$$
\nu=\nu_{\mathrm{pp}}+\nu_{\mathrm c},\qquad
\nu_{\mathrm{pp}}=\sum_{x\in D}\nu(\{x\})\delta_x,
\qquad \nu_{\mathrm c}(\{x\})=0\quad\text{对所有 }x.
$$
这里 $\nu_{\mathrm{pp}}$ 是离散部分，$\nu_{\mathrm c}$ 是连续部分，$\delta_x$ 是点 $x$ 处的[Dirac 测度（Dirac measure）](Dirac-measure.md)。离散测度也称纯点测度（pure point measure），即可以写成上述至多可数个点质量之和的测度。对复测度，这个和绝对收敛，且说 $\nu$ 集中在 $D$ 上是指 $|\nu|(\mathbb R^d\setminus D)=0$。[^1][^3]

> [!proof]- 证明
> 按笔记习题 1.50 的方法证明。[^2] 以 $|\nu|$ 表示[全变差测度（Total variation measure）](Total-variation-measure.md)。由单点的可测划分只有一个非空项，$|\nu|(\{x\})=|\nu(\{x\})|$。令
> $$
> D_k=\{x:|\nu|(\{x\})\ge1/k\}.
> $$
> 对 $D_k$ 中任意有限个不同点 $x_1,\ldots,x_N$，$N/k\le\sum_{j=1}^N|\nu|(\{x_j\})\le|\nu|(\mathbb R^d)<\infty$，故 $D_k$ 有限。于是 $D=\bigcup_kD_k$ 至多可数，并且
> $$
> \sum_{x\in D}|\nu(\{x\})|=|\nu|(D)\le|\nu|(\mathbb R^d)<\infty.
> $$
> 令 $\nu_{\mathrm{pp}}=\nu|_D$、$\nu_{\mathrm c}=\nu|_{D^c}$，采用[限制测度（restricted measure）](Restricted-measure.md)的记号。可数可加性给出纯点部分的级数表示；对 $x\in D$，连续部分在 $\{x\}$ 上为零，对 $x\notin D$ 也由 $\nu(\{x\})=0$ 得到同一结论。
>
> 若另有分解 $\nu=\eta_{\mathrm{pp}}+\eta_{\mathrm c}$，其中 $\eta_{\mathrm c}$ 的每个单点质量为零，则 $\eta_{\mathrm{pp}}(\{x\})=\nu(\{x\})$ 对每个 $x$ 成立。纯点测度由这些系数及其绝对收敛级数唯一决定，故 $\eta_{\mathrm{pp}}=\nu_{\mathrm{pp}}$，再相减得到连续部分相同。

**注**：在每个单点都可测的一般空间上，对 $\sigma$-有限有符号测度也可作上述分解。先取可数个全变差有限的可测集覆盖全空间。在每个集合上应用前面的论证，再取可数并，仍得 $D$ 至多可数。定义 $\nu_{\mathrm{pp}}=\nu|_D$、$\nu_{\mathrm c}=\nu|_{D^c}$，这时不再要求点质量的绝对值之和有限。[^2][^3]

## 分布函数的跳跃与单点质量

对实轴上的有限非负 Borel 测度 $\mu$，记 $F(x)=\mu((-\infty,x])$ 和 $F(x-)=\lim_{y\uparrow x}F(y)$。由从下连续性，$F(x-)=\mu((-\infty,x))$，所以[^4]
$$
\mu(\{x\})=F(x)-F(x-).
$$
从 $F$ 中减去 $\sum_{a\in D,\,a\le x}\mu(\{a\})$，得到 $\mu_{\mathrm c}((-\infty,x])$。它单调不减、右连续，且处处没有跳跃，因而连续。但即使 $\mu$ 本身连续，也未必存在关于 Lebesgue 测度的密度。

## 绝对连续部分、奇异连续部分与纯点部分

相对于 $d$ 维 [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md) $m$，再把 $\nu_{\mathrm c}$ 作 [Lebesgue 分解（Lebesgue decomposition）](Lebesgue-decomposition-theorem.md)，得到
$$
\nu=\nu_{\mathrm{ac}}+\nu_{\mathrm{sc}}+\nu_{\mathrm{pp}}.
$$
$\nu_{\mathrm{ac}}$ 为绝对连续部分（absolutely continuous component），满足 $\nu_{\mathrm{ac}}\ll m$。$\nu_{\mathrm{sc}}$ 为奇异连续部分（singular continuous component），满足 $\nu_{\mathrm{sc}}\perp m$ 和 $\nu_{\mathrm{sc}}(\{x\})=0$ 对每个 $x$ 成立。$\nu_{\mathrm{pp}}$ 为纯点部分。符号 $\ll$、$\perp$ 见[测度的绝对连续性（Absolute continuity of measures）](Absolute-continuity-of-measures.md)与[互相奇异的测度（Mutually singular measures）](Mutually-singular-measures.md)。三部分均唯一，且非负测度的三个分量均非负。[^1][^2][^3]

> [!proof]- 证明
> 先取离散部分 $\nu_{\mathrm{pp}}$。由于 $m(D)=0$，它与 $m$ 互相奇异。对 $\nu_{\mathrm c}$ 作 Lebesgue 分解，其中绝对连续部分在每个单点上为零，所以余下的奇异部分也在每个单点上为零。反之，在任何满足这些条件的分解中，单点上的取值先唯一确定 $\nu_{\mathrm{pp}}$，$\nu_{\mathrm c}$ 的 Lebesgue 分解再唯一确定其余两部分。

例如 $[0,1]$ 上的[均匀分布（uniform distribution）](Common-probability-distributions.md)、[Cantor 分布（Cantor distribution）](Cantor-function.md)和 $\delta_0$ 分别属于以上三类。它们的和同时包含三种成分。其中 Cantor 分布在每个单点上取值为零，却集中在 Lebesgue 零集上。

**注**：Terence Tao 习题 1.2.9 还允许 $m$ 为一般的 $\sigma$-有限非负测度，假定单点都可测且 $m(\{x\})=0$。上述证明仍然适用，在全变差有限的各块上证明唯一性即可。这里的连续性只涉及单点。一般空间上它不能推出测度没有[原子（atom）](Atoms.md)，例如不可数集上的可数集与余可数集构成的 $\sigma$-代数，给每个可数集质量零、每个余可数集质量一，则全空间是原子，而每个单点的测度都是零。[^3]

## 相关词条

[Lebesgue 分解定理（Lebesgue decomposition theorem）](Lebesgue-decomposition-theorem.md) · [Cantor 函数（Cantor function）](Cantor-function.md) · [Dirac 测度（Dirac measure）](Dirac-measure.md) · [测度的原子（Atom of a measure）](Atoms.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.5，第 106 页，Theorem 3.35 后的 Borel 测度分解，discrete、continuous、singular continuous。

[^2]: 个人笔记，*Notes on Real Analysis*，§1.4，第 25 页，Exercise 1.50 及其补充证明、Example 1.51。

[^3]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.2，第 21–22 页，Exercise 1.2.9 及后文，continuous、pure point、singular continuous。

[^4]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§1.2，第 10–11 页，Theorem 1.2.1(iv)–(v)（概率测度的情形，有限非负测度的推导相同）。
