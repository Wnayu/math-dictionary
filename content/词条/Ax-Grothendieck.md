---
title: "Ax–Grothendieck 定理（Ax–Grothendieck theorem）"
aliases:
  - "Ax–Grothendieck 定理"
  - "Ax–Grothendieck theorem"
  - "有限域"
  - "Finite field"
  - "代数闭包"
  - "Algebraic closure"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



有限集到自身的单射必为满射。Ax–Grothendieck 定理表明，对复仿射空间的多项式自映射也有这一结论。[^1]

## 复数域情形

设 $P=(P_1,\ldots,P_n):\mathbb C^n\to\mathbb C^n$，各坐标为复系数多项式。若 $P$ 单射，则 $P$ 满射，因而双射。单射的全纯映射有开像，但仅有开性不能推出满射，见[单射全纯映射（Injective holomorphic map）](Holomorphic-injection.md)。

## 有限域的代数闭包

设 $F$ 是有限域，$\overline F$ 是它的代数闭包，即包含 $F$ 的代数扩张且代数闭。若多项式自映射 $P:\overline F^n\to\overline F^n$ 单射，则同样满射。

> [!proof]- 证明
> 固定目标点 $y$。$P$ 的全部系数和 $y$ 的全部坐标是有限多个代数元，所以它们生成的 $F$ 上的扩张 $K$ 次数有限，因而 $K$ 仍是有限域。现在 $P:K^n\to K^n$ 单射，由有限性可知 $y$ 有原像。

## 为什么不能直接套用到复数

复数中的有限多个元素一般不会生成有限域。原书的一条路线先将单射性与缺少原像写成有限个多项式恒等式，再移到有限特征。恒等式的来源见[Hilbert 零点定理（Hilbert’s Nullstellensatz）](Nullstellensatz.md)，系数的处理见[超越基（Transcendence basis）](Transcendence-basis.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.2，第 388–394 页，Theorems 3.2.1–3.2.3 的仿射空间情形。
