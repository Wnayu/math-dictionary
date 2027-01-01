---
title: "Alexander 子基定理（Alexander sub-base theorem）"
aliases:
  - "Alexander 子基定理"
  - "Alexander sub-base theorem"
  - "Alexander subbase theorem"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



检验紧致性时，可以只检查由一个给定子基中的成员组成的开覆盖。[^1]

## 定理

设 $\mathcal S$ 是[拓扑空间（Topological space）](Topological-space.md) $X$ 的子基（sub-base），即 $\mathcal S$ 的有限交构成拓扑基。空交取 $X$。则 $X$ 紧致当且仅当每个由 $\mathcal S$ 中的集合组成的 $X$ 的覆盖都有有限子覆盖。

> [!proof]- 证明
> 必要性来自紧致性的定义。反之，假设有开覆盖 $\mathcal V$ 无有限子覆盖。各 $V\in\mathcal V$ 的补集有有限交性质，故其有限交的所有超集构成一个滤子。用[超滤子引理（Ultrafilter lemma）](Ultrafilter.md)把它扩张为 $\mathcal U$。
>
> 对每个 $x$，取 $V\in\mathcal V$ 含 $x$，再取子基元素使 $x\in S_1\cap\cdots\cap S_n\subseteq V$。由于 $X\setminus V\in\mathcal U$，至少一个 $S_j$ 不在 $\mathcal U$ 中。因此不在 $\mathcal U$ 中的所有子基元素覆盖 $X$。其补集全在 $\mathcal U$ 中，所以没有有限子覆盖，与假设矛盾。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.8，第 113–116 页，Definitions 1.8.4、1.8.8 和 Theorem 1.8.9。以下用超滤子引理给出证明。
