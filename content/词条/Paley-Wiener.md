---
title: "Paley–Wiener 定理（Paley–Wiener theorem）"
aliases:
  - "Paley–Wiener 定理"
  - "Paley–Wiener theorem"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



一个可积函数若有紧支集，它的[Fourier 变换（Fourier transform）](Fourier-transform.md)可以延拓到复平面，而且在虚方向的增长由支集半径控制。[^1]

## 从支集得到增长界

假设 $f\in L^1(\mathbb R)$ 在 $[-R,R]$ 外几乎处处为零。对 $z\in\mathbb C$ 定义
$$
F(z)=\int_{-R}^R f(x)e^{-2\pi ixz}\,dx .
$$
则 $F$ 是整函数，在实轴上等于 $\widehat f$，且
$$
|F(z)|\le\|f\|_1 e^{2\pi R|\operatorname{Im}z|}.
$$

> [!proof]- 证明
> 指数因子的绝对值为 $e^{2\pi x\operatorname{Im}z}$，从而有上述估计。在 $z$ 的每个紧集上，求任意固定阶导数只多出有界的因子 $(-2\pi ix)^k$，故可在积分号下求导，得到整性。

## 推论

若 $\widehat f$ 也有紧支集，连续性使它在实轴的某条开射线上恒为零。由整函数的恒等定理，$F$ 处处为零，再由 Fourier 变换的唯一性得到 $f=0$ 几乎处处成立。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.6，第 357–358 页，本节开头对照表中的紧支集蕴含整延拓方向。此处只陈述并证明这一方向。
