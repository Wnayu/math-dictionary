---
title: "Talagrand 集中不等式（Talagrand’s concentration inequality）"
aliases:
  - "Talagrand 集中不等式"
  - "Talagrand’s concentration inequality"
  - "离散立方体上的集中"
  - "Concentration on the cube"
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在离散立方体上，一个凸集只要包含一定比例的顶点，取欧氏邻域后就可以覆盖绝大多数顶点，误差界与空间维数无关。[^1]

## 定理

令 $X$ 在 $\{-1,1\}^n$ 上均匀分布，$A\subseteq\mathbb R^n$ 为凸集，记 $A_t=\{x:\operatorname{dist}(x,A)\le t\}$。存在绝对常数 $c>0$，对每个 $t>0$，
$$
\mathbb P(X\in A)\,\mathbb P(X\notin A_t)\le e^{-ct^2}.
$$
这里邻域使用欧氏距离。若 $\mathbb P(X\in A)\ge1/2$，则 $\mathbb P(\operatorname{dist}(X,A)>t)\le2e^{-ct^2}$。

## 凸函数的应用

设 $f$ 凸且为 $1$-Lipschitz 函数，$m$ 为 $f(X)$ 的中位数。取 $A=\{f\le m\}$，则 $f(x)>m+t$ 蕴含 $\operatorname{dist}(x,A)>t$，故上尾受上述估计控制。

下尾可改取 $A=\{f\le m-t\}$。对任意 $0<s<t$，$\{f\ge m\}$ 包含于 $A_s$ 的补集，因而 $\mathbb P(f(X)\le m-t)\le2e^{-cs^2}$。令 $s\uparrow t$ 即可。具体的凸函数例子见[随机符号向量到子空间的距离（Distance of a random sign vector to a subspace）](Cube-subspace-distance.md)。

## 高斯情形

对于标准高斯向量，类似的邻域结论可用于任意可测集，见[高斯集中不等式（Gaussian concentration inequality）](Gaussian-concentration.md)。离散立方体上的上述版本则明确要求凸性。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.5，第 425–428 页，Proposition 3.5.3 的离散立方体版本。集合与随机向量采用相同的环境维数。
