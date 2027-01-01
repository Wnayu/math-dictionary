---
title: "分布（Distribution in analysis）"
aliases:
  - "分布"
  - "Distribution in analysis"
  - "广义函数"
  - "Generalised function"
  - "Schwartz 分布"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在分析学中，分布由它在所有[试验函数（Test function in analysis）](Test-function.md)上的取值确定。例如 Dirac 分布通过取点值来作用，不要求在该点指定一个无穷大的函数值。[^1]

## 定义

$\mathbb R^d$ 上的分布是 $\mathcal D=C_c^\infty(\mathbb R^d)$ 上的连续线性泛函。记作用为 $\langle\varphi,T\rangle$。连续性等价于对每个紧集 $K$，存在 $C_K<\infty$ 与非负整数 $m$，使得支集包含于 $K$ 的每个 $\varphi$ 都满足
$$
|\langle\varphi,T\rangle|\le C_K\max_{|\alpha|\le m}\|\partial^\alpha\varphi\|_\infty.
$$
这里 $m$ 可以依赖于 $K$。分布收敛是指对每个固定的 $\varphi$，这些取值逐点收敛。

## 配对的约定

沿用 Terence Tao 的约定，配对对试验函数线性。$g\in L^1_{\mathrm{loc}}$ 表示 $g$ 在每个紧集上绝对可积，它给出的分布写成
$$
\langle\varphi,T_g\rangle=\int\varphi(x)\overline{g(x)}\,dx .
$$
因此 $g\mapsto T_g$ 对标量共轭线性。实值计算中共轭可以省略。[Dirac 测度（Dirac measure）](Dirac-measure.md)给出 $\langle\varphi,\delta_a\rangle=\varphi(a)$。

## 正性

若实值试验函数的取值都为实数，称 $T$ 为实分布。若对每个非负试验函数都有 $\langle\varphi,T\rangle\ge0$，称 $T$ 非负。非负分布由正 Radon 测度给出。一般分布可以涉及导数，例如 $\langle\varphi,\delta'_0\rangle=-\varphi'(0)$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.13，第 245–248 页，Definition 1.13.1 及其后有关实分布和非负分布的习题。
