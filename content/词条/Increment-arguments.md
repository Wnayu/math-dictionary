---
title: "增量论证（Increment arguments）"
aliases:
  - "增量论证"
  - "Increment arguments"
  - "质量增量法"
  - "Mass increment argument"
  - "密度增量法"
  - "Density increment argument"
  - "能量增量法"
  - "Energy increment argument"
  - "降秩法"
  - "Rank reduction argument"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在反复改进对象的构造中，常用一个有界量的定量增加来证明过程停止。若只能说明严格增大，仍可能出现无穷多次越来越小的改进。[^1]

## 增量与终止

若 $0\le E_j\le M$，只要目标尚未达到就有 $E_{j+1}\ge E_j+\delta$，其中 $\delta>0$ 与 $j$ 无关，则改进次数至多为 $\lfloor(M-E_0)/\delta\rfloor$。质量增量法可取有限集合的基数，密度增量法可取某个子结构上落入给定集合的比例。后者还需要保证下一步的子结构有足够大的规模。

## 条件期望给出的能量

若 $X\in L^2$，$\mathcal F_j\subseteq\mathcal F_{j+1}$，置 $X_j=\mathbb E(X\mid\mathcal F_j)$。由[条件期望（Conditional expectation）](Conditional-expectation.md)的正交投影性质，
$$
\|X_{j+1}\|_2^2-\|X_j\|_2^2=\|X_{j+1}-X_j\|_2^2.
$$
能量以 $\|X\|_2^2$ 为上界，所以平方差至少为 $\delta$ 的步数有限。

## 降秩与重采样

若每次能使一个非负整数严格下降，终止也随之成立。例如从有限向量族中逐个删除可由其余向量线性表示的向量，生成空间不变且个数下降。相反，在子句重采样中坏子句个数可能回升，因此需要[熵压缩论证（Entropy compression argument）](Entropy-compression.md)一类不同的论证。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.10，第 467–471 页，本节比较的几类有限终止论证。
