---
title: "Heisenberg 运动方程（Heisenberg’s equation of motion）"
aliases:
  - "Heisenberg 运动方程"
  - "Heisenberg’s equation of motion"
  - "交换子"
  - "Commutator"
  - "Lie 括号"
  - "Lie bracket"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



量子演化可以通过让态随时间变化来表示，也可以固定初态、让观测量随时间变化。对同一交换子次序，两类演化方程的符号相反。[^1]

## 两种表象

先在有限维空间中取时间无关的自伴矩阵 $H$，令 $U(t)=e^{-itH/\hbar}$，定义 $[A,B]=AB-BA$。由 $i\hbar\dot\psi=H\psi$，态与观测量分别写为
$$
\rho(t)=U(t)\rho_0U(t)^\ast,\qquad A(t)=U(t)^\ast A_0U(t).
$$
对乘积直接求导，
$$
\dot\rho=-\frac{i}{\hbar}[H,\rho],\qquad
\dot A=\frac{i}{\hbar}[H,A].
$$
后式是 Heisenberg 方程。由迹的循环性有 $\operatorname{tr}(\rho(t)A_0)=\operatorname{tr}(\rho_0 A(t))$。这可以核对原书两式的符号。态的定义见[量子态（Quantum state）](Quantum-state.md)。

## 动量算子

在 $L^2(\mathbb R^d)$ 中，对 Schwartz 函数取 $P_j=-i\hbar\partial_j$、$Q_k f=x_k f$，则
$$
[Q_k,P_j]f=i\hbar\,\delta_{jk}f .
$$
这里明确选定共同的运算定义域，因为位置、动量一般是无界算子。取 $\hbar=1/(2\pi)$ 可与[Heisenberg 不确定性原理（Heisenberg uncertainty principle）](Heisenberg-uncertainty.md)的 Fourier 约定对应。经典运动中相应的代数运算见[Hamilton 运动方程（Hamilton’s equations of motion）](Hamilton-equations.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.16，第 540–543 页，式 (3.86)–(3.88)。下文固定交换子次序，分别由酉演化推导态和观测量的符号。
