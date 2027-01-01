---
title: "von Mangoldt 函数（Von Mangoldt function）"
aliases:
  - "von Mangoldt 函数"
  - "Von Mangoldt function"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



von Mangoldt 函数只在素数幂上非零，并且同一素数的所有正整数次幂具有相同的权重。[^1]

## 定义

对正整数 $n$，置
$$
\Lambda(n)=
\begin{cases}
\log p,&n=p^k,\ p\text{ 为素数},\ k\ge1,\\
0,&\text{其他情形}.
\end{cases}
$$
例如 $\Lambda(8)=\log2$，$\Lambda(12)=0$，$\Lambda(1)=0$。

## 除数恒等式

若 $n=\prod_p p^{a_p}$，则
$$
\sum_{d\mid n}\Lambda(d)=\sum_p a_p\log p=\log n .
$$
对 $12$ 求和时，有贡献的除数为 $2,4,3$，得到 $2\log2+\log3$。

## Dirichlet 级数

在 $\operatorname{Re}s>1$ 内，从[Riemann ζ 函数（Riemann zeta function）](Riemann-zeta.md)的 Euler 乘积出发，
$$
-\frac{\zeta'(s)}{\zeta(s)}=\sum_p\sum_{k\ge1}\frac{\log p}{p^{ks}}
=\sum_{n\ge1}\frac{\Lambda(n)}{n^s}.
$$
这解释了为什么研究素数分布时常先对素数幂计数。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.8，第 451–452 页，式 (3.42) 的系数及其与素数的关系。§3.12，第 483–485 页，素数定理的加权表述。
