---
title: "Lovász 局部引理（Lovász local lemma）"
aliases:
  - "Lovász 局部引理"
  - "Lovász local lemma"
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在许多低概率坏事件中，若每个事件只与少量其他事件有依赖，就有可能同时避开所有坏事件。原书讨论的是布尔子句版本。[^1]

## 子句形式

设 $S$ 是有限子句族，每个子句恰使用 $k$ 个不同的变元。存在充分大的绝对常数 $C$ 使得，若每个子句的支集与至多 $2^{k-C}$ 个子句的支集相交，计数包括自身，则全部子句可同时满足。

这里交叠数按子句计，两个不同子句即使支集相同也要分别计入。记号见[合取范式（Conjunctive normal form）](CNF.md)。

## 局部依赖从何而来

用独立公平的布尔变元赋值。给定子句为假的概率是 $2^{-k}$。与它支集不交的全部子句只依赖另一组变元，故这个坏事件独立于后者共同生成的 σ-代数。这个条件比逐对独立更强。参见[独立性（Independence）](Independence.md)。

## 同一支集上的极端例子

取相同 $k$ 个变元的全部 $2^k$ 种符号选择。每种赋值都恰好使其中一个子句为假，因此没有共同满足赋值。若改为各子句的支集两两不交，则可以分别给出满足赋值。原书通过[熵压缩论证（Entropy compression argument）](Entropy-compression.md)处理两者之间的情形。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.10，第 471–475 页，Theorem 3.10.1 的等长子句特例。
