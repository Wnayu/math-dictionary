---
title: "测度的原子（Atom of a measure）"
aliases: ["atom", "测度原子", "无原子测度", "Atomless measure"]
tags: [measure-theory]
type: concept
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



原子（atom）是不能分成两个正测度部分的正测度可测集。这里采用 Fremlin 定义 211I 的约定，允许原子具有无限测度。[^3]

## 定义

对非负测度 $\mu$，可测集 $A$ 称为原子，若 $\mu(A)>0$，且对每个可测 $B\subseteq A$，$\mu(B)=0$ 或 $\mu(A\setminus B)=0$。这里 $A\setminus B$ 表示 $A$ 中除去 $B$ 后的部分，见[集合代数（Set algebra）](Set-algebra.md)的差集记号。没有原子的测度称为无原子测度（atomless measure）。[^3]

**注**：当 $0<\mu(A)<\infty$ 时，等价条件是每个可测子集 $B\subseteq A$ 都满足 $\mu(B)\in\{0,\mu(A)\}$。若 $\mu(A)=\infty$，这个条件可能不足。例如给两点集的每个非空子集测度 $+\infty$，全集的每个子集的测度都为 $0$ 或 $+\infty$，但全集可以分成两个正测度的单点集。

## 例：可数集与余可数集上的测度

令 $X$ 不可数，取由可数集和余可数集组成的 $\sigma$-代数，给可数集质量零、余可数集质量一。可数个零质量集合的并仍然可数，两两不交的集合中至多有一个余可数集，故这确实是测度。全空间是原子，但每个单点都可测且质量为零。因此这个测度有原子而没有正点质量。[^2]

## 原子与点质量

若 $\{x\}$ 可测且 $\mu(\{x\})>0$，则 $\{x\}$ 是原子。例如 $\delta_x(\{x\})=1$。对于[Dirac 测度（Dirac measure）](Dirac-measure.md)，即使单点不可测，每个含 $x$ 的可测集仍是原子。

在两点集 $X=\{a,b\}$ 上取[平凡 σ-代数（Trivial sigma-algebra）](Sigma-algebra.md) $\{\varnothing,X\}$ 及 $\mu(X)=1$。全集是原子，但两个单点都不可测，表明可测结构同样重要。

[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)没有原子。设 $E\subseteq\mathbb R^d$ 可测且 $m(E)>0$。取 $n$ 使 $F=E\cap[-n,n]^d$ 满足 $0<m(F)<\infty$。令 $h(t)=m(F\cap\{x_1\le t\})$，由[测度的连续性（Continuity of measures）](Continuity-of-measures.md)及超平面零测知 $h$ 连续。它从 $0$ 增至 $m(F)$，故某个 $t$ 使 $h(t)=m(F)/2$。以这个超平面分割 $E$，两边都有正测度。

## σ-有限测度的正点质量

$\mathbb R^d$ 上的 $\sigma$-有限非负 Borel 测度只有至多可数个正点质量。[^1] 有限测度的点质量可数性证明、离散部分的构造及三部分分解，集中见[离散—连续分解（Discrete and continuous decomposition of measures）](Discrete-continuous-decomposition.md)。 具体地，将空间写成 $\bigcup_n E_n$，其中 $\mu(E_n)<\infty$。每组 $\{x\in E_n:\mu(\{x\})\ge1/k\}$ 至多含 $k\mu(E_n)$ 个点，再对 $n,k\ge1$ 取并即可。

**注**：此处的“原子”是一个可测集。“点质量”是单点可测时 $\mu(\{x\})$ 的数值。在一般可测空间中，前者不能只用后者判断。

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，第 25 页，Exercise 1.50 的补充证明，点质量的可数性。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§1.3，第 25 页，可数集与余可数集构成的 σ-代数上的测度。

[^3]: D. H. Fremlin，*Measure Theory*，第 2 卷，[211I–211J](https://www1.essex.ac.uk/maths/people/fremlin/chap21.pdf#page=4)，atom、atomless。
