---
title: "外测度（Outer measure）"
aliases:
  - "外测度"
  - "Outer measure"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



外测度（outer measure）定义在一个集合的全部子集上，满足单调性与可数次可加性（countable subadditivity）。一般而言，它在不交集上也未必可加。[^2]

## 定义

$\mu^*:2^X\to[0,\infty]$ 是外测度，若
$$
\mu^*(\varnothing)=0,\qquad A\subseteq B\Rightarrow\mu^*(A)\le\mu^*(B),\qquad
\mu^*\!\left(\bigcup_n A_n\right)\le\sum_n\mu^*(A_n).
$$
这里 $2^X$ 是 $X$ 的[幂集（power set）](Set-algebra.md)，即全体子集组成的集合；上标星号用于标识外测度。所有 $A_n$ 都是任意子集，无需预先可测。[^1]

## 由可数覆盖定义的外测度

设 $\mathcal C\subseteq 2^X$，$\varnothing\in\mathcal C$，且有 $D_n\in\mathcal C$ 使 $X=\bigcup_{n\ge1}D_n$。给定函数 $\ell:\mathcal C\to[0,\infty]$，满足 $\ell(\varnothing)=0$。对 $E\subseteq X$，取遍由 $\mathcal C$ 中的集合组成的可数覆盖（countable cover），令
$$
\mu^*(E)=\inf\left\{\sum_n\ell(C_n): E\subseteq\bigcup_nC_n,\ C_n\in\mathcal C\right\}.
$$
则 $\mu^*$ 是外测度。这里采用 Bass 的假设。[^1] Folland 要求 $X\in\mathcal C$，此时取 $D_n=X$ 即可。[^2]

> [!proof]- 证明
> 空集可以用空集列覆盖，故 $\mu^*(\varnothing)=0$。若 $A\subseteq B$，则 $B$ 的每个覆盖也覆盖 $A$，故 $\mu^*(A)\le\mu^*(B)$。
> 若 $\sum_i\mu^*(A_i)=\infty$，结论自动成立。否则给定 $\varepsilon>0$，对每个 $i$ 选覆盖 $A_i\subseteq\bigcup_jC_{ij}$，使 $\sum_j\ell(C_{ij})\le\mu^*(A_i)+\varepsilon2^{-i}$。把这些覆盖合并，得到
> $$
> \mu^*(\bigcup_iA_i)\le\sum_{i,j}\ell(C_{ij})\le\sum_i\mu^*(A_i)+\varepsilon.
> $$
> 令 $\varepsilon\downarrow0$ 即得。

在 $\mathbb R$ 上，取 $\mathcal C$ 为空集和所有有界半开区间 $(a,b]$ 构成的集合族，令 $\ell((a,b])=b-a$，可得 Lebesgue 外测度。[^1] 将外测度限制在[Carathéodory 可测集（Carathéodory measurable set）](Caratheodory-measurability.md)构成的 $\sigma$-代数上，就得到[测度（Measure）](Measure.md)。

## 例：三点集上的外测度

令 $X=\{a,b,c\}$，$\mathcal C=\{\varnothing,\{a,b\},\{a,c\},\{b,c\},X\}$。设 $\ell(\varnothing)=0$，对每个两点集 $C$ 令 $\ell(C)=1$，并令 $\ell(X)=3$。单点集和两点集的外测度均为 $1$。覆盖全集或须用 $X$，或至少用两个两点集，而 $\{a,b\}\cup\{a,c\}=X$，所以 $\mu^*(X)=2<\ell(X)$。这也说明即使 $C\in\mathcal C$，$\mu^*(C)$ 也未必等于 $\ell(C)$。

## 外测度与可加性

当 $X$ 至少有两个点时，令空集值为 $0$、每个非空集值为 $1$，这是外测度。若 $A,B$ 是不交非空集，则 $\mu^*(A\cup B)=1<2=\mu^*(A)+\mu^*(B)$。其 Carathéodory 可测集只有 $\varnothing$ 和 $X$。 事实上，若 $A$ 非空且不等于 $X$，则 $\mu^*(X)=1$，而 $\mu^*(A)+\mu^*(X\setminus A)=2$。

## 相关词条

[Carathéodory 可测性（Carathéodory measurability）](Caratheodory-measurability.md) · [前测度（Premeasure）](Premeasure.md) · [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§4.1，第 24–25 页，Definition 4.1、Proposition 4.2 的式 (4.1)、Example 4.3。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§1.4，第 28–29 页，outer measure、Proposition 1.10。
