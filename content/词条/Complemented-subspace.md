---
title: "有补子空间（Complemented subspace）"
aliases:
  - "有补子空间"
  - "Complemented subspace"
  - "补空间"
  - "Complement"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



要把每个向量连续地分解成两个子空间中的向量，可以考察是否存在有界投影。[^1]

## 定义

设 $M$ 是 Banach 空间 $X$ 的闭线性子空间。若存在另一个闭线性子空间 $N$，使每个 $x\in X$ 都能唯一写成 $m+n$，其中 $m\in M,n\in N$，则称 $M$ 为有补子空间，$N$ 为其补空间（complement），记 $X=M\oplus N$。

这等价于存在有界线性算子 $P:X\to X$，满足 $P^2=P$ 且 $P(X)=M$。

> [!proof]- 证明
> 对给定的分解，令 $M\times N$ 带范数 $\|(m,n)\|=\|m\|+\|n\|$。由于两个子空间均闭，这是 Banach 空间。加法映射 $(m,n)\mapsto m+n$ 为连续线性双射，故由[开映射定理（Open mapping theorem）](Open-mapping-theorem.md)其逆有界。取逆映射的第一分量就得到所需投影。
>
> 反过来，取 $N=\ker P$。它是闭的，且 $x=Px+(x-Px)$。由 $P$ 在其像上等于恒等映射，$M\cap N=\{0\}$，故表示唯一。

## 例

在 Hilbert 空间中，每个闭线性子空间 $M$ 都有补空间 $M^\perp$，对应的 $P$ 是[正交投影（Orthogonal projection）](Inner-product-space.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.7，第 102–103 页，Exercise 1.7.8 及后面的定义。投影的刻画由开映射定理推出。
