---
title: "Skolem 化（Skolemisation）"
aliases:
  - "Skolem 化"
  - "Skolemisation"
  - "Skolemization"
  - "见证"
  - "Witness"
  - "保守扩张"
  - "Conservative extension"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



把存在量词所要求的见证写成一个新常量或新函数，可以将模型存在性问题转移到扩大的语言中。[^1]

## 常量与函数

若句子是 $\exists y\,P(y)$，可加入新常量 $c$ 并要求 $P(c)$。若句子是 $\forall x\,\exists y\,R(x,y)$，就要允许见证依赖于 $x$，引入新函数 $f$ 并要求
$$
\forall x\,R(x,f(x)).
$$
一般地，在[一阶逻辑（First-order logic）](First-order-logic.md)的前束范式中，Skolem 函数的参数来自先前的全称变元。

## 保持什么性质

扩大语言的模型忘掉新符号后给出原句的模型。反过来，可在原模型中为每组参数选一个见证解释新函数，必要时使用[选择公理（Axiom of choice）](Axiom-of-choice.md)。因此这两个可满足性问题等价。

若每个旧理论模型都可以这样扩充，扩充后的理论不会产生新的旧语言语义后承。结合完备性，这给出旧语言上的保守扩张。原语言与扩大的语言不同，不能把任意既定的 $f$ 当作已经选好的见证。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.4，第 408、419–422 页，Proposition 3.4.15 中消去存在量词的步骤。
