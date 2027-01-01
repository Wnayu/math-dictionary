---
title: "Hardy–Littlewood 控制性质（Hardy–Littlewood majorant property）"
aliases:
  - "Hardy–Littlewood 控制性质"
  - "Hardy–Littlewood majorant property"
  - "Hardy–Littlewood majorant problem"
  - "Hardy–Littlewood 控制问题"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



两个函数的 Fourier 系数按模逐项比较，在什么条件下可以推出函数的 $L^p$ 范数也按同样的次序排列？[^1]

## 偶整数指数

设 $f,g$ 是 $\mathbb T=\mathbb R/\mathbb Z$ 上的三角多项式，测度取总质量一的 Haar 测度。若对每个 $n\in\mathbb Z$ 有
$$
|\widehat f(n)|\le\widehat g(n),
$$
其中 $\widehat g(n)$ 均为非负实数，则对每个正整数 $m$ 有 $\|f\|_{2m}\le\|g\|_{2m}$。

> [!proof]- 证明
> 由[Fourier 级数（Fourier series）](Fourier-series.md)的乘法公式，
> $$
> |\widehat{f^m}(n)|
> \le\sum_{k_1+\cdots+k_m=n}\prod_{j=1}^m|\widehat f(k_j)|
> \le\widehat{g^m}(n).
> $$
> 用[Plancherel 定理（Plancherel theorem）](Plancherel-theorem.md)，即有
> $$
> \|f\|_{2m}^{2m}=\sum_n|\widehat{f^m}(n)|^2
> \le\sum_n|\widehat{g^m}(n)|^2=\|g\|_{2m}^{2m}.
> $$

## 例

令 $z=e^{2\pi ix}$，取 $f=1+z-z^2$，$g=1+z+z^2$。二者的 Fourier 系数模相同，所以二次范数相同。但 $f^2$ 的系数为 $1,2,-1,-2,1$，$g^2$ 的系数为 $1,2,3,2,1$。因而 $\|f\|_4^4=11<19=\|g\|_4^4$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 220 页，Exercise 1.12.19。以下给出圆群上三角多项式的情形。
