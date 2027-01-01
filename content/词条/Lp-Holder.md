---
title: "Lᵖ Hölder 空间（Lᵖ Hölder space）"
aliases:
  - "Lᵖ Hölder 空间"
  - "Lᵖ Hölder space"
  - "Littlewood–Paley 投影"
  - "Littlewood–Paley projection"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



将 Hölder 条件中两点的差改为函数与其平移的 $L^p$ 距离，得到 $L^p$ Hölder 空间。[^1]

## 定义

若 $1\le p\le\infty$、$0<\alpha<1$，置 $\tau_h f(x)=f(x-h)$。称 $f\in\Lambda_\alpha^p(\mathbb R^d)$，如果
$$
\|f\|_p+\sup_{h\ne0}|h|^{-\alpha}\|\tau_h f-f\|_p<\infty.
$$
当 $p=\infty$ 时可取[Hölder 空间（Hölder space）](Holder-space.md)中的连续代表元。

## 一个跳跃的例子

设 $1\le p<\infty$，$f=\mathbf1_{[0,1]}$。对 $0<|h|\le1$，平移前后两个区间的对称差长度为 $2|h|$，故 $\|\tau_h f-f\|_p=(2|h|)^{1/p}$。所以 $f\in\Lambda_\alpha^p$ 当且仅当 $\alpha\le1/p$。

## 用不同尺度的平均比较

取积分为 $1$ 的非负光滑紧支集函数 $\phi$，令 $\phi_n(x)=2^{nd}\phi(2^nx)$。原书也考察
$$
\|f\|_p+\sup_{n\ge0}2^{n\alpha}\|f*\phi_{n+1}-f*\phi_n\|_p .
$$
相邻尺度之差抵消了常数项。它给出 Littlewood–Paley 投影的一种初步模型，精确的频带截断还要规定 Fourier 乘子的支集。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.14，第 287–288 页，Exercise 1.14.33 和紧接其后的说明。
