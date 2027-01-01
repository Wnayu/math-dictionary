---
title: "算子范数（Operator norm）"
aliases:
  - "算子范数"
  - "Operator norm"
  - "有界线性算子"
  - "Bounded linear operator"
  - "Banach 代数"
  - "Banach algebra"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



线性映射把单位球映到多大的集合中？算子范数给出所有像向量长度的最小上界。[^1]

## 定义

令 $X,Y$ 为同一标量域上的[赋范空间（Normed space）](Normed-space.md)。线性映射 $T:X\to Y$ 的算子范数为
$$
\|T\|_{\mathrm{op}}=\sup_{\|x\|_X\le1}\|Tx\|_Y.
$$
上式有限时称 $T$ 为有界线性算子（bounded linear operator）。这等价于 $T$ 在零点连续，也等价于 $T$ 在 $X$ 上连续。所有这样的映射组成的空间记为 $B(X\to Y)$。

> [!proof]- 连续性与有界性的等价性
> 若算子范数有限，则 $\|Tx-Ty\|\le\|T\|_{\mathrm{op}}\|x-y\|$。反之，若 $T$ 在零点连续，存在 $\delta>0$ 使 $\|u\|<\delta$ 时 $\|Tu\|<1$。对 $\|x\|\le1$ 取 $u=\delta x/2$，得 $\|Tx\|<2/\delta$。

## 复合与完备性

对可复合的有界算子有 $\|ST\|_{\mathrm{op}}\le\|S\|_{\mathrm{op}}\|T\|_{\mathrm{op}}$。若 $Y$ 完备，则 $B(X\to Y)$ 在算子范数下完备。特别地，若 $X$ 完备，$B(X\to X)$ 以复合为乘法构成 Banach 代数（Banach algebra），即具有结合、双线性乘法且乘积范数不超过两因子范数之积的 Banach 空间。

> [!proof]- 完备性
> 对算子范数下的 Cauchy 列 $(T_n)$，每个 $(T_nx)$ 都是 $Y$ 中的 Cauchy 列，故可定义线性映射 $Tx=\lim_nT_nx$。当 $m,n\ge N$ 且 $\|T_m-T_n\|_{\mathrm{op}}\le\varepsilon$ 时，对任意 $x$ 令 $m\to\infty$，得 $\|(T-T_n)x\|\le\varepsilon\|x\|$。于是 $T$ 有界且 $T_n$ 按算子范数收敛于 $T$。

## 例

在欧氏平面上令 $T(x,y)=(2x,y)$。由 $4x^2+y^2\le4(x^2+y^2)$ 得 $\|T\|_{\mathrm{op}}\le2$。取 $(1,0)$ 达到上界。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.5，第 63–64 页，Exercises 1.5.1–1.5.3。§1.3，第 42–43 页，Lemma 1.3.17。例中的矩阵用欧氏范数计算。
