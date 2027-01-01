---
title: "Gödel 完备性定理（Gödel completeness theorem）"
aliases:
  - "Gödel 完备性定理"
  - "Gödel completeness theorem"
  - "语法后承"
  - "Syntactic consequence"
  - "语义后承"
  - "Semantic consequence"
  - "可靠性"
  - "Soundness"
  - "逻辑一致性"
  - "Logical consistency"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



形式证明由有限步推理组成，语义后承则要求在所有模型中都成立。完备性定理将两种刻画联系起来。[^1]

## 定理

设 $L$ 为至多可数的经典一阶语言，$\Gamma$ 为一族 $L$ 句子，$\phi$ 也是 $L$ 句子。则
$$
\Gamma\vdash\phi\quad\Longleftrightarrow\quad\Gamma\models\phi .
$$
左侧表示从 $\Gamma$ 形式可证，右侧表示每个满足 $\Gamma$ 的结构也满足 $\phi$。从左到右是可靠性，从右到左是完备性。

## 一致性与可满足性

一致指不能形式推出矛盾。对上述语言，若 $\Gamma$ 一致，就存在至多可数的模型。反过来有模型就一致。

> [!proof]- 从模型存在性得到完备性
> 若 $\Gamma\nvdash\phi$，则经典逻辑下 $\Gamma\cup\{\neg\phi\}$ 一致，否则反证法会给出 $\phi$ 的推导。由模型存在性，存在使 $\Gamma$ 真且 $\phi$ 假的结构，故 $\Gamma\not\models\phi$。

## 适用范围

这里讨论的是一阶证明系统是否能推出所有语义后承。它不要求每个特定的一致理论对每句 $\phi$ 都能证明 $\phi$ 或 $\neg\phi$。相关概念见[一阶逻辑（First-order logic）](First-order-logic.md)和[逻辑紧致性定理（Compactness theorem for first-order logic）](Logical-compactness.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.4，第 405–406、409–411、415、419–422 页，Theorems 3.4.1、3.4.5–3.4.6、3.4.10 和 Proposition 3.4.15 的可数语言范围。
