---
title: "光滑收敛拓扑（Smooth topology）"
aliases:
  - "光滑收敛拓扑"
  - "Smooth topology"
  - "光滑收敛"
  - "Smooth convergence"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



光滑函数的收敛可以要求每个固定阶数的导数都一致收敛。各阶所需的指标下界可以不同。[^1]

## 定义

在 $C^\infty([0,1],\mathbb C)$ 上取一族范数
$$
p_k(f)=\sum_{j=0}^k\sup_{x\in[0,1]}|f^{(j)}(x)|,\qquad k\ge0.
$$
它们生成的拓扑称为光滑拓扑。$f_n\to f$ 表示对每个 $k$ 都有 $p_k(f_n-f)\to0$。

## 例

取 $f_n(x)=n^{-1}\sin(nx)$。有 $p_0(f_n)\le1/n$，但 $f_n'(0)=1$。所以一致收敛不足以推出光滑收敛。

## 求导的连续性

$D:f\mapsto f'$ 是该[拓扑向量空间（Topological vector space）](Topological-vector-space.md)上的连续线性映射，因为 $p_k(Df)\le p_{k+1}(f)$。上述例子也说明，当定义域只用一致范数时，求导到一致范数空间不连续。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.9，第 132 页，Example 1.9.6。
