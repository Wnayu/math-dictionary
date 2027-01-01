---
title: "Fourier 变换的导数估计（Derivative bound for the Fourier transform）"
aliases:
  - "Fourier 变换的导数估计"
  - "Derivative bound for the Fourier transform"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



函数的高斯衰减保证全部矩存在，因而其 Fourier 变换可任意次求导。原书用这个估计来控制 Taylor 展开的余项。[^1]

## 偶数阶估计

设 $|f(x)|\le C e^{-\pi ax^2}$，$a>0$。对 $k=2m$，$m=0,1,\ldots$，
$$
|\partial_\xi^k\widehat f(\xi)|\le
C\,\frac{k!\,\pi^{k/2}}{(k/2)!\,a^{(k+1)/2}}.
$$

> [!proof]- 证明
> 在积分号下求导，取绝对值得到上界 $C(2\pi)^{2m}\int_\mathbb R x^{2m}e^{-\pi ax^2}\,dx$。由 $y=\sqrt a\,x$ 提出 $a^{-m-1/2}$。再对 $a=1$ 的积分分部积分，得到
> $$
> \int_{\mathbb R}y^{2m}e^{-\pi y^2}\,dy
> =\frac{(2m)!}{m!(4\pi)^m}.
> $$
> 乘回原系数即得结论。

## 零阶核对

取 $f(x)=e^{-\pi ax^2}$，在 $\xi=0$ 处的变换值恰为 $a^{-1/2}$。因此分母已有 $a^{(k+1)/2}$ 时，不能再多除一次 $\sqrt a$。这一点影响[Hardy 不确定性原理（Hardy uncertainty principle）](Hardy-uncertainty.md)中实变量证明的尺度计算。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.6，第 360–361 页，Lemma 2.6.3。下文直接计算高斯矩，以核对缩放参数的幂次。
