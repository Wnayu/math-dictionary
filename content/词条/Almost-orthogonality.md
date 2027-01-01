---
title: "几乎正交性（Almost orthogonality）"
aliases:
  - "几乎正交性"
  - "Almost orthogonality"
  - "几乎正交"
  - "近似正交"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若两个单位向量的内积很小，第三个单位向量不可能与二者都高度相关。原书在讨论不同积性函数与素数权重的相关性时使用了这类估计。[^1]

## 两个方向的估计

在复 Hilbert 空间中，设 $\|u\|=\|v\|=1$，$|\langle u,v\rangle|\le\eta$。则
$$
|\langle x,u\rangle|^2+|\langle x,v\rangle|^2
\le(1+\eta)\|x\|^2 .
$$

> [!proof]- 证明
> 对任意复数 $a,b$，
> $$
> \|au+bv\|^2\le |a|^2+|b|^2+2\eta|a||b|
> \le(1+\eta)(|a|^2+|b|^2).
> $$
> 在 $|a|^2+|b|^2=1$ 上取 $|\langle x,au+bv\rangle|$ 的上确界，并使用 Cauchy–Schwarz 不等式。

## 数论中的解释

可以把有限区间上的函数看成向量，按非负权重定义内积。若权重允许为零，就只在正权重的支集上考虑这些向量。想把估计用于两个[Dirichlet 特征（Dirichlet character）](Dirichlet-character.md)时，必须先证明它们在所采用的权重下确实几乎正交。普通计数测度下的正交性不能自动移到素数权重上。相关矩阵见[Gram 矩阵（Gram matrix）](Gram-matrix.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.12，第 496–499 页，Dueling conspiracies 小节及 Remark 3.12.3。以下写出其中两向量论证的一般形式。
