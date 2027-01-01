---
title: "交换 Gelfand–Naimark 定理（Commutative Gelfand–Naimark theorem）"
aliases:
  - "交换 Gelfand–Naimark 定理"
  - "Commutative Gelfand–Naimark theorem"
  - "代数的特征标"
  - "Character of an algebra"
  - "Gelfand 表示"
  - "Gelfand representation"
  - "Gelfand 变换"
  - "Gelfand transform"
  - "特征标空间"
  - "Character space"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



每个含幺交换 $C^\ast$ 代数都可由某个紧 Hausdorff 空间上的连续复函数来表示。这个空间可从代数本身构造。[^1]

## 特征标与谱

设 $A$ 为非零含幺交换[C* 代数（C*-algebra）](C-star-algebra.md)。特征标（character）是连续复线性泛函 $\lambda:A\to\mathbb C$，满足
$$
\lambda(1)=1,\quad \lambda(ab)=\lambda(a)\lambda(b),\quad
\lambda(a^\ast)=\overline{\lambda(a)}.
$$
所有特征标构成的集合 $\widehat A$ 称为代数的谱（spectrum），赋予 $A^\ast$ 上的弱星拓扑所诱导的拓扑。它是紧 Hausdorff 空间。

## 定理

定义 $\widehat a(\lambda)=\lambda(a)$。Gelfand 表示
$$
A\longrightarrow C(\widehat A,\mathbb C),\qquad
a\longmapsto\widehat a
$$
是保持单位元、乘法及对合的等距线性同构。特别地，$\|a\|=\sup_{\lambda\in\widehat A}|\lambda(a)|$。一旦知道等距性，像为闭子代数，且含常数、分离点、对复共轭封闭，所以满射性可由[Stone–Weierstrass 定理（Stone–Weierstrass theorem）](Stone-Weierstrass-theorem.md)得到。

## 例

取 $A=\mathbb C^2$，逐坐标相乘，取最大值范数。对幂等元 $e=(1,0)$，每个特征标都满足 $\lambda(e)^2=\lambda(e)$，故只能取 $0$ 或 $1$。又 $\lambda(1-e)=1-\lambda(e)$，从而恰有两个特征标，即两个坐标投影。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.10，第 172–175 页，Theorem 1.10.24、Definition 1.10.25 与第 174–175 页的表示。
