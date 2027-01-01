---
title: "商拓扑（Quotient topology）"
aliases:
  - "商拓扑"
  - "Quotient topology"
  - "商映射"
  - "Quotient map"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



设 $V$ 是[拓扑向量空间（Topological vector space）](Topological-vector-space.md)，$W\subseteq V$ 为线性子空间。商空间 $V/W$ 中的点是陪集 $v+W$。[^1]

## 定义

令 $\pi:V\to V/W$，$\pi(v)=v+W$。规定 $U\subseteq V/W$ 开当且仅当 $\pi^{-1}(U)$ 在 $V$ 中开。所得拓扑称为商拓扑，$\pi$ 是商映射。它是使 $\pi$ 连续的最细拓扑。

## 开映射与分离性

$\pi$ 将开集映为开集。因为对开集 $O\subseteq V$，
$$
\pi^{-1}(\pi(O))=O+W=\bigcup_{w\in W}(O+w)
$$
是开集。由此 $\pi\times\pi$ 及 $\operatorname{id}_{\mathbb F}\times\pi$ 都是连续的开满射，故加法与数乘在商空间上仍然连续。

若要求拓扑向量空间是 Hausdorff 空间，就需要且只需要 $W$ 闭。

> [!proof]- 证明
> 若商空间 Hausdorff，则 $W=\pi^{-1}(\{0\})$ 闭。反之，若 $x-y\notin W$，由减法的连续性及 $W$ 闭，存在 $x,y$ 的开邻域 $U,V_0$ 使 $(U-V_0)\cap W=\varnothing$。于是 $\pi(U)$ 和 $\pi(V_0)$ 是不交的开邻域。

## 例

取 $V=\mathbb R^2$，$W=\mathbb R\times\{0\}$。商空间中每条水平直线对应一个点。取纵坐标就给出 $V/W$ 到 $\mathbb R$ 的线性同胚。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.9，第 133–134 页，Exercise 1.9.10。
