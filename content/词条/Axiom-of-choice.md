---
title: "选择公理（Axiom of choice）"
aliases:
  - "选择公理"
  - "Axiom of choice"
  - "选择函数"
  - "Choice function"
  - "良序定理"
  - "Well-ordering theorem"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



从一族非空集合中各选一个元素，需要一个同时对所有集合定义的选择函数。[^1]

## 公理

设 $\mathcal F$ 是集合 $X$ 的非空子集所组成的一个族。存在 $f:\mathcal F\to X$，对每个 $A\in\mathcal F$ 均有 $f(A)\in A$。满足此条件的 $f$ 称为选择函数（choice function）。

在 ZF 集合论中，选择公理与[Zorn 引理（Zorn’s lemma）](Zorn-lemma.md)以及良序定理（well-ordering theorem）等价。良序定理断言每个集合都可以赋予一个[良序（Well-order）](Well-ordered-set.md)。

> [!proof]- 由 Zorn 引理推出选择公理
> 取所有定义在某个 $\mathcal G\subseteq\mathcal F$ 上的部分选择函数，按延拓关系排序。空函数属于这个偏序集。链中任意两个函数的图像按包含可比，因此图像的并仍是函数的图像，并给出该链的上界。
>
> Zorn 引理给出极大部分选择函数 $g$。若有 $A\in\mathcal F$ 不在其定义域中，取 $x\in A$，加入数对 $(A,x)$ 便得到真延拓，与极大性矛盾。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.4，第 340–341、351 页，Axiom 2.4.2 和紧随其后的证明，以及节末的良序定理。
