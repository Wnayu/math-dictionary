---
title: "无限图正则性引理（Infinitary regularity lemma）"
aliases:
  - "无限图正则性引理"
  - "Infinitary regularity lemma"
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在可交换无限图里，可以保留一组参考顶点，用每个待研究顶点连接到参考集的情况提供条件信息。[^1]

## 条件信息

设顶点集为 $\mathbb Z$，取 $R=\{-1,-2,\ldots\}$。记 $\mathcal B_J$ 为 $J$ 上诱导子图的所有边变量生成的 σ-代数。对 $i\ge0$，令 $\mathcal F_i=\mathcal B_{R\cup\{i\}}$。若 $I$ 为有限个非负顶点，记
$$
\mathcal F_I=\bigvee_{i\in I}\mathcal F_i .
$$
这包含参考集内部的边与待研究顶点连到参考集的边，不预先包含待研究顶点相互之间的边。

## 结论

对[可交换随机图（Exchangeable random graph）](Exchangeable-graph.md)，给定 $\mathcal F_I$ 后，$I$ 中不同无序点对的边变量条件联合独立。具体地，若 $E$ 为 $I$ 中若干不同点对，$A_e$ 是关于第 $e$ 条边取值的事件，则几乎处处有
$$
\mathbb P\left(\bigcap_{e\in E} A_e\mid\mathcal F_I\right)
=\prod_{e\in E}\mathbb P(A_e\mid\mathcal F_I).
$$
这里用联合生成的 σ-代数作条件。[条件独立（Conditional independence）](Conditional-independence.md)不能从无条件的两两独立直接推出。

## 为什么参考集是无限的

在独立二着色、同色连边的例子中，比较两个顶点与某个参考点的邻接值就足以判断二者是否同色。一般可交换图未必有这种有限描述。原书利用无限参考集建立精确的条件关系，再用有限信息逼近。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.3，第 580–583 页，Lemma 4.3.7。以参考顶点生成的联合 σ-代数和有限边族表述。
