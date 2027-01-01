---
title: "Tietze 延拓定理（Tietze extension theorem）"
aliases:
  - "Tietze 延拓定理"
  - "Tietze extension theorem"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



闭集上给定的连续函数能否延拓到整个空间，并保持原来的取值范围？[^1]

## 定理

设 $X$ 为[正规空间（Normal space）](Urysohn-lemma.md)，$K\subset X$ 闭，$a\le b$ 为实数。对任意连续函数 $f:K\to[a,b]$，存在连续函数 $F:X\to[a,b]$ 使 $F|_K=f$。

> [!proof]- 证明
> 经平移与伸缩，只需讨论 $[-1,1]$，常值情形直接延拓。若连续函数 $r:K\to[-M,M]$，则 $\{r\le-M/3\}$ 与 $\{r\ge M/3\}$ 是 $X$ 的两个不交闭集。
>
> 由[Urysohn 引理（Urysohn’s lemma）](Urysohn-lemma.md)，可取连续的 $g:X\to[-M/3,M/3]$ 在前一个闭集上为 $-M/3$，在后一个闭集上为 $M/3$。分三段可知 $\|r-g|_K\|_\infty\le2M/3$。
>
> 从 $r=f$ 开始，依次对残差作此构造。第 $j$ 步所得函数满足 $\|g_j\|_\infty\le(2/3)^j/3$，$j=0,1,\ldots$。级数 $\sum_j g_j$ 一致收敛，和函数绝对值至多为 $1$，在 $K$ 上与 $f$ 的误差为零。

## 闭性为何重要

在 $X=[0,1]$ 中取 $K=(0,1]$。连续函数 $f(x)=\sin(1/x)$ 沿两个趋于零的序列分别取值 $1$ 和 $-1$。它没有到 $X$ 的连续延拓。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.10，第 152–154 页，Theorem 1.10.5。采用取值在有界闭区间内的版本。
