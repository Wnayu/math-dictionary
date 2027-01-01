---
title: "集合列的上下极限（Limits of sets）"
aliases: ["limsup of sets", "liminf of sets", "集合上极限", "集合下极限"]
tags: [measure-theory]
type: concept
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



集合列的上极限记录“无穷多次出现”的点，下极限记录“从某次起一直出现”的点。它们把逐点收敛、尾事件和测度估计联系起来。[^1]

## 定义

对集合列 $(E_n)$，$E_n\uparrow E$ 表示 $E_n\subseteq E_{n+1}$ 且 $E=\bigcup_nE_n$；$E_n\downarrow E$ 表示 $E_{n+1}\subseteq E_n$ 且 $E=\bigcap_nE_n$。这两种集合列的测度极限见[测度的连续性（Continuity of measures）](Continuity-of-measures.md)。

对任意集合列 $(E_n)$，其上极限（limit superior）和下极限（limit inferior）分别为[^1]
$$
\limsup_nE_n=\bigcap_{N\ge1}\bigcup_{n\ge N}E_n,
\qquad
\liminf_nE_n=\bigcup_{N\ge1}\bigcap_{n\ge N}E_n.
$$
恒有 $\liminf E_n\subseteq\limsup E_n$。若每个 $E_n$ 可测，两者均可测，因为 [σ-代数（Sigma-algebra）](Sigma-algebra.md)对可数并交封闭。两者相等时记作 $\lim E_n$。

## 反例：上极限的测度与测度的上极限

在 $\mathbb N$ 上取[计数测度（Counting measure）](Counting-measure.md)，$E_n=\{n\}$。每一点只出现一次，故 $\limsup E_n=\varnothing$，但 $\limsup_n\mu(E_n)=1$。要由尾并的测度推得 $\mu(\limsup E_n)\ge\limsup_n\mu(E_n)$，可以要求某个尾并具有有限测度，以便使用从上连续性。[^2]

## 尾事件

在概率空间中，令 $X_n=\mathbf1_{E_n}$。按 Durrett 的定义取随机变量列 $(X_n)$ 的尾 $\sigma$-代数（tail $\sigma$-field），得到[^3]
$$
\mathcal T=\bigcap_{N\ge1}\sigma(E_n:n\ge N).
$$
这里 $\sigma(E_n:n\ge N)$ 是从第 $N$ 项起的事件[生成的 $\sigma$-代数（generated sigma-algebra）](Generated-sigma-algebra.md)。$\mathcal T$ 的成员称为尾事件（tail event）。$\limsup E_n$ 与 $\liminf E_n$ 都属于 $\mathcal T$，因为删去任意有限项不会改变定义中的两个极限集合。 独立性假设下的结论见[零一律（Zero-one laws）](Zero-one-laws.md)。

## 指示函数与测度不等式

以 $1_E$ 表示集合 $E$ 的[指示函数（indicator function）](Measurable-function.md)，逐点有 $1_{\liminf E_n}=\liminf1_{E_n}$，$1_{\limsup E_n}=\limsup1_{E_n}$。因此集合列有极限等价于指示函数列逐点收敛。由 [Fatou 引理（Fatou’s lemma）](Fatou-lemma.md)，
$$
\mu(\liminf E_n)\le\liminf\mu(E_n).
$$
若对某个 $m$，$U=\bigcup_{n\ge m}E_n$ 满足 $\mu(U)<\infty$，则对 $n\ge m$ 取相对于 $U$ 的补集。由 $\liminf_n(U\setminus E_n)=U\setminus\limsup_n E_n$ 得
$$
\mu(U)-\mu(\limsup_n E_n)
\le\liminf_n[\mu(U)-\mu(E_n)]
=\mu(U)-\limsup_n\mu(E_n).
$$
消去有限量 $\mu(U)$，得到 $\mu(\limsup_n E_n)\ge\limsup_n\mu(E_n)$。Folland 习题 8 取 $m=1$。[^2]

**注**：第二式的有限性条件不能一般删去；计数测度下递减集合列的完整反例见[测度的连续性（Continuity of measures）](Continuity-of-measures.md)。

例如交替取 $E_{2n}=[0,1]$、$E_{2n-1}=[1,2]$，下极限是 $\{1\}$，上极限是 $[0,2]$。更强的“总测度可求和”结论见 [Borel–Cantelli 引理（Borel–Cantelli lemma）](Borel-Cantelli-lemma.md)。

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 16 页，Exercise 2.9(1)–(3)，集合列的上下极限及其指示函数。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§1.3，第 26–27 页，Theorem 1.8(c)–(d)、Exercise 8。

[^3]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§2.5，第 81 页，tail σ-field。第 229 页使用了 tail event 一词。
