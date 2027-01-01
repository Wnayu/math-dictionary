---
title: "合取范式（Conjunctive normal form）"
aliases:
  - "合取范式"
  - "Conjunctive normal form"
  - "文字"
  - "Literal"
  - "子句"
  - "Clause"
  - "布尔可满足性问题"
  - "Boolean satisfiability problem"
  - "SAT"
  - "Cook–Levin 定理"
  - "Cook–Levin theorem"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



把一个布尔公式写成若干子句的合取，便得到合取范式。每个子句本身是若干文字的析取。[^1]

## 定义

文字为一个布尔变元或其否定。子句的支集是其中出现的变元所成的集合，不计正负。例如
$$
(x_1\lor\neg x_2\lor x_4)\land(\neg x_1\lor x_3\lor x_4)
$$
由两个三文字子句构成，支集的交为 $\{x_1,x_4\}$。一个赋值使整个公式为真，当且仅当每个子句中至少一个文字为真。

## 可满足性

SAT 问是否存在这样的赋值。Cook–Levin 定理表明 SAT 为 NP 完全，即 SAT 属于 NP，且每个 NP 中的问题都能在多项式时间内归约到它。固定每个子句有三个文字的 3-SAT 也是 NP 完全的。相关定义见[复杂性类 P 与 NP（Complexity classes P and NP）](P-and-NP.md)。

## 随机赋值

若子句由 $k$ 个不同变元的文字组成，独立公平地赋值，只有一种赋值使该子句为假，故失败概率为 $2^{-k}$。不同子句可能共享变元，不能一概把失败事件当作独立事件，见[Lovász 局部引理（Lovász local lemma）](Lovasz-local-lemma.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.10，第 471–473 页，Theorem 3.10.1 之前的子句和可满足性问题。
