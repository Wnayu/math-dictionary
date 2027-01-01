---
title: "算子列的逐点范数收敛（Pointwise norm convergence of operators）"
aliases:
  - "算子列的逐点范数收敛"
  - "Pointwise norm convergence of operators"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



研究一列算子在每个向量上的极限时，先在稠密子集上验证收敛往往比较容易。要把结论推广到所有向量，需要分别控制逼近误差和极限的存在。[^1]

## 定理

设 $X,Y$ 都是[Banach 空间（Banach spaces）](Normed-space.md)，$T_n:X\to Y$ 为有界线性算子。下列条件等价。

1. 对每个 $x\in X$，$T_nx$ 在 $Y$ 中按范数收敛。
2. 存在有界线性算子 $T:X\to Y$，使每个 $x$ 都满足 $\|T_nx-Tx\|_Y\to0$。
3. $M=\sup_n\|T_n\|_{\mathrm{op}}<\infty$，并且存在稠密子集 $D\subseteq X$，使每个 $d\in D$ 的像列 $T_nd$ 在 $Y$ 中收敛。

> [!proof]- 证明
> 第一条推出每个像列有界，故由[一致有界原理（Uniform boundedness principle）](Normed-space.md#一致有界原理)得 $M<\infty$，取 $D=X$ 即有第三条。
>
> 假设第三条成立。对任意 $x\in X,d\in D$，
> $$
> \|T_nx-T_mx\|\le2M\|x-d\|+\|T_nd-T_md\|.
> $$
> 先选 $d$ 使第一项任意小，再取充分大的 $n,m$ 控制第二项。由 $Y$ 完备可定义 $Tx=\lim_nT_nx$。传递到极限知 $T$ 线性，$\|Tx\|\le M\|x\|$。这得到第二条，第二条直接推出第一条。

## 值域不完备时

原推论只要求 $Y$ 为赋范空间。取 $X=\ell^2$，$Y=c_{00}$ 为有限支撑序列构成的子空间，赋予 $\ell^2$ 范数。令 $T_n$ 只保留前 $n$ 个坐标。则 $\|T_n\|=1$，对 $d\in c_{00}$ 最终 $T_nd=d$，且 $c_{00}$ 在 $\ell^2$ 中稠密。但 $x=(2^{-j})_{j\ge1}$ 的像列在 $\ell^2$ 中收敛于 $x\notin Y$，所以在 $Y$ 中没有极限。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.7，第 95–97 页，Theorem 1.7.5 与 Corollary 1.7.7。下文对由稠密子集收敛推出处处收敛的方向补充值域完备性，并给出反例。
