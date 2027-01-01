---
title: "Steinhaus 定理（Steinhaus theorem）"
aliases: ["Steinhaus theorem", "施泰因豪斯定理"]
tags: [measure-theory]
type: theorem
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



Steinhaus 定理（Steinhaus theorem）断言，实轴上一个正 Lebesgue 测度可测集的差集含有零点的开邻域。Folland 习题 31 对 Lebesgue 可测集提出这一命题，Bass 习题 4.11 在 Borel 集情形使用这一名称。[^2][^1]

## 定理

记 $m$ 为实直线上的 [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)。若 $A\subseteq\mathbb R$ 为 Lebesgue 可测集且 $m(A)>0$，则存在 $\delta>0$，使
$$
(-\delta,\delta)\subseteq A-A=\{x-y:x,y\in A\}.
$$

这里 $A-A$ 是点的差组成的集合，不是集合差 $A\setminus A$。对任意集合 $K$ 和实数 $h$，$K+h=\{x+h:x\in K\}$ 表示平移。

> [!proof]- 利用正则性的证明
> 由 $A\cap[-N,N]\uparrow A$，取 $N$ 使此交集的测度为正，再用 Lebesgue 测度的[内正则性（inner regularity）](Regularity-of-measures.md)，选[紧集（compact set）](Topological-space.md) $K\subseteq A$，$0<m(K)<\infty$。取包含 $K$ 的开集 $O$，满足 $m(O)<2m(K)$。取 $\delta=\inf\{|x-y|:x\in K,y\in O^c\}$。由于 $K$ 紧、$O^c$ 闭且两者不交，$\delta>0$，故 $K+h\subseteq O$ 对所有 $|h|<\delta$ 成立。由平移不变性，
> $$
> m(K\cap(K+h))=2m(K)-m(K\cup(K+h))
> \ge2m(K)-m(O)>0.
> $$
> 交集非空，即存在 $x,y\in K$ 使 $x=y+h$，从而 $h\in K-K\subseteq A-A$。

> [!proof]- 利用 Folland 习题 30 的证明
> 取 $\alpha\in(3/4,1)$。先证明有有界开区间 $I$ 使 $m(A\cap I)>\alpha m(I)$。取 $B=A\cap[-N,N]$ 满足 $0<m(B)<\infty$，用可数多个有界开区间 $I_j$ 覆盖 $B$，使 $\sum_j m(I_j)<m(B)/\alpha$。若各个区间都不满足所求的严格不等式，则 $m(B)\le\sum_jm(A\cap I_j)\le\alpha\sum_j m(I_j)<m(B)$，矛盾。
>
> 记 $L=m(I)$，$E=A\cap I$。对 $|h|<L/2$，有 $m(I\cup(I+h))=L+|h|<3L/2$。因此
> $$
> m(E\cap(E+h))\ge 2m(E)-(L+|h|)>0.
> $$
> 由 $E\subseteq A$ 得 $(-L/2,L/2)\subseteq A-A$。[^2]

## 例：闭区间的差集

取 $A=[0,1]$，则 $m(A\cap(A+h))=\max(1-|h|,0)$。当 $|h|<1$ 时，交集有正长度。当 $h=\pm1$ 时，交集只有一个点，仍非空。因此 $A-A=[-1,1]$。一般地，$h\in A-A$ 当且仅当 $A\cap(A+h)\ne\varnothing$。

## 正测度条件与不可数性

正测度且无内点的[胖 Cantor 集（fat Cantor set）](Cantor-set.md)也满足定理。若只要求集合无限，$A=\mathbb Q$ 时有 $A-A=\mathbb Q$，不含任何开区间。即使要求不可数，结论也可能失败。

例如取 Tao 习题 1.15.1(i) 的四进制 Cantor 集 $K=\{\sum_{j\ge1}3\varepsilon_j4^{-j}:\varepsilon_j\in\{0,1\}\}$。[^3] 它不可数，但 $K-K$ 是零集。

> [!proof]- 证明
> 如三进制 Cantor 集，每个二进制序列都确定 $K$ 的一个不同点。差集中的每个数都可写成 $\sum_{j\ge1}3d_j4^{-j}$，其中 $d_j\in\{-1,0,1\}$。固定前 $n$ 项后，剩余项的绝对值不超过 $4^{-n}$。故 $K-K$ 可由至多 $3^n$ 个长度为 $2\cdot 4^{-n}$ 的区间覆盖。总长趋于零，所以差集不含非空开区间。

**注**：Banach–Steinhaus 定理又称[一致有界原理（uniform boundedness principle）](Normed-space.md#一致有界原理)。它说明定义在 Banach 空间上的有界线性算子族若逐点有界，则算子范数一致有界。[^3]

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 40 页，Exercises 4.10–4.11（Borel 集版本，Steinhaus theorem）；第 33–34 页，Proposition 4.14。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§1.5，第 36、40 页，Theorem 1.18、Exercises 30–31。

[^3]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，第 294 页，Exercise 1.15.1(i)（四进制集合的定义，差集估计为推论）；第 95 页，Banach–Steinhaus theorem。
