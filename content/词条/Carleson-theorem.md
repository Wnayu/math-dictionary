---
title: "Carleson 定理（Carleson’s theorem）"
aliases:
  - "Carleson 定理"
  - "Carleson’s theorem"
  - "Carleson 不等式"
  - "Carleson’s inequality"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



$L^2$ 范数收敛只自动保证某个子列几乎处处收敛。对圆周上的 Fourier 部分和，深一层的结论是整列几乎处处收敛。[^1]

## 定理

对每个 $f\in L^2(\mathbb T)$，它的[Fourier 级数部分和（Partial Fourier sums）](Fourier-series.md)满足 $S_Nf(x)\to f(x)$ 几乎处处成立。

## 极大不等式的作用

令 $S^\ast f=\sup_{N\ge1}|S_N f|$。这里使用的 Carleson 不等式是[弱型估计（Weak type estimate）](Strong-weak-type.md)
$$
\|S^\ast f\|_{2,\infty}\le C\|f\|_2.
$$

> [!proof]- 由不等式推出定理
> 取三角多项式 $P$。当 $N$ 充分大时 $S_NP=P$，从而
> $$
> \limsup_N|S_Nf-f|\le S^\ast(f-P)+|f-P|.
> $$
> 对任意 $\varepsilon>0$，左端大于 $\varepsilon$ 的集合测度至多为 $4(C^2+1)\|f-P\|_2^2/\varepsilon^2$。三角多项式在 $L^2$ 中稠密，故此集合是零测集。再让 $\varepsilon$ 依次取正有理数即得结论。此处把极大不等式作为已知结果。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 221–222 页，Exercise 1.12.22。这里沿用前一习题的 S 记号表示部分和。
