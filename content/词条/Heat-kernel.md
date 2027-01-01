---
title: "热核（Heat kernel）"
aliases:
  - "热核"
  - "Heat kernel"
  - "热方程"
  - "Heat equation"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



热方程 $\partial_tu=\Delta u$ 在全空间上的演化可由初值与高斯核的卷积表示。[^1]

## 公式

对 $t>0$，$\mathbb R^d$ 上的热核为
$$
K_t(z)=(4\pi t)^{-d/2}\exp\left(-\frac{|z|^2}{4t}\right).
$$
若 $u(0,x)=f(x)$，$f$ 为 Schwartz 函数，则
$$
u(t,x)=\int_{\mathbb R^d}K_t(x-y)f(y)\,dy.
$$
核的积分为 $1$，每个坐标方向的方差为 $2t$。若方程右端改为 $\tfrac12\Delta u$，就应使用 $K_{t/2}$。

## 频率表示

> [!proof]- 推导
> 对空间变量做[Fourier 变换（Fourier transform）](Fourier-transform.md)。每个频率分别满足
> $$
> \partial_t\widehat u=-4\pi^2|\xi|^2\widehat u,\qquad
> \widehat u(0,\xi)=\widehat f(\xi).
> $$
> 解得 $\widehat u(t,\xi)=e^{-4\pi^2t|\xi|^2}\widehat f(\xi)$。由高斯函数的变换公式，指数因子正是 $\widehat K_t$。

从乘子相乘立刻得到 $K_s*K_t=K_{s+t}$。当 $t\downarrow0$ 时，$\{K_t\}$ 构成[逼近恒等族（Approximation to the identity）](Approximation-identity.md)，所以 $u(t,\cdot)$ 一致趋于 $f$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.13，第 264–265 页，Exercise 1.13.38。核的自变量记作一个位移，代入卷积时再取两点之差。
