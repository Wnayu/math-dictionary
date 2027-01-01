---
title: "Schrödinger 核（Schrödinger kernel）"
aliases:
  - "Schrödinger 核"
  - "Schrödinger kernel"
  - "自由 Schrödinger 方程"
  - "Free Schrödinger equation"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对方程 $\partial_t u=i\Delta u$，每个空间频率的模长保持不变。这一点可以从解的 Fourier 表示直接读出。[^1]

## 解公式

设 $f\in\mathcal S(\mathbb R^d)$。若 $u(0)=f$，则
$$
\widehat u(t,\xi)=e^{-4\pi^2it|\xi|^2}\widehat f(\xi).
$$
对实数 $t\ne0$，其空间表示为 $u(t)=K_t*f$，其中
$$
K_t(z)=(4\pi it)^{-d/2}\exp\left(\frac{i|z|^2}{4t}\right).
$$
复幂用主值对数确定，故 $i t$ 的辐角为 $\operatorname{sgn}(t)\pi/2$。可先将[热核（Heat kernel）](Heat-kernel.md)中的时间换成 $\varepsilon+it$，再令 $\varepsilon\downarrow0$。

## 两个范数

由[Plancherel 定理（Plancherel theorem）](Plancherel-theorem.md)，
$$
\|u(t)\|_2=\|f\|_2.
$$
另一方面 $|K_t(z)|=(4\pi|t|)^{-d/2}$，从而 $\|u(t)\|_\infty\le (4\pi|t|)^{-d/2}\|f\|_1$。前一式给出总平方积分守恒，后一式描述点值的衰减。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.13，第 265 页，Exercise 1.13.39。用位移变量书写卷积核。
