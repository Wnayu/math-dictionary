---
title: "Polish 空间（Polish space）"
aliases: ["Polish空间", "Polish space", "可分完备可度量空间"]
type: "concept"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 2
verified: false
---



一个拓扑空间是否为 Polish 空间，取决于它是否存在相容的完备可分度量。同一拓扑可以由完备度量和不完备度量分别诱导。[^2]

## 定义

拓扑空间 $S$ 称为 Polish 空间，若存在诱导其拓扑的度量 $d$，使 $(S,d)$ 完备且可分。完备指每个 Cauchy 序列都有空间内的极限；可分指存在可数稠密子集。这些度量概念见[度量空间（Metric space）](Metric-space.md)。[^1]

## 例：不可数离散空间

在不可数集合上赋离散度量。每个 Cauchy 列最终恒定，故度量完备。另一方面，每个单点都是开集，稠密子集必须包含全部点。因此该空间没有可数稠密子集，不能成为 Polish 空间。

## 例：连续函数空间与开区间

$\mathbb R^d$ 配欧氏度量是 Polish 空间。令 $0<T<\infty$，在 $C([0,T],\mathbb R^d)$ 上取一致距离 $d(f,g)=\sup_{0\le t\le T}|f(t)-g(t)|$。一致 Cauchy 列一致收敛于连续函数。以 $kT/n$（$0\le k\le n$）为节点、节点值取自 $\mathbb Q^d$ 的分段线性函数，对 $n\ge1$ 取并，构成可数族。由连续函数在紧区间上的一致连续性可知该族稠密。

开区间 $(0,1)$ 的欧氏度量不完备，但它仍是 Polish 空间。令 $\phi(x)=\log(x/(1-x))$，度量 $d'(x,y)=|\phi(x)-\phi(y)|$ 诱导相同拓扑，并把它等距对应到完备可分的实直线。

## Borel 概率测度的紧性

若 $S$ 为 Polish 空间，$\mu$ 为 $(S,\mathcal B(S))$ 上的概率测度，则 $\mu$ 是紧的（tight），即对任意 $\varepsilon>0$，存在紧集 $K\subseteq S$ 使 $\mu(K)>1-\varepsilon$。关于概率测度族与弱收敛子列，见[Prohorov 定理（Prohorov theorem）](Prohorov-theorem.md)。[^3]

> [!proof]- 证明
> 固定相容的完备可分度量及一个可数稠密集。对每个 $n\ge1$，以稠密点为中心、半径 $2^{-n}$ 的可数个闭球覆盖全空间。用测度的从下连续性取有限个这样的闭球，其并 $F_n$ 满足 $\mu(F_n^c)<\varepsilon2^{-n-1}$。令 $K=\bigcap_nF_n$，则 $\mu(K^c)<\varepsilon$。$K$ 闭且完备；在任意给定精度下，由某个 $F_n$ 提供有限球覆盖，因此全有界，故紧。[^4]

全有界（totally bounded）指任意给定正半径，都能用有限个该半径的开球覆盖整个度量空间。一个度量空间紧，当且仅当它完备且全有界。[^4] 对测度族的[紧性（Tightness）](Tightness.md)，给定 $\varepsilon$ 后需选取对族中所有测度都适用的同一个紧集。

给 Polish 空间配上 Borel $\sigma$-代数，就得到一个[标准 Borel 空间（Standard Borel space）](Standard-Borel-space.md)。正则条件分布的存在性可以由这一可测结构保证。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 154 页。

[^2]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009。§3.1.1，第 144 页，式 (3.1) 后的说明 (2)。

[^3]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，Theorem 14.3（tightness and relative compactness），第 257 页。单个测度的情形也可取常值序列。

[^4]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.6，Theorem 1.6.8 (iv)，第 79 页，Heine–Borel theorem for metric spaces。
