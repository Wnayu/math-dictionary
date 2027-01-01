---
title: "道路连通（Path-connectedness）"
aliases:
  - "道路连通"
  - "Path-connectedness"
  - "道路连通分支"
  - "Path-connected component"
  - "道路"
  - "Path"
  - "零伦"
  - "Null-homotopic"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



把两个点上的函数值延拓到连接这两点的区间，恰好需要在目标空间里找到连接两个函数值的道路。[^1]

## 定义

[拓扑空间（Topological space）](Topological-space.md) $Y$ 中从 $a$ 到 $b$ 的道路是连续映射 $\gamma:[0,1]\to Y$，满足 $\gamma(0)=a,\gamma(1)=b$。任意两点之间都有道路时，称 $Y$ 道路连通。

能用道路相连是一个等价关系。常值道路给出自反性，反转参数给出对称性，把两条道路分别放到前、后半个区间得到传递性。等价类称为道路连通分支。

## 延拓

映射 $\{0,1\}\to Y$ 能连续延拓到 $\mathbb R$，当且仅当两个像点在同一道路连通分支内。必要性由限制到 $[0,1]$ 得到，充分性只需将道路在区间两端作常值延拓。

## 闭曲线

对 $f:S^1\to Y$，若存在连续 $H:S^1\times[0,1]\to Y$ 使 $H(z,0)=f(z)$ 且 $H(z,1)$ 为常值，称 $f$ 零伦。等价地，$f$ 可连续延拓到闭圆盘。一个方向由沿半径向中心收缩得到，反向把 $S^1\times\{1\}$ 压成一点即可。与实值的[Tietze 延拓定理（Tietze extension theorem）](Tietze-extension-theorem.md)相比，这里目标空间的拓扑会影响可延拓性。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.10，第 153–154 页，Tietze 延拓定理之后有关目标空间的讨论。
