---
title: "Sobolev 乘积定理（Sobolev product theorem）"
aliases:
  - "Sobolev 乘积定理"
  - "Sobolev product theorem"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



两个 Sobolev 函数的乘积可以保留相同阶数的弱导数，而可积指数要相应改变。[^1]

## 一个整数阶结论

设 $k\ge1$ 为整数，$1<p,q<d/k$，$1<r<\infty$，并且
$$
\frac1r=\frac1p+\frac1q-\frac{k}{d}.
$$
若 $f\in W^{k,p}(\mathbb R^d)$，$g\in W^{k,q}(\mathbb R^d)$，则 $fg\in W^{k,r}$，且
$$
\|fg\|_{W^{k,r}}\le C\|f\|_{W^{k,p}}\|g\|_{W^{k,q}}.
$$

## 例

取 $d=3,k=1,p=q=2$，得到 $r=3/2$。由[Sobolev 嵌入定理（Sobolev embedding theorem）](Sobolev-embedding.md)，两函数都在 $L^6$ 中。于是
$$
\|\nabla(fg)\|_{3/2}\le
\|f\|_6\|\nabla g\|_2+\|g\|_6\|\nabla f\|_2 .
$$
同理 $\|fg\|_{3/2}\le\|f\|_6\|g\|_2$。对试验函数先用乘积法则和[Hölder 不等式（Hölder inequality）](Holder-inequality.md)，再在[Sobolev 空间（Sobolev space）](Sobolev-space.md)中以试验函数逼近，即可把导数等式推广到弱导数。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.14，第 284 页，Exercise 1.14.27 的参数范围。
