---
title: "良序集的态射（Morphism of well-ordered sets）"
aliases:
  - "良序集的态射"
  - "Morphism of well-ordered sets"
  - "良序集的比较"
  - "Comparison of well-ordered sets"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



比较两个良序集时，仅有严格递增还不够。本节要求映射的像是初段，这使得给定方向的态射至多只有一个。[^1]

## 定义与定理

设 $X,Y$ 是[良序集（Well-ordered set）](Well-ordered-set.md)。称严格递增的映射 $f:X\to Y$ 为态射，若 $y<f(x)$ 总能推出 $y\in f(X)$。此时 $f$ 把每个 $x$ 之前的元素恰好映到 $f(x)$ 之前的元素。

从 $X$ 到 $Y$ 至多有一个态射。两个方向中至少有一个方向存在态射。若两个方向均存在，则两者互逆。

> [!proof]- 证明
> 若两个态射不同，取第一个取值不同的 $x$。两个像点的严格前段相同，因而像点相同，矛盾。
>
> 取所有从 $X$ 的某个初段到 $Y$ 的某个初段的序同构。任意两个初段可比较，由唯一性，相应的映射在交集上重合。将图像取并得到初段之间的序同构。若两端都未覆盖全体，就把两端尚未覆盖的最小元配对，得到更大的同构，矛盾。因此至少覆盖了一端。
>
> 两个方向都有态射时，其复合是自身到自身的态射，由唯一性只能是恒等映射。

## 例

在 $\mathbb N_0$ 上，$n\mapsto n+1$ 严格递增，但像遗漏了最小元 $0$，不满足初段条件。恒等映射是这个良序集到自身唯一的态射。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.4，第 344–345 页，Propositions 2.4.13–2.4.14、Exercise 2.4.8。
