---
title: "Poisson 求和公式（Poisson summation formula）"
aliases:
  - "Poisson 求和公式"
  - "Poisson summation formula"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



把实线上函数的所有整数平移相加，所得周期函数的 Fourier 系数恰好是原函数的 Fourier 变换在整数点上的取值。[^1]

## 公式

设 $f\in\mathcal S(\mathbb R^d)$。在[Fourier 变换（Fourier transform）](Fourier-transform.md)采用的归一化下，
$$
\sum_{n\in\mathbb Z^d} f(n)
=\sum_{m\in\mathbb Z^d}\widehat f(m).
$$
两侧级数均绝对收敛。

> [!proof]- 证明
> 对 $F(x)=\sum_{n\in\mathbb Z^d}f(x+n)$，速降性保证级数及各阶导数在紧集上一致收敛。因而 $F$ 光滑且以整数格为周期。其第 $m$ 个 Fourier 系数为
> $$
> \begin{aligned}
> \int_{[0,1]^d} F(x)e^{-2\pi i m\cdot x}\,dx
> &=\int_{\mathbb R^d}f(y)e^{-2\pi i m\cdot y}\,dy\\
> &=\widehat f(m).
> \end{aligned}
> $$
> 第一行把平移后的单位方块拼成整个空间，边界只相交于零测集。$\widehat f$ 仍是 Schwartz 函数，故所得 Fourier 级数绝对且一致收敛。令 $x=0$ 即得公式。

## 高斯函数的例子

对 $t>0$，在一维取 $f(x)=e^{-\pi t x^2}$，代入[高斯函数的 Fourier 变换（Fourier transform of Gaussians）](Gaussian-wave-packet.md)，得到
$$
\sum_{n\in\mathbb Z}e^{-\pi t n^2}
=t^{-1/2}\sum_{m\in\mathbb Z}e^{-\pi m^2/t}.
$$

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 230–231 页，Exercise 1.12.41。假定函数属于 Schwartz 空间。
