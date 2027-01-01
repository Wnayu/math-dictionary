---
title: "Mazur 技巧（Mazur’s swindle）"
aliases:
  - "Mazur 技巧"
  - "Mazur’s swindle"
  - "球面的不可约性"
  - "Irreducibility of the sphere"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



通过对同一条无限延伸的连通和作两种分组，可以证明球面没有非平凡的连通和分解。[^1]

## 定理

设 $M,N$ 为同维连通、定向、紧致无边界的拓扑流形。如果 $M\mathbin{\#}N\cong S^d$，那么 $M\cong S^d$ 且 $N\cong S^d$。这里的 $\cong$ 表示同胚，运算见[连通和（Connected sum）](Connected-sum.md)。

> [!proof]- 证明思路
> 对 $d\ge2$，沿一条向无穷延伸的链，依次取 $M,N,M,N,\ldots$。第一块删去一个球的内部，中间各块删去两个互不相交的球的内部，将相邻边界逐一粘合。
>
> 按 $(M\mathbin{\#}N),(M\mathbin{\#}N),\ldots$ 分组，第一块是闭球，此后的各块是两端带球面边界的圆柱，得到与 $\mathbb R^d$ 同胚的空间。
>
> 若留下开头的 $M$，其后按 $(N\mathbin{\#}M),(N\mathbin{\#}M),\ldots$ 分组，则得到去掉一点的 $M$。因此 $M$ 去掉一点同胚于 $\mathbb R^d$，取[一点紧化（One-point compactification）](Compactification.md)即得 $M\cong S^d$。交换两者可得 $N$ 的结论。

## 分组的依据

这里使用沿链局部有限的粘合，紧区域只遇到有限多块，重分组没有改变粘合空间。不能将这种操作当作一般无穷和的代数消去律。$d=1$ 时可直接用紧连通无边界一维流形的分类。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.13，第 505–508 页，Theorem 3.13.1 的无穷连通和证明。
