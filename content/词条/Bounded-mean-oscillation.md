---
title: "有界平均振荡（Bounded mean oscillation）"
aliases:
  - "有界平均振荡"
  - "Bounded mean oscillation"
  - "BMO"
  - "平均振荡"
  - "Mean oscillation"
  - "Fefferman–Stein 分解定理"
  - "Fefferman–Stein decomposition theorem"
  - "Hilbert 变换"
  - "Hilbert transform"
type: concept
tags: [measure-theory]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若一个函数在每个区间上偏离其局部平均值的幅度，取平均后都有共同的上界，就称它有界平均振荡。[^1]

## 定义

设 $f\in L^1_{\mathrm{loc}}(\mathbb R)$。对长度正且有限的区间 $I$，记 $f_I=|I|^{-1}\int_I f(x)\,dx$。称 $f\in\mathrm{BMO}(\mathbb R)$，若
$$
\|f\|_{\mathrm{BMO}}=
\sup_I\frac1{|I|}\int_I|f(x)-f_I|\,dx<\infty .
$$
这个量对加常数不变。把相差常数的函数识别后，它才是范数。

## 例

若 $f\in L^\infty$，则 $\|f\|_{\mathrm{BMO}}\le2\|f\|_\infty$。取 $f=\mathbf1_{(0,\infty)}$，设 $a=|I\cap(0,\infty)|/|I|$，平均振荡为 $2a(1-a)$。用以零为中心的区间就能达到上确界 $1/2$。

## 实直线上的分解

Fefferman–Stein 分解定理给出 $f=g+Hh$，其中 $g,h\in L^\infty(\mathbb R)$，$H$ 是 Hilbert 变换。对光滑紧支集函数，常用约定为
$$
Hh(x)=\frac1\pi\operatorname{p.v.}\int_{\mathbb R}\frac{h(y)}{x-y}\,dy.
$$
这里用到[柯西主值（Cauchy principal value）](Principal-value.md)。对于任意有界 $h$，还要处理无穷远处的积分。例如在核里加上 $\mathbf1_{\{|y|>1\}}/y$，使尾部可积。这样的规范化只影响常数，分解在模常数的空间中理解。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.7，第 108–109 页，Remark 1.7.23。下列公式说明该评注中的实直线记号。§1.14，第 282 页，临界 Sobolev 嵌入之后关于 BMO 的说明。
