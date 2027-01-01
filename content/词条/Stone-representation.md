---
title: "Stone 表示定理（Stone representation theorem）"
aliases:
  - "Stone 表示定理"
  - "Stone representation theorem"
  - "Stone 对偶"
  - "Stone duality"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



每个抽象[布尔代数（Boolean algebra）](Boolean-algebra.md)都同构于某个[Stone 空间（Stone space）](Stone-space.md)的闭开集代数。[^1]

## 表示空间

对布尔代数 $B$，令 $X=\operatorname{Hom}(B,\{0,1\})$ 为全体二值同态。给 $\{0,1\}$ 离散拓扑，把 $X$ 看作乘积空间 $\{0,1\}^B$ 的子空间。定义
$$
\widehat a=\{p\in X:p(a)=1\}.
$$
映射 $a\mapsto\widehat a$ 即所求同构。

> [!proof]- 证明思路
> 同态条件逐条是有限坐标上的闭条件，所以 $X$ 是紧乘积空间的闭子集。坐标集合 $\widehat a$ 闭开，并对有限交及补封闭，故形成基。
>
> 若 $a\ne0$，可将含 $a$ 的主滤子扩充成[超滤子（Ultrafilter）](Ultrafilter.md)，其指示函数给出 $p(a)=1$ 的同态。将这点用于两个不同元素的对称差，得到单射性。任意闭开集是紧的，又可由基中元素覆盖，所以是有限个 $\widehat a$ 的并，从而得到满射性。

## 对偶的方向

若 $u:B\to C$ 为同态，则 $p\mapsto p\circ u$ 从 $C$ 的表示空间连续地映入 $B$ 的表示空间。反过来，连续映射通过取原像给出闭开集代数之间的同态。这两种构造都反转箭头方向。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.3，第 334–336 页，Theorem 2.3.4 及其后关于对偶的说明。
