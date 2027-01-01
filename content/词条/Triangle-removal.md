---
title: "三角形移除引理（Triangle removal lemma）"
aliases:
  - "三角形移除引理"
  - "Triangle removal lemma"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若一列有限简单图的三角形数相对于顶点数的三次方可忽略，那么删除相对于顶点数平方可忽略的边就能使图不含三角形。[^1]

## 定理

对每个 $\varepsilon>0$，存在 $\delta>0$，使任一 $n$ 个顶点的简单图若有少于 $\delta n^3$ 个三角形，则删去至多 $\varepsilon n^2$ 条边就可以消除所有三角形。

## 逆否形式

如果至少要删除超过 $\varepsilon n^2$ 条边才能使图不含三角形，则图中至少有 $\delta n^3$ 个三角形。特别地，若已知有大量两两边不交的三角形，每个都需要删去一条独立的边，便可得到所需删除边数的下界。

## 应用中的三个尺度

[角点定理（Corners theorem）](Corners-theorem.md)的证明构造出顶点数为 $O(n)$、指定三角形数为 $|A|$ 的图。在无角点假设下，总三角形数至多 $n^2$，与 $n^3$ 相比趋于零。但指定三角形两两边不交，当 $|A|\ge\delta_0n^2$ 时不可能删去 $o(n^2)$ 条边就把它们全部消掉。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.1，第 556–560 页，Lemma 4.1.5 和 The triangle removal argument 小节。
