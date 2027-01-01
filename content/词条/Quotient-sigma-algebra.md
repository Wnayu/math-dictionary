---
title: "商 σ-代数（Quotient σ-algebra）"
aliases:
  - "商 σ-代数"
  - "Quotient σ-algebra"
  - "σ-理想"
  - "Sigma-ideal"
  - "抽象 σ-代数"
  - "Abstract sigma-algebra"
  - "Quotient sigma-algebra"
type: concept
tags: [measure-theory]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在测度空间中，两个可测集若只相差一个零测集，可以将它们视为同一个元素。商 σ-代数将这种约定写成代数构造。[^1]

## 定义

抽象 σ-代数是每个可数族都存在最小上界的[布尔代数（Boolean algebra）](Boolean-algebra.md)。子集 $\mathcal N$ 称为 σ-理想，若它含 $0$，对可数并封闭，且 $a\le b\in\mathcal N$ 蕴含 $a\in\mathcal N$。

定义 $a\sim b$ 当且仅当 $a\triangle b\in\mathcal N$，其中 $a\triangle b=(a\wedge\neg b)\vee(b\wedge\neg a)$。所有等价类组成 $B/\mathcal N$。取补和可数并均可通过代表元计算。例如
$$
\left(\bigvee_j a_j\right)\triangle\left(\bigvee_j b_j\right)
\le\bigvee_j(a_j\triangle b_j),
$$
故可数并与代表元的选择无关。

## 零测集的例子

令 $B$ 是 $[0,1]$ 上的 Borel σ-代数，$\mathcal N$ 为其中的 Lebesgue 零测集。商代数无法同构为一个具体的集合 σ-代数。

> [!proof]- 证明
> 若有这样的表示，取表示空间中一点，按该点是否属于各集合得到一个保持可数运算的二值同态。每层二进区间分划中恰有一项取值为 $1$，并且所选区间逐层嵌套。区间采用左闭右开，最右一项另含端点 $1$。
>
> 因区间长度趋于零，它们的交至多为一个点，在商中为零。但保持可数交要求它取值为 $1$，矛盾。

若允许对具体 σ-代数先取商，便可表示所有抽象 σ-代数，见[Loomis–Sikorski 表示定理（Loomis–Sikorski representation theorem）](Loomis-Sikorski.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.3，第 332、336–337 页，Definition 2.3.7、Example 2.3.8 和 Proposition 2.3.9。
