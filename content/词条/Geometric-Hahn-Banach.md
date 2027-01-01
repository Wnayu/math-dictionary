---
title: "几何 Hahn–Banach 定理（Geometric Hahn–Banach theorem）"
aliases:
  - "几何 Hahn–Banach 定理"
  - "Geometric Hahn–Banach theorem"
  - "代数开集"
  - "Algebraically open set"
  - "凸锥"
  - "Convex cone"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



两个不相交的凸集在什么条件下能由超平面隔开？几何 Hahn–Banach 定理给出一个只涉及向量空间结构的条件。[^1]

## 代数开集

设 $V$ 是实向量空间。若对每个 $x,v\in V$，集合 $\{t\in\mathbb R:x+tv\in A\}$ 在实直线上开，则称 $A\subseteq V$ 为代数开集（algebraically open set）。在赋范空间中，每个开集都是代数开集，因为 $t\mapsto x+tv$ 连续。

## 分离定理

设 $A,B$ 是两个非空[凸集（Convex sets）](Convex-function.md)，且 $A$ 代数开。则 $A\cap B=\varnothing$ 当且仅当存在实线性泛函 $\lambda$ 和 $c\in\mathbb R$ 使
$$
\lambda(a)<c\le\lambda(b)
\quad(a\in A,\ b\in B).
$$
分离超平面为 $\{v:\lambda(v)=c\}$。若两者均为凸锥（convex cones），即还对每个正数的数乘封闭，则可取 $c=0$。这里没有假设 $V$ 具有拓扑。

## 例

令 $A=\{(x,y):y<0\}$，$B=\{(x,y):y\ge0\}$。取 $\lambda(x,y)=y$ 和 $c=0$ 即得分离。若要求两边都严格，则由 $A$ 中的 $(0,-1/n)$ 趋近原点推出 $0\le c$，而原点属于 $B$ 又迫使 $c<0$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.5，第 73–74 页，Theorem 1.5.14，取两个集合均非空。下例说明为何一侧只能要求非严格不等式。
