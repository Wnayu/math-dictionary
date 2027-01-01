---
title: "自由作用（Free action）"
aliases:
  - "自由作用"
  - "Free action"
  - "稳定子"
  - "Stabilizer"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



一个群可以用多种方式作用在集合上。若除了恒等元之外，没有群元素能固定任何一点，就称这个作用是自由的。[^1]

## 定义

设群 $G$ 作用在 $X$ 上。点 $x$ 的稳定子为 $G_x=\{g\in G:gx=x\}$。作用自由当且仅当对所有 $x$ 都有 $G_x=\{e\}$，也等价于每个轨道映射 $g\mapsto gx$ 都是单射。

> [!proof]- 等价性
> 若 $gx=hx$，则 $h^{-1}g\in G_x$。稳定子平凡就推出 $g=h$。反向在单射条件下取 $h=e$ 即可。

## 例

任意群在自身上的左平移作用都是自由的。旋转群在整个平面上的自然作用不自由，因为原点被每个旋转固定。这里的自由作用与群本身是否为自由群是两个概念。

## 与悖论分解的关系

若两个生成元的自由群 $F_2$ 自由作用于非空集合 $X$，可在每个轨道选一点作代表元。每个轨道经轨道映射与 $F_2$ 等同。把群上的同一有限[悖论分解（Paradoxical decomposition）](Paradoxical-decomposition.md)搬到每个轨道，再按相同的片号合并，就给出整个 $X$ 的有限悖论分解。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.2，第 329–330 页，Corollary 2.2.23。这里的“自由”修饰作用。
