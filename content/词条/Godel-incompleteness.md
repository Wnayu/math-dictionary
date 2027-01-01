---
title: "Gödel 第二不完备性定理（Gödel’s second incompleteness theorem）"
aliases:
  - "Gödel 第二不完备性定理"
  - "Gödel’s second incompleteness theorem"
  - "间接自指"
  - "Indirect self-reference"
  - "Quining"
  - "说谎者悖论"
  - "Liar paradox"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



一个足够强且一致的形式算术理论，用通常的算术化方法表达自身的一致性时，不能在自身内部证明这个一致性句子。[^1]

## 一个明确的适用范围

设 $T$ 是一致、可有效枚举公理的经典一阶理论，包含 Peano 算术。用标准的算术化可证性谓词 $\operatorname{Prov}_T$ 表示在 $T$ 中存在形式证明，并令
$$
\operatorname{Con}(T)=\neg\operatorname{Prov}_T(\ulcorner0=1\urcorner).
$$
这里 $\ulcorner\phi\urcorner$ 是句子 $\phi$ 的编码。定理断言 $T\nvdash\operatorname{Con}(T)$。仅仅能谈论字符串，并不足以说明一个系统满足所需的形式化条件。

## 间接自指

说谎者悖论涉及一个声称自己为假的句子。形式算术中的对角构造则针对可证性谓词，例如构造 $G$ 使 $T$ 证明 $G\leftrightarrow\neg\operatorname{Prov}_T(\ulcorner G\urcorner)$。从这里到第二不完备性定理还需在理论内部形式化有关证明的推理规则。

## 与完备性定理的关系

[Gödel 完备性定理（Gödel completeness theorem）](Godel-completeness.md)讨论形式可证与所有模型中的语义后承。这里讨论固定理论能否证明关于自身证明系统的特定算术句子。二者并不冲突。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.15，第 525–528 页，Theorem 3.15.18 的原文明确标为非正式陈述。下文采用足够强的算术理论和通常可证性谓词的版本。
