---
title: "超越基（Transcendence basis）"
aliases:
  - "超越基"
  - "Transcendence basis"
  - "本原元定理"
  - "Primitive element theorem"
  - "代数无关"
  - "Algebraic independence"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



研究一个多项式映射时，可以先把系数放进它们生成的小域中。超越基将其中自由变化的参数与代数元分开。[^1]

## 定义

设 $K/F$ 为域扩张。若 $S\subset K$ 中任意有限多个不同元素都不满足非零的 $F$ 系数多项式关系，称 $S$ 在 $F$ 上代数无关。若进一步 $K$ 在 $F(S)$ 上代数，则称 $S$ 为超越基。$F(S)$ 表示由 $F$ 和 $S$ 生成的域。

## 有限生成的情形

设 $K$ 由有限多个复数在 $\mathbb Q$ 上生成。从生成元中取极大的代数无关子集 $t_1,\ldots,t_m$，其余生成元均代数，因此 $K/\mathbb Q(t_1,\ldots,t_m)$ 是有限扩张。特征为零使其可分，本原元定理给出
$$
K=\mathbb Q(t_1,\ldots,t_m)(\beta)
$$
其中 $\beta$ 是一个代数元。以圆括号写出的有理函数域允许除以非零多项式，方括号写出的多项式环则未必包含这些倒数。

## 例

若 $t$ 是超越数，$\mathbb Q(t,\sqrt2)$ 的一组超越基为 $\{t\}$，而 $\sqrt2$ 满足 $X^2-2=0$。在[Ax–Grothendieck 定理（Ax–Grothendieck theorem）](Ax-Grothendieck.md)的系数处理中，参数特化时要保留所用分母非零这一条件。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.2，第 391–393 页，原书有限生成系数域的处理。下面区分有理函数域与多项式环。
