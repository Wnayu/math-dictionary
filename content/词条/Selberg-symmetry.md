---
title: "Selberg 对称公式（Selberg symmetry formula）"
aliases:
  - "Selberg 对称公式"
  - "Selberg symmetry formula"
  - "第二 von Mangoldt 函数"
  - "Second von Mangoldt function"
  - "几乎素数"
  - "Almost prime"
  - "半素数"
  - "Semiprime"
  - "奇偶障碍"
  - "Parity problem"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在素数计数中，把素数幂与两项素数幂乘积的贡献合在一起，有时比单独处理其中一项容易。[^1]

## 定义与公式

设 $\mu$ 为 Möbius 函数，$\Lambda$ 为[von Mangoldt 函数（Von Mangoldt function）](Von-Mangoldt.md)。定义
$$
\Lambda_2(n)=\sum_{d\mid n}\mu(d)\log^2(n/d)
=\Lambda(n)\log n+(\Lambda*\Lambda)(n).
$$
星号为[Dirichlet 卷积（Dirichlet convolution）](Dirichlet-convolution.md)。Selberg 对称公式给出
$$
\sum_{n\le x}\Lambda_2(n)=2x\log x+O(x).
$$

## 支集和例子

半素数通常指恰为两个素数乘积的数，允许相同。几乎素数一词需指明对素因子数的限制。这里 $\Lambda_2$ 的支集只含至多两个不同素因子的数，允许素数幂。若 $p,q$ 为不同素数，则
$$
\Lambda_2(p)=\log^2p,\qquad
\Lambda_2(pq)=2\log p\log q .
$$
若有三个不同素因子，则两个求和部分都为零。

## 从合计到分别估计

总和的主项不能单独决定 $\Lambda(n)\log n$ 和 $\Lambda*\Lambda$ 各自的分布。这体现了原书在这里讨论的奇偶障碍。若进一步按[Dirichlet 特征（Dirichlet character）](Dirichlet-character.md)加权，两个部分也可能相互抵消。因此本节后面的启发式推演不能直接当作素数定理的证明。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.12，第 493–497 页，式 (3.68)–(3.76) 和 The all-or-nothing dichotomy 小节开头。
