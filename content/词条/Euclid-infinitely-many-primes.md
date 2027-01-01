---
title: "Euclid 的素数无穷定理（Euclid’s theorem on the infinitude of primes）"
aliases:
  - "Euclid 的素数无穷定理"
  - "Euclid’s theorem on the infinitude of primes"
  - "素数有无穷多个"
  - "Infinitude of primes"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



无论给出哪一张有限素数表，都有一个素数不在表中。[^1]

## 定理

正素数有无穷多个。

> [!proof]- 证明
> 给出有限个素数 $p_1,\ldots,p_k$，令 $N=p_1\cdots p_k+1$。$N>1$，所以有一个素因子 $q$。每个 $p_j$ 除 $N$ 的余数为 $1$，从而 $q$ 不等于任何 $p_j$。

## 构造出的整数未必是素数

取 $2,3,5,7,11,13$，则 $N=30031=59\cdot509$。只需从中取出新素因子。

## 与列举的关系

对自然数的有限表取最大值后加一，说明自然数没有最大元，也不能由有限表列尽。素数表中用乘积加一达到相同目的。两者都不排除按自然数顺序作无穷列举。可对照[对角论证（Diagonal argument in set theory）](Diagonal-argument.md)中排除整个可数列举的情形。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.15，第 518–520 页，Propositions 3.15.1–3.15.3。区别有限列举与可数列举。
