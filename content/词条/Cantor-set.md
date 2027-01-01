---
title: "Cantor 集（Cantor set）"
aliases:
  - "Cantor 集"
  - "Cantor set"
  - "胖Cantor集"
  - "Fat Cantor set"
  - "广义 Cantor 集"
  - "Generalized Cantor set"
  - "Minkowski 维数"
  - "Minkowski dimension"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



标准 Cantor 集（Cantor set）由反复删去区间中间的开三分之一得到。它与 $[0,1]$ 有相同的基数，但 Lebesgue 测度为零，并且无处稠密。[^2]

## 构造

从 $C_0=[0,1]$ 出发，每一步删去每个保留闭区间的中间三分之一的开区间，得到 $C_n$，并令
$$
C=\bigcap_{n=0}^{\infty}C_n.
$$
以下 $m$ 表示实直线上的 [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)。$C_n$ 是 $2^n$ 个长度为 $3^{-n}$ 的闭区间的并。于是
$$
m(C_n)=(2/3)^n,\qquad m(C)=\lim_nm(C_n)=0,
$$
这里使用[从上连续性（continuity from above）](Continuity-of-measures.md)。[^1]

## 例：总长度小于百分之一的区间覆盖

要用构造中的区间覆盖 $C$，并使总长小于 $1/100$，只需解 $(2/3)^n<1/100$。第 $11$ 步仍有约 $0.01156$，第 $12$ 步降至约 $0.00771$。这时仍有 $4096$ 个互不相交的区间，每个都含有 $C$ 中的点。

## 三进制表示、拓扑性质与基数

$C$ 是[紧集（Compact set）](Topological-space.md)，没有[孤立点（Isolated point）](Topological-space.md)，且不含任何非退化区间（即含两个不同端点的区间）。由于 $C$ 是闭集，它的闭包的内部为空，因此是[无处稠密集（Nowhere dense set）](Topological-space.md)。它可用三进制展开描述：
$$
C=\left\{\sum_{k=1}^{\infty}\frac{2\varepsilon_k}{3^k}:\varepsilon_k\in\{0,1\}\right\}.
$$
这给出 $\{0,1\}^{\mathbb N}$ 到 $C$ 的双射，所以 $C$ 的基数为连续统。[^2]

> [!proof]- 三进制表示与拓扑性质
> 每次取左边或右边的区间，分别记 $\varepsilon_k=0$ 或 $1$。这样得到一列套叠的闭区间，长度趋于零，左端点依次为级数的部分和，故交集仅含级数所给的一点。反之，$C$ 的每个点在每一步都唯一确定一个区间。若两个序列首次在第 $j$ 位不同，该位贡献的差为 $2\cdot3^{-j}$，所有后续差的绝对值之和至多为 $3^{-j}$，所以两点不同。
>
> $C$ 是 $[0,1]$ 的闭子集，故紧。只改变序列中任意靠后的一位即可得到任意接近给定点的另一个点，所以没有孤立点。若 $C$ 含某个正长度的区间，该区间必须在每一步包含于一个长为 $3^{-n}$ 的保留区间，矛盾。实轴的连通子集是区间，故 $C$ 还全不连通（totally disconnected）。

**注**：端点可选只使用数字 $0,2$ 的三进制表示，例如 $1/3=0.0222\ldots_3$。

## 零集的非 Borel 子集

$C$ 的基数为[连续统（Cardinality of the continuum）](Set-algebra.md)，其[幂集（Power set）](Set-algebra.md)基数更大，而实直线的 Borel 集只有连续统多个。因此 $C$ 有非 Borel 子集。这些子集在完备的 Lebesgue 测度下仍可测且测度为零，说明 Borel 长度测度不完备。[^2] 基数的证明见[Borel σ-代数（Borel sigma-algebra）](Borel-sigma-algebra.md)。

## 正测度的广义 Cantor 集

Folland 称每次按给定比例删去中间开区间得到的集合为广义 Cantor 集（generalized Cantor set）。其中具有正 Lebesgue 测度的例子也称胖 Cantor 集（fat Cantor set）。[^2][^3] 取 Bass 例 4.13 的构造，在第 $n$ 步从每个保留区间的正中间删去长度为 $4^{-n}$ 的开区间。前两步删去的长度依次为 $1/4$ 和两个 $1/16$，删去的总长为
$$
\sum_{n=1}^{\infty}2^{n-1}4^{-n}=\tfrac12.
$$
第 $n$ 步余下 $2^n$ 个等长闭区间，每个的长度是 $2^{-n}(1/2+2^{-n-1})$，趋于零。极限集合紧且没有内点，测度却为 $1/2$。[^1]

## 三进制与四进制 Cantor 集的 Minkowski 维数

对非空有界集 $E\subseteq\mathbb R$，记 $E_\delta=\{x:\inf_{y\in E}|x-y|<\delta\}$。若下列极限存在，则称其为 $E$ 的 Minkowski 维数（Minkowski dimension）[^4]
$$
\dim_M E=\lim_{\delta\downarrow0}\left(1-\frac{\log m(E_\delta)}{\log\delta}\right).
$$
将极限换成上极限、下极限，分别得到上、下 Minkowski 维数。对 $b=3,4$，令
$$
K_b=\left\{\sum_{j=1}^{\infty}(b-1)\varepsilon_j b^{-j}:\varepsilon_j\in\{0,1\}\right\}.
$$
则 $\dim_M K_3=\log 2/\log 3$，$\dim_M K_4=1/2$。$K_3=C$，$K_4$ 是 Tao 习题 1.15.1(i) 的四进制例子。[^4]

> [!proof]- 证明
> 取 $b^{-(n+1)}<\delta\le b^{-n}$。第 $n$ 步的 $2^n$ 个区间长为 $b^{-n}$，每个区间的两端点属于 $K_b$。把这些区间各向两侧扩大 $\delta$，就覆盖了 $(K_b)_\delta$。而从每个左端点开始向右的一段长 $\delta$ 的半开区间彼此不交且都在 $(K_b)_\delta$ 内。故
> $$
> 2^n\delta\le m((K_b)_\delta)\le 2^n(b^{-n}+2\delta)\le(b+2)2^n\delta.
> $$
> 由 $n\log b\le\log(1/\delta)<(n+1)\log b$，取对数代回定义就得 $\dim_M K_b=\log 2/\log b$。

## 相关词条

[Cantor 函数（Cantor function）](Cantor-function.md) · [零集（Null set）](Null-set.md) · [Borel σ-代数（Borel sigma-algebra）](Borel-sigma-algebra.md) · [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 32–33、46 页，Examples 4.11、4.13、5.12。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§1.5，第 38–40 页，Propositions 1.22–1.23，generalized Cantor set、Exercise 32。

[^3]: Charles C. Pugh，*Real Mathematical Analysis*，[第 108、203 页，习题 31](https://www.lehman.edu/faculty/rbettiol/lehman_teaching/2020mat320/Pugh_Real_Mathematical_Analysis.pdf#page=214)，fat Cantor set。

[^4]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.15.1，第 293–294 页，Definition 1.15.2、Exercises 1.15.1(i)、1.15.2。
