---
title: "Stone–Weierstrass 定理（Stone–Weierstrass theorem）"
aliases:
  - "Stone–Weierstrass 定理"
  - "Stone–Weierstrass theorem"
  - "Weierstrass 逼近定理"
  - "Weierstrass approximation theorem"
  - "分离点"
  - "Separate points"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在[紧空间（Compact space）](Topological-space.md)上，一族连续函数何时能够一致逼近任意连续函数？[^1]

## 实数情形

设 $X$ 为紧 Hausdorff 空间，$A\subset C(X,\mathbb R)$ 是含常数 $1$ 的子代数，即对加法、数乘及点乘封闭。若 $A$ 分离点，亦即对任意 $x\ne y$ 都有 $g\in A$ 使 $g(x)\ne g(y)$，则
$$
\overline A^{\|\cdot\|_\infty}=C(X,\mathbb R).
$$

> [!proof]- 从两点插值到一致逼近
> 用多项式在有界区间上一致逼近绝对值函数，得闭代数 $\overline A$ 对 $|g|$ 封闭，因而也对两函数的最大值与最小值封闭。
>
> 固定连续函数 $f$ 和 $\varepsilon>0$。对每个 $x,y$，分离点与常数函数给出 $g_{xy}\in A$ 在 $x,y$ 与 $f$ 相等。固定 $x$，集合 $\{g_{xy}>f-\varepsilon\}$ 随 $y$ 变化覆盖 $X$。取有限子覆盖，对应函数的最大值 $h_x$ 在整个 $X$ 上大于 $f-\varepsilon$，且 $h_x(x)=f(x)$。
>
> 再用 $\{h_x<f+\varepsilon\}$ 取有限子覆盖。相应 $h_x$ 的最小值在 $\overline A$ 中，与 $f$ 的一致误差小于 $\varepsilon$。

## 应用与限制

在闭区间 $[a,b]$ 上，实多项式代数满足上述条件，这就给出 Weierstrass 逼近定理。若只取关于 $x^2$ 的多项式，在 $[-1,1]$ 上便不能分开 $x$ 与 $-x$，无法一致逼近 $x$。

对复值函数，若子代数还对复共轭封闭，则可分别逼近实部和虚部。只含 $z$ 的多项式在闭单位圆盘上分离点，却不能一致逼近 $\overline z$，因为沿单位圆的积分前者为零，后者为 $2\pi i$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.10，第 167–170 页，Theorem 1.10.18 及随后的复数情形。闭区间上的结论是 Weierstrass 逼近定理。
