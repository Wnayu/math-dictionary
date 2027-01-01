---
title: "逻辑紧致性定理（Compactness theorem for first-order logic）"
aliases:
  - "逻辑紧致性定理"
  - "Compactness theorem for first-order logic"
  - "一阶逻辑紧致性"
  - "Compactness theorem for propositional logic"
  - "命题逻辑紧致性"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



即使一个理论包含无穷多条公理，如果它没有模型，也可以在其中找到有限多条已经不可能同时满足的公理。[^1]

## 定理

按原书的至多可数一阶语言约定，$\Gamma$ 有模型当且仅当每个有限子集 $\Gamma_0\subseteq\Gamma$ 都有模型。各个有限子集可以有不同的模型。

> [!proof]- 证明
> 一个模型当然满足任意子集。反之，若 $\Gamma$ 没有模型，[Gödel 完备性定理（Gödel completeness theorem）](Godel-completeness.md)给出矛盾的形式推导。推导只有有限多步，实际用到的公理构成有限子集 $\Gamma_0$。由可靠性，它也不可能有模型。

## 例

对每个 $m\ge1$ 加一句“存在至少 $m$ 个互异元素”。每个有限子集在某个有限论域上都可满足。全部句子合在一起有模型，但任意这样的模型必须无限。

## 命题逻辑的拓扑证明

将变元集记作 $I$。赋值空间 $\{0,1\}^I$ 由[Tychonoff 定理（Tychonoff theorem）](Tychonoff-theorem.md)知紧。每个公式只涉及有限个变元，因此满足它的赋值组成闭开集。有限可满足性正是这族闭集具有有限交性质，故它们有公共点。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.4，第 406–408、412–413 页，Corollary 3.4.2 和 Theorem 3.4.8。
