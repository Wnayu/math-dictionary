---
title: "Wronski 行列式（Wronskian）"
aliases:
  - "Wronski 行列式"
  - "Wronskian"
  - "朗斯基行列式"
  - "Wronskian determinant"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对一个二阶线性常微分方程，两个解及其一阶导数构成的行列式可以判断它们是否线性无关。在[指数非线性波动方程（Nonlinear wave equation with exponential nonlinearity）](Nonlinear-wave.md)的分离变量公式中，这个行列式还决定了常数。[^1]

## 定义

对一元可微函数 $a,b$，令
$$
W(a,b)=\det\begin{pmatrix}a&b\\ a'&b'\end{pmatrix}=ab'-ba'.
$$
若 $a''=Ua$、$b''=Ub$，则 $W'=ab''-ba''=0$。在 $U$ 连续的区间上，由初值唯一性知，两解线性无关当且仅当该常数非零。

## 二元方程中的用法

若 $\Phi>0$ 满足 $\Phi\Phi_{uv}-\Phi_u\Phi_v=1/8$，对 $u$ 求导得 $\Phi\Phi_{uuv}-\Phi_{uu}\Phi_v=0$。因此 $\partial_v(\Phi_{uu}/\Phi)=0$，即 $\Phi_{uu}=U(u)\Phi$。

取这个一元方程的一组基解 $a,b$，则可写 $\Phi(u,v)=a(u)c(v)+b(u)d(v)$。逐项展开得到
$$
\Phi\Phi_{uv}-\Phi_u\Phi_v=W(a,b)W(c,d).
$$
例如选 $a(u)=1,b(u)=u$，有 $W(a,b)=1$，所以另一对函数的行列式应为 $1/8$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.1，第 385–387 页，式 (3.13)–(3.16) 和 Theorem 3.1.1。
