---
title: "半连续性（Semicontinuity）"
aliases:
  - "半连续性"
  - "Semicontinuity"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



开集的示性函数在边界上取零，从开集内部趋近边界时始终取一。这种只允许一个方向跳跃的性质可以用水平集表述。[^1]

## 定义

设 $f:X\to\mathbb R$，$X$ 为拓扑空间。

- 若对每个 $a\in\mathbb R$，集合 $\{x:f(x)>a\}$ 都开，则称 $f$ 下半连续（lower semicontinuous）。
- 若对每个 $a\in\mathbb R$，集合 $\{x:f(x)<a\}$ 都开，则称 $f$ 上半连续（upper semicontinuous）。

$f$ 连续当且仅当两者都成立。它们都是[Borel 可测函数（Borel measurable functions）](Measurable-function.md)。在度量空间中，下半连续等价于对每个 $x_n\to x$ 都有 $f(x)\le\liminf_n f(x_n)$。

## 示性函数与上确界

$\mathbf1_E$ 下半连续当且仅当 $E$ 开，上半连续当且仅当 $E$ 闭。事实上，取 $a=1/2$ 就能分别得到 $E$ 和它的补集。

若一族下半连续函数的逐点上确界 $g$ 处处有限，则 $g$ 下半连续。这由
$$
\{g>a\}=\bigcup_i\{f_i>a\}
$$
立即得到。当 $U$ 是度量空间中的开集且 $U\ne X$ 时，$\min(1,n\,d(x,X\setminus U))$ 是一列连续函数，逐点递增到 $\mathbf1_U$。这是[正线性泛函的 Riesz 表示定理（Riesz representation theorem for positive linear functionals）](Riesz-representation-measure.md)中用连续函数逼近开集的一种情形。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.10，第 156、158–161 页，Exercise 1.10.11 及 Theorem 1.10.11 的证明。
