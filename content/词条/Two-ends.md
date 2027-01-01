---
title: "两端条件（Two ends condition）"
aliases:
  - "两端条件"
  - "Two ends condition"
  - "两端约化"
  - "Two ends reduction"
  - "Two-ends condition"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在[Kakeya 极大函数猜想（Kakeya maximal function conjecture）](Kakeya-maximal.md)的并集表述中，各管上选出的部分可能都集中在很短的子段附近。两端条件用对小球中所占质量的限制来排除过强的集中。[^1]

## 定义

设 $0<|E|<\infty$。若对所有球 $B(x,r)$ 有
$$
|E\cap B(x,r)|\le C_\alpha r^\alpha |E|,
$$
其中 $\alpha>0$，常数不随球及问题中的细尺度参数变化，就称 $E$ 满足指数为 $\alpha$ 的两端条件。此处将集合的宏观尺度归一为 $1$。

## 选取合适的尺度

若 $E\subset\mathbb R^n$ 直径至多为 $1$ 且 $0<\alpha<n$，可选球 $B(x,r)$，$r\le2$，使
$$
|E\cap B(x,r)|\ge c\,r^\alpha|E|,\qquad
|E\cap B(y,s)|\le C(s/r)^\alpha|E\cap B(x,r)|.
$$

> [!proof]- 证明
> 考虑 $M=\sup_{y\in\mathbb R^n,\,s>0}s^{-\alpha}|E\cap B(y,s)|$，小半径时用 $\omega_n s^n$，大半径时用 $|E|$，故 $0<M<\infty$。半径为 $2$ 的球已经能覆盖 $E$，故只需在 $s\le2$ 中取上确界且 $M\ge2^{-\alpha}|E|$。
>
> 选取使该值至少为 $M/2$ 的球，即得两个不等式。再将所选球放大到单位尺度，其内部的部分便满足所需条件。

这一质量上界与[Frostman 引理（Frostman's lemma）](Frostman-lemma.md)中的球估计形式相似，这里还要选出重新缩放的尺度。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.4，第 587–591 页，Definition 4.4.4、Proposition 4.4.5 和 Lemma 4.4.6。
