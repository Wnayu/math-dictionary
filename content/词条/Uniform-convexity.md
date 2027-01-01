---
title: "一致凸性（Uniform convexity）"
aliases:
  - "一致凸性"
  - "Uniform convexity"
  - "一致凸空间"
  - "Uniformly convex space"
  - "Chebyshev 集"
  - "Chebyshev set"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



单位球中两个点若至少相距 $\varepsilon$，它们的中点与球面之间能否保持一段只依赖于 $\varepsilon$ 的距离？[^1]

## 定义

若对每个 $0<\varepsilon\le2$，都存在 $\delta>0$，使 $\|x\|,\|y\|\le1$ 且 $\|x-y\|\ge\varepsilon$ 蕴含
$$
\left\|\frac{x+y}{2}\right\|\le1-\delta,
$$
则称该赋范空间一致凸。

## 例与反例

在 Hilbert 空间，由平行四边形恒等式可取 $\delta=1-\sqrt{1-\varepsilon^2/4}$。在 $\mathbb R^2$ 上取最大值范数，则 $(1,1)$ 与 $(1,-1)$ 相距 $2$，中点仍在单位球面上，故该空间不一致凸。

## 最近点

若集合 $K$ 对每个 $x$ 都存在唯一的距离极小点，即存在唯一 $y\in K$ 满足 $\|x-y\|=\inf_{z\in K}\|x-z\|$，则称 $K$ 为 Chebyshev 集。一致凸 Banach 空间中每个非空闭凸集都有这个性质。参见[闭凸集上的距离极小点（Distance minimiser in a closed convex set）](Hilbert-minimiser.md)。

> [!proof]- 证明
> 记距离为 $d$，取 $y_n\in K$ 满足 $\|y_n-x\|\to d$。若 $d=0$，由闭性即得。若 $d>0$ 且此列不满足 Cauchy 条件，可取 $0<\eta\le d$ 和任意靠后的两项，距离至少为 $\eta$。把二者各减去 $x$ 后除以两向量范数的较大者 $R$，当指标充分大时，所得单位球中两点相距至少 $\eta/(2d)$。一致凸性给出中点到 $x$ 的原距离至多为 $(1-\delta)R$，而 $R\to d$，与凸性及 $d$ 的定义矛盾。
>
> 故极小化列为 Cauchy 列，由完备性和闭性得到极小点。若有两个不同的极小点，对其中点作同样估计即得矛盾。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.4，第 51–54、62 页，Exercise 1.4.11、Proposition 1.4.12 及节末说明。以下给出 Hilbert 空间的定量估计。
