---
title: "初等收敛（Elementary convergence）"
aliases:
  - "初等收敛"
  - "Elementary convergence"
  - "初等等价"
  - "Elementary equivalence"
  - "初等极限"
  - "Elementary limit"
  - "逻辑的序列紧致性"
  - "Sequential compactness theorem for structures"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



初等收敛只比较同一个语言中各个句子的真值。结构本身可以有不同的论域和基数。[^1]

## 定义

若对每个句子 $\phi$ 都存在 $N_\phi$，使 $n\ge N_\phi$ 时
$$
U_n\models\phi\quad\Longleftrightarrow\quad U\models\phi,
$$
则称 $U_n$ 初等收敛到 $U$。两个结构若满足完全相同的句子，称为初等等价。因此这种极限只确定到初等等价。

## 序列紧致性

语言至多可数时，每列结构都有一个初等收敛子列，并可取至多可数的极限模型。

> [!proof]- 证明
> 枚举句子，先选出使第一句真值恒定的无限子列，再在其中选出使第二句真值恒定的无限子列，依次进行。取对角子列，使每句的真值最终稳定。
>
> 把最终为真的所有句子组成理论 $\Gamma$。每个有限子集都由对角子列中充分靠后的结构满足。[逻辑紧致性定理（Compactness theorem for first-order logic）](Logical-compactness.md)给出模型，[Gödel 完备性定理（Gödel completeness theorem）](Godel-completeness.md)中的模型存在性还允许取至多可数的模型。每个最终为假的句子的否定都在 $\Gamma$ 中，所以这就是所求极限。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.4，第 407–408 页，Corollary 3.4.3 及其前后的定义。
