---
title: "Lp 完备性（Completeness of Lp）"
aliases: ["Riesz-Fischer theorem", "Riesz–Fischer theorem", "Lp completeness", "Lp 完备性"]
tags: [measure-theory]
type: theorem
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



Lp 完备性意味着：只要一列函数在积分范数下彼此足够接近，就存在同一空间中的极限。这里的“完备”是函数空间的[度量完备性（metric completeness）](Metric-space.md)，与[测度空间完备性（completeness of a measure space）](Complete-measure.md)含义不同。[^2][^1]

## 定理

任意测度空间上，$1\le p\le\infty$ 时 [Lp 空间（Lp space）](Lp-space.md)是[Banach 空间（Banach space）](Normed-space.md)，即在其范数度量下完备；下文 $\|\cdot\|_p$、$L^p$ 均相对于该空间的测度 $\mu$。

**注**：底层测度无需 $\sigma$-有限，也无需完备。

> [!proof]- 可求和差分与单调收敛
> 先设 $1\le p<\infty$。从 [Cauchy 列（Cauchy sequence）](Metric-space.md) $(f_n)$ 中递归选出子列，使 $\|f_{n_{k+1}}-f_{n_k}\|_p\le2^{-k}$。取各项的可测代表，记 $u_k=f_{n_{k+1}}-f_{n_k}$、$G_N=\sum_{k=1}^N|u_k|$。由 [Minkowski 不等式（Minkowski inequality）](Minkowski-inequality.md)，
> $$
> \|G_N\|_p\le\sum_{k=1}^N\|u_k\|_p\le\sum_{k=1}^N2^{-k}\le1.
> $$
> $G_N\uparrow G=\sum_k|u_k|$，故 $G_N^p\uparrow G^p$。由单调收敛，$\int G^p=\lim_N\int G_N^p\le1$，所以 $G\in L^p$ 且 $G<\infty$ 几乎处处。于是差分级数几乎处处绝对收敛，令
> $$
> f=f_{n_1}+\sum_{k=1}^{\infty}u_k
> $$
> 于该可测满测度集上成立，并在其可测零集补集上取零，得到可测函数。由 $|f|\le|f_{n_1}|+G$ 几乎处处，$f\in L^p$。
> 对 $K\ge1$，有 $|f-f_{n_K}|\le H_K:=\sum_{k=K}^{\infty}|u_k|$ 几乎处处。先对 $H_K$ 的有限部分和用 Minkowski，再用单调收敛，得到
> $$
> \|f-f_{n_K}\|_p\le\|H_K\|_p
> \le\sum_{k=K}^{\infty}\|u_k\|_p
> \le\sum_{k=K}^{\infty}2^{-k}\longrightarrow0.
> $$
> 也可由 $H_K^p\to0$ 且 $H_K^p\le G^p\in L^1$ 直接使用控制收敛。最后给定 $\varepsilon>0$，先取 $K$ 大使 $\|f-f_{n_K}\|_p<\varepsilon/2$ 且 $n_K$ 位于 Cauchy 尾部，再对足够大的 $n$ 用
> $$
> \|f_n-f\|_p\le\|f_n-f_{n_K}\|_p+\|f_{n_K}-f\|_p<\varepsilon.
> $$
>
> 对 $p=\infty$，同样选子列，并在可数个异常零集的并以外逐点满足差分上界 $2^{-k}$，故[一致收敛（uniformly convergent）](Metric-space.md)到本质有界可测函数；再用 Cauchy 性恢复全列。

## 从 Cauchy 列到可求和的误差

设 $1\le p<\infty$。选子列满足 $\|f_{n_{k+1}}-f_{n_k}\|_p\le2^{-k}$。由三角不等式与单调收敛，$G=\sum_{k\ge1}|f_{n_{k+1}}-f_{n_k}|$ 满足 $\|G\|_p\le1$。因此几乎处处差分级数绝对收敛，且从第 $m$ 项起的尾和范数至多为 $2^{1-m}$。原列的 Cauchy 性再把子列极限传回整列。

## 范数收敛与逐点极限

范数收敛一般只保证存在[几乎处处收敛子列（almost everywhere convergent subsequence）](Subsequence-principle.md)，不保证原列逐点收敛。简单函数稠密并不表示简单函数空间完备：例如 $[0,1]$ 在[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)下，函数 $x\mapsto x$ 的分层简单逼近在 $L^p$ 中收敛，而极限不是简单函数。

## 拟范数情形

$0<p<1$ 时，用 $d(f,g)=\int_X|f-g|^p\,d\mu$ 的度量仍有完备性，证明将差分的 $p$ 次积分取可求和子列即可。

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，Proposition 2.14；Exercise 2.5(i)。

[^2]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订草稿。§1.3，Proposition 1.3.7，第 38 页。
