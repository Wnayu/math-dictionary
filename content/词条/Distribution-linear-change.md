---
title: "分布的线性换元（Linear changes of variable for distributions）"
aliases:
  - "分布的线性换元"
  - "Linear changes of variable for distributions"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



要让分布的换元与普通函数的复合一致，需要同时改变试验函数的自变量和积分的体积因子。[^1]

## 定义

令 $L:\mathbb R^d\to\mathbb R^d$ 为可逆线性映射，$T$ 为[分布（Distribution in analysis）](Distribution-analysis.md)。定义
$$
\langle\varphi,T\circ L\rangle
=|\det L|^{-1}\langle\varphi\circ L^{-1},T\rangle .
$$
若 $T$ 由局部可积的 $g$ 给出，右侧就是 $\int\varphi(x)g(Lx)\,dx$。

## 例

取 $T=\delta_0$，则 $\varphi(L^{-1}0)=\varphi(0)$，故
$$
\delta_0\circ L=|\det L|^{-1}\delta_0.
$$
特别在一维，$\delta_0(ax)=|a|^{-1}\delta_0(x)$，$a\ne0$。行列式前面的绝对值不能省略。

## 可逆性的作用

合订稿题干只说线性变换，但若 $L$ 奇异，上式中的 $L^{-1}$ 和 $|\det L|^{-1}$ 都无定义。即使只考虑由局部可积函数给出的分布，沿零映射复合也会强行取某一点的函数值，而这个值并不由几乎处处等价类决定。可与[Fourier 变换的线性换元（Fourier transform under linear changes of variable）](Fourier-change.md)比较。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.13，第 255–256 页，Exercise 1.13.26。公式中出现逆矩阵，须假定可逆。
