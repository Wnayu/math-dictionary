---
title: "Kelley 定理（Kelley’s theorem）"
aliases:
  - "Kelley 定理"
  - "Kelley’s theorem"
  - "万能子网"
  - "Universal subnet"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



给定一个[网（Net）](Net.md)，可以取一个子网，使它对于每个子集都最终落在该集合内或最终落在其补集内。[^1]

## 定理

设 $A$ 为非空有向集，$(x_\alpha)_{\alpha\in A}$ 是集合 $X$ 中的网。存在有向集 $B$ 和保序、共尾的映射 $\phi:B\to A$，使得 $(x_{\phi(b)})_{b\in B}$ 为万能网。

> [!proof]- 证明
> 在 $A$ 上，所有尾集 $A_\alpha=\{\beta:\beta\ge\alpha\}$ 有有限交性质。取包含它们的[超滤子（Ultrafilter）](Ultrafilter.md) $\mathcal U$。设
> $$
> B=\{(U,\alpha):U\in\mathcal U,\ \alpha\in U\},
> $$
> 规定 $(U,\alpha)\le(V,\beta)$ 当且仅当 $V\subseteq U$ 且 $\beta\ge\alpha$。要给两对指标找上界，取对应的两个集合与两个尾集的交，再取交中一点即可。
>
> 令 $\phi(U,\alpha)=\alpha$。它保序且满射。对任意 $E\subseteq X$，集合 $\{\alpha:x_\alpha\in E\}$ 与它的补集中恰有一个属于 $\mathcal U$。把该集合取作指标的第一坐标，之后子网全在对应的一侧。

## 与子列的区别

即使 $A=\mathbb N$，$B$ 也未必要能取为 $\mathbb N$。例如序列 $x_n=n$ 的任意严格递增子列，其偶数位置的项组成一个集合，子列在该集合和补集中各有无穷多项，因而不可能是万能网。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.8，第 122–123 页，Exercise 1.8.23。
