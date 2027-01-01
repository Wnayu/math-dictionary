---
title: "等分解（Equidecomposability）"
aliases:
  - "等分解"
  - "Equidecomposability"
  - "有限等分解"
  - "Finite equidecomposability"
  - "可数等分解"
  - "Countable equidecomposability"
  - "群作用"
  - "Group action"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



将一个集合分成若干片，分别施加允许的变换，再无重叠地拼成另一个集合，就得到这两个集合之间的一次等分解。允许的变换由群作用指定。[^1]

## 定义

群 $G$ 在 $X$ 上的左作用满足 $ex=x$ 与 $(gh)x=g(hx)$。若存在不交分拆
$$
A=\bigsqcup_{i=1}^m A_i,\qquad B=\bigsqcup_{i=1}^m B_i
$$
及元素 $g_i\in G$ 使 $B_i=g_iA_i$，称 $A,B$ 有限 $G$ 等分解。改用至多可数个部分即得可数 $G$ 等分解。定义本身不要求各部分可测。

## 例

整数平移作用于 $\mathbb Z$。$\mathbb N_0$ 与偶数集合 $2\mathbb N_0$ 可数等分解，因为可将单点 $\{j\}$ 平移 $j$ 到 $\{2j\}$。但两者不能有限等分解。

> [!proof]- 证明
> 若只用了有限个平移量，记其绝对值的最大值为 $M$。则 $0,\ldots,N$ 的 $N+1$ 个点须一一送入 $[0,N+M]$ 内的非负偶数，后者只有 $\lfloor (N+M)/2\rfloor+1$ 个。取 $N>M$ 即得矛盾。

若把集合本身分成两个各与原集合等分解的部分，就得到[悖论分解（Paradoxical decomposition）](Paradoxical-decomposition.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.2，第 318–321 页，Definition 2.2.1 及平移作用的例子。
