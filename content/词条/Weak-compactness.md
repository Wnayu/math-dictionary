---
title: "弱紧性（Weak compactness）"
aliases:
  - "弱紧性"
  - "Weak compactness"
  - "弱序列紧性"
  - "Sequential weak compactness"
  - "弱紧"
  - "Weakly compact"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



给向量空间换一个较弱的拓扑，可能使范数拓扑下不紧的单位球变成紧集。[^1]

## 定义

设 $V$ 为[拓扑向量空间（Topological vector space）](Topological-vector-space.md)，$V^\ast$ 为连续对偶。弱拓扑 $\sigma(V,V^\ast)$ 由半范数 $x\mapsto|\ell(x)|$，$\ell\in V^\ast$ 生成。若 $K\subseteq V$ 在此拓扑下紧致，称 $K$ 弱紧。若每个 $K$ 中的序列都有弱收敛到 $K$ 中某一点的子列，则称 $K$ 弱序列紧。

$V^\ast$ 上由 $\ell\mapsto|\ell(x)|$，$x\in V$ 生成的拓扑称为弱星拓扑 $\sigma(V^\ast,V)$。取值对象相同，固定的一方却不同。

## 自反空间的单位球

若 $V$ 为自反赋范空间，则其闭单位球弱紧。若 $V^\ast$ 还可分，则由序列形式的[Banach–Alaoglu 定理（Banach–Alaoglu theorem）](Banach-Alaoglu-theorem.md)，该闭单位球也是弱序列紧的。

> [!proof]- 证明
> 典范等距映射 $J:V\to V^{\ast\ast}$ 将闭单位球映满双对偶的闭单位球。由 $(Jx)(\ell)=\ell(x)$，$J$ 把弱拓扑与双对偶上的弱星拓扑对应起来。对 $V^\ast$ 使用 Banach–Alaoglu 定理即可。

## 例

在 $\ell^2$ 的闭单位球中，标准单位向量 $e_n$ 弱收敛到零，但不同项的距离均为 $\sqrt2$。这一序列没有范数收敛子列。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.9，第 136–137、141–142 页，Definition 1.9.9 与 Corollary 1.9.16。
