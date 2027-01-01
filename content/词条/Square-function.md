---
title: "平方函数（Square function）"
aliases:
  - "平方函数"
  - "Square function"
  - "平方函数估计"
  - "Square function estimate"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



将多个线性算子的输出逐点取平方和再开平方，可以同时记录各个分量的大小。[^1]

## 定义

设 $(T_j)_{j\ge1}$ 是定义在同一函数空间、值为同一测度空间上可测函数的线性算子族。其平方函数为
$$
Sf(y)=\left(\sum_{j\ge1}|T_jf(y)|^2\right)^{1/2}.
$$
允许取值 $+\infty$。由 $\ell^2$ 中的三角不等式有 $S(f+g)\le Sf+Sg$，并且 $S(cf)=|c|Sf$。这就是[次线性（Sublinearity）](Strong-weak-type.md)。

## 平方可积时的恒等式

若 $T_j$ 为 $L^2$ 上的正交投影，像空间两两正交且其线性张成稠密，则
$$
\|Sf\|_2^2=\sum_j\|T_j f\|_2^2=\|f\|_2^2 .
$$
第一步对非负项换序，第二步利用正交分解及[勾股定理（Pythagorean theorem）](Pythagorean-theorem.md)。

## 例

在圆群上取 $T_j f(x)=\widehat f(j)e^{2\pi ijx}$，指标遍历 $\mathbb Z$。此时 $Sf$ 为常函数，其值由 Parseval 恒等式得 $\|f\|_2$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.11，第 194 页，第 194 页由线性算子族构造次线性算子的例子。
