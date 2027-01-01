---
title: "勾股定理（Pythagorean theorem）"
aliases:
  - "勾股定理"
  - "Pythagorean theorem"
  - "毕达哥拉斯定理"
  - "勾股恒等式"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在[内积空间（Inner product space）](Inner-product-space.md)里，正交性使向量和的长度平方可加。[^1]

## 定理

设 $V$ 是实或复内积空间。若 $\langle x_j,x_k\rangle=0$ 对 $j\ne k$ 成立，则
$$
\left\|\sum_{j=1}^n x_j\right\|^2=\sum_{j=1}^n\|x_j\|^2 .
$$
这里无需假定 $V$ 完备。

> [!proof]- 证明
> 把左边展开为 $\sum_{j,k}\langle x_j,x_k\rangle$。所有 $j\ne k$ 的项都是零，对角项为 $\|x_j\|^2$。

## 逆向判断

对两个向量，有 $\|x+y\|^2-\|x\|^2-\|y\|^2=2\operatorname{Re}\langle x,y\rangle$。因此在实空间里，两边平方相加得到等号就能推出正交。在复空间 $\mathbb C$ 中，$1$ 与 $i$ 满足这个平方等式，内积却非零。若对 $x,y$ 和 $x,iy$ 都有等号，则内积的实部、虚部都为零。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.4，第 50 页，Exercise 1.4.3。
