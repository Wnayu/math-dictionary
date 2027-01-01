---
title: "分布导数（Distributional derivative）"
aliases:
  - "分布导数"
  - "Distributional derivative"
  - "弱导数"
  - "Weak derivative"
  - "Heaviside 函数"
  - "Heaviside function"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在分部积分公式里，将导数移到试验函数上，便可以对任意[分布（Distribution in analysis）](Distribution-analysis.md)求导。[^1]

## 定义

对多重指标 $\alpha$，记 $|\alpha|=\sum_j\alpha_j$。定义
$$
\langle\varphi,\partial^\alpha T\rangle
=(-1)^{|\alpha|}\langle\partial^\alpha\varphi,T\rangle.
$$
若 $u,v\in L^1_{\rm loc}$ 且 $\partial^\alpha T_u=T_v$，称 $v$ 为 $u$ 的 $\alpha$ 阶弱导数。弱导数在几乎处处相等的意义下唯一。

## 跳跃处的导数

在实线上取 $H=\mathbf1_{[0,\infty)}$。对每个 $\varphi\in C_c^\infty$，
$$
\langle\varphi,DH\rangle
=-\int_0^\infty\varphi'(x)\,dx=\varphi(0).
$$
所以 $DH=\delta_0$。这个分布不能由局部可积函数表示，故 $H$ 没有一阶弱导数。它在零点以外的经典导数却处处为零。

## 绝对值函数

$|x|$ 在原点连续，两侧分部积分时原点的边界项相消。它的一阶弱导数是 $\operatorname{sgn}x$，而二阶分布导数为 $2\delta_0$。这说明弱可微性和几乎处处经典可微性需要分别检验。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.13，第 252–254 页，Exercises 1.13.23–1.13.24 及其后的弱导数定义。
