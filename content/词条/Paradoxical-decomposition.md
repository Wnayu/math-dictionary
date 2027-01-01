---
title: "悖论分解（Paradoxical decomposition）"
aliases:
  - "悖论分解"
  - "Paradoxical decomposition"
  - "悖论集"
  - "Paradoxical set"
  - "Sierpiński–Mazurkiewicz 悖论"
  - "Sierpiński–Mazurkiewicz paradox"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若能用给定群的作用把一个集合的两个不交部分分别重组为整个集合，就称该集合具有悖论分解。[^1]

## 定义

设 $G$ 作用于 $X$。若 $E=E_1\sqcup E_2$，并且 $E_1,E_2$ 都与 $E$ 有限 $G$ [等分解（Equidecomposability）](Equidecomposability.md)，称 $E$ 是有限 $G$ 悖论集。将有限换成至多可数得到另一个概念。

## 不变测度的限制

若所有分片都在一个 $G$ 不变的集合代数中，且其上有非负、有限可加、$G$ 不变的函数 $\mu$，则有限等分解保持 $\mu$。这时
$$
\mu(E)=\mu(E_1)+\mu(E_2)=2\mu(E).
$$
所以 $0<\mu(E)<\infty$ 排除了这种分解。例如整数集在平移作用下不能有限地作悖论分解，可用[Følner 序列（Følner sequence）](Folner-sequence.md)中的区间计数验证。

## 平面和球面

Sierpiński–Mazurkiewicz 悖论指出，平面上存在非空集合，在保向刚体运动群下为有限悖论集。这一结论没有断言单位圆盘有这样的分解。关于球面，见[Banach–Tarski 悖论（Banach–Tarski paradox）](Banach-Tarski-paradox.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.2，第 319–322、325–326 页，Definition 2.2.1、Proposition 2.2.7 和 Corollary 2.2.17。
