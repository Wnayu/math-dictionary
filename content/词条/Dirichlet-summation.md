---
title: "Dirichlet 求和算子（Dirichlet summation operator）"
aliases:
  - "Dirichlet 求和算子"
  - "Dirichlet summation operator"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



截去高于给定频率的部分，再作反变换，可以得到对原函数的逼近。逼近的意义取决于所用的范数。[^1]

## 定义

设 $f\in L^2(\mathbb R)$，$N>0$，定义
$$
S_N f(x)=\int_{-N}^N\widehat f(\xi)e^{2\pi ix\xi}\,d\xi .
$$
由 Cauchy–Schwarz 不等式，有限区间上的 $\widehat f$ 绝对可积，因而这个积分对每个 $x$ 都有意义。

## 平方平均收敛

$S_N$ 是 Fourier 变换下对应于乘以 $\mathbf1_{[-N,N]}$ 的正交投影，且 $\|S_N f-f\|_2\to0$。

> [!proof]- 证明
> 由[Plancherel 定理（Plancherel theorem）](Plancherel-theorem.md)，
> $$
> \|S_N f-f\|_2^2=\int_{|\xi|>N}|\widehat f(\xi)|^2\,d\xi.
> $$
> 右侧趋于零，因为 $|\widehat f|^2$ 可积。

## 与算子范数收敛的区别

对每个 $N$，取 Fourier 变换为 $\mathbf1_{[N+1,N+2]}$ 的函数 $f_N$。它的 $L^2$ 范数为 $1$，但 $S_N f_N=0$。故 $\|I-S_N\|_{\mathrm{op}}=1$。逐个固定 $f$ 时的收敛不能改成对单位球的一致收敛，见[算子列的逐点范数收敛（Pointwise norm convergence of operators）](Operator-norm-convergence.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.7，第 97–98 页，Example 1.7.9。
