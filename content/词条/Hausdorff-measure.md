---
title: "Hausdorff 测度（Hausdorff measure）"
aliases:
  - "Hausdorff 测度"
  - "Hausdorff measure"
  - "Hausdorff 外测度"
  - "Hausdorff outer measure"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



按 Terence Tao 在本节的约定，覆盖球的代价是半径的 $s$ 次幂。这个选择决定了 Hausdorff 测度和普通长度、面积、体积之间的常数。[^1]

## 定义

取[Hausdorff 容量（Hausdorff content）](Hausdorff-content.md)的极限
$$
(\mathcal H^s)^*(E)=\lim_{\delta\downarrow0} h_{s,\delta}(E)
=\sup_{\delta>0}h_{s,\delta}(E).
$$
这是一个[外测度（Outer measure）](Outer-measure.md)。对距离为正的两个集合，直径足够小的球不能同时碰到二者，所以这个外测度在这样的集合上可加。所有 Borel 集都是它的 Carathéodory 可测集，其在可测集上的限制记为 $\mathcal H^s$。

## 归一化

$\mathcal H^0$ 是计数测度。记 $\omega_n$ 为 $\mathbb R^n$ 中单位球的体积，则在 $\mathbb R^n$ 的 Borel 集上
$$
\mathcal H^n=\omega_n^{-1}\operatorname{vol}^n.
$$
例如 $\omega_1=2$，所以 $\mathcal H^1([0,1])=1/2$。若希望 $d$ 维平面上的测度等于普通 $d$ 维体积，则使用 $\omega_d\mathcal H^d$。这个常数在[面积公式（Area formula）](Area-formula.md)与[余面积公式（Coarea formula）](Coarea-formula.md)中都要保留。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.15，第 299–304 页，Proposition 1.15.3、Lemma 1.15.4 和 Exercise 1.15.11。
