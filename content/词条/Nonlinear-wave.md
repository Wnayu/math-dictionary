---
title: "指数非线性波动方程（Nonlinear wave equation with exponential nonlinearity）"
aliases:
  - "指数非线性波动方程"
  - "Nonlinear wave equation with exponential nonlinearity"
  - "特征坐标"
  - "Characteristic coordinates"
  - "sinh-Gordon 方程"
  - "Sinh-Gordon equation"
  - "sine-Gordon 方程"
  - "Sine-Gordon equation"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



一维空间、一个时间变量的线性波动方程可以分解成两个相反方向的行波。Terence Tao 讨论了一个仍能显式求解的非线性方程。[^1]

## 方程与对称性

设 $\phi$ 是实值光滑函数，满足
$$
-\phi_{tt}+\phi_{xx}=e^\phi.
$$
若 $\lambda>0$，则 $\phi(\lambda t,\lambda x)+2\log\lambda$ 也是解。改用特征坐标 $u=t+x$、$v=t-x$，方程成为 $\phi_{uv}=-e^\phi/4$。变换 $(u,v)\mapsto(\lambda u,\lambda^{-1}v)$ 保持这个方程不变。

## 线性方程与行列式

令 $\Phi=e^{-\phi/2}$。直接求导得
$$
\Phi\Phi_{uv}-\Phi_u\Phi_v=\tfrac18 .
$$
在特征坐标的矩形区域内，可以写成 $\Phi=a(u)c(v)+b(u)d(v)$，要求 $\Phi>0$ 且
$$
(ab'-ba')(cd'-dc')=\tfrac18 .
$$
两因子各为常数，见[Wronski 行列式（Wronskian）](Wronskian.md)。反过来满足这些条件就有 $\phi=-2\log\Phi$。

## 代回检验

取 $\Phi=A+Buv$，则行列式恰为 $AB$，因此必须取 $AB=1/8$。若保留原书例子中的 $8+uv$，应令 $\Phi=(8+uv)/8$。在 $8+uv>0$ 处这给出 $\phi=-2\log(1+uv/8)$。直接取 $\Phi=8+uv$ 会使行列式变为 $8$。

## 相邻的方程

同一节还提及 $-\psi_{tt}+\psi_{xx}=\sinh\psi$ 和 $-\psi_{tt}+\psi_{xx}=\sin\psi$，分别称为 sinh-Gordon 方程和 sine-Gordon 方程。上述行列式化简用到了指数右端的具体形式。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.1，第 382–388 页，式 (3.3)、Theorem 3.1.1 和特殊解。下文将常数带回方程核对。
