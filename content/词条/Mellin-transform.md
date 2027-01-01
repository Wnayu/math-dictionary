---
title: "Mellin 变换（Mellin transform）"
aliases:
  - "Mellin 变换"
  - "Mellin transform"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



正半轴上若以乘法作为群运算，取对数就把尺度变化变成平移。Mellin 变换体现了这种联系。[^1]

## 定义

对 $f:(0,\infty)\to\mathbb C$ 和使积分绝对收敛的 $s\in\mathbb C$，定义
$$
\mathcal Mf(s)=\int_0^\infty x^sf(x)\,\frac{dx}{x}.
$$
测度 $dx/x$ 在乘法平移 $x\mapsto ax$，$a>0$，下不变，因此是这个群上的[Haar 测度（Haar measure）](Haar-measure.md)。

## 换元

令 $x=e^t$，$F(t)=f(e^t)$，则
$$
\mathcal Mf(s)=\int_{\mathbb R}e^{st}F(t)\,dt.
$$
当 $s=\sigma-2\pi i\xi$ 时，右端就是 $e^{\sigma t}F(t)$ 在频率 $\xi$ 处的[Fourier 变换（Fourier transform）](Fourier-transform.md)。

例如 $f(x)=e^{-x}$，$\operatorname{Re}s>0$ 时，$\mathcal Mf(s)=\Gamma(s)$，即 Gamma 函数的积分表示。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 235–236 页，§1.12.5。换元后使用函数 F(t)=f(exp t)。
