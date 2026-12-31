---
title: "Borel σ-代数（Borel sigma-algebra）"
aliases:
  - "Borel σ-代数"
  - "Borel sigma-algebra"
  - "Borel集"
  - "G-delta集"
  - "F-sigma集"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



Borel $\sigma$-代数把拓扑的开集与测度论的可测集联系起来。它仅由拓扑决定，尚不依赖任何具体测度。[^3]

## 定义

在[拓扑空间（Topological space）](Topological-space.md) $(X,\mathcal T)$ 上，$\mathcal T$ 是全部开集组成的族，定义
$$
\mathcal B(X)=\sigma(\mathcal T).
$$
$\sigma(\mathcal T)$ 是包含全部开集的最小[σ-代数（Sigma-algebra）](Sigma-algebra.md)。它的成员称为 Borel 集（Borel set）。由于对补集封闭，也可用全体闭集生成同一 $\sigma$-代数。[^1][^3]

可数个开集的交称为 $G_\delta$ 集，可数个闭集的并称为 $F_\sigma$ 集。这两类集合都是 Borel 集。Folland 还把可数个 $G_\delta$ 集的并记作 $G_{\delta\sigma}$ 型，把可数个 $F_\sigma$ 集的交记作 $F_{\sigma\delta}$ 型。[^3]

对任意 $A\subseteq X$，内部 $A^\circ=\operatorname{int}A$ 是包含于 $A$ 的最大开集，闭包 $\overline A$ 是包含 $A$ 的最小闭集，边界为 $\partial A=\overline A\setminus A^\circ$。三者都是 Borel 集，即使 $A$ 本身未必是 Borel 集。

## 例：由有理端点的半直线得到单点集

仅给定有理端点的集合 $(-\infty,q]$。对任意实数 $a$，先取有理数 $q_n\downarrow a$，通过交集得到 $(-\infty,a]$。再取有理数 $r_n<a$ 且 $r_n\uparrow a$，通过并集得到 $(-\infty,a)$。两集合相减就得到了 $\{a\}$，即使 $a$ 是无理数也一样。

## 实直线上的生成族

$\mathcal B(\mathbb R)$ 可由开区间、闭区间、半开区间 $(a,b]$ 或半直线 $(a,\infty)$ 生成。只取有理端点也足够：有理开区间组成[可数拓扑基（Countable topological base）](Topological-space.md)，每个开集是其中一些区间的可数并。[^1][^3]

实值函数 $f$ 可测当且仅当对每个有理数 $q$，$\{x:f(x)>q\}$ 可测，因为 $\{(q,\infty):q\in\mathbb Q\}$ 也生成 $\mathcal B(\mathbb R)$。见[可测函数（Measurable function）](Measurable-function.md)。连续映射对两端的 Borel $\sigma$-代数可测，因为开集的原像开。

## Borel 集与 Lebesgue 可测集

对 $n\ge1$，在 $\mathbb R^n$ 上，Lebesgue $\sigma$-代数 $\mathcal L^n$ 是 Borel $\sigma$-代数相对于 Lebesgue 测度的[完备化（completion）](Complete-measure.md)，并且
$$
\mathcal B(\mathbb R^n)\subsetneq\mathcal L^n\subsetneq2^{\mathbb R^n}.
$$
第一处严格包含可取 $C\times\{0\}^{n-1}$，其中 $C$ 为标准[Cantor 集（Cantor set）](Cantor-set.md)。它是 Lebesgue 零集，基数为连续统势，因而所有子集均 Lebesgue 可测且子集数大于连续统势。另一方面，$\mathbb R^n$ 的 Borel 集只有连续统势多个，故其中必有非 Borel 子集。第二处严格包含见[Vitali 集（Vitali set）](Vitali-set.md)，在 $\mathbb R^n$ 中可在单位立方体内按坐标差向量属于 $\mathbb Q^n$ 的等价关系选取代表元。[^3]

> [!proof]- Borel 集的基数
> 用 Folland 的 Proposition 1.23 所给构造。以可数拓扑基为第零层，并加入空集。这里的可数序数（countable ordinal）指可数良序集的序型。对每个非零可数序数 $\alpha$，把所有较早层的集合、它们的补集和它们的可数并纳入第 $\alpha$ 层。按超限归纳法（transfinite induction），每层至多有 $\mathfrak c$ 个集合，因为 $\mathfrak c^{\aleph_0}=\mathfrak c$。所有可数序数的个数为 $\aleph_1\le\mathfrak c$。这些层的并是 $\sigma$-代数，因为可数多个可数序数的上确界仍可数。它恰为 Borel $\sigma$-代数，故大小至多为 $\mathfrak c$。它又包含每个单点集，故基数正好为 $\mathfrak c$。

**注**：完备化依赖所选测度，不能不加说明地把“Borel 完备化”当成唯一对象。

## 乘积空间中的 Borel 集

对至多可数个[第二可数空间（Second-countable space）](Topological-space.md)，[乘积拓扑（Product topology）](Topological-space.md)的 Borel $\sigma$-代数等于各因子的[乘积 σ-代数（Product sigma-algebra）](Product-sigma-algebra.md)。[^4] [^2]

例如当 $I$ 不可数时，$\{0,1\}^I$ 配以离散二点空间的乘积拓扑，常零点组成的单点集是闭集。它不属于由所有坐标投影生成的乘积 $\sigma$-代数。由[生成的 σ-代数（Generated sigma-algebra）](Generated-sigma-algebra.md)中的可数子族结论，每个乘积可测集的归属只取决于至多可数个坐标，而在这些坐标之外把某一项改为 $1$ 就可离开该单点集。

## 相关词条

[Borel 测度（Borel measure）](Borel-measure.md) · [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md) · [可测函数（Measurable function）](Measurable-function.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 13–14 页，Proposition 2.8（实直线上的生成族）。

[^2]: 个人笔记，*Notes on Real Analysis*，第 2、3–5、9 页，Example 1.4、Exercise 1.11 及 Exercise 1.22。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§1.2，第 22–23 页，Borel sets、Propositions 1.2、1.5。第 38–41 页，Propositions 1.22、1.23 及其后的基数估计。可数序数见第 10 页 Propositions 0.18–0.19。

[^4]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订草稿，第 5 页，Example 1.1.11 与 Exercise 1.1.4（可数个第二可数空间）。
