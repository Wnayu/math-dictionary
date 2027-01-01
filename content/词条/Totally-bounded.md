---
title: "全有界性（Total boundedness）"
aliases:
  - "全有界性"
  - "Total boundedness"
  - "全有界"
  - "Totally bounded"
  - "列紧性"
  - "Sequential compactness"
  - "有限交性质"
  - "Finite intersection property"
  - "度量空间的 Heine–Borel 定理"
  - "相对紧"
  - "Relatively compact"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



只知道集合直径有限，不能保证在给定精度下用有限个点逼近其中的所有点。全有界性正是后一种要求。[^1]

## 定义

[度量空间（Metric space）](Metric-space.md) $(X,d)$ 称为全有界的，若对每个 $\varepsilon>0$，存在有限集 $F\subseteq X$ 使
$$
X=\bigcup_{x\in F}B(x,\varepsilon),
\qquad B(x,\varepsilon)=\{y:d(x,y)<\varepsilon\}.
$$
子集取诱导度量。称一个子集为相对紧的（relatively compact），若它在所在空间中的闭包紧致。

## 度量空间的 Heine–Borel 定理

对度量空间 $X$，以下条件等价。

1. $X$ 列紧（sequentially compact），即每个序列都有在 $X$ 中收敛的子列。
2. $X$ [紧致（Compact）](Topological-space.md)，即每个开覆盖都有有限子覆盖。
3. 具有有限交性质（finite intersection property）的任意闭集族的总交非空。有限交性质是指每个有限子族的交都非空。
4. $X$ 完备且全有界。

> [!proof]- 从完备且全有界推出列紧
> 用有限个半径 $1/2$ 的球覆盖空间，其中一个球包含序列中无穷多个指标所对应的项。只保留这些指标，再从半径 $1/4$ 的有限覆盖中选择一个球并继续筛选。第 $k$ 步选出无穷指标集 $I_k$，各指标集递减。递增地取 $n_k\in I_k$，则对 $i,j\ge k$ 有 $d(x_{n_i},x_{n_j})<2^{1-k}$。所得子列为 Cauchy 列，由完备性收敛。

## 例

在无限集上令不同两点的距离为 $1$。该空间有界且完备，但半径 $1/2$ 的开球都是单点，故非全有界。区间 $(0,1)$ 在通常度量下全有界，却不完备。它在 $\mathbb R$ 中相对紧，在自身中则不相对紧。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.6，第 78–81 页，Definition 1.6.7、Theorem 1.6.8。离散度量的反例为本条补充。
