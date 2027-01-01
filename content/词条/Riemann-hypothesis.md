---
title: "Riemann 猜想（Riemann hypothesis）"
aliases:
  - "Riemann 猜想"
  - "Riemann hypothesis"
  - "临界线"
  - "Critical line"
  - "GUE 假设"
  - "GUE hypothesis"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Riemann 猜想断言，[Riemann ζ 函数（Riemann zeta function）](Riemann-zeta.md)的每一个非平凡零点 $\rho$ 都满足 $\operatorname{Re}\rho=1/2$。直线 $\operatorname{Re}s=1/2$ 称为临界线。[^1]

## 对称性与猜想

由共轭对称性和函数方程，若 $\rho$ 为非平凡零点，则 $\overline\rho$、$1-\rho$ 和 $1-\overline\rho$ 也是非平凡零点。这个对称性允许零点成对位于临界线两侧，不能单靠它推出所有零点都在临界线上。

## 与零点间距统计的区别

[高斯酉系综（Gaussian unitary ensemble）](Gaussian-unitary-ensemble.md)是 Hermite 矩阵上的高斯概率分布，密度与 $\exp(-c\operatorname{tr}(H^2))$ 成正比，$c>0$ 取决于尺度约定。原书提到的 GUE 假设还涉及把高处零点间距按局部平均间距归一化后的统计规律。这里仅说明比较对象，不把它作为已证定理。

[Selberg 极限定理（Selberg’s limit theorem）](Selberg-limit.md)考察的是沿临界线抽取随机高度时函数值模的对数，研究的随机量与零点间距不同。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.8，第 451–453 页，临界线、函数方程和 GUE 假设的定性说明。
