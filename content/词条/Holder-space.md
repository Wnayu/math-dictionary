---
title: "Hölder 空间（Hölder space）"
aliases:
  - "Hölder 空间"
  - "Hölder space"
  - "Lipschitz 函数"
  - "Lipschitz function"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



设 $0<\alpha\le1$。Hölder 连续性给出函数振幅随两点距离缩小而衰减的幂次。[^1]

## 定义

在 $\mathbb R^d$ 上令
$$
[f]_\alpha=\sup_{x\ne y}\frac{|f(x)-f(y)|}{|x-y|^\alpha}.
$$
$[f]_\alpha<\infty$ 称为 $\alpha$ 阶 Hölder 连续。常函数的这一量为零，故它是半范数。按原书全空间的约定，$C^{0,\alpha}$ 还要求 $f$ 有界，范数为 $\|f\|_\infty+[f]_\alpha$。

当 $\alpha=1$ 时，所得差分条件就是 Lipschitz 条件。一般映射的定义见[Hölder 连续（Hölder continuity）](Metric-space.md#Hölder%20连续)。例如 $x\mapsto x$ 在实线上 Lipschitz 连续，但没有有限的全空间上确界范数。

## 高阶情形

$C^{k,\alpha}$ 要求 $k$ 阶及以下的导数有界连续，且每个 $k$ 阶偏导数都 $\alpha$ 阶 Hölder 连续。此处 $k$ 为非负整数。

## 指数不能任意提高

在 $[0,1]$ 上，$0<\alpha<1$ 时 $f(x)=x^\alpha$ 满足 $[f]_\alpha=1$，因为 $(s+t)^\alpha\le s^\alpha+t^\alpha$。若 $\beta>\alpha$，取 $y=0$ 后相应的商是 $x^{\alpha-\beta}$，在原点附近无界。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.14，第 269–274 页，Hölder spaces 小节，特别是 pp. 271–273。
