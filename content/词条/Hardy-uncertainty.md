---
title: "Hardy 不确定性原理（Hardy uncertainty principle）"
aliases:
  - "Hardy 不确定性原理"
  - "Hardy uncertainty principle"
  - "弱 Hardy 不确定性原理"
  - "Weak Hardy uncertainty principle"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



[Heisenberg 不确定性原理（Heisenberg uncertainty principle）](Heisenberg-uncertainty.md)比较函数及其 Fourier 变换的二阶矩。Hardy 不确定性原理从两个方向的高斯衰减速度得到限制。[^1]

## 临界定理

设 $a>0$。在 $\widehat f(\xi)=\int_{\mathbb R}f(x)e^{-2\pi ix\xi}\,dx$ 的约定下，若
$$
|f(x)|\le Ce^{-\pi ax^2},\qquad
|\widehat f(\xi)|\le C'e^{-\pi \xi^2/a},
$$
则存在 $c\in\mathbb C$ 使 $f(x)=ce^{-\pi ax^2}$ 几乎处处成立。若 $f$ 连续，则处处成立。这里对一般可测函数不能由积分变换恢复零测集上的指定值。

## 临界值的检验

将第二个上界的指数改为 $-\pi b\xi^2$，$b>0$。若 $ab>1$，由临界定理先得高斯形式，再由
$$
\mathcal F(e^{-\pi ax^2})(\xi)=a^{-1/2}e^{-\pi\xi^2/a}
$$
知只能有 $c=0$。若 $ab<1$，每个 $a\le t\le 1/b$ 都给出非零例子 $e^{-\pi tx^2}$。另见[高斯波包（Gaussian wave packet）](Gaussian-wave-packet.md)。

## 实变量版本

原书另以高斯矩和多项式估计证明一个较弱的断言。若 $f$ 并非几乎处处为零，则 $ab\le C_0$，其中 $C_0$ 是绝对常数。这一论证没有确定最优常数。两项估计见[Fourier 变换的导数估计（Derivative bound for the Fourier transform）](Gaussian-Fourier-derivative.md)与[多项式的倍增估计（Doubling bound for polynomials）](Polynomial-doubling.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.6，第 357–360 页，Theorems 2.6.1–2.6.2。可测函数的结论按几乎处处相等理解。
