---
title: "布尔代数（Boolean algebra）"
aliases:
  - "布尔代数"
  - "Boolean algebra"
  - "抽象布尔代数"
  - "Abstract Boolean algebra"
  - "布尔代数同态"
  - "Boolean algebra morphism"
  - "Boolean algebra homomorphism"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



集合的并、交和补可以只通过它们满足的运算规律来研究。把集合本身换成抽象元素，便得到布尔代数。[^1]

## 定义

布尔代数是有最小元 $0$ 和最大元 $1$ 的分配格，每个元素 $a$ 有补元 $\neg a$，满足
$$
a\wedge\neg a=0,\qquad a\vee\neg a=1.
$$
这里 $a\wedge b$ 是最大下界，$a\vee b$ 是最小上界。分配律例如 $a\wedge(b\vee c)=(a\wedge b)\vee(a\wedge c)$。序关系可以恢复为 $a\le b$ 当且仅当 $a\wedge b=a$。

## 同态

保持 $0$、补和有限并的映射称为布尔代数同态。由 De Morgan 律，它也保持 $1$ 和有限交。双射同态给出同构。

## 例

[集合代数（Algebra of sets）](Set-algebra.md)是具体布尔代数。对每个点 $x$，映射 $A\mapsto\mathbf1_A(x)$ 是到二元布尔代数 $\{0,1\}$ 的同态。反过来，[Stone 表示定理（Stone representation theorem）](Stone-representation.md)用所有这样的二值同态构造表示空间。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.3，第 331–333 页，本节开头的公理和 Definition 2.3.1。
