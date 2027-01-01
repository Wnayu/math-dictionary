---
title: "Loomis–Whitney 不等式（Loomis–Whitney inequality）"
aliases:
  - "Loomis–Whitney 不等式"
  - "Loomis–Whitney inequality"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



当若干因子各自少依赖一个不同的坐标时，就可以在整个空间上估计它们的乘积。[^1]

## 函数形式

设 $d\ge2$，$\pi_i:\mathbb R^d\to\mathbb R^{d-1}$ 删去第 $i$ 个坐标。对 $0<p\le\infty$，若 $f_i\in L^p(\mathbb R^{d-1})$，则
$$
\left\|\prod_{i=1}^d f_i(\pi_i x)\right\|_{p/(d-1)}
\le\prod_{i=1}^d\|f_i\|_p .
$$
当指数小于 $1$ 时，这里的 $L^r$ 量按 $(\int |f|^r)^{1/r}$ 解释。

## 体积形式

令 $E$ 为紧集，取 $p=d-1$，$f_i=\mathbf1_{\pi_i E}$，则左边的被积函数在 $E$ 上等于 $1$。因此
$$
|E|^{d-1}\le\prod_{i=1}^d|\pi_i E|.
$$
对平行于坐标轴的长方体，每条边长在右端恰好出现 $d-1$ 次，达到等号。

## 与一阶导数的联系

对 $u\in C_c^\infty$ 沿第 $i$ 条坐标线积分，得 $|u(x)|\le g_i(\pi_i x)$，其中 $g_i=\int_{\mathbb R}|\partial_i u|\,dx_i$。将 $d$ 个不等式相乘后取 $1/(d-1)$ 次幂再积分，用函数形式便得端点[Sobolev 嵌入定理（Sobolev embedding theorem）](Sobolev-embedding.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.14，第 282–283 页，Exercise 1.14.21 和 Lemma 1.14.9 的证明。
