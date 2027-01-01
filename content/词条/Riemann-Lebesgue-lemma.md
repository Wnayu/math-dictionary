---
title: "Riemann–Lebesgue 引理（Riemann–Lebesgue lemma）"
aliases:
  - "Riemann–Lebesgue 引理"
  - "Riemann–Lebesgue lemma"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



如果函数绝对可积，它与频率越来越高的复指数相乘后，积分趋于零。[^1]

## 引理

设 $G$ 为局部紧交换群。对 $f\in L^1(G)$，[Fourier 变换（Fourier transform）](Fourier-transform.md) $\widehat f$ 连续且在无穷远处消失。即给定 $\varepsilon>0$，存在紧集 $K\subset\widehat G$，使 $\xi\notin K$ 时 $|\widehat f(\xi)|<\varepsilon$。

> [!proof]- 欧氏空间中的证明
> 若 $\xi_n\to\xi$，被积函数逐点收敛且模由 $|f|$ 控制，所以连续性来自[控制收敛定理（Dominated convergence theorem）](Dominated-convergence-theorem.md)。
>
> 对 $\xi\ne0$，令 $h=\xi/(2|\xi|^2)$，则 $e^{-2\pi i\xi\cdot h}=-1$。由平移公式，
> $$
> 2|\widehat f(\xi)|=|\widehat{f-\tau_h f}(\xi)|
> \le\|f-\tau_h f\|_1.
> $$
> 随着 $|\xi|\to\infty$，有 $h\to0$。紧支集连续函数平移后在 $L^1$ 中趋于原函数，再用这类函数的稠密性就得到右端趋于零。

## 有限测度的区别

把可积函数换成有限测度，衰减结论可能失效。[Dirac 测度（Dirac measure）](Dirac-measure.md) $\delta_0$ 的[Fourier–Stieltjes 变换（Fourier–Stieltjes transform）](Fourier-Stieltjes-transform.md)恒为 $1$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 215–216 页，Exercise 1.12.11。欧氏空间的衰减证明采用平移法。
