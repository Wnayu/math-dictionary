---
title: "平方可积型 Sobolev 空间（L²-based Sobolev space）"
aliases:
  - "平方可积型 Sobolev 空间"
  - "L²-based Sobolev space"
  - "实数阶 Sobolev 空间"
  - "Sobolev space of real order"
  - "Hˢ 空间"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在 $L^2$ 框架内，求导对应于在频率空间乘以一个多项式。将相应权函数的指数推广到实数，就可以定义任意实数阶的 Sobolev 空间。[^1]

## 定义

写 $\langle\xi\rangle=(1+|\xi|^2)^{1/2}$。对 $s\in\mathbb R$，
$$
H^s(\mathbb R^d)=\{u\in\mathcal S':\langle\xi\rangle^s\widehat u\in L^2\},\qquad
\|u\|_{H^s}=\|\langle\xi\rangle^s\widehat u\|_2 .
$$
这里 $\mathcal S'$ 是[缓增分布（Tempered distribution）](Tempered-distribution.md)空间。由[Plancherel 定理（Plancherel theorem）](Plancherel-theorem.md)，$H^0=L^2$，而对非负整数 $k$，$H^k=W^{k,2}$，范数等价。在延拓 $L^2$ 配对的意义下，$H^s$ 的连续对偶与 $H^{-s}$ 对应。

## 点质量需要多低的阶数

由于 $\widehat{\delta_0}=1$，
$$
\|\delta_0\|_{H^s}^2=\int_{\mathbb R^d}(1+|\xi|^2)^s\,d\xi .
$$
在无穷远处径向积分与 $\int_1^\infty r^{2s+d-1}\,dr$ 同敛散。因此 $\delta_0\in H^s$ 当且仅当 $s<-d/2$。在临界值 $s=-d/2$ 时恰好对数发散。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.14，第 284–287 页，关于实数阶 Sobolev 空间的定义和 Exercises 1.14.29–1.14.32。
