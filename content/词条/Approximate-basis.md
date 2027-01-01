---
title: "近似基（Approximate basis）"
aliases:
  - "近似基"
  - "Approximate basis"
  - "有理数的高度"
  - "Height of a rational number"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在有理数域上，有限多个向量的张成空间有有限基。原书给出一种有限尺度版本，同时限制生成所需的系数复杂度，并排除复杂度不超过某个阈值的线性关系。[^1]

## 高度

若 $a/b$ 为既约有理数且 $b>0$，令其高度为 $\max(|a|,b)$。有限有理数列的高度取各项高度的最大值。

## 两种尺度

在有理向量空间中给定 $v_1,\ldots,v_n$ 和正整数值函数 $F$，可以选出子族 $w_1,\ldots,w_k$ 与整数 $M\ge1$，其中 $M$ 的上界只依赖 $F,n$，并且

- 每个 $v_j$ 都是 $w_i$ 的有理线性组合，系数高度至多为 $M$。
- $w_i$ 之间没有系数高度至多为 $F(M)$ 的非平凡有理线性关系。

全为零时取 $k=0$。若要求从原族中选出至少一个向量，任取一个零向量就给出系数为 $1$ 的非平凡关系。原书另讨论允许对有限范围内整数作唯一除法的交换群。

## 有限下降

> [!proof]- 证明思路
> 从全部向量开始。若当前有高度至多 $F(M)$ 的非平凡关系，就用它消去一个系数不为零的向量，并把已有表达式全部改写。有限次有理数四则运算后，新系数高度有只依赖 $n,M,F(M)$ 的上界。按该上界更新 $M$。每一步至少删去一个向量，因而至多重复 $n$ 次。

所得子族有可能存在高度更大的关系。与通常线性无关性的差别正在于这里只排除了指定高度以内的关系。参见[多项式正则性引理（Polynomial regularity lemma）](Polynomial-regularity.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.11，第 635–642 页，Theorems 4.11.1–4.11.2。零向量族允许以空基生成。
