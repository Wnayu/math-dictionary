---
title: "Phragmén–Lindelöf 原理（Phragmén–Lindelöf principle）"
aliases:
  - "Phragmén–Lindelöf 原理"
  - "Phragmén–Lindelöf principle"
  - "Phragmen-Lindelof principle"
  - "最大模原理"
  - "Maximum modulus principle"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在无界带状域上，仅有两条边界直线上的模估计通常不够。加入增长条件后，可以在有限矩形上反复应用最大模原理。[^1]

## 带状域形式

设 $F$ 在 $0\le\operatorname{Re}z\le1$ 上连续、内部全纯，两条边界直线上 $|F|\le1$，且 $|F(z)|\le C\exp(|z|^A)$，其中 $A,C>0$。则整个带上 $|F|\le1$。

> [!proof]- 证明
> 取 $m>A$ 为 $4$ 的倍数。对 $0\le x\le1$，当 $|y|\to\infty$ 时 $\operatorname{Re}(x+iy)^m/|y|^m\to1$ 一致成立。因此存在 $B$ 使 $q(z)=\operatorname{Re}z^m+B$ 全带非负。
>
> 令 $F_\varepsilon(z)=F(z)\exp(-\varepsilon(z^m+B))$。它在两条竖边上的模至多为 $1$，在两条水平截线 $y=\pm R$ 上的模对固定 $\varepsilon>0$ 随 $R\to\infty$ 一致趋于零。由矩形上的最大模原理，$|F_\varepsilon|\le1$。最后令 $\varepsilon\downarrow0$。

## 相关结果

[带状域上的 Lindelöf 定理（Lindelöf’s theorem on a strip）](Lindelof-strip.md)在有界情形下给出两个不同边界上界之间的插值估计。[Hardy 不确定性原理（Hardy uncertainty principle）](Hardy-uncertainty.md)的复变量论证使用了扇形域中的相应方法。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.7，第 370 页，Exercise 2.7.1 的带状域版本。证明中选取四的倍数次幂以保证水平方向截断边上的衰减。
