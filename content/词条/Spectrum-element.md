---
title: "Banach 代数中元素的谱（Spectrum of an element of a Banach algebra）"
aliases:
  - "Banach 代数中元素的谱"
  - "Spectrum of an element of a Banach algebra"
  - "Neumann 级数"
  - "Neumann series"
  - "可逆元"
  - "Invertible element"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



矩阵的特征值可以通过 $A-zI$ 是否可逆来判定。把这种判定用于一般的含幺 Banach 代数，就得到元素的谱。[^1]

## 定义

令 $A$ 为有单位元 $1$ 的复 Banach 代数。称 $a\in A$ 可逆，如果有 $b\in A$ 使 $ab=ba=1$。定义
$$
\sigma(a)=\{z\in\mathbb C:a-z1\text{ 不可逆}\}.
$$
这里的谱是复平面的子集。含幺交换 $C^\ast$ 代数的特征标空间也称为谱，见[交换 Gelfand–Naimark 定理（Commutative Gelfand–Naimark theorem）](Gelfand-Naimark-theorem.md)。

## Neumann 级数

若 $\|b\|<1$，则
$$
(1-b)^{-1}=\sum_{k=0}^\infty b^k.
$$
级数在 Banach 代数内绝对收敛，部分和与 $1-b$ 左乘或右乘都得到 $1-b^{N+1}$。取 $b=a/z$，即见 $|z|>\|a\|$ 时 $z\notin\sigma(a)$。

## 例

若 $A=C([0,1],\mathbb C)$，$a(t)=t$，则 $\sigma(a)=[0,1]$。对 $z\notin[0,1]$，函数 $t\mapsto1/(t-z)$ 给出逆元。对 $z\in[0,1]$，$a-z1$ 在 $z$ 处取零，因而不可逆。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.10，第 173–174 页，第 173 页的定义和关于可逆元的习题。
