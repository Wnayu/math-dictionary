---
title: "Dirichlet 卷积（Dirichlet convolution）"
aliases:
  - "Dirichlet 卷积"
  - "Dirichlet convolution"
  - "Dirichlet 级数"
  - "Dirichlet series"
  - "Möbius 函数"
  - "Möbius function"
  - "约数函数"
  - "Divisor function"
  - "Möbius 反演"
  - "Möbius inversion"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



两个数论函数的 Dirichlet 卷积把乘法分解 $ab=n$ 对应的值相乘再求和。对应的生成函数是 Dirichlet 级数。[^1]

## 定义

给定 $f,g:\mathbb N_{\ge1}\to\mathbb C$，令
$$
(f*g)(n)=\sum_{d\mid n} f(d)g(n/d).
$$
若 $F(s)=\sum_{n\ge1}f(n)n^{-s}$ 与 $G(s)=\sum_{n\ge1}g(n)n^{-s}$ 在 $s$ 处绝对收敛，则将乘积按 $ab=n$ 分组可得
$$
F(s)G(s)=\sum_{n\ge1}(f*g)(n)n^{-s}.
$$

## 单位元与反演

卷积单位元为 $\mathbf1_{\{1\}}$。常数函数 $\mathbf1$ 的卷积逆元为 Möbius 函数 $\mu$，其中 $\mu(1)=1$，含素数平方因子的数取 $0$，不同的 $k$ 个素数之积取 $(-1)^k$。于是 $g=\mathbf1*f$ 等价于 $f=\mu*g$。

## 例

$\tau=\mathbf1*\mathbf1$ 给出正约数个数，故级数为 $\zeta(s)^2$。由[von Mangoldt 函数（Von Mangoldt function）](Von-Mangoldt.md)的除数恒等式，$\log=\mathbf1*\Lambda$，故 $\Lambda=\mu*\log$。参见[Dirichlet 双曲线法（Dirichlet hyperbola method）](Dirichlet-hyperbola.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.12，第 488–492 页，式 (3.57)–(3.64) 附近的卷积恒等式。
