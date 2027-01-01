---
title: "Hadamard 三圆定理（Hadamard three-circles theorem）"
aliases:
  - "Hadamard 三圆定理"
  - "Hadamard three-circles theorem"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



给定全纯函数在圆环内外两条边界圆上的最大模，可以估计介于两者之间的任意同心圆上的最大模。[^1]

## 定理

设 $0<R_1<R_2$，$f$ 在闭圆环 $R_1\le|z|\le R_2$ 上连续，在其内部全纯。令 $M(r)=\max_{|z|=r}|f(z)|$。对 $0<\theta<1$ 有
$$
M(R_1^{1-\theta}R_2^\theta)
\le M(R_1)^{1-\theta}M(R_2)^\theta .
$$
换言之，当 $f$ 不恒为零时，$t\mapsto\log M(e^t)$ 是凸函数。

> [!proof]- 证明
> 把 $F(w)=f(\exp((1-w)\log R_1+w\log R_2))$ 定义在闭带 $0\le\operatorname{Re} w\le1$ 上。它有界连续且在内部全纯。当 $w=\theta+iy$ 时，指数函数的像恰好走遍半径为 $R_1^{1-\theta}R_2^\theta$ 的圆。在两条边界上分别用 $M(R_j)+\varepsilon$ 作界，应用[带状域上的 Lindelöf 定理（Lindelöf’s theorem on a strip）](Lindelof-strip.md)并令 $\varepsilon\downarrow0$。

## 半径的取法

取 $f(z)=z^k$，则 $\log M(e^t)=kt$，上式取等号。直接以 $r$ 为自变量，取 $k=1$ 就有 $\log M(r)=\log r$，它严格凹。这说明题中的对数凸性必须明确是关于 $\log r$ 而言。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.11，第 181 页，Exercise 1.11.3。采用对数半径表述。
