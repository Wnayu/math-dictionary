---
title: "Urysohn 引理（Urysohn’s lemma）"
aliases:
  - "Urysohn 引理"
  - "Urysohn’s lemma"
  - "正规空间"
  - "Normal space"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



给定两个互不相交的闭集，什么时候能用一个连续实函数把它们分开？[^1]

## 叙述

按照这里的约定，若任意两个不交闭集都有不交的开邻域，称[拓扑空间（Topological space）](Topological-space.md) $X$ 正规（normal）。这里没有另加单点集闭的要求。

$X$ 正规当且仅当对每对不交闭集 $A,B$ 都存在连续函数 $f:X\to[0,1]$，使 $f|_A=0$，$f|_B=1$。例如，给定闭集 $K$ 和包含 $K$ 的开集 $U$，可以使 $f$ 在 $K$ 上为 $1$，在 $X\setminus U$ 上为 $0$。

> [!proof]- 证明
> 若有这样的函数，取 $f^{-1}([0,1/3))$ 和 $f^{-1}((2/3,1])$ 即可。
>
> 反之，由正规性，每当闭集 $F$ 包含在开集 $G$ 中，就能找到开集 $V$ 满足 $F\subset V\subset\overline V\subset G$。取 $U_1=X\setminus B$，再取 $U_0$ 使 $A\subset U_0\subset\overline U_0\subset U_1$。逐次在相邻的二进有理数中间插入开集，得到 $r<s$ 时 $\overline U_r\subset U_s$。
>
> 令 $D$ 为 $[0,1]$ 中的二进有理数，置 $f(x)=\inf(\{r\in D:x\in U_r\}\cup\{1\})$。对 $0<a\le1$，$\{f<a\}$ 是所有 $r<a$ 的 $U_r$ 之并。对 $0\le a<1$，$\{f>a\}$ 是所有 $r>a$ 的 $X\setminus\overline U_r$ 之并。故 $f$ 连续且满足所需边界值。

## 度量空间

若 $A,B$ 都非空，在度量空间中一个显式的选择是
$$
f(x)=\frac{d(x,A)}{d(x,A)+d(x,B)}.
$$
闭性保证分母处处为正。两个闭集之间的距离可以为零。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.10，第 147–151 页，Lemma 1.10.1 及其后关于正规空间和局部紧 Hausdorff 空间的讨论。
