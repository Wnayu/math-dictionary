---
title: "Hilbert 空间的张量积（Hilbert space tensor product）"
aliases:
  - "Hilbert 空间的张量积"
  - "Hilbert space tensor product"
  - "张量积"
  - "Tensor product"
  - "纯张量"
  - "Pure tensor"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



要把分别依赖 $x$ 与 $y$ 的平方可积函数相乘，并把所得二元函数放进同一个 Hilbert 空间，可以使用张量积。[^1]

## 定义

设 $H,K$ 为同一标量域上的[Hilbert 空间（Hilbert space）](Inner-product-space.md)。它们的张量积由 Hilbert 空间 $H\otimes K$ 和双线性映射 $(u,v)\mapsto u\otimes v$ 给出。形如 $u\otimes v$ 的向量称纯张量（pure tensor）。纯张量的有限线性组合在该空间中稠密，而且
$$
\langle u\otimes v,u'\otimes v'\rangle
=\langle u,u'\rangle_H\langle v,v'\rangle_K.
$$
特别地，$\|u\otimes v\|=\|u\|\|v\|$。两组满足这些条件的构造之间有唯一保持所有纯张量的满射线性等距映射。

## 平方可积函数的张量积

设 $(X,\mu)$ 与 $(Y,\nu)$ 为 $\sigma$-有限测度空间。在 $L^2(\mu\times\nu)$ 中取 $(f\otimes g)(x,y)=f(x)g(y)$。由[Tonelli 定理（Tonelli theorem）](Tonelli-theorem.md)，
$$
\|f\otimes g\|_2^2
=\int_X |f|^2\,d\mu\int_Y |g|^2\,d\nu.
$$
若 $(e_j)$ 与 $(u_k)$ 分别是两个因子的[标准正交基（Orthonormal basis）](Orthonormal-basis.md)，则 $(e_j\otimes u_k)_{j,k}$ 构成张量积的标准正交基。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.4，第 60 页，Exercises 1.4.24–1.4.25。以下只讨论两因子均为 σ-有限的情形，原习题没有写出这一限制。
