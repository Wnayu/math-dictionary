---
title: "Loomis–Sikorski 表示定理（Loomis–Sikorski representation theorem）"
aliases:
  - "Loomis–Sikorski 表示定理"
  - "Loomis–Sikorski representation theorem"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



[Stone 表示定理（Stone representation theorem）](Stone-representation.md)保留有限布尔运算。若还要求保留可数并，则可以用具体 σ-代数对一个 σ-理想的商来表示。[^1]

## 定理

对任意抽象 σ-代数 $B$，存在集合 $X$、其上的具体 σ-代数 $\mathcal A$ 与 σ-理想 $\mathcal N$，使得
$$
B\simeq\mathcal A/\mathcal N
$$
为保持补和可数并的同构。商的定义见[商 σ-代数（Quotient σ-algebra）](Quotient-sigma-algebra.md)。

## 为什么需要取商

在 $B$ 的 Stone 空间中，若 $a=\bigvee_n a_n$，则有
$$
\bigcup_n\widehat{a_n}\subseteq\widehat a .
$$
左侧是开集，未必是闭集。右侧是闭开集。二者之差是没有内点的闭集。

> [!proof]- 证明
> 若差集有非空内部，就含一个非空闭开集 $\widehat b$。于是 $0<b\le a$，且 $b\wedge a_n=0$ 对所有 $n$ 成立。这样 $a\wedge\neg b$ 是比 $a$ 更小的上界，矛盾。

令 $\mathcal A$ 为闭开集生成的 σ-代数，用其中的[第一纲集（Meager set）](Meager-set.md)作理想，上述差集在商中就为零。非空闭开集在紧 Hausdorff 空间中非第一纲，所以取商不破坏单射性。又因闭开集生成 $\mathcal A$，像对可数运算封闭，故映射满射。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.3，第 336–340 页，Theorem 2.3.10 及其后的 Baire 集说明。
