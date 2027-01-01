---
title: "单调性公式（Monotonicity formula）"
aliases:
  - "单调性公式"
  - "Monotonicity formula"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



研究演化方程时，若能把某个量的时间导数写成符号确定的表达式，就能比较它在不同时刻的值。积分后往往还得到对解的时空估计。[^1]

## 热方程的例子

设 $u$ 是实值热方程 $\partial_t u=\Delta u$ 在 $\mathbb R^d$ 上的解，初值为 Schwartz 函数，解由[热核（Heat kernel）](Heat-kernel.md)给出。令 $E(t)=\tfrac12\int_{\mathbb R^d} u(t,x)^2\,dx$，则
$$
E'(t)=-\int_{\mathbb R^d}|\nabla u(t,x)|^2\,dx\le0.
$$

> [!proof]- 证明
> 在任意有界时间区间内，解和所用各阶导数的快速衰减允许对积分求导并分部积分。于是
> $$
> E'(t)=\int u\,\partial_t u\,dx
> =\int u\,\Delta u\,dx=-\int|\nabla u|^2\,dx .
> $$

## 单调性给出的控制

由 $E(T)\ge0$，有
$$
\int_0^T\int_{\mathbb R^d}|\nabla u|^2\,dx\,dt=E(0)-E(T)\le E(0).
$$
右端不依赖 $T$，所以可令 $T\to\infty$。与[增量论证（Increment arguments）](Increment-arguments.md)中用固定增量限制改进次数的做法相比，这里控制的是整个演化过程中梯度平方的累积积分。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.10，第 469–471 页，第 470 页由增量论证转入偏微分方程的比较。热方程的能量恒等式为本条推导。§1.13，第 264–265 页，Exercise 1.13.38 提供示例所用的方程。
