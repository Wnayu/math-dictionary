---
title: "前测度（Premeasure）"
aliases:
  - "前测度"
  - "Premeasure"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



前测度（premeasure）定义在一个[集合代数（Algebra of sets）](Set-algebra.md)上。它的可数可加性只对并集仍在该代数中的不交集列提出要求。[^2]

## 定义

设 $\mathcal A_0$ 是 $X$ 上代数。函数 $\mu_0:\mathcal A_0\to[0,\infty]$ 是前测度，若 $\mu_0(\varnothing)=0$，并且每当 $A_n\in\mathcal A_0$ 两两不交且 $A=\bigcup_n A_n$ 仍属于 $\mathcal A_0$ 时，
$$
\mu_0(A)=\sum_n\mu_0(A_n).
$$

**注**：因为代数未必对可数并封闭，必须明确“并仍属于代数”这一条件。[^1]

## 半开区间及端点的测度

若 $F:\mathbb R\to\mathbb R$ 单调不减且右连续，规定 $\mu_0((a,b])=F(b)-F(a)$。当 $a<c<b$ 时，$(a,b]=(a,c]\sqcup(c,b]$，相应的增量满足
$$
F(b)-F(a)=[F(c)-F(a)]+[F(b)-F(c)].
$$
在延拓得到的[Lebesgue–Stieltjes 测度（Lebesgue–Stieltjes measure）](Lebesgue-Stieltjes-measure.md)下，$\{c\}$ 的测度为 $F(c)-F(c-)$，其中 $F(c-)=\lim_{t\uparrow c}F(t)$。若用 $(a,c]$ 和 $[c,b]$，两项相加就会将这一点的测度计入两次。

## 实轴上由递增右连续函数定义的前测度

取 $\mathcal A_0$ 为下列区间的有限不交并所成的代数，允许空并。区间可以是 $(a,b]$、$(-\infty,b]$、$(a,\infty)$ 或 $\mathbb R$，其中有限端点为实数。先令 $F(x)=x$，得到长度前测度
$$
\mu_0\!\left(\bigsqcup_{j=1}^k(a_j,b_j]\right)=\sum_{j=1}^k(b_j-a_j),
$$
这里 $\bigsqcup$ 表示两两不交的并，无界区间按相应的端点极限解释。对一般的单调不减右连续函数 $F$，将右端换成 $\sum_j[F(b_j)-F(a_j)]$，仍得到前测度。[^2]

> [!proof]- 证明
> 将所有端点按大小排列并作共同细分，由上面的加法等式可知定义与表示方式无关，且有限可加。设有界区间 $I=(a,b]$ 为一列两两不交的 $I_n=(a_n,b_n]$ 之并。有限可加性与单调性给出 $\sum_n\mu_0(I_n)\le\mu_0(I)$。
>
> 给定 $\varepsilon>0$，由右连续性取 $a<c<b$ 和 $d_n>b_n$，使 $F(c)-F(a)<\varepsilon$、$F(d_n)-F(b_n)<2^{-n}\varepsilon$。紧集 $[c,b]$ 有开覆盖 $\{(a_n,d_n)\}$，取有限子覆盖，下标集记为 $J$。于是
> $$
> F(b)-F(a)\le\varepsilon+\sum_{n\in J}[F(d_n)-F(a_n)]\le2\varepsilon+\sum_n\mu_0(I_n).
> $$
> 令 $\varepsilon$ 趋于零即得等式。对无界区间，先将等式两边的集合与 $(-m,m]$ 相交，利用截断后的各项不超过原值，再令 $m\to\infty$，即可得到所需的反向不等式。最后将各个代数成员分解成有限个区间，与并集的区间分解逐一取交，用非负级数的可交换性求和。

## 有限可加但不可数可加的例子

取 $\mathbb N$ 上由有限集及其补集组成的代数。定义 $\mu_0(A)=0$ 当 $A$ 有限，$\mu_0(A)=1$ 当 $A^c$ 有限。有限多个两两不交的代数成员中至多一个有有限的补集，且有限个有限集之并仍有限，所以 $\mu_0$ 有限可加。但 $\mu_0(\mathbb N)=1$，而 $\sum_{n\ge1}\mu_0(\{n\})=0$。因此 $\mu_0$ 不是前测度，无法延拓为测度。

## σ-有限性

若 $X=\bigcup_n E_n$、$E_n\in\mathcal A_0$ 且 $\mu_0(E_n)<\infty$，称前测度 $\sigma$-有限。前测度总能扩张至 $\mathcal A_0$ [生成的 σ-代数（Generated sigma-algebra）](Generated-sigma-algebra.md) $\sigma(\mathcal A_0)$；$\sigma$-有限性给出该域上的唯一性，详见[扩张定理（Carathéodory extension theorem）](Caratheodory-extension-theorem.md)。

## 相关词条

[集合代数（Algebra of sets）](Set-algebra.md) · [外测度（Outer measure）](Outer-measure.md) · [Carathéodory 扩张定理（Carathéodory extension theorem）](Caratheodory-extension-theorem.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§4.5，第 36–37 页，premeasure 与 Theorem 4.17。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§1.4，第 30–31 页，premeasure、式 (1.12)、Proposition 1.13；§1.5，第 33–34 页，Proposition 1.15。
