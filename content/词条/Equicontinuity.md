---
title: "等度连续性（Equicontinuity）"
aliases:
  - "等度连续性"
  - "Equicontinuity"
  - "一致等度连续"
  - "Uniform equicontinuity"
  - "逐点相对紧"
  - "Pointwise precompact"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



一族函数中的每个函数都连续，能否在一个给定点附近为整族函数选同一个邻域来控制振幅？[^1]

## 定义

设 $X$ 是拓扑空间，$(Y,d)$ 是[度量空间（Metric space）](Metric-space.md)，$\mathcal F$ 是从 $X$ 到 $Y$ 的函数族。若对每个 $x\in X$ 和 $\varepsilon>0$，存在 $x$ 的邻域 $U$，使
$$
d(f(y),f(x))<\varepsilon\quad(y\in U,\ f\in\mathcal F),
$$
称 $\mathcal F$ 等度连续。若 $X$ 也有度量 $d_X$，且可取 $U=B(x,\delta)$，其中 $\delta>0$ 仅依赖 $\varepsilon$，则称一致等度连续（uniformly equicontinuous）。

若对每个 $x$，集合 $\{f(x):f\in\mathcal F\}$ 在 $Y$ 中闭包紧致，则称逐点相对紧（pointwise precompact）。

## 例

在 $[0,1]$ 上，$f_n(x)=x^n$ 各自连续且逐点相对紧。但取 $x_n=2^{-1/n}\to1$，有 $|f_n(1)-f_n(x_n)|=1/2$，故这族函数在 $1$ 处不等度连续。若一族函数共用一个有限的 Lipschitz 常数，则由距离估计立刻得到一致等度连续。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.8，第 123–125 页，Definition 1.8.18 及其后的例子。幂函数族用于比较量词顺序。
