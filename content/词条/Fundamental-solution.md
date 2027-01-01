---
title: "基本解（Fundamental solution）"
aliases:
  - "基本解"
  - "Fundamental solution"
  - "Newton 位势"
  - "Newton potential"
  - "Poisson 方程"
  - "Poisson equation"
  - "Laplace 算子"
  - "Laplacian"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对常系数线性微分算子 $P(D)$，满足 $P(D)K=\delta_0$ 的分布 $K$ 称为一个基本解。原书以 Poisson 方程为例。[^1]

## 用卷积求解

设 $f$ 是试验函数。由[分布的卷积（Convolution of a distribution）](Distribution-convolution.md)与求导的关系，
$$
P(D)(K*f)=(P(D)K)*f=\delta_0*f=f.
$$
这给出一个特解。若要确定唯一解，还要规定边界条件或无穷远处的行为。

## 三维 Newton 位势

在 $\mathbb R^3$ 中取 $\Delta=\partial_1^2+\partial_2^2+\partial_3^2$。对于 $\Delta u=f$，有
$$
K(x)=-\frac1{4\pi|x|},\qquad
u(x)=-\frac1{4\pi}\int_{\mathbb R^3}\frac{f(y)}{|x-y|}\,dy .
$$
若写作 $-\Delta u=f$，相应基本解的符号改为正。

> [!proof]- 核对单位质量与符号
> 在原点外 $\Delta K=0$，球面上沿球的外法线有 $\partial_r K=1/(4\pi r^2)$，故其通量为 $1$。
>
> 在挖去半径 $r$ 小球的区域对 $\int K\Delta\varphi$ 用 Green 公式。内边界的外法线指向球心，所得边界积分为
> $$
> \int_{|x|=r}\left(-K\partial_r\varphi+\varphi\partial_r K\right)dS.
> $$
> 第一项为 $O(r)$，第二项是球面平均，趋于 $\varphi(0)$。所以 $\Delta K=\delta_0$。

关于通解中的自由项，见[调和分布（Harmonic distribution）](Harmonic-distribution.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.13，第 260–264 页，式 (1.118)–(1.119) 附近对 Laplace 算子的讨论。
