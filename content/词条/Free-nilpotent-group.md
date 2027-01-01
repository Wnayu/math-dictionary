---
title: "自由幂零群（Free nilpotent group）"
aliases:
  - "自由幂零群"
  - "Free nilpotent group"
  - "自由交换群"
  - "Free abelian group"
  - "泛性质"
  - "Universal property"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



给定 $n$ 个生成元和幂零类的上界 $s$，自由幂零群只要求由群公理和该幂零条件强制的关系。[^1]

## 泛性质

令 $F_n$ 为 $n$ 个生成元的自由群，写
$$
F_{n,\le s}=F_n/\gamma_{s+1}(F_n),
$$
其中 $\gamma_j$ 是[幂零群（Nilpotent group）](Nilpotent-group.md)的下中心列。给定任意幂零类至多为 $s$ 的群 $H$ 和任意 $n$ 个元素 $h_1,\ldots,h_n$，存在唯一同态 $F_{n,\le s}\to H$ 将第 $j$ 个生成元送到 $h_j$。

> [!proof]- 证明
> 由自由群的泛性质，指定生成元的像先得到唯一同态 $F_n\to H$。同态保持交换子，因此将 $\gamma_{s+1}(F_n)$ 映入 $\gamma_{s+1}(H)=\{e\}$，从而唯一地经商群分解。

## 例

$s=1$ 时得到自由交换群 $\mathbb Z^n$。对两个生成元 $a,b$ 和 $s=2$，交换子 $[b,a]$ 在中心，每个群元都可唯一写作 $a^m b^n[b,a]^r$，其中 $m,n,r\in\mathbb Z$。更高阶时可用[分次序列的移位（Shift of a graded sequence）](Graded-sequence-shift.md)规定交换子的排序。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.13，第 660–666 页，自由对象的定义和 Generalisation 小节。
