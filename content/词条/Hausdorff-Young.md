---
title: "Hausdorff–Young 不等式（Hausdorff–Young inequality）"
aliases:
  - "Hausdorff–Young 不等式"
  - "Hausdorff–Young inequality"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



从 $L^1$ 到 $L^\infty$ 的显然估计，和 $L^2$ 上的等距性一起，给出了一族介于两者之间的不等式。[^1]

## 不等式

若 $1\le p\le2$ 且 $1/p+1/p'=1$，则在 $\mathbb R^d$ 上
$$
\|\widehat f\|_{p'}\le\|f\|_p.
$$
在取归一化 Haar 测度的紧交换群 $G$ 上，左端改为 $\|\widehat f\|_{\ell^{p'}(\widehat G)}$。这里 $\widehat f$ 对一般 $L^p$ 函数由稠密子空间上的变换连续延拓得到。

> [!proof]- 插值证明
> [Fourier 变换（Fourier transform）](Fourier-transform.md)给出 $L^1\to L^\infty$ 的范数上界 $1$，[Plancherel 定理（Plancherel theorem）](Plancherel-theorem.md)给出 $L^2\to L^2$ 的范数 $1$。由[Riesz–Thorin 插值定理（Riesz–Thorin interpolation theorem）](Riesz-Thorin-theorem.md)，插值后
> $$
> \frac1p=1-\frac\theta2,\qquad\frac1{p'}=\frac\theta2.
> $$
> 因而算子范数至多为 $1$。紧群情形也可先把输出限制在有限个频率上，再对有限集取上确界。

## 例

当 $p=4/3$ 时，$p'=4$。对圆周上的函数，不等式写成 $\sum_{n\in\mathbb Z}|\widehat f(n)|^4\le\|f\|_{4/3}^4$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 220、229 页，第 220 页的紧群形式与第 229 页的欧氏空间形式。只给出插值所得的常数。
