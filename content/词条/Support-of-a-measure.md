---
title: "测度的支撑（Support of a measure）"
aliases:
  - "support of a measure"
  - "测度的支撑"
  - "全测度"
  - "Full measure"
  - "测度的集中"
tags: [measure-theory]
type: concept
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若可测集 $A$ 满足 $\mu(X\setminus A)=0$，则称 $A$ 具有全测度（full measure），也称 $\mu$ 集中于 $A$（concentrated on $A$）。[^2][^3] 总质量无穷时，$\mu(A)=\mu(X)$ 不足以保证这一点。例如正半轴与整个实轴的 Lebesgue 测度都是无穷大。

## 定义

设 $\mu$ 是 $\mathbb R^d$ 上的 Borel 测度，采用通常的欧氏[拓扑（topology）](Topological-space.md)。测度的支撑（support of a measure）是具有全测度的最小闭集。[^1] 它也可以用开邻域表示为
$$
\operatorname{supp}\mu=\{x:\mu(U)>0\text{ 对每个包含 }x\text{ 的开邻域 }U\}.
$$
后一种表示只用到拓扑和开集的测度。在有可数拓扑基的空间上，下面的证明同样适用。

> [!proof]- 闭性与全测度
> 支撑的补集由所有零测度开集之并组成，因而开。欧氏空间有[可数拓扑基（countable topological base）](Topological-space.md)，故这个并可以写成可数个零测度基元素的并，从而仍是零集。若闭集 $F$ 有全测度，$F^c$ 是零测度开集，故 $F^c$ 与支撑不交。

## 支撑与点质量

在实轴上取 $\mu=\sum_{n\ge1}2^{-n}\delta_{1/n}$。原点没有质量，但它的每个开邻域都含有某一段尾序列，故有正质量。因此支撑为 $\{0\}\cup\{1/n:n\ge1\}$。闭性迫使支撑保留这些质量的聚点。

## 例：具有给定支撑的测度

对 [Dirac 测度（Dirac measure）](Dirac-measure.md) $\delta_a$，支撑为 $\{a\}$；对 Lebesgue 测度，支撑为整个 $\mathbb R^d$；对标准 Cantor 概率测度，支撑为 [Cantor 集（Cantor set）](Cantor-set.md)。 在最后一个例子中，第 $n$ 步每个保留的闭区间都有质量 $2^{-n}$，直径为 $3^{-n}$。Cantor 集中任一点的开邻域都包含某一步的一个这样的区间。

给定 $[0,1]$ 中的闭集 $F$，存在支撑恰为 $F$ 的有限测度。[^1]

> [!proof]- 证明
> 若 $F$ 为空，取零测度。否则选取在 $F$ 中稠密的序列 $(x_n)_{n\ge1}$，允许重复，令 $\mu=\sum_{n=1}^{\infty}2^{-n}\delta_{x_n}$。每个与 $F$ 相交的开集都含有某个 $x_n$，因而有正测度。又 $\mu(F^c)=0$，故 $\operatorname{supp}\mu=F$。

## 密度的点值与测度的支撑

若 $\mu=f\,dm_d$，即对每个 Borel 集 $E$ 有 $\mu(E)=\int_Ef\,dm_d$，其中 $m_d$ 为 $d$ 维[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)、$f\ge0$ 可测，则 $x\in\operatorname{supp}\mu$ 当且仅当对每个 $r>0$ 都有 $\int_{B(x,r)}f\,dm_d>0$。见[具有密度的测度（measure with density）](Weighted-measure.md)。

例如 $f=0$ 和 $g=\mathbf1_{\mathbb Q}$ 在实轴上定义同一个零测度，其支撑为空集。然而 $\{g\ne0\}$ 的闭包为整个实轴。可见非零点集的闭包依赖于密度的选取。

**注**：一般拓扑空间中，具有全测度的最小闭集未必存在。给不可数集 $X$ 赋离散拓扑，每个子集都是开闭集。令 $\mu(E)=0$ 当 $E$ 可数，否则令 $\mu(E)=+\infty$。可数个可数集之并仍可数，因此 $\mu$ 可数可加。每个 $X\setminus\{x\}$ 都是全测度闭集，它们的交为空集，却没有全测度。开邻域公式在这里也给出空集。

相关词条见[Borel 测度（Borel measure）](Borel-measure.md)、[测度的正则性（Regularity of measures）](Regularity-of-measures.md)。

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 40 页，Exercise 4.8（support，闭集上的有限测度）。

[^2]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.1.2，第 6 页，Definition 1.1.12（co-null set、full measure）。

[^3]: University of California, Santa Barbara，[Support of Measures](https://web.math.ucsb.edu/~kcraig/math/260R_S26/SupportOfMeasures.pdf#page=1)，§§1–2，concentrated、support。讲义在欧氏空间的 Radon 测度下陈述，上文另证可数基情形。
