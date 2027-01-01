---
title: "Siegel 定理（Siegel’s theorem）"
aliases:
  - "Siegel 定理"
  - "Siegel’s theorem"
  - "Dirichlet L 函数"
  - "Dirichlet L-function"
  - "Siegel 零点"
  - "Siegel zero"
  - "Siegel–Walfisz 定理"
  - "Siegel–Walfisz theorem"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



实本原 Dirichlet 特征的 $L$ 函数在 $1$ 处有怎样的下界，会影响算术级数中素数计数的误差估计。这里的有效性是指定理能否给出可计算的常数。[^1]

## L 函数与下界

对非主[Dirichlet 特征（Dirichlet character）](Dirichlet-character.md) $\chi$，$\operatorname{Re}s>1$ 时定义 $L(s,\chi)=\sum_{n\ge1}\chi(n)n^{-s}$。因非主特征按周期求和为零，部分和有界，故 $s=1$ 时级数也收敛。

对每个 $\varepsilon>0$，存在 $c_\varepsilon>0$，使每个模 $q$ 的非主实本原特征都满足
$$
L(1,\chi)\ge c_\varepsilon q^{-\varepsilon}.
$$
按原书的表述，若允许至多一个例外特征，可令下界常数有效。把可能的例外也纳入后，该论证给出的统一常数不再有效。

## 例外零点

Siegel 零点指实本原特征 $L$ 函数可能在 $1$ 左侧极近处存在的实零点。这里讨论的是例外情形的影响，并未断言存在这样的零点。

## 均匀估计

Siegel–Walfisz 定理给出[素数定理（Prime number theorem）](Prime-number-theorem.md)的一个一致版本。对固定 $A,B>0$，在 $q\le(\log x)^A$ 且 $(a,q)=1$ 的范围内可写成
$$
\sum_{\substack{n\le x\\ n\equiv a\pmod q}}\Lambda(n)
=\frac{x}{\varphi(q)}+O_{A,B}\!\left(\frac{x}{(\log x)^B}\right).
$$
原书末段说明了这一结果和常数有效性的关系。上式用 von Mangoldt 权表示同一类估计。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.12，第 486–487、499–505 页，Theorem 3.12.5 和其后的例外特征及有效性讨论。
