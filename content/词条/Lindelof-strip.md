---
title: "带状域上的 Lindelöf 定理（Lindelöf’s theorem on a strip）"
aliases:
  - "带状域上的 Lindelöf 定理"
  - "Lindelöf’s theorem on a strip"
  - "对数凸性"
  - "Log-convexity"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若正函数 $M$ 满足 $\log M$ 凸，就称它对数凸。在带状域的两条边界直线上分别知道全纯函数的模的上界，可以得到内部的几何插值估计。[^1]

## 定理

设 $F$ 在闭带 $0\le\operatorname{Re}z\le1$ 上有界、连续，在内部全纯。若 $M_0,M_1>0$，并且对所有 $t\in\mathbb R$ 有 $|F(j+it)|\le M_j$，$j=0,1$，则
$$
|F(\theta+it)|\le M_0^{1-\theta}M_1^\theta,\qquad 0\le\theta\le1.
$$

> [!proof]- 证明
> 令 $G(z)=F(z)M_0^{z-1}M_1^{-z}$，取正实数的实对数定义幂。$G$ 有界，两侧边界上的模至多为 $1$。
>
> 对 $\varepsilon>0$ 考察 $G(z)\exp(\varepsilon(z^2-1))$。它在竖边上的模仍不超过 $1$，在 $\operatorname{Im}z=\pm R$ 的水平边上的模不超过 $\|G\|_\infty e^{-\varepsilon R^2}$。取 $R$ 充分大，最大模原理给出矩形内同样的上界 $1$。再令 $\varepsilon\downarrow0$ 即得结论。

## 应用

$F(z)=M_0^{1-z}M_1^z$ 使上界处处取到。[Riesz–Thorin 插值定理（Riesz–Thorin interpolation theorem）](Riesz-Thorin-theorem.md)利用全纯函数族把两个算子范数的估计化成这一标量问题。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.11，第 178–181 页，Theorem 1.11.3 的有界情形。下述证明只用这一情形。
