---
title: "非标准 Hilbert 空间的结构定理（Non-standard structure theorem for Hilbert spaces）"
aliases:
  - "非标准 Hilbert 空间的结构定理"
  - "Non-standard structure theorem for Hilbert spaces"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在非标准 Hilbert 空间中，把距离为无穷小的向量视为同一点后，可以用普通 Hilbert 空间的正交投影理解原书的结构分解。[^1]

## 分解的含义

设 $\vphantom{H}^\ast H$ 为可数饱和的非标准 Hilbert 空间，$S$ 为范数有标准上界的向量族，$x$ 为有限范数的向量。可以写 $x=y+z$，使得

- 对每个标准 $\varepsilon>0$，存在 $S$ 中向量的标准有限线性组合 $v$，满足 $\|y-v\|<\varepsilon$。
- 对每个 $s\in S$，$\langle z,s\rangle$ 是无穷小，即其模小于每个标准正实数。

这里 $S$ 可以是外部集合，有限线性组合的项数允许随 $\varepsilon$ 改变。

## 正交投影的解释

把有限范数向量按距离为无穷小取商，以内积的标准部作为内积。可数饱和性保证这一空间完备。将 $x$ 的类正交投影到 $S$ 的像的闭线性包，取投影类的任意代表元 $y$，便满足第一条。余项 $z=x-y$ 在商空间中的正交性就是第二条。参见[闭凸集上的距离极小点（Distance minimiser in a closed convex set）](Hilbert-minimiser.md)和[可数饱和性（Countable saturation）](Countable-saturation.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.10，第 632–633 页，Theorem 4.10.1 的有限范数向量表述。逼近的对象取分解中的结构部分。
