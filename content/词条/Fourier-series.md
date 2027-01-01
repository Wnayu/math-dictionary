---
title: "Fourier 级数（Fourier series）"
aliases:
  - "Fourier 级数"
  - "Fourier series"
  - "Dirichlet 核"
  - "Dirichlet kernel"
  - "Cesàro 平均"
  - "Cesàro means"
  - "Gibbs 现象"
  - "Gibbs phenomenon"
  - "三角多项式"
  - "Trigonometric polynomial"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对周期为 $1$ 的函数，整数频率给出了一族正交的复指数函数。取有限个频率便得到三角多项式。[^1]

## 部分和与 Dirichlet 核

对 $\mathbb T=\mathbb R/\mathbb Z$ 上的 $f\in L^1$，置
$$
\begin{aligned}
\widehat f(n)&=\int_0^1 f(x)e^{-2\pi i n x}\,dx,\\
S_N f(x)&=\sum_{|n|\le N}\widehat f(n)e^{2\pi i n x}.
\end{aligned}
$$
把有限和移入积分，得 $S_N f=f\ast D_N$。其中 Dirichlet 核为
$$
D_N(x)=\sum_{|n|\le N}e^{2\pi i n x}
=\frac{\sin((2N+1)\pi x)}{\sin(\pi x)}.
$$
第二式由等比数列求和得到，整数处按连续性取 $2N+1$。若改用弧度坐标 $t=2\pi x$，分母相应变为 $\sin(t/2)$。

## 收敛方式

若 $f\in L^2$，由[Plancherel 定理（Plancherel theorem）](Plancherel-theorem.md)，$S_N f\to f$ 于 $L^2$。这并不保证一致收敛。在分段光滑函数的跳跃点附近，部分和的过冲可随 $N$ 增大而集中到越来越窄的区间，其最大幅度却不趋于零，这就是 Gibbs 现象（Gibbs phenomenon）。

## Cesàro 平均

令 $\sigma_N f=N^{-1}\sum_{j=0}^{N-1}S_j f$。对应的核为
$$
\frac1N\left|\sum_{j=0}^{N-1}e^{2\pi i jx}\right|^2.
$$
这个核非负，积分为 $1$。在零点任意固定邻域之外，核的积分趋于零。由连续函数在圆周上的一致连续性，$\sigma_N f$ 对每个连续的 $f$ 一致收敛到 $f$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 217–222 页，Theorem 1.12.4 和 Exercises 1.12.20–1.12.21。以下统一使用周期一的坐标，部分和记作 S，卷积核记作 D。
