---
title: "有符号测度（Signed measure）"
aliases:
  - "有符号测度"
  - "Signed measure"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



有符号测度（signed measure）是可数可加的集合函数，允许取负值。[Hahn 分解定理（Hahn decomposition theorem）](Hahn-decomposition-theorem.md)把空间分成一个正集和一个负集，[Jordan 分解定理（Jordan decomposition theorem）](Jordan-decomposition-theorem.md)则把有符号测度写成两个互相奇异的非负测度之差。[^1]

## 定义

设 $(X,\mathcal A)$ 为[可测空间（Measurable space）](Measurable-space.md)。有符号测度是集合函数[^1][^3]
$$
\nu:\mathcal A\longrightarrow[-\infty,+\infty]
$$
满足 $\nu(\varnothing)=0$，至多取 $+\infty,-\infty$ 中的一个值，并且对任意两两不交的可测集列 $(E_j)_{j\ge1}$ 有
$$
\nu\left(\bigcup_{j=1}^{\infty}E_j\right)=\sum_{j=1}^{\infty}\nu(E_j).
$$
当左侧有限时，右侧级数绝对收敛（absolutely convergent），即 $\sum_{j=1}^{\infty}|\nu(E_j)|<\infty$。这使可数可加性不依赖列举顺序。

**注**：Folland、Tao 及笔记定义 1.40 均允许出现 $+\infty$ 或 $-\infty$。Bass 定义 12.1 的值域为 $(-\infty,+\infty]$。若 $\nu$ 取 $-\infty$，可先对 $-\nu$ 使用后一约定。[^1][^2][^3][^4]

## 例：有符号测度取零的集合

在三点集 $X=\{a,b,c\}$ 上取幂集为 $\sigma$-代数。令 $\nu=3\delta_a-5\delta_b+2\delta_c$，其中 $\delta_a$ 为 $a$ 处的[Dirac 测度（Dirac measure）](Dirac-measure.md)。则 $\nu(X)=0$，但 $\nu(\{a\})>0$ 且 $\nu(\{b\})<0$。若改令 $\nu(\{a\})=+\infty$、$\nu(\{b\})=-\infty$，则无法用可加性定义 $\nu(\{a,b\})$。

## 测度之差和具有密度的有符号测度

若 $\mu$ 为非负测度，$f:X\to[-\infty,\infty]$ 可测，记 $f^+=\max(f,0)$、$f^-=\max(-f,0)$。若 $\int f^+\,d\mu$ 和 $\int f^-\,d\mu$ 至少有一个有限，Folland 称 $f$ 为广义 $\mu$-可积函数（extended $\mu$-integrable function）。[^1] 此时
$$
\nu(E)=\int_Ef\,d\mu
$$
定义了有符号测度，记为 $\nu=f\mu$ 或 $d\nu=f\,d\mu$。

> [!proof]- 证明
> 将 $\nu$ 写成 $f^+\mu-f^-\mu$。每一项都是[具有密度的非负测度（positive measure with density）](Weighted-measure.md)，其中至少一项有限。对不交序列，两项分别可数可加，且两个和至少有一个有限，故可以作差。若并集的 $\nu$ 值有限，则两项在该并集上的值均有限，因而 $\sum_j|\nu(E_j)|\le \int_{\cup_j E_j}|f|\,d\mu<\infty$。

例如在 $[-1,1]$ 上令 $\nu(E)=\int_E x\,dx$。则 $\nu([-1,1])=0$ 而 $\nu([0,1])=1/2$，所以 $[-1,1]$ 不是[有符号测度的零集（null set for a signed measure）](Positive-and-negative-sets.md)。

一般地，若非负测度 $\mu_1,\mu_2$ 中至少一个有限，则 $\mu_1-\mu_2$ 是有符号测度。若两者都无限，则在 $X$ 上会出现未定义的 $\infty-\infty$。

## 递增和递减集合列的测度

若 $E_k\uparrow E$，则 $\nu(E_k)\to\nu(E)$。若 $E_k\downarrow E$ 且 $\nu(E_1)$ 有限，也有 $\nu(E_k)\to\nu(E)$。[^1]

> [!proof]- 证明
> 递增时，将 $E$ 分为 $E_1$ 和 $E_{k+1}\setminus E_k$，所求极限就是可数可加性中的部分和极限。递减时，$E_1$ 的每个可测子集均有有限的 $\nu$ 值，否则由可加性和不能同时取两种无穷值，$\nu(E_1)$ 也将是无穷值。将递增情形用于 $E_1\setminus E_k$，再从 $\nu(E_1)$ 中减去即可。

## 有限性与对有符号测度的积分

写 Jordan 分解 $\nu=\nu^+-\nu^-$。测度的正变差 $\nu^+$ 与负变差 $\nu^-$ 均为非负测度。定义[全变差测度（Total variation measure）](Total-variation-measure.md) $|\nu|=\nu^++\nu^-$。称 $\nu$ 有限或 $\sigma$-有限，是指 $|\nu|$ 具有相应性质。有限性等价于 $\nu(E)\in\mathbb R$ 对每个 $E\in\mathcal A$ 成立，因为 $\nu^+(X)$ 和 $\nu^-(X)$ 分别等于在 Hahn 分解两部分上 $\nu$ 值的绝对值。[^1]

由于 $\int|f|\,d|\nu|=\int|f|\,d\nu^++\int|f|\,d\nu^-$，有 $L^1(|\nu|)=L^1(\nu^+)\cap L^1(\nu^-)$。对该空间中的 $f$，规定积分并由三角不等式得到[^1]
$$
\int f\,d\nu=\int f\,d\nu^+-\int f\,d\nu^-,\qquad
\left|\int f\,d\nu\right|\leq\int|f|\,d|\nu|.
$$

**注**：在上述三点例子中，$\nu(X)=0$，但 $|\nu|(X)=3+5+2=10$。

## 相关词条

[正集与负集（Positive and negative sets）](Positive-and-negative-sets.md) · [全变差测度（Total variation measure）](Total-variation-measure.md) · [复测度（Complex measure）](Complex-measure.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.1，第 85–88 页，signed measure、extended $\mu$-integrable function、Proposition 3.1、Theorems 3.3–3.4、Exercises 1、3。

[^2]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§12.1，第 103 页，Definition 12.1。

[^3]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.2.1，第 16 页，Definition 1.2.1（Signed measure）。

[^4]: 个人笔记，*Notes on Real Analysis*，§1.4，第 19–20 页，Definition 1.40。
