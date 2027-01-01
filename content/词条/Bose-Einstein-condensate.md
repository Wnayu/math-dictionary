---
title: "Bose–Einstein 凝聚（Bose–Einstein condensation）"
aliases:
  - "Bose–Einstein 凝聚"
  - "Bose–Einstein condensation"
  - "玻色子"
  - "Boson"
  - "费米子"
  - "Fermion"
  - "Bose–Einstein 凝聚态"
  - "Bose–Einstein condensate"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在对称的多粒子体系中，大量粒子占据同一单粒子态的现象与 Bose–Einstein 凝聚有关。仅有交换对称性还不能推出凝聚。[^1]

## 对称性与乘积态

玻色子的多体波函数在任意两个粒子变量交换下不变，费米子的波函数在此交换下变号。若 $\|\phi\|_2=1$，完全因子化的波函数
$$
\Psi_N(x_1,\ldots,x_N)=\prod_{j=1}^N\phi(x_j)
$$
是对称的。由[偏迹（Partial trace）](Partial-trace.md)，其迹为一的单粒子约化态为 $|\phi\rangle\langle\phi|$。

## 单粒子占据比例

以 $\gamma_N^{(1)}$ 表示迹为一的单粒子约化态。对给定单位向量 $\phi$，$\langle\phi|\gamma_N^{(1)}|\phi\rangle$ 是该方向的占据比例。完全凝聚到 $\phi$ 可用此比例趋于 $1$ 表述。若改用迹为 $N$ 的归一化，则相应量要除以 $N$。

## 反例

令 $u,v$ 正交归一，$N\ge2$。对称向量 $(u^{\otimes N}+v^{\otimes N})/\sqrt2$ 的单粒子约化态为 $(|u\rangle\langle u|+|v\rangle\langle v|)/2$。没有任何一个方向的占据比例超过 $1/2$。在演化中保持因子化的极限需要另行证明，见[BBGKY 层级方程（BBGKY hierarchy）](BBGKY-hierarchy.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.16，第 535–536、543–547 页，多粒子对称态和因子化假设。用迹为一的单粒子约化态表述完全凝聚。
