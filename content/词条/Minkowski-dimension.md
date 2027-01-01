---
title: "Minkowski 维数（Minkowski dimension）"
aliases:
  - "Minkowski 维数"
  - "Minkowski dimension"
  - "上 Minkowski 维数"
  - "Upper Minkowski dimension"
  - "下 Minkowski 维数"
  - "Lower Minkowski dimension"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对有界非空集合 $E\subset\mathbb R^n$，令 $E_\delta=\{x:\operatorname{dist}(x,E)<\delta\}$。缩小 $\delta$ 时，邻域体积的衰减速度可以用来定义维数。[^1]

## 定义

令 $a(\delta)=n-\log |E_\delta|/\log\delta$，其中 $|\cdot|$ 是 $n$ 维 Lebesgue 测度。定义
$$
\overline{\dim}_{M}E=\limsup_{\delta\downarrow0}a(\delta),\qquad
\underline{\dim}_{M}E=\liminf_{\delta\downarrow0}a(\delta).
$$
两者相同就称其公共值为 Minkowski 维数。也可以将 $a(\delta)$ 换成 $\log N_\delta(E)/\log(1/\delta)$，其中 $N_\delta$ 是[覆盖数（Covering number）](Covering-number.md)。

## 两个例子

三分[Cantor 集（Cantor set）](Cantor-set.md)在尺度 $3^{-k}$ 上可由 $2^k$ 个等长区间覆盖，各段之间的距离至少为 $3^{-k}$，故所需球数与 $2^k$ 同阶。上下两个维数都等于 $\log 2/\log 3$。

$E=\mathbb Q\cap[0,1]$ 的 $\delta$ 邻域与 $[0,1]$ 的 $\delta$ 邻域相同，故维数为 $1$。但它可数，[Hausdorff 维数（Hausdorff dimension）](Hausdorff-dimension.md)为零。这个例子说明取闭包可以改变后一种维数。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.15，第 292–297 页，Definition 1.15.2 及覆盖数的等价表述。
