---
title: "调和函数的最大值原理（Maximum principle for harmonic functions）"
aliases:
  - "调和函数的最大值原理"
  - "Maximum principle for harmonic functions"
  - "最大值原理"
  - "Maximum principle"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



圆盘上的调和函数若在边界上有一个上界，该上界对整个圆盘都有效。原书用[留出 ε 的余地（Create an epsilon of room）](Epsilon-room.md)给出一个只涉及二阶导数的证明。[^1]

## 定理

设 $D$ 是平面单位开圆盘，$u\in C^2(D)\cap C(\overline D)$ 为实值函数，$\Delta u=0$。若 $u\le M$ 于 $\partial D$，则 $u\le M$ 于 $\overline D$。

> [!proof]- 证明
> 取 $\varepsilon>0$，令 $v(x)=u(x)+\varepsilon|x|^2$。则 $\Delta v=4\varepsilon>0$。若 $v$ 的最大值在内部某点取得，则在该点两个纯二阶偏导数都非正，与 $\Delta v>0$ 矛盾。
>
> 因闭圆盘紧，$v$ 一定取得最大值，且此点只可能在边界。因此
> $$
> u(x)\le v(x)\le M+\varepsilon.
> $$
> 令 $\varepsilon\downarrow0$ 即得结论。

## 为什么引入扰动

直接对 $u$ 考虑内部极大点，只能得到 $\Delta u\le0$，与 $\Delta u=0$ 相容。加入二次项的作用正是排除等号。对 $-u$ 应用同一结论可得下界，进而给出给定连续边界值时调和解的唯一性。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.7，第 369–370 页，Example 2.7.6 和 Proposition 2.7.7。
