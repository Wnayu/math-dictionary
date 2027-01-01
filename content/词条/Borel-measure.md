---
title: "Borel 测度（Borel measure）"
aliases:
  - "Borel 测度"
  - "Borel measure"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



Borel 测度（Borel measure）的定义域是给定拓扑空间的 Borel $\sigma$-代数。[^3] 同一底集上的不同拓扑可以给出不同的 Borel $\sigma$-代数。

## 定义

若 $X$ 是拓扑空间，$\mu:\mathcal B(X)\to[0,\infty]$ 满足测度公理，就称 $\mu$ 为 Borel 测度；这里 $\mathcal B(X)$ 是由 $X$ 的开集生成的 [Borel σ-代数（Borel sigma-algebra）](Borel-sigma-algebra.md)。[^4]

**注**：这里把局部有限性、正则性和完备性作为单独的条件。Folland 在实轴上先定义 Borel 测度，讨论分布函数表示时另加在有界 Borel 集上有限的条件。[^3]

## 例：两个不能由 Borel 集区分的点

令 $X=\{a,b\}$。若开集只有空集和全集，则 $\delta_a,\delta_b$ 作为 Borel 测度相同。改为离散拓扑，$\{a\}$ 就能区分这两者，因为 $\delta_a(\{a\})=1$，$\delta_b(\{a\})=0$。

## 实轴上的 Borel 测度

实直线上的长度测度限制到 $\mathcal B(\mathbb R)$ 后，是 Borel 测度 $m_B$，满足 $m_B((a,b])=b-a$。点质量 [Dirac 测度（Dirac measure）](Dirac-measure.md) $\delta_a$、[计数测度（Counting measure）](Counting-measure.md)以及任意[概率测度（Probability measure）](Probability-measure.md)在定义域包含 Borel 集时，限制到 Borel 集上也给出 Borel 测度。

## 与 Lebesgue–Stieltjes 测度的关系

更一般地，任意[单调不减的右连续实值函数（Increasing right-continuous function）](Lebesgue-Stieltjes-measure.md) $F$ 决定唯一的局部有限 Borel 测度
$$
\mu_F((a,b])=F(b)-F(a),
$$
称为[Lebesgue–Stieltjes 测度（Lebesgue–Stieltjes measure）](Lebesgue-Stieltjes-measure.md)。反过来，$\mathbb R$ 上每个在[紧集（Compact set）](Topological-space.md)上有限的 Borel 测度都可这样表示，$F$ 只差一个加法常数。[^1][^3]

## Borel 测度与完备化

Borel 长度测度 $m_B$ 不完备，其完备化是[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)。导致不完备的零集子集反例见[Cantor 集（Cantor set）](Cantor-set.md)，完备化的构造与证明见[完备测度（complete measure）](Complete-measure.md)。[^2]

**注**：同样，“$\mu$ 是 Borel 测度”本身不意味着 $\mu$ 在紧集上有限。例如实直线上的计数测度在 $[0,1]$ 上取无穷。实直线上局部有限的 Borel 测度具有常用正则性，参见[测度的正则性（Regularity of measures）](Regularity-of-measures.md)。

**注**：Folland 在定理 1.16 后对 Borel 测度及其完备化沿用符号 $\mu_F$。为区分定义域，这里将后者记为 $\overline{\mu_F}$。[^3] 当 $F(x)=x$ 时即为上面的 $m_B$ 与 $m$。

具有全测度的最小闭集见[测度的支撑（support of a measure）](Support-of-a-measure.md)。若 $w$ 非负且 Borel 可测，则 $\nu(E)=\int_E w\,d\mu$ 在同一 Borel $\sigma$-代数上定义[具有密度的测度（measure with density）](Weighted-measure.md)。

## 相关词条

[测度（Measure）](Measure.md) · [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md) · [Lebesgue–Stieltjes 测度（Lebesgue–Stieltjes measure）](Lebesgue-Stieltjes-measure.md) · [完备测度（complete measure）](Complete-measure.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 25、29–30、39 页，Example 4.4、Propositions 4.8–4.9、Exercise 4.1。

[^2]: 个人笔记，*Notes on Real Analysis*，第 9–10 页，Exercise 1.22（完备化的一般构造）。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§1.2，第 22 页，Borel sets；§1.5，第 33、35 页，Borel measures、Theorem 1.16 及其后的完备化说明。

[^4]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，第 151、156、158 页，Definition 1.10.2、Theorem 1.10.10、Exercise 1.10.12，Borel 测度与 Radon 测度。
