---
title: "Z 变换（Z-transform）"
aliases:
  - "Z 变换"
  - "Z-transform"
  - "生成函数"
  - "Generating function"
  - "双边 Z 变换"
  - "Bilateral Z-transform"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



把序列的第 $n$ 项乘上 $z^n$ 后相加，就能通过一个复变量函数研究整个序列。[^1]

## 定义与收敛

对双边序列 $(c_n)_{n\in\mathbb Z}$，此处定义
$$
Zc(z)=\sum_{n\in\mathbb Z}c_nz^n.
$$
作为函数使用时取级数绝对收敛的 $z\ne0$。部分文献采用 $z^{-n}$，两种约定由变量取倒数互换。当负指标处各项为零时，它就是普通幂级数形式的生成函数。

## 与 Fourier 级数的关系

若 $\sum_n|c_n|<\infty$，在单位圆上代入 $z=e^{2\pi ix}$ 就得到[Fourier 级数（Fourier series）](Fourier-series.md) $\sum_n c_ne^{2\pi inx}$。例如 $c_n=a^n$ 对 $n\ge0$ 成立，负指标处为零，则 $|az|<1$ 时 $Zc(z)=1/(1-az)$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 236 页，§1.12.5。采用原书的正幂约定，单位圆参数直接代入求得。
