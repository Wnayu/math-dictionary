---
title: "Carathéodory 扩张定理（Carathéodory extension theorem）"
aliases:
  - "Carathéodory 扩张定理"
  - "Carathéodory extension theorem"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



Carathéodory 扩张定理（Carathéodory extension theorem）把代数上的前测度延拓为所生成的 $\sigma$-代数上的测度。这里沿用 Bass 第 4.5 节的名称。[^1] Folland 将外测度的构造及其对前测度的延拓分别列为命题 1.13 与定理 1.14。[^2]

## 定理

设 $\mathcal A_0$ 是 $X$ 上的[集合代数（Set algebra）](Set-algebra.md)，$\mu_0$ 是其上的前测度。定义
$$
\mu^*(E)=\inf\left\{\sum_n\mu_0(A_n):E\subseteq\bigcup_nA_n,\ A_n\in\mathcal A_0\right\}.
$$
则 $\mu^*$ 是外测度，$\mu^*|_{\mathcal A_0}=\mu_0$，并且 $\mathcal A_0$ 中的集合均为 Carathéodory 可测。因此 $\mu^*|_{\sigma(\mathcal A_0)}$ 是 $\mu_0$ 的测度扩张。

这里 $\sigma(\mathcal A_0)$ 表示[生成 σ-代数（Generated sigma-algebra）](Generated-sigma-algebra.md)，竖线 $\mu^*|_{\mathcal A_0}$ 表示只在该集合族上取值的定义域限制，参见[限制测度（Restricted measure）](Restricted-measure.md)中两种限制的区别。

若前测度 $\mu_0$ 是 [σ-有限（Sigma-finite）](Premeasure.md)的，则这个扩张在 $\sigma(\mathcal A_0)$ 上唯一。[^1]

更一般地，令 $\mu=\mu^*|_{\sigma(\mathcal A_0)}$。若 $\nu$ 是同一 $\sigma$-代数上任意一个延拓，则 $\nu(E)\le\mu(E)$，并且当 $\mu(E)<\infty$ 时等号成立。[^2]

> [!proof]- 证明
> 覆盖构造保证 $\mu^*$ 为外测度。对 $A\in\mathcal A_0$，用 $A$ 自身覆盖可得 $\mu^*(A)\le\mu_0(A)$。任意覆盖 $A\subseteq\bigcup_n A_n$ 可在 $A$ 内不交化为 $B_n=A\cap(A_n\setminus\bigcup_{j<n}A_j)$。由前测度性，$\mu_0(A)=\sum_n\mu_0(B_n)\le\sum_n\mu_0(A_n)$，故反向不等式成立。
> 对 $A\in\mathcal A_0$ 和任意 $E\subseteq X$，把每个覆盖块 $C_n$ 分成 $C_n\cap A$ 与 $C_n\setminus A$，有限可加性给出
> $$
> \sum_n\mu_0(C_n)\ge\mu^*(E\cap A)+\mu^*(E\setminus A).
> $$
> 对所有覆盖取下确界，即证 $A$ 可测。于是 [Carathéodory 可测性定理（Carathéodory measurability theorem）](Caratheodory-measurability.md)给出存在性。
> 对任意 $E\in\sigma(\mathcal A_0)$，由 $\nu$ 的次可加性，对每个覆盖有 $\nu(E)\le\sum_n\mu_0(A_n)$。取下确界得 $\nu(E)\le\mu(E)$。若 $\mu(E)<\infty$，可取这样的覆盖使级数有限。置 $B=\bigcup_n A_n$，将 $A_n$ 不交化后仍为代数成员，所以 $\nu(B)=\mu(B)<\infty$。由 $\nu(B\setminus E)\le\mu(B\setminus E)$，相减得 $\nu(E)\ge\mu(E)$。
>
> 若前测度 $\sigma$-有限，将覆盖全集的有限测度代数成员取前 $n$ 项之并，得到 $E_n\uparrow X$。两延拓在每个 $E\cap E_n$ 上由刚证的结论相等，令 $n\to\infty$ 即得唯一性。也可将两延拓分别限制到 $E_n$，再应用有限情形的[测度唯一性（Uniqueness of measures）](Uniqueness-of-measures.md)。

**注**：存在性不要求 $\sigma$-有限；唯一性结论则不能无条件删除这一假设。定理断言的是在 $\sigma(\mathcal A_0)$ 上的唯一性，不是任意更大 $\sigma$-代数上的唯一性。通过外测度得到的完备定义域可能更大，还应与[完备化（completion）](Complete-measure.md)区别处理。

例如长度定义在半开区间代数上是 $\sigma$-有限的，因而唯一决定 Borel 集上的长度测度；再作完备化得到 Lebesgue 测度。

## 非 σ-有限前测度的两个不同延拓

取 $X=\mathbb Q$。在实轴上取所有半开区间 $(a,b]$ 及相应的无界区间，有限端点限于有理数。令 $\mathcal A_0$ 为这些区间与 $X$ 的交的有限并所成的代数。其非空成员都含无穷多个点，因而[计数测度（Counting measure）](Counting-measure.md)与它的两倍在 $\mathcal A_0$ 上取值相同。这个前测度的有限测度集合只有空集，故它不具 $\sigma$-有限性。对每个 $q\in X$，$\{q\}=\bigcap_{n\ge1}((q-1/n,q]\cap X)$，所以 $\sigma(\mathcal A_0)=2^X$。两个延拓给单点集的值分别为 $1$、$2$。这是 Folland 习题 23 的一种构造。[^2]

## 相关词条

[前测度（Premeasure）](Premeasure.md) · [外测度（Outer measure）](Outer-measure.md) · [测度唯一性（Uniqueness of measures）](Uniqueness-of-measures.md) · [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§4.5，Carathéodory extension theorem，第 36–38 页，Theorem 4.17。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§1.4，第 31–32 页，式 (1.12)、Proposition 1.13、Theorem 1.14 及 Exercise 23。
