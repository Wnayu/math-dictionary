---
title: "多项式的倍增估计（Doubling bound for polynomials）"
aliases:
  - "多项式的倍增估计"
  - "Doubling bound for polynomials"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



控制一个有界区间上的多项式，就可以控制同心放大区间上的取值。放大倍数所带的幂次由次数决定。[^1]

## 估计

设 $P$ 是次数至多 $k$ 的多项式，$k\ge1$。设 $I=[x_0-r,x_0+r]$，$r>0$，并令 $NI=[x_0-Nr,x_0+Nr]$。则对 $N\ge1$，
$$
\sup_{NI}|P|\le(2eN)^k\sup_I|P|.
$$

> [!proof]- 证明
> 作仿射换元化归到 $I=[-1,1]$。取 $t_j=-1+2j/k$，$0\le j\le k$。在 Lagrange 插值公式中，第 $j$ 个基函数的分母绝对值为 $(2/k)^k j!(k-j)!$，分子在 $[-N,N]$ 上至多为 $(2N)^k$。
>
> 因而各基函数的绝对值之和不超过
> $$
> (kN)^k\sum_{j=0}^k\frac{1}{j!(k-j)!}
> =\frac{(2kN)^k}{k!}\le(2eN)^k .
> $$
> 这里用到 $k!\ge(k/e)^k$。

## 次数的作用

取 $P(x)=x^k$、$I=[-1,1]$，放大后的最大模恰增为 $N^k$ 倍。[Hardy 不确定性原理（Hardy uncertainty principle）](Hardy-uncertainty.md)的实变量论证将这种估计用于 Fourier 变换的 Taylor 多项式。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.6，第 361–363 页，Lemma 2.6.4。以下以等距插值节点给出同型估计。
