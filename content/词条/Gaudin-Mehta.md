---
title: "Gaudin–Mehta 公式（Gaudin–Mehta formula）"
aliases:
  - "Gaudin–Mehta 公式"
  - "Gaudin–Mehta formula"
  - "Hermite 核"
  - "Hermite kernel"
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



[高斯酉系综（Gaussian unitary ensemble）](Gaussian-unitary-ensemble.md)的各阶相关函数都可以用同一个有限秩投影核的行列式表示。[^1]

## 核函数

令 $p_j$ 为关于权 $e^{-x^2/2}dx$ 的实正交归一多项式，次数为 $j$，首项系数为正。它们是相应归一化的 [Hermite 多项式（Hermite polynomials）](Edgeworth-expansion.md#累积量与%20Hermite%20多项式)。置
$$
u_j(x)=p_j(x)e^{-x^2/4},\qquad
K_n(x,y)=\sum_{j=0}^{n-1}u_j(x)u_j(y).
$$
$u_j$ 在 $L^2(\mathbb R,dx)$ 中正交归一，故 $K_n$ 是投影到前 $n$ 个函数张成空间的积分核。

## 公式

对 $1\le k\le n$，
$$
\rho_k(x_1,\ldots,x_k)=\det(K_n(x_i,x_j))_{1\le i,j\le k}.
$$
特别地 $\int\rho_1(x)dx=\sum_{j=0}^{n-1}\|u_j\|_2^2=n$，和总点数一致。

> [!proof]- 满阶公式的核对
> 当 $k=n$ 时行列式为 $\det(u_{j-1}(x_i))^2$。逐行提出高斯权后，对次数依次为 $0,\ldots,n-1$ 的多项式作列消元，所得行列式是 Vandermonde 行列式的常数倍。平方后出现 $\prod_{i<j}(x_i-x_j)^2$。由[点过程的相关函数（Correlation functions of a point process）](Point-correlation.md)的总质量 $n!$ 确定常数。低阶公式还可通过逐个积分及投影恒等式推出。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.6，第 617–619 页，Lemma 4.6.10 与式 (4.33)。行列式取完整 k 阶核矩阵。
