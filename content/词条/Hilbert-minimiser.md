---
title: "闭凸集上的距离极小点（Distance minimiser in a closed convex set）"
aliases:
  - "闭凸集上的距离极小点"
  - "Distance minimiser in a closed convex set"
  - "最近点"
  - "Nearest point"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



给定一个点，能否在指定集合中选出距离它最近的点？在 Hilbert 空间中，非空闭凸集保证了存在性和唯一性。[^1]

## 定理

设 $H$ 为[Hilbert 空间（Hilbert space）](Inner-product-space.md)，$K\subseteq H$ 非空且闭。若对 $u,v\in K$ 和 $0\le t\le1$ 恒有 $(1-t)u+tv\in K$，则称 $K$ 是[凸集（Convex set）](Convex-function.md)。在此条件下，每个 $x\in H$ 都有唯一的 $y\in K$ 满足
$$
\|x-y\|=\inf_{z\in K}\|x-z\|.
$$
等价地，$y\in K$ 且对每个 $z\in K$ 有 $\operatorname{Re}\langle z-y,y-x\rangle\ge0$。

> [!proof]- 证明
> 记下确界为 $d$，取 $y_n\in K$ 使 $\|x-y_n\|\to d$。由于中点属于 $K$，平行四边形恒等式给出
> $$
> \|y_n-y_m\|^2\le2\|x-y_n\|^2+2\|x-y_m\|^2-4d^2.
> $$
> 右端趋于零。由完备性与闭性，$y_n$ 收敛于 $K$ 中一点 $y$，距离的连续性给出 $\|x-y\|=d$。将两个极小点代入同一不等式就得到唯一性。
>
> 对 $0<t\le1$，把 $y+t(z-y)$ 代入极小性不等式。两边平方、减去 $d^2$ 再除以 $t$，得到 $2\operatorname{Re}\langle z-y,y-x\rangle+t\|z-y\|^2\ge0$。令 $t\downarrow0$ 即得所需条件。反过来，在展开 $\|z-x\|^2$ 时交叉项非负，因此 $\|z-x\|\ge\|y-x\|$。

## 例

在实直线上，$K=(0,1)$ 与 $x=0$ 的距离为零，却没有极小点。取 $K=\{-1,1\}$ 与 $x=0$，极小点有两个。若 $K$ 是闭线性子空间，极小点恰好为 $x$ 在 $K$ 上的[正交投影（Orthogonal projection）](Inner-product-space.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.4，第 53–55 页，Proposition 1.4.12、Exercises 1.4.10 及 1.4.12。例为本条补充。
