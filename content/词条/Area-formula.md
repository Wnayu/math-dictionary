---
title: "面积公式（Area formula）"
aliases:
  - "面积公式"
  - "Area formula"
  - "面积 Jacobian"
  - "Area Jacobian"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若参数空间的维数小于环境空间的维数，导数矩阵不再是方阵。此时由导数列向量构成的 Gram 行列式给出局部面积因子。[^1]

## 单射情形

设 $\Omega\subset\mathbb R^d$ 开，$\phi:\Omega\to\mathbb R^n$ 光滑且单射，$1\le d\le n$，并且 $D\phi(x)$ 处处秩为 $d$。取导数为 $n\times d$ 矩阵，令
$$
J_d\phi(x)=\sqrt{\det(D\phi(x)^{\mathsf T}D\phi(x))}.
$$
对紧集 $E\subset\Omega$，按本节的[Hausdorff 测度（Hausdorff measure）](Hausdorff-measure.md)归一化，
$$
\mathcal H^d(\phi(E))=\frac1{\omega_d}\int_E J_d\phi(x)\,dx .
$$
由 Cauchy–Binet 公式，根号内的行列式等于所有 $d$ 阶子式的平方和。方阵时 $J_d\phi=|\det D\phi|$。

## 曲线例子

设 $\phi(t)=(t,t^2)$，则[Gram 矩阵（Gram matrix）](Gram-matrix.md)只有一个元素 $1+4t^2$。曲线在 $0\le t\le1$ 上的普通弧长是 $\int_0^1\sqrt{1+4t^2}\,dt$，是原书半径约定下 $\mathcal H^1$ 的两倍。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.15，第 303–304 页，Exercise 1.15.12 的单射满秩情形。
