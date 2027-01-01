---
title: "线性泛函的代数延拓（Algebraic extension of a linear functional）"
aliases:
  - "线性泛函的代数延拓"
  - "Algebraic extension of a linear functional"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



子空间上给定的线性泛函可以延拓到全空间。若只要求线性，就无须给空间指定范数。[^1]

## 命题

设 $\mathbb F$ 为任意域，$W$ 是 $\mathbb F$ 向量空间 $V$ 的子空间。给定线性映射 $\lambda:W\to\mathbb F$，存在 $\widetilde\lambda:V\to\mathbb F$ 线性，满足 $\widetilde\lambda|_W=\lambda$。

> [!proof]- 证明
> 用[Zorn 引理（Zorn’s lemma）](Zorn-lemma.md)选取 $W$ 的一组 Hamel 基 $B$，再将它扩充为 $V$ 的基 $B\cup D$，其中 $B$ 与 $D$ 不交。在 $B$ 上保留原值，在 $D$ 上任意指定标量值。每个向量都唯一表示为有限个基向量的线性组合，因此所指定的值唯一确定一个延拓。

## 与保范延拓的区别

在只有有限个非零坐标的实序列空间 $c_{00}$ 上取 $\ell^2$ 范数。令 $W=\mathbb R e_1$，$\lambda(e_1)=1$。指定 $\widetilde\lambda(e_j)=j$ 得到一个线性延拓，它在单位球上无界。若要同时保持范数，可以用[Hahn–Banach 定理（Hahn–Banach theorem）](Hahn-Banach-theorem.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.5，第 74–75 页，Exercise 1.5.20。标题指该题的纯代数延拓问题。
