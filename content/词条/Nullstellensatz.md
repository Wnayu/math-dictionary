---
title: "Hilbert 零点定理（Hilbert’s Nullstellensatz）"
aliases:
  - "Hilbert 零点定理"
  - "Hilbert’s Nullstellensatz"
  - "Hilbert's Nullstellensatz"
  - "零点定理"
  - "Nullstellensatz"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在代数闭域上，若一个多项式在另外若干多项式的共同零点上消失，那么它的某个正整数次幂可由后者以多项式系数组合出来。[^1]

## 恒等式形式

设 $K$ 为代数闭域，$f_1,\ldots,f_m,g\in K[x_1,\ldots,x_n]$。若每个共同零点 $x$ 都满足 $g(x)=0$，则存在整数 $r\ge1$ 和多项式 $h_i$ 使
$$
g^r=\sum_{i=1}^m h_i f_i .
$$
若没有共同零点，取 $g=1$ 得到 $1=\sum_i h_i f_i$。反过来，这样的恒等式显然排除共同零点。

## 把单射性写成代数条件

对多项式映射 $P:K^n\to K^n$，单射性说 $P_i(x)-P_i(y)$ 全为零时，每个 $x_j-y_j$ 都为零。于是对每个 $j$ 都存在
$$
(x_j-y_j)^{r_j}=\sum_i h_{ij}(x,y)(P_i(x)-P_i(y)).
$$
右边对 $i$ 求和，左边逐坐标取幂。若 $b$ 不在像中，则 $P_i(x)-b_i$ 没有共同零点。两组恒等式使[Ax–Grothendieck 定理（Ax–Grothendieck theorem）](Ax-Grothendieck.md)的反例能够用有限份代数数据表达。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.2，第 390–392 页，有限域证明中将无解与共同零点条件化为多项式恒等式的步骤。
