---
title: "双对偶空间（Double dual）"
aliases:
  - "双对偶空间"
  - "Double dual"
  - "自反空间"
  - "Reflexive space"
  - "Reflexivity"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



向量 $x$ 确定一个作用于连续线性泛函的映射，即在 $x$ 处取值。由此可以在双对偶中找到原空间的一个等距副本。[^1]

## 定义

[赋范空间（Normed space）](Normed-space.md) $X$ 的双对偶空间是其[对偶空间（Dual space）](Dual-space.md) $X^*$ 的连续对偶 $X^{\ast\ast}=(X^*)^*$。定义
$$
J:X\to X^{\ast\ast},\qquad (Jx)(\lambda)=\lambda(x).
$$
映射 $J$ 是线性等距嵌入。若 $J$ 是满射，称 $X$ 为自反空间（reflexive space）。

> [!proof]- 等距性的证明
> 对 $\|\lambda\|\le1$，$|\lambda(x)|\le\|x\|$，故 $\|Jx\|\le\|x\|$。若 $x\ne0$，在其张成的直线上定义 $\lambda_0(ax)=a\|x\|$。由[Hahn–Banach 定理（Hahn–Banach theorem）](Hahn-Banach-theorem.md)可保范延拓为 $\lambda\in X^*$。此时 $\|\lambda\|=1$ 且 $(Jx)(\lambda)=\|x\|$，得反向不等式。

## 例

有限维空间中，$X$ 与 $X^{\ast\ast}$ 维数相同，$J$ 单射便是满射。对趋于零的序列空间 $c_0$，由配对 $\sum_n a_nx_n$ 辨认 $c_0^*=\ell^1$，进而 $c_0^{\ast\ast}=\ell^\infty$。此时 $J$ 是通常的包含映射。常数序列 $(1,1,\ldots)$ 不属于其像，所以 $c_0$ 不自反。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.5，第 65–66、70–71 页，Theorem 1.5.10 及其后关于自反性的讨论，序列空间例见 Exercises 1.5.4–1.5.6。
