---
title: "Schauder 估计（Schauder estimate）"
aliases:
  - "Schauder 估计"
  - "Schauder estimate"
  - "Schauder estimates"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Schauder 估计用方程右端的 Hölder 范数控制解的高阶导数。下面给出三维 Poisson 方程的情形。[^1]

## 全空间中的一个估计

设 $0<\alpha<1$，$f\in C^{0,\alpha}(\mathbb R^3)$，支集包含在闭单位球内。取在无穷远处趋于零的解
$$
u(x)=-\frac1{4\pi}\int_{\mathbb R^3}\frac{f(y)}{|x-y|}\,dy,\qquad \Delta u=f .
$$
则 $u\in C^{2,\alpha}(\mathbb R^3)$，且
$$
\|u\|_{C^{2,\alpha}}\le C_\alpha\|f\|_{C^{0,\alpha}}.
$$
趋零条件固定了加性常数。若用正的 Newton 核，方程左端应写为 $-\Delta u$，见[基本解（Fundamental solution）](Fundamental-solution.md)。

## 二阶导数的奇性

核在零点以外的二阶偏导数具有 $|z|^{-3}$ 量级，直接取绝对值积分会在原点遇到对数发散。利用核二阶导数在球面上的消去性质，在奇点附近把 $f(x-z)$ 换成 $f(x-z)-f(x)$，所得项可用
$$
C[f]_\alpha\int_0^1 r^{\alpha-1}\,dr=C[f]_\alpha/\alpha
$$
控制。完整的二阶导数还包括由原点的分布项贡献的常数倍 $f(x)$。这一局部计算说明了[Hölder 空间（Hölder space）](Holder-space.md)中的差分条件为何有用。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.14，第 274–276 页，Exercise 1.14.14。下文按 §1.13 的符号和趋零条件固定 Newton 位势。§1.13，第 263–264 页，三维基本解的归一化。
