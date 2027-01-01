---
title: "Hölder 空间的紧嵌入（Compact embedding of Hölder spaces）"
aliases:
  - "Hölder 空间的紧嵌入"
  - "Compact embedding of Hölder spaces"
  - "Rellich–Kondrachov 型嵌入"
  - "Rellich–Kondrachov type embedding"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若一列函数的支集都包含于同一紧集，且较高阶的 Hölder 范数一致有界，就可以在较低阶的[Hölder 空间（Hölder space）](Holder-space.md)中选出收敛子列。[^1]

## 结论

固定紧集 $K\subset\mathbb R^d$ 和 $0<\alpha<\beta\le1$。设 $\operatorname{supp} f_n\subset K$ 且 $\sup_n\|f_n\|_{C^{0,\beta}}<\infty$，则存在子列在 $C^{0,\alpha}$ 中收敛。只要求一致收敛时也成立。

> [!proof]- 证明
> 由[Arzelà–Ascoli 定理（Arzelà–Ascoli theorem）](Arzela-Ascoli-theorem.md)，先在 $K$ 上选出一致收敛子列。支集条件使其在全空间上一致收敛到某个 $f$，且取极限得 $[f]_\beta\le\sup_n[f_n]_\beta$。
>
> 对 $g=f_{n_j}-f$，以 $2\|g\|_\infty$ 与 $[g]_\beta |x-y|^\beta$ 分别估计 $|g(x)-g(y)|$，取两界的加权几何平均得到
> $$
> [g]_\alpha\le (2\|g\|_\infty)^{1-\alpha/\beta}[g]_\beta^{\alpha/\beta}.
> $$
> 第一因子趋于零，第二因子有界，故得结论。

## 支集条件

将一个非零试验函数作足够远的平移，得到支集两两不交的序列。平移不改变 Hölder 范数，但任意两项的上确界距离都至少为原函数上确界范数，因而没有一致收敛子列。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.14，第 276 页，Exercise 1.14.15 的 Rellich–Kondrachov 型结论。
