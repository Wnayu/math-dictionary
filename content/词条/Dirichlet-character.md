---
title: "Dirichlet 特征（Dirichlet character）"
aliases:
  - "Dirichlet 特征"
  - "Dirichlet character"
  - "Dirichlet 示性"
  - "主特征"
  - "Principal character"
  - "二次特征"
  - "Quadratic character"
  - "实特征"
  - "Real character"
  - "本原特征"
  - "Primitive character"
  - "完全积性函数"
  - "Completely multiplicative function"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对模 $q$ 可逆剩余类上的函数，可以用有限交换群的特征来展开。将每个特征在不与 $q$ 互素的整数上补成零，就得到 Dirichlet 特征。[^1]

## 定义

设 $\chi:(\mathbb Z/q\mathbb Z)^\times\to\mathbb C^\times$ 为群同态。按上述约定延拓后，$\chi(n+q)=\chi(n)$，$\chi(1)=1$，且对任意整数 $m,n$，
$$
\chi(mn)=\chi(m)\chi(n).
$$
这是完全积性。可逆类上恒为 $1$ 的特征称为主特征。若取值均为实数，则在可逆类上只能取 $\pm1$。非主实特征的阶为 $2$，称为二次特征。

若在可逆类上的取值不能由模 $q$ 的任意真因子的特征诱导，称为本原特征。

## 模四的例子

令 $\chi_4(n)$ 在偶数上为 $0$，在 $1,3$ 模 $4$ 的整数上分别为 $1,-1$。以 $\chi_0$ 记模 $4$ 主特征，则
$$
\mathbf1_{\{n\equiv1\pmod4\}}=\tfrac12(\chi_0(n)+\chi_4(n)).
$$
将此等式乘以 $\Lambda(n)$ 再求和，就把该剩余类上的计数拆成总量与一个带符号的和。见[素数定理（Prime number theorem）](Prime-number-theorem.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.12，第 484–487、499–501 页，对算术级数的分解和 Quadratic characters 小节。
