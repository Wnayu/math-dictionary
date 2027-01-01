---
title: "Pontryagin 对偶群（Pontryagin dual）"
aliases:
  - "Pontryagin 对偶群"
  - "Pontryagin dual"
  - "乘法特征标"
  - "Multiplicative character"
  - "加法特征标"
  - "Additive character"
  - "频率"
  - "Frequency"
  - "Pontryagin 对偶定理"
  - "Pontryagin duality"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在 $\mathbb R$ 上，$e^{2\pi i\xi(x+y)}=e^{2\pi i\xi x}e^{2\pi i\xi y}$。把这个等式看成对函数的要求，就能在一般交换群上定义频率。[^1]

## 特征标

设 $G$ 为[局部紧交换群（Locally compact abelian group）](LCA-group.md)。乘法特征标是连续群同态 $\chi:G\to S^1$，其中 $S^1=\{z\in\mathbb C:|z|=1\}$，运算为乘法。等价地，加法特征标 $\xi:G\to\mathbb R/\mathbb Z$ 是连续的加法同态，两种写法由
$$
\chi_\xi(x)=e^{2\pi i\,\xi\cdot x},\qquad \xi\cdot x=\xi(x)
$$
联系。所有加法特征标按逐点加法构成 $\widehat G$。赋予它在紧集上一致收敛的拓扑，得到 Pontryagin 对偶群。

## 对偶定理与例子

自然映射 $G\to\widehat{\widehat G}$ 把 $x$ 送到取值映射 $\xi\mapsto\xi(x)$。Pontryagin 对偶定理断言这是拓扑群同构。

$\widehat{\mathbb Z}\cong\mathbb T$，因为 $\chi(n)=\chi(1)^n$，而 $\chi(1)$ 可以是任意单位复数。反过来，$\widehat{\mathbb T}\cong\mathbb Z$，特征标为 $x\mapsto e^{2\pi i n x}$。这解释了圆周上的[Fourier 级数（Fourier series）](Fourier-series.md)为什么由整数编号。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 213–215、233 页，Definition 1.12.1 和第 233 页的对偶定理。
