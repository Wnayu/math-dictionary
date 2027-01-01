---
title: "小倍增（Small doubling）"
aliases:
  - "小倍增"
  - "Small doubling"
  - "非交换 Freiman 定理"
  - "Noncommutative Freiman theorem"
  - "弱非交换 Kneser 定理"
  - "Weak non-commutative Kneser theorem"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在一个群中，若有限非空子集与自身相乘得到的集合只比原集合大一点，就可以从这种大小限制中推出代数结构。[^1]

## 记号

令 $XY=\{xy:x\in X,y\in Y\}$，$X^{-1}=\{x^{-1}:x\in X\}$。小倍增通常指 $|XX|\le K|X|$，其中 $K$ 有统一上界。交换群加法情形可参见[Plünnecke–Ruzsa 不等式（Plünnecke–Ruzsa inequality）](Plunnecke-Ruzsa.md)。

## 3/2 阈值

若 $|X^{-1}X|<3|X|/2$，则 $XX^{-1}$ 与 $X^{-1}X$ 是相互共轭的有限子群。若改为 $|XX|<3|X|/2$，则 $S=XX^{-1}=X^{-1}X$ 为有限子群，$|S|=|XX|$，且存在 $x$ 使 $X\subseteq Sx=xS$。

例如在整数加法群中取 $X=\{0,1\}$，则 $|X+X|=3$，$X-X=\{-1,0,1\}$ 不是子群。因此第二条中的严格小于不能改成小于等于。

## 较弱的结论

若 $1<K<(1+\sqrt5)/2$ 且 $|X^{-1}X|,|XX^{-1}|\le K|X|$，则 $XX^{-1}=HZ$，其中 $H$ 为有限子群，$Z$ 为基数上界只依赖 $K$ 的有限集。这一结论只要求用有界多个陪集来表示。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.9，第 627–631 页，Propositions 4.9.1、4.9.4–4.9.5 和 Lemma 4.9.3。
