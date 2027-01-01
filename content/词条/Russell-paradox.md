---
title: "Russell 悖论（Russell’s paradox）"
aliases:
  - "Russell 悖论"
  - "Russell’s paradox"
  - "罗素悖论"
  - "分离公理模式"
  - "Axiom schema of separation"
  - "Axiom schema of specification"
  - "全集"
  - "Universal set"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若不加限制地把任何性质都用来定义一个集合，就会遇到“所有不以自身为元素的集合”能否成为集合的问题。[^1]

## 在给定集合内作分离

给定集合 $X$，分离公理模式允许取
$$
R_X=\{x\in X:x\notin x\}.
$$
若 $R_X\in X$，代入定义就得到 $R_X\in R_X\iff R_X\notin R_X$。因此 $R_X\notin X$。这个推论对每个集合 $X$ 都成立，故不存在以所有集合为元素的集合。

## 与 Cantor 定理的联系

两个构造都在自代入的位置改变成员关系。[Cantor 定理（Cantor’s theorem）](Cantor-theorem.md)针对给定映射 $x\mapsto A_x$，得到不在像中的子集。这里直接考察关系 $x\in x$，得到不属于原集合的对象。分离只得到 $R_X\subseteq X$，不能据此推出 $R_X\in X$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.15，第 520–522 页，Proposition 3.15.5 及分离公理模式的讨论。
