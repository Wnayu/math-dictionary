---
title: "分布的张量积（Tensor product of distributions）"
aliases:
  - "分布的张量积"
  - "Tensor product of distributions"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在两个变量上分别作用的[分布（Distribution in analysis）](Distribution-analysis.md)可以合成乘积空间上的分布。[^1]

## 定义

设 $S$ 和 $T$ 分别是 $\mathbb R^m$ 和 $\mathbb R^n$ 上的分布。其张量积由
$$
\langle\varphi,S\otimes T\rangle
=\left\langle x\mapsto\langle y\mapsto\varphi(x,y),T\rangle,S\right\rangle
$$
给出，其中 $\varphi\in C_c^\infty(\mathbb R^{m+n})$。内层结果作为 $x$ 的函数具有紧支集，并可在配对内逐次求导。交换两个变量的作用顺序得到相同的值。

## 分离变量

若 $\varphi(x,y)=f(x)g(y)$，则上式成为 $\langle f,S\rangle\langle g,T\rangle$。特别地，
$$
\delta_a\otimes\delta_b=\delta_{(a,b)},\qquad
\langle\varphi,\delta'_a\otimes\delta_b\rangle
=-\partial_x\varphi(a,b)
$$
其中第二式取 $m=1$。两个局部可积函数 $u,v$ 的张量积由 $(x,y)\mapsto u(x)v(y)$ 给出，这可在紧支集上用 Fubini 定理核对。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.13，第 256–257 页，Exercise 1.13.27。
