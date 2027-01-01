---
title: "第一不可数序数（First uncountable ordinal）"
aliases:
  - "第一不可数序数"
  - "First uncountable ordinal"
  - "可数序数"
  - "Countable ordinal"
  - "连续统假设"
  - "Continuum hypothesis"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



每个可数序数只能有可数多个前驱，但全体可数序数却不能排成一个可数序列。[^1]

## 定义

在通常的 ZFC 集合论中，全体可数[序数（Ordinal）](Ordinal.md)组成一个序数 $\omega_1$，它是最小的不可数序数。其基数记作 $\aleph_1$。构成这一集合可以从自然数子集上的所有良序关系取序型。

> [!proof]- 为什么不能枚举
> 若 $\alpha_0,\alpha_1,\ldots$ 枚举了全部可数序数，取
> $$
> \beta=\bigcup_{j\ge0}(\alpha_j+1).
> $$
> 可数个可数集的并可数，所以 $\beta$ 仍是可数序数。但 $\beta\ge\alpha_j+1>\alpha_j$ 对每个 $j$ 成立，矛盾。

## 与连续统的关系

[Cantor 定理（Cantor’s theorem）](Cantor-theorem.md)说明实数不可数。连续统假设是更具体的断言 $|\mathbb R|=\aleph_1$。上面的可数并论证只给出 $\omega_1$ 的不可数性，没有确定实数的基数恰为 $\aleph_1$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.15，第 523–525 页，Propositions 3.15.12、3.15.15 及随后的说明。
