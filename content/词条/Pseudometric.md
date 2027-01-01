---
title: "伪度量（Pseudometric）"
aliases:
  - "伪度量"
  - "Pseudometric"
type: concept
tags: [measure-theory]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



用积分衡量两个函数的差异时，只在零测集上取值不同的函数距离为零。在逐点定义的函数集合上，这种距离通常给出伪度量。[^1]

## 定义

伪度量是映射 $d:X\times X\to[0,\infty)$，对任意 $x,y,z\in X$ 满足
$$
d(x,x)=0,\qquad d(x,y)=d(y,x),\qquad d(x,z)\le d(x,y)+d(y,z).
$$
若还满足 $d(x,y)=0\Rightarrow x=y$，就得到了[度量（Metric）](Metric-space.md)。

## 商空间上的度量

令 $x\sim y$ 表示 $d(x,y)=0$。由三角不等式可知这是[等价关系（Equivalence relation）](Equivalence-relation.md)，并且
$$
|d(x,y)-d(x',y')|\le d(x,x')+d(y,y').
$$
所以 $\bar d([x],[y])=d(x,y)$ 与代表元的选取无关，且 $\bar d$ 在商集 $X/{\sim}$ 上是度量。

## 例

在 $[0,1]$ 上以 Lebesgue 测度积分。对实际给定的可积函数令 $d(f,g)=\int_0^1|f-g|$。函数 $0$ 和 $\mathbf1_{\{0\}}$ 的距离为零。取商后，一个点就是一个几乎处处相等的等价类，所得空间是[L¹ 空间（L¹ space）](Lp-space.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.3，第 36 页，函数在零测集上不同而距离为零的讨论。商空间构造为本条推导。
