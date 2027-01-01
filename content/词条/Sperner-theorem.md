---
title: "Sperner 定理（Sperner’s theorem）"
aliases:
  - "Sperner 定理"
  - "Sperner’s theorem"
  - "反链"
  - "Antichain"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在有限集合的幂集中，若所选集合互不严格包含，能选出的集合个数至多是中间一层的大小。[^1]

## 定理

设 $\mathcal A\subseteq\mathcal P([n])$ 是反链，即任意两个不同成员互不包含。则
$$
|\mathcal A|\le\binom n{\lfloor n/2\rfloor}.
$$
所有恰含 $\lfloor n/2\rfloor$ 个元素的子集构成达到等号的反链。

> [!proof]- 证明
> 均匀选取 $[n]$ 的排列，把其前 $0,1,\ldots,n$ 个元素组成的集合依次列出，得到一条极大链。这条链至多包含反链的一个成员。给定 $A$ 出现在链中的概率为 $1/\binom n{|A|}$，故
> $$
> \sum_{A\in\mathcal A}\binom n{|A|}^{-1}\le1.
> $$
> 由各层大小的最大值在中间层取得，得结论。

## 二字母直线

将 $[2]^n$ 的字对应到其中字母 $2$ 出现的位置集。两字组成组合直线当且仅当相应的子集有严格包含关系。由于中央二项式系数与 $2^n$ 的比值趋于零，就得到[密度 Hales–Jewett 定理（Density Hales–Jewett theorem）](Density-Hales-Jewett.md)的二字母情形。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.1，第 550–551、554 页，原书对二字母情形的说明。以下用随机极大链证明所需界。
