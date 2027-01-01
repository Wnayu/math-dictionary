---
title: "可测空间（Measurable space）"
aliases:
  - "可测空间"
  - "Measurable space"
  - "离散可测空间"
  - "Discrete measurable space"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



可测空间（measurable space）是带有一套可测集合的集合。它提供测量与积分的定义域，但本身尚未指定每个集合的大小。[^3]

## 定义

二元组 $(X,\mathcal A)$ 中，$\mathcal A$ 是 $X$ 上的[σ-代数（Sigma-algebra）](Sigma-algebra.md)，称 $(X,\mathcal A)$ 为可测空间，$A\in\mathcal A$ 为可测集（measurable set）。再指定[测度（Measure）](Measure.md) $\mu$，才得到测度空间 $(X,\mathcal A,\mu)$。[^1]

在 $X$ 上取离散 $\sigma$-代数（discrete $\sigma$-algebra）$2^X$，所得 $(X,2^X)$ 称为离散可测空间（discrete measurable space）。这里允许 $X$ 不可数。这个约定只涉及哪些集合可测，并未指定测度。[^3][^5]

## 例：由奇偶划分生成的 σ-代数

设 $X=\{1,\ldots,6\}$，映射 $f:X\to\{0,1\}$ 取点数除以 $2$ 的余数。由这个映射生成的 $\sigma$-代数是 $\{\varnothing,X,\{1,3,5\},\{2,4,6\}\}$。只观察奇偶性时，$\{3\}$ 不在该 $\sigma$-代数内。若使用 $2^X$，则 $\{3\}$ 可测。[^3]

## σ-代数的粗细

同一集合上，若 $\mathcal A\subseteq\mathcal A^{\prime}$，则称 $\mathcal A$ 比 $\mathcal A^{\prime}$ 粗（coarser），$\mathcal A^{\prime}$ 比 $\mathcal A$ 细（finer）。等价地，恒等映射 $\mathrm{id}:(X,\mathcal A^{\prime})\to(X,\mathcal A)$ 可测，因为每个集合的原像就是其自身。[^3]

$(\mathbb R,\mathcal B(\mathbb R))$ 是 Borel 可测空间，其中 $\mathcal B(\mathbb R)$ 是[Borel σ-代数（Borel sigma-algebra）](Borel-sigma-algebra.md)；$(\mathbb R,\mathcal L)$ 是 Lebesgue 可测空间，其中 $\mathcal L$ 是[Lebesgue 可测集（Lebesgue measurable sets）](Lebesgue-measure.md)组成的 $\sigma$-代数。由于 $\mathcal B(\mathbb R)\subsetneq\mathcal L$，二者具有相同点集，却允许不同的可测事件。

在 $(\mathbb R,\mathcal B(\mathbb R))$ 上可以取 Lebesgue 测度的 Borel 限制、Dirac 测度或任一实随机变量的分布。例如 $\{0\}$ 对这些测度都可测，对长度测度是[零集（Null set）](Null-set.md)，对 $\delta_0$ 的测度则为 $1$。

## 可测映射与 σ-代数的限制

记 $f^{-1}(B)=\{x\in X:f(x)\in B\}$ 为集合的[逆像（preimage）](Measurable-function.md)。$f:(X,\mathcal A)\to(Y,\mathcal B)$ 可测是指 $f^{-1}(B)\in\mathcal A$ 对所有 $B\in\mathcal B$ 成立。中间可测空间匹配时，两个可测映射的复合仍可测；证明见[可测函数（Measurable function）](Measurable-function.md)。[^2]

对任意 $S\subseteq X$，包含映射 $\iota:S\to X$ 的原像族 $\iota^{-1}(\mathcal A)$ 称为 $\mathcal A$ 在 $S$ 上的限制（restriction），也称迹 $\sigma$-代数（trace $\sigma$-algebra）。由 $\iota^{-1}(A)=A\cap S$ 得[^2][^3][^4][^6]
$$
\mathcal A|_S=\{A\cap S:A\in\mathcal A\}.
$$

**注**：此构造不要求 $S\in\mathcal A$。但把原测度直接限制到 $S$ 上时，通常要求 $S$ 可测；否则 $A\cap S$ 可能不在原测度的定义域中。参见[限制测度（Restricted measure）](Restricted-measure.md)。

## 相关词条

[可测函数（Measurable function）](Measurable-function.md) · [生成的 σ-代数（Generated sigma-algebra）](Generated-sigma-algebra.md) · [完备测度（complete measure）](Complete-measure.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§2.1，第 11 页，Definition 2.1 后的 measurable space、measurable set。

[^2]: 个人笔记，*Notes on Real Analysis*，第 1、5 页，Definition 1.1、Example 1.12。

[^3]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.1，第 2–5 页，Definition 1.1.1、Examples 1.1.4（coarser、finer、discrete）、1.1.7（pullback）、1.1.9（restriction）、1.1.10（partition）。

[^4]: Carlos Brunet Martins-Filho，*Fundamental Elements of Probability and Asymptotic Theory*，Econ 7818 讲义，第 3 页，trace σ-algebra。

[^5]: Sam Staton 等，[*Semantics for probabilistic programming: higher-order functions, continuous distributions, and soft constraints*](https://www.cs.ubc.ca/~fwood/papers/staton2016semanticslics.pdf#page=2)，§2，discrete measurable space。

[^6]: Texas A&M University，[Real Analysis，Math 607，Homework 5](https://people.tamu.edu/~florent/teaching/course_material/homework/5hw_607.pdf#page=1)，Problem 1(5)，Trace σ-algebra。
