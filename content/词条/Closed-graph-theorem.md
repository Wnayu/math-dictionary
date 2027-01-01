---
title: "闭图像定理（Closed graph theorem）"
aliases:
  - "闭图像定理"
  - "Closed graph theorem"
  - "闭算子"
  - "Closed operator"
  - "闭图定理"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对定义在整个 Banach 空间上的线性算子，若输入列及输出列各自收敛，可以通过检查两个极限的关系来判定算子有界。[^1]

## 定理

设 $X,Y$ 是[Banach 空间（Banach spaces）](Normed-space.md)，$T:X\to Y$ 是处处定义的线性算子。图像为
$$
G(T)=\{(x,Tx):x\in X\}\subseteq X\times Y.
$$
若它在积拓扑中闭，则称 $T$ 为闭算子（closed operator）。以下条件等价。

1. $T$ 连续。
2. $G(T)$ 闭，亦即若 $x_n\to x$ 且 $Tx_n\to y$，则 $Tx=y$。
3. $Y$ 上存在比范数拓扑弱或相同的 Hausdorff 拓扑 $\tau$，使 $T:X\to(Y,\tau)$ 连续。

> [!proof]- 证明
> 第一条推出第三条，只须取范数拓扑。由第三条，$x_n\to x$ 时，$Tx_n$ 在 $\tau$ 中趋于 $Tx$。若它还按范数趋于 $y$，则在 $\tau$ 中也趋于 $y$。由 Hausdorff 性得 $Tx=y$。
>
> 若图像闭，则它是 Banach 空间 $X\times Y$ 的闭子空间，从而完备。第一坐标投影 $G(T)\to X$ 是连续线性双射，由[开映射定理（Open mapping theorem）](Open-mapping-theorem.md)知逆映射 $x\mapsto(x,Tx)$ 连续。再与第二坐标投影复合，即得 $T$ 连续。

## 例

以一致范数赋予 $C^1([0,1])$ 和 $C([0,1])$。求导算子 $Df=f'$ 的图像闭，因为 $f_n\to f,\ f_n'\to g$ 一致时，对 $f_n(t)-f_n(0)=\int_0^t f_n'(s)\,ds$ 取极限得 $f'=g$。但 $f_n(t)=t^n$ 的范数为 $1$，导数的范数为 $n$。这里定义域在所给范数下不完备。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.7，第 103–105 页，Theorem 1.7.19、Corollary 1.7.20。下文按图像上的投影证明。
