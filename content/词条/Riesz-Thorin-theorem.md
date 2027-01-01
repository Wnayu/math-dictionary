---
title: "Riesz–Thorin 插值定理（Riesz–Thorin interpolation theorem）"
aliases:
  - "Riesz–Thorin 插值定理"
  - "Riesz–Thorin interpolation theorem"
  - "复插值法"
  - "Complex interpolation method"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



一个复线性算子在两对指数上有界，可以对两对倒数指数同时做凸组合，得到中间指数上的算子范数估计。[^1]

## 定理

设 $X,Y$ 为 $\sigma$-有限测度空间，$1\le p_j,q_j\le\infty$，$j=0,1$。设
$$
T:L^{p_0}(X)+L^{p_1}(X)\longrightarrow L^{q_0}(Y)+L^{q_1}(Y)
$$
线性，且 $\|Tf\|_{q_j}\le M_j\|f\|_{p_j}$ 对每个 $f\in L^{p_j}$ 成立。对 $0<\theta<1$，令
$$
\frac1{p_\theta}=\frac{1-\theta}{p_0}+\frac{\theta}{p_1},\qquad
\frac1{q_\theta}=\frac{1-\theta}{q_0}+\frac{\theta}{q_1}.
$$
则 $\|Tf\|_{q_\theta}\le M_0^{1-\theta}M_1^\theta\|f\|_{p_\theta}$。这里 $1/\infty=0$。

## 例

若矩阵 $A=(a_{ij})$ 的每列绝对值和至多为 $C$，每行绝对值和至多为 $R$，则它作为 $\ell^1$ 和 $\ell^\infty$ 上算子的范数分别至多为 $C$ 和 $R$。取 $\theta=1/2$ 得 $\|A\|_{\ell^2\to\ell^2}\le\sqrt{CR}$。

复插值法把范数估计归结为[带状域上的 Lindelöf 定理（Lindelöf’s theorem on a strip）](Lindelof-strip.md)。只知道弱型估计时可参见[Marcinkiewicz 插值定理（Marcinkiewicz interpolation theorem）](Marcinkiewicz-interpolation.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.11，第 190–193 页，Theorem 1.11.7。下文陈述复值函数、两个输入指数均至少为一的情形。
