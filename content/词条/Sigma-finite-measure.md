---
title: "σ-有限测度（Sigma-finite measure）"
aliases:
  - "σ-有限测度"
  - "Sigma-finite measure"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



若 $X$ 能被可数个测度有限的可测集覆盖，则称测度 $\mu$ 是 $\sigma$-有限的（$\sigma$-finite）。总测度本身可以是无穷。[^3]

## 定义

在[可测空间（Measurable space）](Measurable-space.md) $(X,\mathcal A)$ 上，$\mu$ 是 $\sigma$-有限测度当且仅当存在 $E_n\in\mathcal A$ 满足
$$
X=\bigcup_{n=1}^{\infty}E_n,\qquad \mu(E_n)<\infty.
$$
可将 $E_n$ 替换成 $\bigcup_{j\le n}E_j$，从而要求 $E_n\uparrow X$，即集合列递增且并为 $X$，见[集合列的上下极限（Limits of sets）](Set-limits.md)；也可[不交化（disjointification）](Set-algebra.md)得到每项测度有限的可测分割，即把覆盖替换为两两不交且并为全空间的可测部分。[^1][^2]

## 例：密度为 1/x 的测度

在 $(0,1]$ 的 Borel $\sigma$-代数上定义 $\mu(A)=\int_A x^{-1}\,dx$。对 $0<\varepsilon\le1$，$\mu((0,\varepsilon])=\infty$。但对 $k=0,1,\ldots$ 有 $\mu((2^{-k-1},2^{-k}])=\int_{2^{-k-1}}^{2^{-k}}dx/x=\log 2$，而这些区间两两不交，并为 $(0,1]$。

## 例

有限测度都是 $\sigma$-有限的。$\mathbb R^d$ 上 Lebesgue 测度虽无限，却被 $[-n,n]^d$ 穷尽。$\mathbb N$ 的幂集上的计数测度也是 $\sigma$-有限的。

**注**：[计数测度（Counting measure）](Counting-measure.md) $\sigma$-有限当且仅当存在有限可测集的可数覆盖。在离散可测空间 $(X,2^X)$ 上（$2^X$ 是[幂集（power set）](Set-algebra.md)），这等价于 $X$ 至多可数；一般可测空间还须检查有限可测覆盖。例如在 $\mathbb N$ 的平凡 $\sigma$-代数上，唯一测度有限的可测集为空集。可数性本身在此例中不足以推出计数测度 $\sigma$-有限。[^2]

## 与其他测度的关系及应用

[Carathéodory 扩张定理（Carathéodory extension theorem）](Caratheodory-extension-theorem.md)的唯一性部分要求前测度在原代数上有可数的有限测度覆盖。[Tonelli 定理（Tonelli theorem）](Tonelli-theorem.md)的常用形式对两个因子测度作 $\sigma$-有限假设。[Radon–Nikodym 定理（Radon–Nikodym theorem）](Radon-Nikodym-theorem.md)在不同版本中对所涉及的测度有不同要求。

$\mathbb R$ 上的计数测度不是 $\sigma$-有限，因为有限测度集必须有限，可数个有限集不可能覆盖 $\mathbb R$。

每个 σ-有限测度都是[半有限测度（Semifinite measure）](Semifinite-measure.md)，反向一般不成立。[Lévy 测度（Lévy measure）](Levy-measure.md)可以有限也可以无限，但总是 $\sigma$-有限。事实上 $\int(1\wedge |z|^2)\,\nu(dz)<\infty$，故对每个 $n\ge1$，$\nu(\{|z|\ge1/n\})<\infty$，而这些集合覆盖 $\mathbb R^d\setminus\{0\}$。

## 相关词条

[有限测度（Finite measure）](Finite-measure.md) · [计数测度（Counting measure）](Counting-measure.md) · [测度唯一性（Uniqueness of measures）](Uniqueness-of-measures.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 19 页，Definition 3.7 及其后关于递增集合列的说明。

[^2]: 个人笔记，*Notes on Real Analysis*，第 7 页，Definition 1.16、Example 1.18。关于可数集上计数测度的结论按离散 σ-代数理解。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§1.3，第 25 页，σ-finite measure。第 27 页，Exercise 13。
