---
title: "Fourier–Bessel 变换（Fourier–Bessel transform）"
aliases:
  - "Fourier–Bessel 变换"
  - "Fourier–Bessel transform"
  - "Hankel 变换"
  - "Hankel transform"
  - "第一类 Bessel 函数"
  - "Bessel function of the first kind"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



欧氏空间中的径向函数在旋转下不变。它的 Fourier 变换仍为径向函数，计算可归结为一个一维积分。[^1]

## 径向变换公式

取 $d\ge2$，设 $f(x)=F(|x|)$ 为 Schwartz 函数，写 $\widehat f(\xi)=G(|\xi|)$。令 $\nu=d/2-1$，则对 $r>0$，
$$
G(r)=2\pi r^{-\nu}\int_0^\infty
 F(s)J_\nu(2\pi rs)s^{\nu+1}\,ds.
$$
这里 $J_\nu$ 是第一类 Bessel 函数。对 $z>0$ 可用级数
$$
J_\nu(z)=\sum_{k=0}^\infty
 \frac{(-1)^k(z/2)^{2k+\nu}}{k!\,\Gamma(k+\nu+1)}
$$
确定本文使用的归一化。$r=0$ 的值由连续性取得。

## 为什么只剩一个变量

对正交矩阵 $Q$，在[Fourier 变换（Fourier transform）](Fourier-transform.md)的积分中作 $x=Qy$，因 $f(Qy)=f(y)$，可得 $\widehat f(Q\xi)=\widehat f(\xi)$。在二维，公式化为 $G(r)=2\pi\int_0^\infty F(s)J_0(2\pi rs)s\,ds$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 235 页，§1.12.5，沿用书中的径向 Fourier 变换归一化。
