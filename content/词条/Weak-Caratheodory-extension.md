---
title: "弱 Carathéodory 扩张定理（Weak Carathéodory extension theorem）"
aliases:
  - "弱 Carathéodory 扩张定理"
  - "Weak Carathéodory extension theorem"
type: theorem
tags: [measure-theory]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在 $\sigma$ 有限情形，可以先用对称差构造伪度量，再从集合代数上的值恢复测度。这是 Terence Tao 给出的[Carathéodory 扩张定理（Carathéodory extension theorem）](Caratheodory-extension-theorem.md)的另一种证明。[^1]

## 定理

设 $\mathcal A$ 是 $X$ 上的[集合代数（Algebra of sets）](Set-algebra.md)，$\mu$ 是其上的[前测度（Premeasure）](Premeasure.md)，且 $X$ 可由可数个 $\mathcal A$ 中的有限测度集覆盖。则存在唯一的测度 $\nu$ 定义于 $\sigma(\mathcal A)$，使 $\nu|_{\mathcal A}=\mu$。

## 有限情形的逼近

设 $\mu(X)<\infty$，以 $\mathcal A$ 中可数覆盖的代价之下确界构造外测度 $\mu^*$。在所有子集上定义[伪度量（Pseudometric）](Pseudometric.md)
$$
d(E,F)=\mu^*(E\triangle F).
$$
补运算是等距的，有限并的误差不超过各项误差之和。

> [!proof]- 证明思路
> $\mu^*$ 在 $\mathcal A$ 上与 $\mu$ 一致。任意可数个代数中集合的并先不交化，再取前 $N$ 项。由于各项测度之和不超过 $\mu(X)$，尾部外测度趋于零。
>
> 对可被代数逼近的 $E_j$，取 $A_j\in\mathcal A$ 使 $d(E_j,A_j)<\varepsilon 2^{-j}$，$j\ge1$。两列并集的距离不超过 $\varepsilon$，再用前一步处理 $\bigcup_j A_j$。因此代数的闭包对可数并及补封闭，包含 $\sigma(\mathcal A)$。
>
> 外测度在这个伪度量下满足 $|\mu^*(E)-\mu^*(F)|\le d(E,F)$，故代数上的有限可加恒等式延拓到闭包。由外测度的可数次可加性与有限部分和的下界得到可数可加性。任何延拓都被 $\mu^*$ 控制，也都连续，因而由代数上的值唯一确定。

## σ 有限情形

把有限测度的覆盖不交化，在每一片上应用有限情形，再把各片上的测度相加。各片的唯一性给出总延拓的唯一性。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.1，第 314–317 页，Theorem 2.1.1 的存在性与唯一性证明。
