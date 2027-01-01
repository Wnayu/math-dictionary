---
title: "余面积公式（Coarea formula）"
aliases:
  - "余面积公式"
  - "Coarea formula"
  - "Co-area formula"
  - "等周不等式"
  - "Isoperimetric inequality"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若一个函数在积分区域内没有临界点，可以按水平集对空间积分进行分解。梯度的模给出了层间距离和函数值增量之间的换算。[^1]

## 实值函数的情形

设 $n\ge2$，$\phi:\mathbb R^n\to\mathbb R$ 光滑，$g$ 为实值试验函数，且在 $\operatorname{supp}g$ 上 $|\nabla\phi|>0$。在各水平集上使用普通面积元 $dS=\omega_{n-1}d\mathcal H^{n-1}$，则
$$
\int_{\mathbb R^n}g(x)|\nabla\phi(x)|\,dx
=\int_{\mathbb R}\left(\int_{\phi^{-1}(t)}g\,dS\right)dt .
$$
这里 $\mathcal H^{n-1}$ 按[Hausdorff 测度（Hausdorff measure）](Hausdorff-measure.md)的半径约定计算。若把 Hausdorff 测度归一化为平面上的通常体积，右端直接使用该归一化测度即可。

## 核对常数

取 $\phi(x)=x_1$，则 $|\nabla\phi|=1$，公式退化为按第一个坐标分层的 Fubini 公式。如果在二维直接把 $dS$ 换成未归一化的 $d\mathcal H^1$，右端会少一半。

## 与等周不等式的联系

设 $\Omega$ 是有界光滑区域。以普通表面积记 $S(\partial\Omega)$，等周不等式为
$$
n\omega_n^{1/n}|\Omega|^{(n-1)/n}\le S(\partial\Omega).
$$
半径为 $r$ 的球在两端都给出 $n\omega_n r^{n-1}$。将这种估计用于超水平集，并沿高度积分，是从几何估计推导端点[Sobolev 嵌入定理（Sobolev embedding theorem）](Sobolev-embedding.md)的一种途径。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.15，第 303、309–311 页，Exercise 1.15.23 和式 (1.130)。以下保留与 Lemma 1.15.4 一致的面积归一化。
