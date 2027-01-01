---
title: "符号测度的 Riesz 表示定理（Riesz representation theorem for signed measures）"
aliases:
  - "符号测度的 Riesz 表示定理"
  - "Riesz representation theorem for signed measures"
  - "线性泛函的 Jordan 分解"
  - "Jordan decomposition for functionals"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若把正泛函的积分表示推广到任意有界实线性泛函，就要允许所用的测度取负值。[^1]

## 定理

设 $X$ 是局部紧、$\sigma$ 紧的 Hausdorff 空间。令 $C_c(X,\mathbb R)$ 取一致范数。对每个有界线性泛函 $I$，存在唯一总变差有限的符号 Radon 测度 $\mu$，使
$$
I(f)=\int_X f\,d\mu\qquad(f\in C_c(X,\mathbb R)).
$$
这里的有界性要求同一个 $C$ 对所有紧支集连续函数满足 $|I(f)|\le C\|f\|_\infty$。

> [!proof]- 由正泛函的表示定理推导
> 对 $f\ge0$ 定义 $I^+(f)=\sup_{0\le g\le f}I(g)$，上确界取遍 $C_c(X,\mathbb R)$ 中满足条件的 $g$。有 $0\le I^+(f)\le\|I\|\|f\|_\infty$。
>
> 若 $f,h\ge0$ 且 $0\le g\le f+h$，则 $g=\min(g,f)+(g-f)^+$，两项分别介于 $0,f$ 和 $0,h$ 之间。反过来两个允许的函数相加仍然允许。故 $I^+$ 在正锥上可加。它还正齐次，因而由作差延拓为正线性泛函，且 $|I^+(u)|\le I^+(|u|)$。令 $I^-=I^+-I$，也得到有界正线性泛函。
>
> 分别应用[正线性泛函的 Riesz 表示定理（Riesz representation theorem for positive linear functionals）](Riesz-representation-measure.md)并将两个有限正测度相减，即得所求表示。若有两个表示，把各自的正负部分移到等式两边，正测度表示的唯一性即给出结论。

## 为什么要求统一的常数

在 $\mathbb R$ 上，$f\mapsto\int f(x)\,dx$ 对支集固定在 $[-R,R]$ 中的函数满足界 $2R\|f\|_\infty$。取在此区间为一、在区间外线性降至零的非负连续函数，令 $R$ 增大，便知不存在统一的常数。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.10，第 158、164–165 页，Lemma 1.10.15、Exercise 1.10.16 及第 158 页关于一致范数的说明。
