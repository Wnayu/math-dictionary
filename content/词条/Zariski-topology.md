---
title: "Zariski 拓扑（Zariski topology）"
aliases:
  - "Zariski 拓扑"
  - "Zariski topology"
  - "Zariski 闭包"
  - "Zariski closure"
  - "Zariski 稠密"
  - "Zariski dense"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在仿射空间中，可以把一组多项式同时为零的点集指定为闭集。这样得到的拓扑适合描述多项式关系。[^1]

## 定义

设 $F$ 是代数闭域，即每个非常数一元多项式在 $F$ 中有根。对一族多项式 $\mathcal P\subseteq F[x_1,\ldots,x_n]$，记
$$
V(\mathcal P)=\{a\in F^n:p(a)=0\text{ 对每个 }p\in\mathcal P\}.
$$
以所有这样的集合为闭集得到 $F^n$ 上的 Zariski 拓扑。任意交对应合并多项式族，两个闭集的并满足
$$
V(\mathcal P)\cup V(\mathcal Q)=V(\{pq:p\in\mathcal P,\ q\in\mathcal Q\}).
$$
集合 $E$ 的 Zariski 闭包（Zariski closure）是所有在 $E$ 上消失的多项式的公共零点集。若其闭包为 $F^n$，称 $E$ 为 Zariski 稠密的（Zariski dense）。

## 例

在 $\mathbb C$ 上，每个非零一元多项式只有有限个根，每个有限集又是某个多项式的零点集。因此真闭集恰好是有限集。任意无限子集都稠密，且任意两个非空开集相交，故该拓扑不是[Hausdorff 拓扑（Hausdorff topology）](Topological-space.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.6，第 86 页，Example 1.6.20。仿射直线上的例子由一元多项式的零点个数推出。
