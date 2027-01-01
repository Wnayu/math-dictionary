---
title: "Hilbert 空间的直和（Direct sum of Hilbert spaces）"
aliases:
  - "Hilbert 空间的直和"
  - "Direct sum of Hilbert spaces"
  - "正交直和"
  - "Orthogonal direct sum"
  - "预 Hilbert 空间"
  - "Pre-Hilbert space"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



实或复内积空间也称预 Hilbert 空间，它的完备化是 Hilbert 空间。取两个 Hilbert 空间的直和，可以使两个分量在更大的空间中相互正交。[^1]

## 定义

设 $H,K$ 是同一标量域上的 Hilbert 空间。在 $H\times K$ 上定义
$$
\langle(x,u),(y,v)\rangle
=\langle x,y\rangle_H+\langle u,v\rangle_K .
$$
所得[内积空间（Inner product space）](Inner-product-space.md)记为 $H\oplus K$。内积的第一项配对两个 $H$ 分量，第二项配对两个 $K$ 分量。合订稿习题显示的配对次序在 $H,K$ 不同时会出现类型不符。

> [!proof]- 完备性
> 由 $\|(x,u)\|^2=\|x\|^2+\|u\|^2$，直和中的 Cauchy 列在每个分量中都是 Cauchy 列。两分量各有极限。再用同一恒等式，得到原序列收敛到两个极限组成的向量。

## 例

若 $M$ 是 $H$ 的闭子空间，则 $M\oplus M^\perp\to H$，$(x,y)\mapsto x+y$ 是等距同构。等距性由[勾股定理（Pythagorean theorem）](Pythagorean-theorem.md)，满射性由正交投影给出。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.4，第 53 页，Exercise 1.4.9。内积按两个分量分别配对。
