---
title: "Wiener 代数（Wiener algebra）"
aliases:
  - "Wiener 代数"
  - "Wiener algebra"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



把 $L^1$ 函数作 Fourier 变换后，卷积变成逐点乘法。所得函数空间可继承原来 $L^1$ 的范数和完备性。[^1]

## 定义

令 $G$ 为局部紧交换群。原书用
$$
A(\widehat G)=\{\widehat f:f\in L^1(G)\},
\qquad \|\widehat f\|_{A}=\|f\|_1
$$
表示 Wiener 代数。范数的良定性用到 Fourier 变换的单射性。由卷积公式和[Young 卷积不等式（Young’s convolution inequality）](Young-convolution.md)，$\|uv\|_A\le\|u\|_A\|v\|_A$。

## 圆周上的形式

当 $G=\mathbb Z$ 时，$\widehat G=\mathbb T$。此时 $A(\mathbb T)$ 就是由绝对收敛的[Fourier 级数（Fourier series）](Fourier-series.md)表示的函数构成的代数。若 $u(x)=\sum_n c_n e^{2\pi i n x}$，其范数为 $\sum_n|c_n|$。例如 $c_n=2^{-|n|}$ 给出范数为 $3$ 的连续函数。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 231–232 页，Exercise 1.12.43 的相关讨论。级数形式取原群为整数群。
