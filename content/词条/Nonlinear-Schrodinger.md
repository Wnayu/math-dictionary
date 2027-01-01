---
title: "非线性 Schrödinger 方程（Nonlinear Schrödinger equation）"
aliases:
  - "非线性 Schrödinger 方程"
  - "Nonlinear Schrödinger equation"
  - "NLS"
  - "Hartree 方程"
  - "Hartree equation"
  - "Gross–Pitaevskii 方程"
  - "Gross–Pitaevskii equation"
  - "散射长度"
  - "Scattering length"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在玻色多体模型中，若单粒子极限态为纯态，并且相应层级方程可因子化，便可能得到描述波函数的非线性方程。[^1]

## 非局域与局域相互作用

取 $\Delta=\sum_j\partial_j^2$、质量 $m>0$。采用动能为 $-\hbar^2\Delta/(2m)$ 的约定，Hartree 型方程写作
$$
i\hbar\partial_t\phi=-\frac{\hbar^2}{2m}\Delta\phi+(V*|\phi|^2)\phi .
$$
将卷积项换成 $\lambda|\phi|^2$ 就得到三次非线性 Schrödinger 方程。在本节的凝聚态背景下，这一局域方程称为 Gross–Pitaevskii 方程。去掉非线性项并选取单位后，可与[Schrödinger 核（Schrödinger kernel）](Schrodinger-kernel.md)比较。

## 一个可直接核对的极限

取 $V_r(x)=r^{-d}V(x/r)$，$V\in L^1$。对固定的有界连续函数 $g$，
$$
(V_r*g)(x)=\int V(y)g(x-ry)\,dy\longrightarrow g(x)\int V(y)\,dy .
$$
这是控制收敛定理的应用，只涉及一个固定的 $g$。

## 多体极限的限制

在[BBGKY 层级方程（BBGKY hierarchy）](BBGKY-hierarchy.md)中，约化态会随粒子数和尺度变化，不能直接套用上述固定函数计算。原书特别指出三维相互作用尺度与 $N^{-1}$ 同阶时，短程关联会影响耦合常数，要考虑散射长度。散射长度可在适用的径向短程势模型中用零能散射解的远场形式 $1-a/|x|$ 中的系数 $a$ 刻画。这里没有把形式推导当作多体极限定理的证明。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.16，第 535、544–547 页，NLS 小节及末尾关于相互作用尺度的补充。下文用正动能算子固定符号。
