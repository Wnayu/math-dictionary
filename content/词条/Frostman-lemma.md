---
title: "Frostman 引理（Frostman's lemma）"
aliases:
  - "Frostman 引理"
  - "Frostman's lemma"
  - "Frostman 测度"
  - "Frostman measure"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



要证明一个集合的[Hausdorff 维数（Hausdorff dimension）](Hausdorff-dimension.md)至少为 $s$，可以在集合上构造一个不会把太多质量集中在小球中的测度。Frostman 引理给出了反方向。[^1]

## 测度条件

设 $E\subset\mathbb R^n$ 紧，$s\ge0$。若 $\mathcal H^s(E)>0$，则存在支撑在 $E$ 上的 Borel 概率测度 $\mu$ 和常数 $C<\infty$，使
$$
\mu(B(x,r))\le Cr^s\qquad(x\in\mathbb R^n,\ 0<r<1).
$$
这里把原书的非零有限测度除以总质量。具有上述增长上界的测度称为 Frostman 测度。

## 由测度得到维数下界

> [!proof]- 证明
> 对每个 $\delta<1$ 和任意半径不超过 $\delta$ 的球覆盖，
> $$
> 1=\mu(E)\le\sum_j\mu(B(x_j,r_j))\le C\sum_j r_j^s.
> $$
> 取下确界，得 $h_{s,\delta}(E)\ge1/C$，再令 $\delta\downarrow0$。所以 $\mathcal H^s(E)>0$，进而 $\dim_HE\ge s$。

## 例

在三分 Cantor 集上给第 $k$ 层的每个基本区间质量 $2^{-k}$。若 $3^{-k-1}<r\le3^{-k}$，长度 $2r$ 的区间至多遇到常数个第 $k$ 层区间。由于 $2^{-k}=(3^{-k})^{\log 2/\log 3}$，上式对 $s=\log 2/\log 3$ 成立。结合基本区间的覆盖就得到确切维数。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.15，第 306–309 页，Exercise 1.15.17 和 Lemma 1.15.7。全文以球质量的上界表达指数。
