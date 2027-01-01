---
title: "同胚（Homeomorphism）"
aliases:
  - "同胚"
  - "Homeomorphism"
  - "拓扑同构"
  - "Topological isomorphism"
  - "Homeomorphic"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若两个空间之间有一个双射，来回两个方向都保持连续性，就可以通过这个双射互相辨认两边的开集。[^1]

## 定义

设 $X,Y$ 是[拓扑空间（Topological space）](Topological-space.md)。若 $f:X\to Y$ 是双射，且 $f$ 与 $f^{-1}$ 都连续，则称 $f$ 为同胚，也称拓扑同构（topological isomorphism）。此时称 $X$ 与 $Y$ 同胚（homeomorphic）。

等价地，$f$ 是连续双射且把开集映为开集。理由是 $f(U)=(f^{-1})^{-1}(U)$。

## 连续双射的逆映射

给同一个实数集分别赋予[右半开拓扑（Right half-open topology）](Order-topology.md)与通常拓扑。从前者到后者的恒等映射为连续双射，因为每个通常开区间都能写成右半开区间的并。其逆映射不连续，理由是 $[0,1)$ 在通常拓扑中不开。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.6，第 88 页，同胚及拓扑同构的定义。下例直接检验逆映射的连续性。
