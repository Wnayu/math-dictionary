---
title: "点过程的相关函数（Correlation functions of a point process）"
aliases:
  - "点过程的相关函数"
  - "Correlation functions of a point process"
  - "k 点相关函数"
  - "k-point correlation function"
  - "连续行列式点过程"
  - "Continuous determinantal point process"
type: concept
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



点过程的 $k$ 点相关函数描述互不相同的 $k$ 个点的平均计数密度。这里对有序组求和，因而归一化和无序子集计数不同。[^1]

## 定义

设 $A$ 是实线上的简单[点过程（Point process）](Point-process.md)。若存在非负对称局部可积函数 $\rho_k$ 使每个有界紧支集 Borel 测试函数 $f\ge0$ 都满足
$$
\mathbb E\sum_{\substack{x_1,\ldots,x_k\in A\\ x_i\ne x_j\ (i\ne j)}}
f(x_1,\ldots,x_k)
=\int_{\mathbb R^k}f(x_1,\ldots,x_k)\rho_k(x_1,\ldots,x_k)\,dx_1\cdots dx_k ,
$$
则称 $\rho_k$ 为 $k$ 点相关函数。如果相应计数测度对 Lebesgue 测度不绝对连续，密度形式未必存在。

## 阶乘矩

令 $N_B=|A\cap B|$，对于有界 Borel 集 $B$，
$$
\mathbb EN_B=\int_B\rho_1,\qquad
\mathbb E[N_B(N_B-1)]=\int_{B^2}\rho_2.
$$
若总点数固定为 $n$，则 $\int_{\mathbb R^n}\rho_n=n!$，因为每个点集有 $n!$ 种排列。

## 行列式形式

若 $\rho_k(x_1,\ldots,x_k)=\det(K(x_i,x_j))_{1\le i,j\le k}$ 几乎处处成立，就得到连续的[行列式点过程（Determinantal point process）](Determinantal-process.md)。矩阵同时取所有行列指标，不能只取 $i<j$ 的上三角部分。参见[Gaudin–Mehta 公式（Gaudin–Mehta formula）](Gaudin-Mehta.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.6，第 615–617 页，Continuous determinantal processes 小节及式 (4.31)。
