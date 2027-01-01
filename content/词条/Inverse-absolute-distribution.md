---
title: "绝对值倒数的分布解释（Distributional interpretations of the reciprocal absolute value）"
aliases:
  - "绝对值倒数的分布解释"
  - "Distributional interpretations of the reciprocal absolute value"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在实直线上，$1/|x|$ 在原点附近不可积。对称地挖去一个小区间，两侧的发散方向相同，不能像 $1/x$ 的[柯西主值（Cauchy principal value）](Principal-value.md)那样抵消。[^1]

## 减去原点处的函数值

固定 $r>0$。对 $\varphi\in C_c^\infty(\mathbb R)$ 规定
$$
\begin{aligned}
\langle\varphi,\lambda_r\rangle
={}&\int_{|x|<r}\frac{\varphi(x)-\varphi(0)}{|x|}\,dx\\
&+\int_{|x|\ge r}\frac{\varphi(x)}{|x|}\,dx .
\end{aligned}
$$
这是一个[分布（Distribution in analysis）](Distribution-analysis.md)。第一项绝对值不超过 $2r\|\varphi'\|_\infty$，第二项在支集包含于给定紧集时可由常数倍的 $\|\varphi\|_\infty$ 控制。支集避开零点时，作用与对 $1/|x|$ 积分相同。

## 尺度的影响

直接相减得
$$
\lambda_s-\lambda_r=-2\log(s/r)\,\delta_0 .
$$
因此只规定在原点之外的取值，并不能确定原点附近的分布延拓。

> [!proof]- 为什么不能用 Radon 测度表示
> 若表示测度存在，则在每个区间 $(a,1)$，$0<a<1$ 上，它必须等于 $dx/x$。因此在紧集 $[0,1]$ 上的总变差至少为 $\log(1/a)$。令 $a\downarrow0$，与局部有限性矛盾。局部可积函数也不能给出这一分布。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.13，第 247–248 页，Exercise 1.13.13。
