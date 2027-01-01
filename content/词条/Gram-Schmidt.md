---
title: "Gram–Schmidt 正交化（Gram–Schmidt orthogonalization）"
aliases:
  - "Gram–Schmidt 正交化"
  - "Gram–Schmidt orthogonalization"
  - "Gram–Schmidt 定理"
  - "Gram–Schmidt theorem"
  - "正交规范系"
  - "Orthonormal system"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



给定线性无关的向量列，逐个减去在已有方向上的分量，就能在保留每一步所张成子空间的同时得到两两正交的单位向量。[^1]

## 正交化

在[内积空间（Inner product space）](Inner-product-space.md)中，若 $\langle e_i,e_j\rangle$ 在 $i=j$ 时等于 $1$，在 $i\ne j$ 时等于 $0$，则称 $(e_i)$ 为正交规范系（orthonormal system）。

设 $v_1,\ldots,v_n$ 线性无关。对 $k=1,\ldots,n$ 递推地令
$$
w_k=v_k-\sum_{j<k}\langle v_k,e_j\rangle e_j,
\qquad e_k=\frac{w_k}{\|w_k\|}.
$$
空和取 $0$。对每个 $k$，前 $k$ 个 $e_j$ 与前 $k$ 个 $v_j$ 张成相同的线性空间。

> [!proof]- 证明
> 假设前 $k-1$ 步成立。对 $i<k$ 取内积，求和只留下 $j=i$ 一项，故 $\langle w_k,e_i\rangle=0$。倘若 $w_k=0$，则 $v_k$ 在前 $k-1$ 个 $v_j$ 的线性张成中，矛盾。归一化后 $e_k$ 为单位向量。由 $w_k$ 的定义，将 $v_k$ 换成 $e_k$ 不改变这 $k$ 个向量张成的空间。

## 例

在 $\mathbb R^2$ 中按顺序取 $(1,1),(1,0)$，则 $e_1=(1,1)/\sqrt2$，$w_2=(1/2,-1/2)$，从而 $e_2=(1,-1)/\sqrt2$。这两个向量构成一组[标准正交基（Orthonormal basis）](Orthonormal-basis.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.4，第 50–51 页，Exercises 1.4.3–1.4.5。计算为本条补充。
