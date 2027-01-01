---
title: "多项式正则性引理（Polynomial regularity lemma）"
aliases:
  - "多项式正则性引理"
  - "Polynomial regularity lemma"
  - "多项式的秩"
  - "Rank of a polynomial"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在有限域上，可以按确定一个多项式所需要的低次多项式个数来衡量它的复杂性。这里的秩指原书指定的函数表示复杂度。[^1]

## 相对于低次多项式的秩

设 $V$ 为有限域 $\mathbb F$ 上的向量空间，$P:V\to\mathbb F$ 次数不超过 $d$。定义 $\operatorname{rank}_{\le d-1}(P)$ 为能写成
$$
P(x)=f(Q_1(x),\ldots,Q_r(x))
$$
所需的最小 $r$，其中 $\deg Q_i\le d-1$，$f:\mathbb F^r\to\mathbb F$ 可任意选取。若不存在有限表示，取秩为无穷。例如 $P(x)=x_1x_2$ 在 $d=2$ 时的该秩至多为 $2$。

## 引理的内容

给定 $n$ 个次数至多为 $d$ 的多项式 $P_j$ 和增长函数 $F$，可以选出子族 $Q_1,\ldots,Q_k$ 和一个有界整数 $M$。每个 $P_j$ 是 $Q_i$ 的线性组合加上秩至多为 $M$ 的误差。另一方面，$Q_i$ 的每个非平凡线性组合的秩都大于 $F(M)$。

这里 $M$ 可由 $F,n,d,\mathbb F$ 控制，与 $V$ 的维数无关。若发现低秩关系，就把其中一项吸收到低秩误差中。这个消元逻辑与[近似基（Approximate basis）](Approximate-basis.md)相同。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.11，第 642–645 页，Theorem 4.11.5 的单一次数版本。允许所有多项式均为低秩时取空族。
