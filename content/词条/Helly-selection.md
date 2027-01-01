---
title: "Helly 选择定理（Helly’s selection theorem）"
aliases:
  - "Helly 选择定理"
  - "Helly’s selection theorem"
  - "Helly 选取定理"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



实直线上总变差一致有界且在一点上一致有界的函数列，可以抽出逐点收敛的子列。[^1]

## 定理

设 $f_n:\mathbb R\to\mathbb R$ 是[有界变差函数（Functions of bounded variation）](Bounded-variation.md)，并且
$$
\sup_n \operatorname{Var}_{\mathbb R}(f_n)<\infty,\qquad
\sup_n |f_n(x_0)|<\infty
$$
对某个固定 $x_0$ 成立。则有子列在每个 $x\in\mathbb R$ 处收敛到同一个有界变差函数 $f$ 的相应函数值。

> [!proof]- 证明
> 一点有界和变差界给出全体函数值的一致界。令 $v_n(x)$ 为 $f_n$ 在 $(-\infty,x]$ 上的总变差。$v_n$ 与 $v_n-f_n$ 都是单调不减且一致有界的函数列。对这两列同时作以下抽取。
>
> 在有理点上用对角法选出收敛子列。每个实数 $x$ 左边的有理点极限的上确界，不超过右边的有理点极限的下确界。两者不等的点至多可数，因为相应的非空开区间两两不交。对这些例外点再取对角子列，其余点由单调性夹逼。两列极限之差即为 $f$。对每个有限分割取极限，再取上确界即可保留变差界。

## 原题中一致收敛的反例

合订稿要求在每个紧集上一致收敛。取 $f_n=\mathbf1_{[1/n,\infty)}$，它们的变差均为 $1$，并且 $f_n(0)=0$。但任意两个不同的函数在 $[0,1]$ 上的一致距离都是 $1$。因此连一致 Cauchy 子列也不存在。若另有等度连续性，可用[Arzelà–Ascoli 定理（Arzelà–Ascoli theorem）](Arzela-Ascoli-theorem.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.10，第 171 页，Exercise 1.10.30。按逐点收敛表述，原题的更强结论见下方反例。
