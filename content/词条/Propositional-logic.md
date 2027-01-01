---
title: "命题逻辑（Propositional logic）"
aliases:
  - "命题逻辑"
  - "Propositional logic"
  - "真值赋值"
  - "Truth assignment"
  - "重言式"
  - "Tautology"
  - "逻辑联结词"
  - "Logical connective"
  - "可满足性"
  - "Satisfiability"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



命题逻辑从可以取真或假的命题变元出发，利用逻辑联结词组成较复杂的公式。[^1]

## 公式与赋值

命题变元是原子公式。若 $\phi,\psi$ 为公式，则否定 $\neg\phi$、合取 $\phi\land\psi$、析取 $\phi\lor\psi$ 和蕴含 $\phi\to\psi$ 也是公式。这里 $\phi\to\psi$ 与 $\neg\phi\lor\psi$ 等价。

真值赋值 $v$ 给每个变元指定 $0$ 或 $1$，再按联结词的真值规则延拓到所有公式。若 $v(\phi)=1$，写作 $v\models\phi$。所有赋值下都为真的公式称为重言式。

## 理论及其模型

一族公式 $\Gamma$ 称为一个理论。若 $v$ 使其中每条公式都真，则 $v$ 是其模型。存在这样的 $v$ 时，称 $\Gamma$ 可满足。

例如 $\{p\to q,p,\neg q\}$ 不可满足，但删去其中任意一条都会变得可满足。由 $\{p\to q,p\}$ 在每个模型中都得到 $q$，这是一个语义后承。其与形式推导的关系见[Gödel 完备性定理（Gödel completeness theorem）](Godel-completeness.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.4，第 409–412 页，命题逻辑小节和 Theorems 3.4.5–3.4.8。
