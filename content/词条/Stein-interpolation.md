---
title: "Stein 插值定理（Stein interpolation theorem）"
aliases:
  - "Stein 插值定理"
  - "Stein interpolation theorem"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



当算子随复参数解析变化时，可以在带状域的两条边界分别作估计，再得到内部参数对应的范数估计。[^1]

## 有界解析族的情形

设 $X,Y$ 是 $\sigma$ 有限测度空间。对 $0\le\operatorname{Re}z\le1$，$T_z$ 为定义在 $X$ 上有限测度支集简单函数上的线性算子，输出在 $Y$ 的每个有限测度集上可积。假定对每对有限测度集 $E\subset X,F\subset Y$，
$$
z\longmapsto\int_F T_z\mathbf1_E\,d\nu
$$
在闭带上有界连续，在开带内全纯。若 $1<p_j,q_j<\infty$ 且 $\|T_{j+it}f\|_{q_j}\le M_j\|f\|_{p_j}$ 对 $j=0,1$ 及所有实 $t$ 成立，则
$$
\|T_\theta f\|_{q_\theta}\le M_0^{1-\theta}M_1^\theta\|f\|_{p_\theta},
$$
其中 $0<\theta<1$，$1/p_\theta=(1-\theta)/p_0+\theta/p_1$，$q_\theta$ 同样定义。算子按稠密性延拓。

> [!proof]- 证明思路
> 对简单函数 $f,g$，分别按 $L^{p_\theta}$ 和 $L^{q_\theta'}$ 范数归一化。在非零处保留 $f$ 的相位，把模换为 $|f|^{p_\theta((1-z)/p_0+z/p_1)}$，零处仍取零，得到 $f_z$。对 $g$ 用共轭指数作同样处理，得到 $g_z$。
>
> $\int (T_z f_z)g_z\,d\nu$ 是有限个解析配对的线性组合，系数是闭带上有界的指数函数。两条边界上的模分别不超过 $M_0,M_1$。应用[带状域上的 Lindelöf 定理（Lindelöf’s theorem on a strip）](Lindelof-strip.md)，再对 $g$ 取上确界即可。

## 常值族

若对所有 $z$ 都取 $T_z=T$，便回到[Riesz–Thorin 插值定理（Riesz–Thorin interpolation theorem）](Riesz-Thorin-theorem.md)的相应情形。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.11，第 193 页，Remark 1.11.9。原书概述解析族版本，下面采用有界解析族及有限指数的充分条件。
