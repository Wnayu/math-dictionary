---
title: "标准正交基（Orthonormal basis）"
aliases:
  - "标准正交基"
  - "Orthonormal basis"
  - "正交规范基"
  - "Bessel 不等式"
  - "Bessel inequality"
  - "Parseval 恒等式"
  - "Parseval identity"
  - "Hamel 基"
  - "Hamel basis"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在无限维 Hilbert 空间中，向量可以是有限线性组合的范数极限。标准正交基给出这些近似的系数。[^1]

## 定义

设 $(e_\alpha)_{\alpha\in A}$ 是[Hilbert 空间（Hilbert space）](Inner-product-space.md) $H$ 中的[正交规范系（Orthonormal system）](Gram-Schmidt.md)。若其有限线性组合在 $H$ 中稠密，就称它为标准正交基。Hamel 基（Hamel basis）则要求每个向量本身都有唯一的有限线性表示。

## Bessel 不等式与 Parseval 恒等式

给定 $x\in H$。对每个有限集 $F\subseteq A$ 令 $P_Fx=\sum_{\alpha\in F}\langle x,e_\alpha\rangle e_\alpha$。由正交性，
$$
\|x-P_Fx\|^2=\|x\|^2-\sum_{\alpha\in F}|\langle x,e_\alpha\rangle|^2.
$$
因而有 Bessel 不等式（Bessel inequality）
$$
\sum_{\alpha\in A}|\langle x,e_\alpha\rangle|^2\le\|x\|^2,
$$
其中左端取所有有限部分和的上确界。对所有 $x$ 都有等号，即 Parseval 恒等式（Parseval identity）成立，当且仅当该系是标准正交基。此时 $P_Fx$ 随 $F$ 按包含关系增大而在范数中趋于 $x$。

> [!proof]- 等价性的证明
> $x-P_Fx$ 与 $F$ 对应的每个基向量正交，故 $P_Fx$ 是这组向量张成的子空间中距离 $x$ 最近的点。若有限线性组合稠密，则误差的下确界为零，代入上式得 Parseval 恒等式。反过来，等号给出任意精度的有限线性逼近，故线性张成稠密。

## 例

在 $\ell^2(\mathbb N)$ 中，单位坐标向量构成标准正交基。向量 $(2^{-n})_{n\ge1}$ 每个坐标都非零，只能由该基的无穷展开表示，所以这个基不是 Hamel 基。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.4，第 57–59 页，Exercises 1.4.18–1.4.19、Proposition 1.4.18 和 Corollary 1.4.19。
