---
title: "Banach–Schröder–Bernstein 定理（Banach–Schröder–Bernstein theorem）"
aliases:
  - "Banach–Schröder–Bernstein 定理"
  - "Banach–Schröder–Bernstein theorem"
  - "Schröder–Bernstein 定理"
  - "Schröder–Bernstein theorem"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若两个集合都能通过有限次分拆和群作用移入对方，则可以通过同类分拆和移动将它们一一对应。[^1]

## 定理

设 $G$ 作用在 $X$ 上，$A,B\subseteq X$。若 $A$ 与 $B$ 的某个子集有限 $G$ 等分解，且 $B$ 也与 $A$ 的某个子集有限 $G$ 等分解，则 $A$ 和 $B$ 有限 $G$ 等分解。将“有限”全部换为“可数”仍成立。定义见[等分解（Equidecomposability）](Equidecomposability.md)。

> [!proof]- 证明
> 写出分片由群元素给出的单射 $f:A\to B$ 与 $g:B\to A$。令
> $$
> D_0=A\setminus g(B),\qquad
> D=\bigcup_{n\ge0}(g\circ f)^n(D_0).
> $$
> 因 $D=D_0\sqcup g(f(D))$，有 $A\setminus D=g(B\setminus f(D))$。在 $D$ 上用 $f$，在 $A\setminus D$ 上用 $g^{-1}$，合成从 $A$ 到 $B$ 的双射。只需把 $f$ 和 $g^{-1}$ 原有的各片限制到相应部分上，故片数仍有限或可数。

## 普通的单射版本

如果去掉“分片由群元素给出”的要求，上面的构造就是 Schröder–Bernstein 定理的证明，即两个集合之间互有单射就存在双射。若原假设中的子集都换为超集，把各个分片双射取逆后限制在相应的集合上，即回到子集版本。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.2，第 320 页，Exercise 2.2.2。
