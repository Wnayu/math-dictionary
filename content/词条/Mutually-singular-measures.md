---
title: "互相奇异的测度（Mutually singular measures）"
aliases:
  - "互相奇异的测度"
  - "Mutually singular measures"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若两个测度分别集中在互不相交的可测集合上，就称它们互相奇异（mutually singular）。对非负测度 $\nu$，说 $\nu$ 集中在 $S$ 上，是指 $S$ 可测且 $\nu(X\setminus S)=0$。对有符号或复测度，相应的条件为 $|\nu|(X\setminus S)=0$。这里不涉及拓扑。[^1][^2][^4]

## 定义

同一可测空间 $(X,\mathcal A)$ 上的非负测度 $\mu,\nu$ 互相奇异，记作 $\mu\perp\nu$，是指存在 $S\in\mathcal A$ 使
$$
\mu(S)=0,\qquad\nu(X\setminus S)=0.
$$
对有符号或复测度，$\mu\perp\nu$ 等价于 $|\mu|\perp|\nu|$，其中 $|\mu|,|\nu|$ 表示[全变差测度（Total variation measure）](Total-variation-measure.md)。[^1]

**注**：对有符号测度，$\nu(X\setminus S)=0$ 并不保证 $\nu$ 集中在 $S$ 上。须有 $\nu(A)=0$ 对每个可测 $A\subseteq X\setminus S$ 成立。[^1][^2]

## 例：等价但不互相奇异的测度

在 $[0,1]$ 上令 $d\mu=(1-x)\,dx$、$d\nu=x\,dx$。两密度在 $(0,1)$ 上严格为正，端点构成 Lebesgue 零集，故 $\mu,\nu$ 有相同的零集。若存在上述 $S$，则 $\mu(S)=0$ 也给出 $\nu(S)=0$，进而 $\nu([0,1])=0$，与 $\int_0^1 x\,dx=1/2$ 矛盾。

## 例：Dirac 测度与 Cantor 测度

实数轴上的[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md) $m$ 与[Dirac 测度（Dirac measure）](Dirac-measure.md) $\delta_0$ 互相奇异。令 $\mu=m$、$\nu=\delta_0$，便可取 $S=\{0\}$。

由[Cantor 函数（Cantor function）](Cantor-function.md)确定的 Lebesgue–Stieltjes 概率测度 $\nu$ 与 $m$ 也互相奇异。取 $S$ 为 Cantor 集，则 $m(S)=0$，而 $S$ 的补集是可数个开区间的并，Cantor 函数在每个区间上为常数，故 $\nu(S^c)=0$。又因该函数连续，$\nu(\{x\})=0$ 对每个 $x$ 成立。[^3]

## 互相奇异与支集

按[限制测度（Restricted measure）](Restricted-measure.md)的记号，$m|_E(A)=m(A\cap E)$。令 $\mu=m|_{[0,1/2]}$、$\nu=m|_{[1/2,1]}$，取 $S=(1/2,1]$ 即得 $\mu\perp\nu$。二者的[支集（support）](Support-of-a-measure.md)有共同端点 $1/2$。[^3]

支集也可能完全相同。把 $\mathbb Q\cap[0,1]$ 无重复地列为 $q_1,q_2,\ldots$，令 $\nu=\sum_{n=1}^\infty 2^{-n}\delta_{q_n}$。取 $S=\mathbb Q\cap[0,1]$，可知 $m|_{[0,1]}\perp\nu$。每个包含 $[0,1]$ 中某点的开区间都与 $[0,1]$ 相交于正长度的区间，且包含某个 $q_n$。两个测度在该开区间上都严格为正，故二者的支集都是 $[0,1]$。

## 与绝对连续的关系

设 $\mu$ 为非负测度。若 $\nu\ll\mu$（[绝对连续（absolute continuity）](Absolute-continuity-of-measures.md)）且 $\nu\perp\mu$，则 $\nu=0$。事实上，取 $\mu(S)=0$ 且 $|\nu|(X\setminus S)=0$ 的可测集 $S$，由 $|\nu|\ll\mu$ 得 $|\nu|(S)=0$，所以 $|\nu|(X)=0$。[^1]

**注**：令 $\rho=m|_{[0,1]}+\delta_0$。因 $\rho(\{0\})=1$ 而 $m(\{0\})=0$，$\rho$ 不关于 $m$ 绝对连续。另一方面，对每个 $m$-零集 $S$，都有 $\rho(\mathbb R\setminus S)\ge1$，故 $\rho$ 与 $m$ 也不互相奇异。这两个加项分别是它的[Lebesgue 分解（Lebesgue decomposition）](Lebesgue-decomposition-theorem.md)中的绝对连续部分与奇异部分。

## 相关词条

[测度的绝对连续性（Absolute continuity of measures）](Absolute-continuity-of-measures.md) · [Lebesgue 分解定理（Lebesgue decomposition theorem）](Lebesgue-decomposition-theorem.md) · [Cantor 函数（Cantor function）](Cantor-function.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.1，第 87–88 页，mutually singular、Exercise 2，§3.2，第 89 页，§3.3，第 94 页，Exercise 19。

[^2]: 个人笔记，*Notes on Real Analysis*，§1.4，第 22 页，Exercise 1.43 前关于集中与互相奇异的定义。

[^3]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 106–107 页，Examples 12.6–12.7。

[^4]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.2.1，第 18 页，Remark 1.2.3 后关于 supported on 和 mutually singular 的定义。
