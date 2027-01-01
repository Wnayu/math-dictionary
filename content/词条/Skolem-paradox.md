---
title: "Skolem 悖论（Skolem’s paradox）"
aliases:
  - "Skolem 悖论"
  - "Skolem’s paradox"
  - "外部可数"
  - "Externally countable"
  - "内部可数"
  - "Internally countable"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



一个从外部看只有可数多个元素的模型，可以在内部判定某个集合不可数。两个判断使用的函数范围不同。[^1]

## 表述

假定一阶集合论 ZFC 相容。在可数语言中，由[Gödel 完备性定理（Gödel completeness theorem）](Godel-completeness.md)的可数模型形式，它有一个从外部看至多可数的模型 $M$。另一方面，ZFC 能证明存在不可数集合。因而有 $a\in M$ 满足
$$
M\models\text{“}a\text{ is uncountable”}.
$$

## 两种可数性

从外部看，$\{b\in M:M\models b\in a\}$ 是可数集合的子集，所以至多可数。从内部看，不可数断言排除的是模型认为从其自然数集到 $a$ 的满射。外部列举不必由 $M$ 中的任何元素表示，两种断言可以同时成立。

## 为什么对角论证仍然有效

对模型中任意一个声称列尽自然数集所有子集的函数，模型仍能用[Cantor 定理（Cantor’s theorem）](Cantor-theorem.md)的对角构造给出遗漏的子集。外部的列举若不属于模型，就不在这个全称量词所讨论的函数范围内。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.4，第 405–406 页，Theorem 3.4.1 之后关于可数模型的说明。
