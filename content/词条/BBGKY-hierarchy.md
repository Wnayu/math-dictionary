---
title: "BBGKY 层级方程（BBGKY hierarchy）"
aliases:
  - "BBGKY 层级方程"
  - "BBGKY hierarchy"
  - "Gross–Pitaevskii 层级方程"
  - "Gross–Pitaevskii hierarchy"
  - "平均场近似"
  - "Mean field approximation"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对于有两体相互作用的多粒子体系，一个粒子的约化态方程通常含两个粒子的约化态，后者又涉及三个粒子的约化态。这种逐层耦合形成 BBGKY 层级方程。[^1]

## 第一层

取 $H_N=\sum_{j=1}^Nh_j+N^{-1}\sum_{j<k}V_{jk}$，令 $\gamma_N^{(k)}$ 为对称联合态的迹为一的 $k$ 粒子约化态。在下列交换子与偏迹有意义的条件下，
$$
i\hbar\partial_t\gamma_N^{(1)}
=[h_1,\gamma_N^{(1)}]
+\frac{N-1}{N}\operatorname{Tr}_2[V_{12},\gamma_N^{(2)}].
$$
因子 $N-1$ 来自与第一个粒子相互作用的其他粒子数。只作用于被取迹变量的项因迹的循环性消失。符号采用[Heisenberg 运动方程（Heisenberg’s equation of motion）](Heisenberg-equation.md)中的态演化约定。

## 层级与闭合

即使 $(N-1)/N\to1$，右端仍含二粒子约化态。若在极限中能证明 $\gamma^{(2)}=\gamma^{(1)}\otimes\gamma^{(1)}$，才可将第一层写成只涉及 $\gamma^{(1)}$ 的方程。这是[偏迹（Partial trace）](Partial-trace.md)与平均场近似中两个不同的步骤。

## 短程极限

把两体势进一步集中到对角线，形式上会得到 Gross–Pitaevskii 层级方程。奇异极限、解的唯一性和因子化的传播都要另作论证。单粒子方程见[非线性 Schrödinger 方程（Nonlinear Schrödinger equation）](Nonlinear-Schrodinger.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.16，第 543–547 页，式 (3.89) 之后的偏迹计算与形式极限。以下将相互作用写为统一的势函数。
