---
title: "Gram 矩阵（Gram matrix）"
aliases:
  - "Gram 矩阵"
  - "Gram matrix"
  - "格拉姆矩阵"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



已知一组向量两两之间的内积，就能判断它们是否线性无关。[^1]

## 定义

设 $x_1,\ldots,x_n$ 属于实或复[内积空间（Inner product space）](Inner-product-space.md)。它们的 Gram 矩阵是
$$
G=(\langle x_i,x_j\rangle)_{1\le i,j\le n}.
$$
约定内积对第一变量线性。记 $c^*$ 为列向量 $c$ 的共轭转置。矩阵 $G$ 满足 $G^*=G$，即为 Hermitian 矩阵（Hermitian matrix）。

## 正定性与线性无关

对任意 $c\in\mathbb C^n$，复空间情形有
$$
c^*Gc=\left\|\sum_{j=1}^n\overline{c_j}x_j\right\|^2\ge0.
$$
实空间取实系数，去掉共轭即可。这就给出了半正定性（positive semidefiniteness）。正定性（positive definiteness）要求对所有非零 $c$ 都有严格不等式，恰好等价于 $x_1,\ldots,x_n$ 线性无关。

## 例

取 $x_1=(1,0),x_2=(1,1)$，则
$$
G=\begin{pmatrix}1&1\\1&2\end{pmatrix},
\qquad c^*Gc=|c_1+c_2|^2+|c_2|^2.
$$
只有 $c_1=c_2=0$ 时右端为零。若将第二个向量改为 $2x_1$，相应二次型在 $c=(2,-1)^{\mathsf T}$ 处为零。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.4，第 50 页，Exercise 1.4.2。以下按第一变量线性的约定推导正定性。
