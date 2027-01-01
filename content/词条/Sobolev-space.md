---
title: "Sobolev 空间（Sobolev space）"
aliases:
  - "Sobolev 空间"
  - "Sobolev space"
  - "经典 Sobolev 空间"
  - "Classical Sobolev space"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在 Sobolev 空间中，光滑性的要求由有限阶弱导数的可积性表达。[^1]

## 定义

设 $k$ 为非负整数，$1\le p\le\infty$。$W^{k,p}(\mathbb R^d)$ 由所有 $f\in L^p$ 中满足下列条件的函数组成。对每个 $|\alpha|\le k$，[分布导数（Distributional derivative）](Distributional-derivative.md) $\partial^\alpha f$ 都可以由 $L^p$ 函数表示。取范数
$$
\|f\|_{W^{k,p}}=\sum_{j=0}^k\|\nabla^j f\|_p.
$$
这里 $\nabla^j f$ 收集所有 $j$ 阶偏导数，$\nabla^0 f=f$。不同的有限维分量范数给出等价范数。

## 例

$f(x)=(1-|x|)_+$ 在实线上有紧支集，弱导数是 $\mathbf1_{(-1,0)}-\mathbf1_{(0,1)}$，故 $f\in W^{1,p}$ 对每个 $p$ 成立。但二阶分布导数为 $\delta_{-1}-2\delta_0+\delta_1$，所以 $f\notin W^{2,p}$。

## 光滑函数的稠密性

若 $1\le p<\infty$，[试验函数（Test function in analysis）](Test-function.md)在 $W^{k,p}$ 中稠密。先乘以逐渐扩大的光滑截断函数，再与紧支集的光滑[逼近恒等族（Approximation to the identity）](Approximation-identity.md)卷积，即可同时逼近各阶弱导数。$p=\infty$ 时即使只考虑常数 $1$，也无法在全空间上用紧支集函数依上确界范数逼近。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.14，第 276–279 页，Definition 1.14.3 和 Lemma 1.14.6。
