---
title: "调和分布（Harmonic distribution）"
aliases:
  - "调和分布"
  - "Harmonic distribution"
  - "调和多项式"
  - "Harmonic polynomial"
  - "Liouville 定理（调和函数）"
  - "Liouville's theorem for harmonic functions"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



设 $\Delta=\sum_{j=1}^d\partial_j^2$ 为 Laplace 算子。称满足 $\Delta u=0$ 的分布为调和分布。若再要求 $u$ 是[缓增分布（Tempered distribution）](Tempered-distribution.md)，则它必为调和多项式。[^1]

## Fourier 变换的论证

> [!proof]- 证明思路
> Fourier 变换给出 $|\xi|^2\widehat u=0$。在任一避开原点的开集上，可以将试验函数除以 $|\xi|^2$，所以 $\widehat u$ 的[分布的支集（Support of a distribution）](Distribution-support.md)包含在 $\{0\}$ 中。
>
> 支撑在单点的分布是该点 Dirac 分布及其有限多个偏导数的线性组合。对这一表示作逆变换，得到 $u$ 是多项式，再代回方程就得到调和性。

## 增长条件的作用

有界调和函数是缓增分布，而有界多项式只能是常数，这就给出了调和函数的 Liouville 定理。去掉增长条件后，在 $\mathbb R^2$ 上 $e^x\cos y$ 调和，却不是多项式。

在 Poisson 方程 $\Delta u=f$ 中，两个缓增解之差必为调和多项式。因此仅要求解有界时，若存在解，仍可相差一个常数。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.13，第 260–261 页，Exercise 1.13.34 及其后的说明。
