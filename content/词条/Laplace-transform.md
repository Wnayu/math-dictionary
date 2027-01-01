---
title: "Laplace 变换（Laplace transform）"
aliases:
  - "Laplace 变换"
  - "Laplace transform"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在半直线上，用指数函数衰减远处的贡献后进行积分，得到依赖衰减参数的函数。[^1]

## 定义

设 $f:[0,\infty)\to\mathbb C$ 可测。在 $\int_0^\infty |f(s)|e^{-\operatorname{Re}t\,s}\,ds<\infty$ 的参数 $t$ 上定义
$$
\mathcal Lf(t)=\int_0^\infty f(s)e^{-st}\,ds.
$$
若 $|f(s)|\le Ce^{as}$，则 $\operatorname{Re}t>a$ 足以保证收敛。

## 与 Fourier 变换的关系

固定实数 $\sigma$，假定 $e^{-\sigma s}f(s)$ 在正半轴可积。将该函数在负半轴补零，记为 $g$，则
$$
\mathcal L f(\sigma+2\pi i\xi)=\widehat g(\xi).
$$
这正是[Fourier 变换（Fourier transform）](Fourier-transform.md)。例如 $f(s)=1$ 时，$\operatorname{Re}t>0$ 上 $\mathcal L f(t)=1/t$。若直接令 $\operatorname{Re}t=0$，原积分已不绝对收敛。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 234–235 页，§1.12.5，式 (1.112)。给出绝对收敛区域内的复参数形式。
