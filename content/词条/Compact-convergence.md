---
title: "紧集上一致收敛拓扑（Topology of uniform convergence on compact sets）"
aliases:
  - "紧集上一致收敛拓扑"
  - "Topology of uniform convergence on compact sets"
  - "紧致收敛"
  - "Compact convergence"
  - "紧集上一致收敛"
  - "Uniform convergence on compact sets"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



实直线上的连续函数列可以在每个有界闭区间上一致收敛，同时在整条实线上都无法给出统一的误差上界。[^1]

## 定义

设 $X$ 是拓扑空间。每个非空紧集 $K\subseteq X$ 确定 $C(X,\mathbb C)$ 上的一个半范数
$$
p_K(f)=\sup_{x\in K}|f(x)|.
$$
由这族半范数生成的拓扑称为紧集上一致收敛拓扑。网 $f_\alpha\to f$ 当且仅当每个紧集 $K$ 都满足 $p_K(f_\alpha-f)\to0$。它给出一个[拓扑向量空间（Topological vector space）](Topological-vector-space.md)。

## 例

取 $f_n(x)=\max(1-|x-n|,0)$。任给紧集 $K\subset\mathbb R$，充分大的 $n$ 都满足 $f_n|_K=0$。然而 $\sup_{\mathbb R}|f_n|=1$。

反过来，在 $[0,1]$ 上取 $g_n(x)=nx(1-x)^n$。逐点极限为零，但 $g_n(1/(n+1))\to e^{-1}$，故在这个紧集上不一致收敛。可对照[Arzelà–Ascoli 定理（Arzelà–Ascoli theorem）](Arzela-Ascoli-theorem.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.9，第 131–132 页，Example 1.9.5。
