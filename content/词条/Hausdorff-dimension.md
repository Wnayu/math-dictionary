---
title: "Hausdorff 维数（Hausdorff dimension）"
aliases:
  - "Hausdorff 维数"
  - "Hausdorff dimension"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对集合 $E\subseteq\mathbb R^n$，Hausdorff 维数是覆盖代价从无穷下降到零的临界指数。[^1]

## 定义

以[Hausdorff 测度（Hausdorff measure）](Hausdorff-measure.md)的外测度定义
$$
\dim_H E=\inf\{s\ge0:(\mathcal H^s)^*(E)=0\}.
$$
当 $s<\dim_HE$ 时，相应外测度为无穷。当 $s>\dim_HE$ 时，它为零。在临界值本身，测度可以是零、有限正数或无穷。

## 指数的方向

若 $0\le s<t$，则
$$
h_{t,\delta}(E)\le\delta^{t-s}h_{s,\delta}(E).
$$
> [!proof]- 证明
> 对任何允许的覆盖，$r_j^t\le\delta^{t-s}r_j^s$。求和后再取下确界。若 $(\mathcal H^s)^*(E)<\infty$，令 $\delta\downarrow0$，得到 $(\mathcal H^t)^*(E)=0$。等价地，若高维外测度为正，则低维外测度无穷。

原书习题 1.15.13 所印的方向与此相反。取 $E=[0,1]\times\{0\}\subset\mathbb R^2$，则 $\mathcal H^2(E)=0$，但 $\mathcal H^1(E)=1/2$。这也直接检验了正确方向。

## 可数并

外测度的可数次可加性给出 $\dim_H(\bigcup_j E_j)=\sup_j\dim_H E_j$。特别地，非空可数集的 Hausdorff 维数为零。与[Minkowski 维数（Minkowski dimension）](Minkowski-dimension.md)的差异可由稠密可数集看出。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.15，第 304–307 页，Exercise 1.15.13 和随后的单位球例子。下文由覆盖定义核对指数方向。
