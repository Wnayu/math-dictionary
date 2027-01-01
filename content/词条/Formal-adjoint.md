---
title: "形式伴随算子（Formal adjoint）"
aliases:
  - "形式伴随算子"
  - "Formal adjoint"
  - "形式伴随"
  - "Formally adjoint"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



从两个简单函数的积分配对出发，可以在尚未证明有界性时先说明两个算子的伴随关系。[^1]

## 定义

设 $(X,\mu),(Y,\nu)$ 为 $\sigma$ 有限测度空间，$T$ 把 $X$ 上有限测度支集的简单函数映到 $Y$ 上的函数，$T^\ast$ 的方向相反。假定输出在每个有限测度集上绝对可积。若所有这样的 $f,g$ 都满足
$$
\int_Y (Tf)\overline g\,d\nu
=\int_X f\,\overline{T^\ast g}\,d\mu,
$$
则说两者形式伴随。此处 $f$ 定义在 $X$，$g$ 定义在 $Y$。

## 对偶估计

设 $1<p,q<\infty$。则 $T$ 的强 $(p,q)$ 型估计等价于 $T^\ast$ 的强 $(q',p')$ 型估计，并且最优常数相同，$p',q'$ 分别为共轭指数。

> [!proof]- 证明
> 若 $\|Tf\|_q\le C\|f\|_p$，由积分配对和 Hölder 不等式，右端的绝对值至多为 $C\|f\|_p\|g\|_{q'}$。由[Lp 对偶定理（Duality of Lp）](Lp-duality.md)和简单函数稠密性，对 $f$ 取上确界得 $\|T^\ast g\|_{p'}\le C\|g\|_{q'}$。反向交换两者再共轭即可。

## 例

对有限矩阵作用在坐标列上的算子，取两边的测度都是计数测度。此时形式伴随矩阵为原矩阵的共轭转置，与[Hilbert 空间的伴随算子（Hilbert space adjoint）](Hilbert-adjoint.md)相符。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.11，第 193 页，Exercise 1.11.16。以题中积分配对确定映射方向。
