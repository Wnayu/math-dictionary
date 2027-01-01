---
title: "零阶逻辑（Zeroth-order logic）"
aliases:
  - "零阶逻辑"
  - "Zeroth-order logic"
  - "元数"
  - "Arity"
  - "项"
  - "Term"
  - "原子公式"
  - "Atomic formula"
  - "论域"
  - "Domain of discourse"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



按本节的用法，在[命题逻辑（Propositional logic）](Propositional-logic.md)之外加入常量、运算、关系及可选的等号，暂不加入变元与量词，得到零阶逻辑。不同教材对这一名称的范围可能不同。[^1]

## 项与公式

符号的元数指输入的个数。常量是项。若 $t_1,\ldots,t_k$ 为项，$f$ 为 $k$ 元函数符号，则 $f(t_1,\ldots,t_k)$ 也是项。若 $R$ 为 $k$ 元关系符号，则 $R(t_1,\ldots,t_k)$ 是原子公式。带等号的语言还允许 $t=s$。

结构给出非空论域 $U$，把常量解释成元素，把 $k$ 元函数解释成 $U^k\to U$ 的映射，把 $k$ 元关系解释成 $U^k$ 的子集。

## 例

取常量 $0$、一元函数符号 $S$ 和二元关系符号 $<$。在自然数结构中，$S(S(0))$ 表示 $2$，而 $0<S(S(0))$ 是真句子。$S(S(0))$ 本身是项，没有真值。

## 用项构造模型

将能够证明相等的闭项识别为同一个元素。等号的代换公理保证运算和关系不依赖代表元。再加入变元与量词后，存在句子还需要见证，见[Skolem 化（Skolemisation）](Skolemisation.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.4，第 413–417 页，原书在 §3.4.2 采用的术语和 Theorem 3.4.10、Proposition 3.4.11。
