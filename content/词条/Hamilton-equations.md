---
title: "Hamilton 运动方程（Hamilton’s equations of motion）"
aliases:
  - "Hamilton 运动方程"
  - "Hamilton’s equations of motion"
  - "相空间"
  - "Phase space"
  - "辛形式"
  - "Symplectic form"
  - "Hamilton 量"
  - "Hamiltonian"
  - "Poisson 括号"
  - "Poisson bracket"
  - "平流方程"
  - "Advection equation"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在经典力学中，位置与动量组成相空间中的点。给定能量函数 $H$，Hamilton 方程描述该点怎样随时间演化。[^1]

## 正则坐标

取位置 $q\in\mathbb R^d$ 和动量 $p\in\mathbb R^d$，相空间上的辛形式按原书记作 $\omega=\sum_j dp_j\wedge dq_j$。采用
$$
\dot q_j=\frac{\partial H}{\partial p_j},\qquad
\dot p_j=-\frac{\partial H}{\partial q_j}.
$$
若 $H=|p|^2/(2m)+V(q)$，则 $\dot q=p/m$，$\dot p=-\nabla V(q)$。

## 观测量

定义 Poisson 括号
$$
\{A,H\}=\sum_j(\partial_{q_j}A\,\partial_{p_j}H-
\partial_{p_j}A\,\partial_{q_j}H).
$$
对不显含时间的观测量 $A$，沿轨道有 $dA/dt=\{A,H\}=-\{H,A\}$。取 $A=H$ 就得到时间无关的 Hamilton 量沿轨道守恒。

## 概率描述

若状态由相空间密度 $\rho$ 描述，平均观测值为 $\int A\rho\,dq\,dp$。Hamilton 向量场的散度为零，所以密度满足 $\partial_t\rho+\{\rho,H\}=0$。量子情形中的对应演化见[Heisenberg 运动方程（Heisenberg’s equation of motion）](Heisenberg-equation.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.16，第 535–538 页，式 (3.83)–(3.85) 的正则坐标版本。
