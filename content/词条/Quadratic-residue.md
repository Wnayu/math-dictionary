---
title: "二次剩余（Quadratic residue）"
aliases:
  - "二次剩余"
  - "Quadratic residue"
  - "二次非剩余"
  - "Quadratic nonresidue"
  - "最小二次非剩余"
  - "Least quadratic nonresidue"
  - "Legendre 符号"
  - "Legendre symbol"
  - "二次互反律"
  - "Quadratic reciprocity"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



给定奇素数 $p$，对不被 $p$ 整除的整数 $a$，若 $x^2\equiv a\pmod p$ 有解，则称 $a$ 为模 $p$ 的二次剩余，否则称为二次非剩余。[^1]

## Legendre 符号

$$
\left(\frac ap\right)=
\begin{cases}
0,&p\mid a,\\
1,&a\text{ 是非零二次剩余},\\
-1,&a\text{ 是二次非剩余}.
\end{cases}
$$
这是模 $p$ 的二次[Dirichlet 特征（Dirichlet character）](Dirichlet-character.md)。最小二次非剩余是使这个符号取 $-1$ 的最小正整数。

## 例

模 $7$ 时 $1^2,2^2,3^2$ 的剩余为 $1,4,2$，而 $4,5,6$ 是上述三个数的相反数，所以非零平方类恰为 $\{1,2,4\}$。最小二次非剩余为 $3$。

## 二次互反律

对两个不同奇素数 $p,q$，
$$
\left(\frac pq\right)\left(\frac qp\right)=
(-1)^{(p-1)(q-1)/4}.
$$
例如 $3,7$ 都模 $4$ 余 $3$，所以相应两个符号的乘积为 $-1$，和直接列举的结果相符。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.5，第 592–596 页，本节开头和 Character sums 小节对奇素数模数的约定。
