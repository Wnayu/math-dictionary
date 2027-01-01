---
title: "余可数拓扑（Cocountable topology）"
aliases:
  - "余可数拓扑"
  - "Cocountable topology"
  - "序列连续"
  - "Sequentially continuous"
  - "序列附着点"
  - "Sequentially adherent point"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在一般拓扑空间里，知道所有收敛序列及其极限，未必能恢复所有开集。余可数拓扑给出一个直接的例子。[^1]

## 定义

在不可数集 $X$ 上，余可数拓扑为
$$
\tau=\{\varnothing\}\cup\{U\subseteq X:X\setminus U\text{ 至多可数}\}.
$$
任意两个非空开集都有交，因而 $(X,\tau)$ 不满足[Hausdorff 分离性（Hausdorff property）](Topological-space.md)。

## 收敛序列与闭包

若 $x_n\to x$，集合 $D=\{x_n:n\ge1,\ x_n\ne x\}$ 至多可数。邻域 $X\setminus D$ 必须包含序列从某项起的每一项，故最终 $x_n=x$。反向显然。

若 $x$ 是某个取值于 $E$ 的序列的极限，则称它为 $E$ 的序列附着点（sequentially adherent point）。这里每个集合的序列附着点恰是它自身。然而对 $p\in X$，$X\setminus\{p\}$ 的闭包是整个 $X$。

## 序列连续性

若 $x_n\to x$ 总推出 $f(x_n)\to f(x)$，则 $f$ 序列连续（sequentially continuous）。从 $(X,\tau)$ 到同一集合上的离散拓扑的恒等映射序列连续，却不连续，因为单点集的原像在 $\tau$ 中不开。一般的连续性可以用[网（Net）](Net.md)刻画。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.6，第 83–85、88 页，Definition 1.6.15、Remark 1.6.18 和 Example 1.6.27。以下给出具体的恒等映射反例。
