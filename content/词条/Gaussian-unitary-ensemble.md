---
title: "高斯酉系综（Gaussian unitary ensemble）"
aliases:
  - "高斯酉系综"
  - "Gaussian unitary ensemble"
  - "GUE"
  - "Ginibre 公式"
  - "Ginibre formula"
  - "配分函数"
  - "Partition function"
type: concept
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



高斯酉系综是 Hermite 矩阵上的一种高斯分布。其分布在酉共轭下保持不变，特征值组成实线上的一个随机点集。[^1]

## 矩阵的归一化

取 $n\times n$ Hermite 矩阵 $M$。对角元独立服从 $N(0,1)$。严格上三角元为 $(X+iY)/\sqrt2$，其中各处的 $X,Y$ 和全部对角元彼此独立、均为标准实高斯变量。下三角元由共轭对称性确定。

在独立实坐标上，其密度为 $Z_n^{-1}\exp(-\operatorname{tr}(M^2)/2)$，其中配分函数 $Z_n$ 是使总积分为 $1$ 的常数。酉共轭保持该二次型和体积。

## 特征值密度

把特征值以均匀随机顺序列出，其联合概率密度为
$$
p_n(x)=C_n\prod_{i<j}(x_i-x_j)^2\exp\left(-\frac12\sum_{j=1}^nx_j^2\right).
$$
原书的 Ginibre 公式写的是 $n$ 点相关函数，按有序计数约定它是 $n!p_n$。两个特征值接近时，差平方因子使密度降低。见[点过程的相关函数（Correlation functions of a point process）](Point-correlation.md)和[Gaudin–Mehta 公式（Gaudin–Mehta formula）](Gaudin-Mehta.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.6，第 617–619 页，The spectrum of GUE 小节和 Lemma 4.6.9。采用原书未经 n 缩放的方差。
