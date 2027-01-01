---
title: "角点定理（Corners theorem）"
aliases:
  - "角点定理"
  - "Corners theorem"
  - "角形定理"
  - "Corner"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在足够大的整数方格中，固定正密度的点集一定含有一个两条直角边平行于坐标轴、长度相同的三点构形。[^1]

## 定理

对每个 $\delta>0$，当 $n$ 充分大时，若 $A\subseteq[n]^2$ 满足 $|A|\ge\delta n^2$，则存在整数 $r\ne0$ 使
$$
(x,y),\quad(x+r,y),\quad(x,y+r)\in A .
$$
这里两个方向使用同一个带符号步长，允许 $r<0$。

> [!proof]- 由三角形移除引理证明
> 建立三部图，三部为 $[n]$、$[n]$、$\{2,\ldots,2n\}$ 的不交副本。每个 $(a,b)\in A$ 在对应顶点 $a,b,a+b$ 间连成一个三角形。这些指定三角形两两边不交，因为任意两坐标决定第三坐标。
>
> 任意图三角形 $(x,y,z)$ 都要求 $(x,y),(x,z-x),(z-y,y)\in A$。若 $z\ne x+y$，令 $r=z-x-y$ 就得到角点。否则它是指定三角形。若没有角点，则三角形总数只有 $O(n^2)$，由[三角形移除引理（Triangle removal lemma）](Triangle-removal.md)可删去 $o(n^2)$ 条边消除全部三角形。但因指定三角形边不交，至少要删 $|A|$ 条边，矛盾。

## 与另外两个定理的关系

数出一个三字母串中前两种字母的出现次数，[密度 Hales–Jewett 定理（Density Hales–Jewett theorem）](Density-Hales-Jewett.md)中的直线就映到角点。沿 $(x,y)\mapsto x+2y$ 再映射就得到[Roth 定理（Roth’s theorem）](Roth-theorem.md)中的三项等差数列。将这些映射用于密度结论时还需处理各个纤维的大小。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.1，第 551–552、556–557 页，Theorem 4.1.2 和由三角形移除引理推出它的论证。
