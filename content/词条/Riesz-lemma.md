---
title: "Riesz 引理（Riesz lemma）"
aliases:
  - "Riesz 引理"
  - "Riesz lemma"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



一个闭真子空间是否能逼近单位球面上的每个点？Riesz 引理给出几乎为 $1$ 的距离下界。[^1]

## 引理

令 $M$ 是[赋范空间（Normed space）](Normed-space.md) $X$ 的闭真线性子空间。给定 $0<\theta<1$，存在 $x\in X$ 使
$$
\|x\|=1,\qquad \inf_{m\in M}\|x-m\|>\theta.
$$
若 $M$ 有限维，可以使上式中的下确界等于 $1$。

> [!proof]- 证明
> 取 $y\notin M$。因 $M$ 闭，$d=\inf_{m\in M}\|y-m\|>0$。选择 $m_0\in M$ 使 $\|y-m_0\|<d/\theta$，令 $x=(y-m_0)/\|y-m_0\|$。由 $M$ 是线性子空间，
> $$
> \inf_{m\in M}\|x-m\|=\frac d{\|y-m_0\|}>\theta.
> $$
> 当 $M$ 有限维时，极小化序列有界，因而有收敛子列。用取得距离的点作为 $m_0$ 就得到等号。

## 闭单位球的紧致性

无限维空间中，依次取 $x_n$ 为离前面所有向量的线性张成距离等于 $1$ 的单位向量。这些点两两相距至少 $1$，没有收敛子列。因此闭单位球在范数拓扑下紧致当且仅当 $X$ 有限维。对偶空间的弱星拓扑则有[Banach–Alaoglu 定理（Banach–Alaoglu theorem）](Banach-Alaoglu-theorem.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.9，第 135–136 页，Exercise 1.9.12 明确讨论有限维真子空间和闭单位球。下文给出一般闭真子空间的估计及其推导。
