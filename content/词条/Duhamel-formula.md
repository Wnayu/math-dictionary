---
title: "Duhamel 公式（Duhamel formula）"
aliases:
  - "Duhamel 公式"
  - "Duhamel formula"
  - "向前 Duhamel 公式"
  - "Forward Duhamel formula"
  - "向后 Duhamel 公式"
  - "Backward Duhamel formula"
  - "无辐射解"
  - "Non-radiating solution"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Duhamel 公式将非齐次演化方程的解写成自由演化与源项贡献之和。选取较早或较晚的参照时刻时，积分项的符号随积分方向而变。[^1]

## 两个方向

设 $i\partial_tu+\Delta u=F(u)$，令 $S(t)=e^{it\Delta}$。例如在 $L^2$ 中可先假设 $u$ 是足够正则的强解，源项在有限时间区间上 Bochner 可积。对 $t_0<t<t_1$，
$$
\begin{aligned}
u(t)&=S(t-t_0)u(t_0)-i\int_{t_0}^t S(t-s)F(u(s))\,ds,\\
u(t)&=S(t-t_1)u(t_1)+i\int_t^{t_1}S(t-s)F(u(s))\,ds.
\end{aligned}
$$

> [!proof]- 证明
> 对 $S(-s)u(s)$ 求导，$\Delta$ 项相消，剩下 $-iS(-s)F(u(s))$。分别在 $[t_0,t]$ 和 $[t,t_1]$ 积分，再乘以 $S(t)$，就得到两式。

## 无辐射情形

原书考虑在逼近演化区间端点时，相应自由项在指定的极限意义下消失的解。此时可以分别只保留两个方向的积分项。自由项的消失是附加条件，不能仅凭方程消去。参见[双重 Duhamel 技巧（Double Duhamel trick）](Double-Duhamel.md)和[Schrödinger 核（Schrödinger kernel）](Schrodinger-kernel.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.12，第 656–658 页，本节开头的两个时间方向及式 (4.42)–(4.45)。
