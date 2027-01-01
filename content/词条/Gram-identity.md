---
title: "Gram 恒等式（Gram identity）"
aliases:
  - "Gram 恒等式"
  - "Gram identity"
  - "外幂"
  - "Exterior power"
  - "外积"
  - "Exterior product"
  - "Cauchy–Binet 公式"
  - "Cauchy–Binet formula"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



由一组向量张成的平行多面体的体积平方等于其 Gram 行列式。这个恒等式把几何体积与[投影行列式点过程（Projection determinantal point process）](Projection-process.md)中的概率联系起来。[^1]

## 恒等式

设 $v_1,\ldots,v_k\in\mathbb R^N$，$1\le k\le N$。外积 $v_1\wedge\cdots\wedge v_k$ 是这些向量的交替多线性积，属于第 $k$ 外幂。给递增下标的标准基外积规定正交归一的内积，则
$$
\|v_1\wedge\cdots\wedge v_k\|^2=
\det(\langle v_i,v_j\rangle)_{i,j=1}^k.
$$

> [!proof]- 证明
> 记 $M$ 为以 $v_j$ 为列的矩阵。在标准外积基中，坐标是各个 $k$ 行子式 $\det M_{I,:}$。于是左端是这些坐标的平方和。由 Cauchy–Binet 公式
> $$
> \det(AB)=\sum_{|I|=k}\det A_{:,I}\det B_{I,:}
> $$
> 对 $A=M^{\mathsf T},B=M$ 应用，得到 $\det(M^{\mathsf T}M)$，即右端的[Gram 矩阵（Gram matrix）](Gram-matrix.md)行列式。

## 二维例子

取 $v_1=(1,1)$、$v_2=(2,0)$，则 Gram 行列式为 $2\cdot4-2^2=4$，面积为 $2$。若两向量平行，则交替性使外积为零，Gram 矩阵也奇异。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.6，第 607–610 页，Lemma 4.6.1、Corollary 4.6.2 和 Lemma 4.6.3。
