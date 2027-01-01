---
title: "弱型 Young 不等式（Weak-type Young’s inequality）"
aliases:
  - "弱型 Young 不等式"
  - "Weak-type Young’s inequality"
  - "弱型 Young 卷积不等式"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



卷积的一个因子只有弱 $L^q$ 控制时，在适当的非端点指数下，卷积仍有强 $L^r$ 估计。[^1]

## 不等式

设 $1<p,q,r<\infty$ 且
$$
\frac1p+\frac1q=1+\frac1r.
$$
若 $f\in L^p(\mathbb R^d)$，$g\in L^{q,\infty}(\mathbb R^d)$，则卷积几乎处处绝对收敛，且
$$
\|f*g\|_r\le C_{p,q}\|f\|_p\|g\|_{L^{q,\infty}} .
$$
与[Young 卷积不等式（Young’s convolution inequality）](Young-convolution.md)相比，第二个因子允许取在更大的[弱 Lp 空间（Weak Lp space）](Weak-Lp.md)空间中。

> [!proof]- 证明思路
> 令 $K(x,y)=|g(x-y)|$。无论固定 $x$ 还是固定 $y$，核在另一变量上的弱 $L^q$ 拟范数都等于 $\|g\|_{L^{q,\infty}}$。在[Schur 判别法（Schur’s test）](Schur-test.md)的弱型情形取 $q_0=q$、$p_1=q/(q-1)$。令 $\theta=q(1-1/p)$，则 $0<\theta<1$ 且 $1/r=(1-\theta)/q$。对 $|f|$ 应用该估计即得。

## 例

取 $0<\alpha<d$，$g(x)=|x|^{-\alpha}$。集合 $\{g>t\}$ 为半径 $t^{-1/\alpha}$ 的球，所以 $g\in L^{d/\alpha,\infty}$，而 $g\notin L^{d/\alpha}$。此时得到[Hardy–Littlewood–Sobolev 分数积分不等式（Hardy–Littlewood–Sobolev fractional integration inequality）](Hardy-Littlewood-Sobolev.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.11，第 204–205 页，Exercise 1.11.27。证明取平移不变的核。
