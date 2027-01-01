---
title: "分布与光滑函数的乘积（Product of a distribution and a smooth function）"
aliases:
  - "分布与光滑函数的乘积"
  - "Product of a distribution and a smooth function"
  - "分布的乘积法则"
  - "Product rule for distributions"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



一般的分布不能逐点相乘。对于光滑函数，可以把乘法移到试验函数上，进而定义它和分布的乘积。[^1]

## 定义

设 $T$ 是 $\mathbb R^d$ 上的[分布（Distribution in analysis）](Distribution-analysis.md)，$a\in C^\infty(\mathbb R^d)$。规定
$$
\langle\varphi,aT\rangle=\langle a\varphi,T\rangle
\qquad(\varphi\in C_c^\infty(\mathbb R^d)).
$$
因为 $a\varphi$ 仍是试验函数，且在固定紧集上每一阶导数均可用 $\varphi$ 的有限阶导数控制，所得泛函连续。

## 乘积法则

对每个坐标 $j$，有 $\partial_j(aT)=a\,\partial_j T+(\partial_j a)T$。

> [!proof]- 证明
> 由[分布导数（Distributional derivative）](Distributional-derivative.md)的定义，
> $$
> \begin{aligned}
> \langle\varphi,\partial_j(aT)\rangle
> &=-\langle a\,\partial_j\varphi,T\rangle\\
> &=-\langle\partial_j(a\varphi),T\rangle
>   +\langle(\partial_j a)\varphi,T\rangle.
> \end{aligned}
> $$
> 右端恰为所需的两项。

## 例

在实直线上 $x\delta_0=0$。对这个等式求导，得到 $\delta_0+x\delta'_0=0$。因此虽然 $x$ 在原点为零，仍有 $x\delta'_0=-\delta_0$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.13，第 252–253 页，Exercise 1.13.20 及其前的定义。
