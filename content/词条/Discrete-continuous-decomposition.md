---
title: "测度的离散与连续分解（Discrete and continuous decomposition of measures）"
aliases:
  - "测度的离散与连续分解"
  - "Discrete and continuous decomposition of measures"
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



在欧氏 Borel 空间中，可以先把一个有限测度的全部单点质量取出来，再研究剩余的连续部分。连续部分还可以相对于 Lebesgue 测度分成绝对连续和奇异连续两类。[^1]

## 离散与连续

设 $\nu$ 是 $\mathbb R^d$ 上有限非负或复 Borel 测度。令
$$
D=\{x:\nu(\{x\})\ne0\}.
$$
集合 $D$ 至多可数，并有唯一分解
$$
\nu=\nu_{\mathrm{pp}}+\nu_{\mathrm c},\qquad
\nu_{\mathrm{pp}}=\sum_{x\in D}\nu(\{x\})\delta_x,
\qquad \nu_{\mathrm c}(\{x\})=0\quad\text{对所有 }x.
$$
这里下标 $\mathrm{pp}$ 表示纯点部分（pure point），$\mathrm c$ 表示连续部分（continuous）；$\delta_x$ 是点 $x$ 的 [Dirac 测度（Dirac measure）](Dirac-measure.md)。复测度情形级数满足 $\sum_{x\in D}|\nu(\{x\})|<\infty$。这里，纯点测度（pure point measure）指可以写成上述至多可数个点质量之和的测度；连续测度（continuous measure）指对每个 $x$ 都有 $\nu(\{x\})=0$ 的测度。纯点部分也常称离散部分。[^1]

> [!proof]- 证明
> 沿用个人笔记中按单点质量提取纯点部分的构造。[^2] 以 $|\nu|$ 表示[全变差测度（Total variation measure）](Total-variation-measure.md)，有 $|\nu|(\{x\})=|\nu(\{x\})|$。令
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

**注**：对 $\sigma$-有限非负 Borel 测度，正点质量仍至多可数：先取可数个有限测度集覆盖全空间，在每个有限块上应用上述阈值计数，再取可数并。本条的分解陈述仍采用上面的有限非负或复测度版本。

## 如何从分布函数读出离散部分

若 $F(x)=\mu((-\infty,x])$，则 $\mu(\{x\})=F(x)-F(x-)$。从 $F$ 减去全部跳跃的累积和 $\sum_{a\le x}\mu(\{a\})$，所得函数连续且单调不减。它是否有普通密度，还要检验绝对连续性。

## 三部分分解

相对于 $d$ 维 [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md) $m$，再把 $\nu_{\mathrm c}$ 作 [Lebesgue 分解（Lebesgue decomposition）](Lebesgue-decomposition-theorem.md)，得到
$$
\nu=\nu_{\mathrm{ac}}+\nu_{\mathrm{sc}}+\nu_{\mathrm{pp}}.
$$
下标 $\mathrm{ac}$ 表示绝对连续部分（absolutely continuous），$\mathrm{sc}$ 表示奇异连续部分（singular continuous）；关系符号 $\ll$、$\perp$ 分别表示[绝对连续（Absolute continuity of measures）](Absolute-continuity-of-measures.md)与[相互奇异（Mutual singularity）](Mutually-singular-measures.md)。其中 $\nu_{\mathrm{ac}}\ll m$，$\nu_{\mathrm{sc}}\perp m$ 且每个单点质量为零，$\nu_{\mathrm{pp}}$ 集中在至多可数点集上，即存在至多可数的 $D$ 使 $|\nu_{\mathrm{pp}}|(\mathbb R^d\setminus D)=0$；这里的“集中于”采用[全变差意义的集中（Concentration in total variation）](Mutually-singular-measures.md)。三部分均唯一；非负 $\nu$ 的三部分也非负。[^1][^2]

例如[均匀分布（Uniform distribution）](Common-probability-distributions.md)、[Cantor 分布（Cantor distribution）](Cantor-function.md)、[Dirac 测度（Dirac measure）](Dirac-measure.md)分别给出三种基本类型。它们的和同时包含三种成分。“无单点质量”不保证具有密度，Cantor 分布就是反例。

**注**：上述表述限定在欧氏 Borel 空间。一般可测空间中的抽象测度原子未必是单点，不能把“没有单点质量”无条件等同于“无原子”。

## 相关词条

[Lebesgue分解（Lebesgue decomposition）](Lebesgue-decomposition-theorem.md) · [Cantor函数（Cantor function）](Cantor-function.md) · [Dirac测度（Dirac measure）](Dirac-measure.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，2nd ed.，Wiley，1999，第106页。

[^2]: 个人笔记，*Notes on Real Analysis*，Exercise 1.50；Example 1.51。
