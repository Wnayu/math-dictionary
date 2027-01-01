---
title: "标准 Borel 空间（Standard Borel space）"
aliases: ["标准Borel空间", "Standard Borel space", "可测同构", "Measurable isomorphism"]
type: "concept"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



标准 Borel 空间（standard Borel space）是可测空间中的一类。其定义只涉及可测结构。特别地，取值空间为标准 Borel 空间时，随机元素的[正则条件分布（Regular conditional distribution）](Regular-conditional-distribution.md)存在。[^1]

## 定义

设 $(S,\mathcal S)$ 与 $(T,\mathcal T)$ 是两个[可测空间（Measurable space）](Measurable-space.md)。若双射 $\phi:S\to T$ 与其逆映射均可测，则称 $\phi$ 为可测同构（measurable isomorphism）。若 $(S,\mathcal S)$ 与 $(B,\mathcal B(B))$ 可测同构，其中 $B$ 是 $\mathbb R$ 的 Borel 子集，则称 $(S,\mathcal S)$ 为标准 Borel 空间。这里 $\mathcal B(B)=\{B\cap A:A\in\mathcal B(\mathbb R)\}$。[^1][^2]

若 $B$ 是某个[Polish 空间（Polish space）](Polish-space.md)的 Borel 子集，则 $(B,\mathcal B(B))$ 是标准 Borel 空间，这是 Durrett 的 Theorem 2.1.22。反向只需取 Polish 空间为 $\mathbb R$。[^1]

## 例：二值序列空间

给 $\{0,1\}^{\mathbb N}$ 赋予离散二点空间的乘积拓扑。令 $T(x)=\sum_{n\ge1}2x_n3^{-n}$。若两列在第 $k$ 位首次不同，该位造成的差的绝对值为 $2\cdot3^{-k}$，后续各项之差的绝对值之和至多为 $3^{-k}$。故 $T$ 为单射。级数一致收敛，所以 $T$ 连续。定义域紧，实直线是 Hausdorff 空间，故 $T$ 是到其像的同胚。其像为标准三分[Cantor 集（Cantor set）](Cantor-set.md)，是闭集。因此 $T$ 给出一个可测同构。

## Borel σ-代数与测度的完备化

欧氏空间、可数离散空间和具有一致拓扑的 $C([0,1],\mathbb R)$ 配各自的 Borel $\sigma$-代数都是标准 Borel 空间。把 Borel $\sigma$-代数关于某个测度作[完备化（completion）](Complete-measure.md)后，所得可测空间未必仍是标准 Borel 空间。

例如，$[0,1]$ 上的 Lebesgue $\sigma$-代数包含三分 Cantor 集的一切子集。该 Cantor 集的基数为 $\mathfrak c=|\mathbb R|$，故其幂集的基数为 $2^{\mathfrak c}>\mathfrak c$。标准 Borel 空间的可测集至多有 $\mathfrak c$ 个，因为实直线的 Borel 集至多有 $\mathfrak c$ 个。因此 $[0,1]$ 配 Lebesgue $\sigma$-代数不是标准 Borel 空间。

测度的完备性指零测集的一切子集都可测。度量的完备性指每个 Cauchy 列都收敛到空间中的点。

## 正则条件分布的存在性

设 $X:(\Omega,\mathcal F,P)\to(S,\mathcal S)$ 为随机元素，$(S,\mathcal S)$ 为标准 Borel 空间，$\mathcal G\subseteq\mathcal F$ 为子 $\sigma$-代数。存在概率核 $K$，使每个 $A\in\mathcal S$ 对应的 $\mathcal G$-可测函数 $K(\cdot,A)$ 是 $P(X\in A\mid\mathcal G)$ 的一个版本，且每个 $\omega$ 对应的 $K(\omega,\cdot)$ 是概率测度。假设针对 $X$ 的取值空间。[^1]

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§2.1，第 53–54 页。作者使用 nice space 并注明 standard Borel space 这一名称。见 Theorem 2.1.22，以及第 215 页 Theorems 4.1.17–4.1.18。

[^2]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 7 页，Lemma 1.13 之前的 Borel isomorphic 与 Borel space 的定义。
