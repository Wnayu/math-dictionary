---
title: "Stone 空间（Stone space）"
aliases:
  - "Stone 空间"
  - "Stone space"
  - "闭开集"
  - "Clopen set"
  - "闭开集代数"
  - "Clopen algebra"
  - "完全不连通"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在一类紧空间中，同时开且闭的集合足以给出整个拓扑。这样的集合在有限并、有限交、取补下封闭，因而也带有布尔代数结构。[^1]

## 定义

一个[紧空间到 Hausdorff 空间的连续双射（Continuous bijection from a compact space to a Hausdorff space）](Compact-Hausdorff.md)空间若完全不连通，即每个非空连通子集都是单点集，就称为 Stone 空间。同时是闭集和开集的集合称为闭开集，记全体闭开集为 $\operatorname{Clop}(X)$。

## 拓扑基

在紧 Hausdorff 空间上，完全不连通等价于闭开集构成拓扑基。

> [!proof]- 证明思路
> 固定 $x$，取其所有闭开邻域的交 $K$。若 $K$ 能分成两个非空不交闭集，由正规性可用不交开集 $U,V$ 分别包围它们。由紧性，有限个闭开邻域的交 $C$ 已包含在 $U\cup V$ 中。于是 $C\cap U,C\cap V$ 均闭开，其中包含 $x$ 的那个漏掉了 $K$ 的一部分，矛盾。
>
> 所以 $K$ 连通，完全不连通时 $K=\{x\}$。对任一开邻域再用一次紧性得到其中的闭开邻域。反过来，闭开基可分离任意两个不同点，连通子集不可能同时含这两点。

例如 $\{0,1\}^{\mathbb N}$ 的有限坐标柱集是闭开基。它是[Stone 表示定理（Stone representation theorem）](Stone-representation.md)中出现的典型空间。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.3，第 333–334 页，Definition 2.3.2 和 Lemma 2.3.3。
