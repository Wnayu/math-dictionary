---
title: "单射全纯映射（Injective holomorphic map）"
aliases:
  - "单射全纯映射"
  - "Injective holomorphic map"
  - "Jacobian 猜想"
  - "Jacobian conjecture"
  - "Fatou–Bieberbach 域"
  - "Fatou–Bieberbach domain"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



设 $\Omega\subseteq\mathbb C^n$ 是开集，$f:\Omega\to\mathbb C^n$ 全纯且单射，则每个 $z\in\Omega$ 都满足 $\det Df(z)\ne0$。这里 $Df$ 指复导数矩阵。[^1]

## 局部与整体

由全纯逆函数定理，$f$ 在每点附近有全纯逆映射，因而把开集映成开集。单射性保证这些局部逆映射在重叠处相符，从而 $f:\Omega\to f(\Omega)$ 是双全纯映射。

对于 $n\ge2$，存在与 $\mathbb C^n$ 双全纯等价的真子域，称为 Fatou–Bieberbach 域。因此把[Ax–Grothendieck 定理（Ax–Grothendieck theorem）](Ax-Grothendieck.md)中的多项式条件仅仅改为全纯条件，不能保证满射。

## Jacobian 猜想的方向

对 $\mathbb C^n$ 上的多项式自映射，Jacobian 猜想要求从 Jacobian 行列式为非零常数推出存在多项式逆映射。上面给出的引理从单射性出发，推理方向不同。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.2，第 389–390、393–394 页，Lemma 3.2.6、Corollary 3.2.7 和本节开头的限制。
