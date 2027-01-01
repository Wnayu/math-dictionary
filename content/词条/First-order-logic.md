---
title: "一阶逻辑（First-order logic）"
aliases:
  - "一阶逻辑"
  - "First-order logic"
  - "量词"
  - "Quantifier"
  - "自由变元"
  - "Free variable"
  - "句子"
  - "Sentence"
  - "前束范式"
  - "Prenex normal form"
  - "无量词公式"
  - "Quantifier-free formula"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在原书所用的[零阶逻辑（Zeroth-order logic）](Zeroth-order-logic.md)上加进个体变元、全称量词 $\forall$ 和存在量词 $\exists$，就可以表达对论域中任意元素或某个元素的要求。[^1]

## 公式与句子

一个变元的出现若在相应量词的约束范围内，称为受约束的出现，否则称为自由出现。没有自由变元的公式称为句子。句子的真值由结构决定，含自由变元的公式通常还要给出变元赋值。

在整数结构中，$\exists y\,(x=y+y)$ 的自由变元是 $x$。赋值 $x=4$ 时为真，$x=3$ 时为假。加上 $\forall x$ 后得到一个假句子。

## 前束范式

若一个公式写成
$$
Q_1x_1\cdots Q_mx_m\,\psi ,
$$
其中 $Q_j$ 是 $\forall$ 或 $\exists$，$\psi$ 不含量词，就称这是前束范式。量词次序不可任意交换。例如在自然数上 $\forall x\exists y\,(x<y)$ 为真，但 $\exists y\forall x\,(x<y)$ 为假。前者的见证可随 $x$ 改变，见[Skolem 化（Skolemisation）](Skolemisation.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.4，第 405–407、418–420 页，一阶语言、结构、量词和前束范式的讨论。
