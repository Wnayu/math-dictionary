---
title: "良序集（Well-ordered set）"
aliases:
  - "良序集"
  - "Well-ordered set"
  - "良序"
  - "Well-order"
  - "初段"
  - "Initial segment"
  - "序同构"
  - "Order isomorphism"
  - "超限归纳法"
  - "Transfinite induction"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



良序允许用最小反例进行归纳，即使某些元素没有紧邻的前一个元素也可以。[^1]

## 定义

[偏序集（Partially ordered set）](Zorn-lemma.md) $(X,\le)$ 中若任意两点可比较，称为全序集（totally ordered set）。若进一步每个非空子集都有最小元，则称为良序集。两个良序集之间严格递增的双射称为序同构（order isomorphism）。

若 $y\in I\subseteq X$ 且 $x<y$ 总能推出 $x\in I$，则 $I$ 是初段（initial segment）。若 $I\ne X$，令 $a=\min(X\setminus I)$，则 $I=\{x:x<a\}$。Tao 在本节所称的态射（morphism）是像为初段的严格递增映射。

## 超限归纳法

设 $A\subseteq X$。若对每个 $x\in X$，由所有 $y<x$ 都在 $A$ 中可推出 $x\in A$，则 $A=X$。否则 $X\setminus A$ 有最小元 $x$，它前面的所有元素已在 $A$ 中，故 $x\in A$，矛盾。

## 例

自然数按通常次序是良序集。整数按通常次序没有最小元，故不构成良序集。将一个新元素放在所有自然数之后仍给出良序，这个新元素没有直接前驱。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.4，第 341–344 页，Definitions 2.4.3、2.4.10 及关于归纳法的讨论。
