---
title: "试验函数（Test function in analysis）"
aliases:
  - "试验函数"
  - "Test function in analysis"
  - "测试函数"
  - "光滑紧支集函数"
  - "Smooth function with compact support"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在 $\mathbb R^d$ 上，试验函数是支集紧的无限次连续可微函数。记全体复值试验函数为 $\mathcal D(\mathbb R^d)=C_c^\infty(\mathbb R^d)$。[^1]

## 一个例子

取
$$
b(x)=
\begin{cases}
\exp(-1/(1-|x|^2)),&|x|<1,\\
0,&|x|\ge1.
\end{cases}
$$
在开球内重复求导，所得各项都是多项式、$(1-|x|^2)$ 的负整数次幂和 $b(x)$ 的乘积。由于 $u^{-m}e^{-1/u}\to0$（$u\downarrow0$），各阶导数在边界上都延拓为零。

## 收敛

固定紧集 $K$，在支集包含于 $K$ 的函数空间 $\mathcal D_K$ 上用半范数
$$
p_m(f)=\max_{|\alpha|\le m}\sup_x|\partial^\alpha f(x)|,\qquad m=0,1,\ldots
$$
给出光滑拓扑。原书在并空间上讨论由这些子空间诱导的终拓扑。在常用的局部凸归纳极限拓扑下，线性泛函的连续性也可以在每个 $\mathcal D_K$ 上分别检验。

序列 $f_n$ 在 $\mathcal D$ 中趋于零，恰好要求所有支集都包含于同一个紧集，且对每个 $m$ 都有 $p_m(f_n)\to0$。例如 $n^{-1}b(x-ne_1)$ 满足后一个条件，却不满足前一个条件。这个区别影响[分布（Distribution in analysis）](Distribution-analysis.md)的定义。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.13，第 241–244 页，Smooth functions with compact support 和 Exercises 1.13.1–1.13.4。
