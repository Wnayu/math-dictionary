---
title: "Hölder–Sobolev 嵌入（Hölder–Sobolev embedding）"
aliases:
  - "Hölder–Sobolev 嵌入"
  - "Hölder–Sobolev embedding"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



当一阶弱导数的可积指数超过空间维数时，函数有一个 Hölder 连续的代表元。[^1]

## 定理

若 $d<p<\infty$ 且 $\alpha=1-d/p$，则
$$
W^{1,p}(\mathbb R^d)\hookrightarrow C^{0,\alpha}(\mathbb R^d).
$$
即每个 $u$ 的几乎处处等价类里有唯一的连续代表元 $\widetilde u$，满足
$$
\|\widetilde u\|_\infty+[\widetilde u]_\alpha\le C_{d,p}\|u\|_{W^{1,p}}.
$$
半范数的定义见[Hölder 空间（Hölder space）](Holder-space.md)。连续代表元唯一，因为非零的连续函数在某个非空开集上不为零。

> [!proof]- Hölder 估计的证明思路
> 对光滑函数，记 $u_B$ 为半径 $r$ 的球 $B$ 上的平均值。对 $x\in B$，沿从 $x$ 出发的线段积分后再对终点取平均，用极坐标得
> $$
> |u(x)-u_B|\le C_d\int_B\frac{|\nabla u(z)|}{|x-z|^{d-1}}\,dz.
> $$
> 由 Hölder 不等式，右侧不超过 $C_{d,p}r^{1-d/p}\|\nabla u\|_{L^p(B)}$，因为 $(d-1)p/(p-1)<d$。对 $x,y$ 选一个半径为 $|x-y|$ 且包含二点的球，分别比较同一个平均值。取 $r=1$ 再估计 $|u_B|$，便得到上确界范数的界。最后用光滑紧支集函数在[Sobolev 空间（Sobolev space）](Sobolev-space.md)中的稠密性取极限。

## 为什么不能增大指数

固定非恒定的光滑紧支集函数 $\phi$，令 $u_\lambda(x)=\lambda^{-\alpha}\phi(\lambda x)$，$\lambda\ge1$。则 $\|u_\lambda\|_p=\lambda^{-1}\|\phi\|_p$，$\|\nabla u_\lambda\|_p=\|\nabla\phi\|_p$，而 $[u_\lambda]_\beta=\lambda^{\beta-\alpha}[\phi]_\beta$。任何 $\alpha<\beta\le1$ 都不能给出同样的连续嵌入。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.14，第 284–285 页，Exercise 1.14.26。以下为一阶情形。
