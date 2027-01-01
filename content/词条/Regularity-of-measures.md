---
title: "测度的正则性（Regularity of measures）"
aliases:
  - "测度的正则性"
  - "Regularity of measures"
  - "外正则性"
  - "内正则性"
  - "局部有限测度"
  - "Locally finite measure"
  - "Inner regularity"
  - "Outer regularity"
  - "Radon 测度"
  - "Radon measure"
  - "σ-紧"
  - "σ-compact"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



测度的外正则性（outer regularity）和内正则性（inner regularity）分别用开集和紧集的测度来表示可测集的测度。以下采用 Terence Tao 定义 1.10.2 中的这两个等式。[^4]

## 定义

设 $\mu$ 的定义域包含[拓扑空间（topological space）](Topological-space.md) $X$ 的 [Borel σ-代数（Borel sigma-algebra）](Borel-sigma-algebra.md)，并且下述[紧集（compact set）](Topological-space.md)均可测（在欧氏空间中自动成立）；以下 $E$ 均为 $\mu$-可测集。集合 $E$ 的外正则性（outer regularity）指
$$
\mu(E)=\inf\{\mu(U):E\subseteq U,\ U\text{ 开}\},
$$
内正则性（inner regularity，这里用紧集逼近）指
$$
\mu(E)=\sup\{\mu(K):K\subseteq E,\ K\text{ 紧}\}.
$$

**注**：Folland 在第 99 页称 $\mathbb R^n$ 上的 Borel 测度为正则的（regular），条件是在紧集上有限，且对每个 Borel 集满足外正则性。他也说明在该空间上后一条件可由前一条件推出。[^1]

## 例：稠密零集的开集逼近

枚举 $[0,1]$ 中的有理数 $q_1,q_2,\ldots$。以 $q_j$ 为中心取长度 $\varepsilon 2^{-j-1}$ 的开区间，区间之并 $U$ 满足 $U\cap[0,1]$ 在 $[0,1]$ 中稠密 且 $m(U)\le\varepsilon/2$。外正则性要求外逼近集是开集。若坚持用闭集包住这些有理数，就必须包含整个 $[0,1]$。

## 局部有限性与 Radon 测度

测度 $\mu$ 称为局部有限（locally finite），若对每个 $x\in X$，存在包含 $x$ 的开集 $U$ 使 $\mu(U)<\infty$。它要求的是每点有有限测度的[邻域（neighbourhood）](Topological-space.md)，与全空间的总测度有限不同。[^5]

局部有限性推出每个可测紧集测度有限：用有限测度开邻域覆盖该紧集，再取有限子覆盖即可。反过来，在[局部紧 Hausdorff 空间（locally compact Hausdorff space）](Topological-space.md)中，每点有包含它的开集 $U$ 及紧集 $K$ 满足 $U\subseteq K$；所以若每个紧集测度有限，则 $\mu(U)\le\mu(K)<\infty$，得到局部有限性。因此在 $\mathbb R^d$ 上，局部有限等价于所有紧集测度有限，也等价于所有有界 Borel 集测度有限。

Terence Tao 的定义 1.10.2 假定 $X$ 是局部紧 Hausdorff 空间并且是 $\sigma$-紧的（$\sigma$-compact），即 $X$ 是可数个紧集的并。此时称非负 Borel 测度 $\mu$ 为 Radon 测度（Radon measure），若它在每个紧集上有限，并且对所有 Borel 集内正则、外正则。原书将第一个条件称为局部有限性（local finiteness）。它在这里与上面的邻域定义等价。[^4]

例如，紧度量空间上的每个有限 Borel 测度都是 Radon 测度。实轴上的 Lebesgue 测度限制到 Borel 集后是 Radon 测度，实轴上的计数测度则在 $[0,1]$ 上已不满足有限性。[^4]

**注**：没有局部紧性时，不能直接使用上述从紧集到开邻域的证明。

## Lebesgue–Stieltjes 测度的正则性

设 $\mu$ 是由[递增右连续实值函数（increasing right-continuous real-valued function）](Lebesgue-Stieltjes-measure.md)生成的完备[Lebesgue–Stieltjes 测度（Lebesgue–Stieltjes measure）](Lebesgue-Stieltjes-measure.md)。则对每个 $\mu$-可测集 $E$，上面两个等式均成立。特别地，Lebesgue 测度具有这两种正则性。[^1]

若 $\mu(E)<\infty$，给定 $\varepsilon>0$，可取紧集 $K$ 与开集 $U$，使
$$
K\subseteq E\subseteq U,\qquad \mu(U\setminus K)<\varepsilon.
$$
这一有限误差形式尤其便于证明[Lusin 定理（Lusin’s theorem）](Lusin-theorem.md)及连续函数的积分逼近。

> [!proof]- 实直线上的证明
> 若 $\mu(E)<\infty$，取半开区间的可数覆盖 $E\subseteq\bigcup_{j\ge1}(a_j,b_j]$，使测度之和小于 $\mu(E)+\varepsilon/2$。由右连续性可取 $c_j>b_j$，使 $F(c_j)-F(b_j)<\varepsilon2^{-j-1}$。开集 $U=\bigcup_j(a_j,c_j)$ 包含 $E$，且 $\mu(U)<\mu(E)+\varepsilon$。若 $\mu(E)=\infty$，外正则等式由单调性成立。
> 对有界集 $E\subseteq I=[-n,n]$，$\mu(I)<\infty$。取开集 $U\supseteq I\setminus E$，满足 $\mu(U)<\mu(I\setminus E)+\varepsilon$。则 $K=I\setminus U$ 是 $E$ 的紧子集，且 $\mu(K)\ge\mu(I)-\mu(U)>\mu(E)-\varepsilon$。对一般的 $E$，由 $\mu(E\cap[-n,n])\uparrow\mu(E)$ 便得内正则性。若 $\mu(E)<\infty$，分别以 $\varepsilon/2$ 逼近即可得到上述误差估计。

> [!proof]- Lebesgue 测度情形的证明
> 以下是个人笔记 Exercise 1.28 中对 $\mathbb R^d$ 上 Lebesgue 测度 $m$ 的证明。[^2]
>
> 若 $m(E)<\infty$，从 Lebesgue 外测度的矩形覆盖构造中，给定 $\varepsilon>0$ 可取开矩形 $U_j$ 覆盖 $E$，使 $\sum_jm(U_j)<m(E)+\varepsilon$。这里可先取有界矩形覆盖，再逐个稍作扩大，令增加的体积之和小于预留误差。故 $U=\bigcup_jU_j$ 开，且
> $$
> m(E)\le m(U)\le\sum_jm(U_j)<m(E)+\varepsilon.
> $$
> 若 $m(E)=\infty$，每个包含 $E$ 的开集也有无限测度，外正则等式自动成立。
>
> 当 $E$ 有界时，$\overline E$ 紧且测度有限。对 $\overline E\setminus E$ 应用外正则性，取开集 $U\supseteq\overline E\setminus E$，使 $m(U)<m(\overline E\setminus E)+\varepsilon$。于是 $K=\overline E\setminus U$ 紧且包含于 $E$，并有
> $$
> m(K)\ge m(\overline E)-m(U)>m(\overline E)-m(\overline E\setminus E)-\varepsilon=m(E)-\varepsilon.
> $$
> 对任意可测 $E$，令 $E_n=E\cap\overline B(0,n)$，则 $m(E_n)\uparrow m(E)$。每个有限实数 $a<m(E)$ 都小于某个 $m(E_n)$，再对该有界集取足够小的逼近误差，即得紧集 $K\subseteq E_n\subseteq E$ 使 $m(K)>a$。

## 用 Gδ 集和 Fσ 集逼近

这里 $G_\delta$ 表示可数个开集的交，$F_\sigma$ 表示可数个闭集的并，记号与生成关系见 [Borel σ-代数（Borel sigma-algebra）](Borel-sigma-algebra.md)。对上面的完备 Lebesgue–Stieltjes 测度，每个可测集 $E$ 都存在 $G_\delta$ 集 $G$ 和 $F_\sigma$ 集 $H$，使 $H\subseteq E\subseteq G$ 且 $\mu(G\setminus H)=0$。[^1][^3]

> [!proof]- 证明
> 对每个 $n,j\ge1$，取开集 $U_{n,j}\supseteq E\cap[-j,j]$，使超出的测度小于 $2^{-n-j}$。则 $U_n=\bigcup_j U_{n,j}$ 是包含 $E$ 的开集，且 $\mu(U_n\setminus E)\le2^{-n}$。所以 $G=\bigcap_n U_n$ 是所需的 $G_\delta$ 集。对 $E^c$ 做同样的构造再取补集，即得 $H$。

**注**：这是一种测度意义的逼近，不是说 $E$ 本身必为开集、闭集或 Borel 集。Lebesgue 可测而非 Borel 的集合仍满足这些结论。

[Steinhaus 定理（Steinhaus theorem）](Steinhaus-theorem.md)利用紧集—开集逼近与平移不变性，证明正测度集合的差集含有零点的邻域。

## 相关词条

[Borel 测度（Borel measure）](Borel-measure.md) · [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md) · [完备测度（complete measure）](Complete-measure.md) · [Lusin 定理（Lusin’s theorem）](Lusin-theorem.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§1.5，第 35–37 页，Lemma 1.17、Theorems 1.18–1.19；§2.6，第 70 页，Theorem 2.40；§3.4，第 99 页，regular Borel measure。

[^2]: 个人笔记，*Notes on Real Analysis*，第 14–15 页，Exercise 1.28 及其证明。

[^3]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 33–35 页，Proposition 4.14、Corollary 4.15，先在单位区间内讨论。

[^4]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.10，第 151、156、158 页，Definition 1.10.2、Example 1.10.3、Theorem 1.10.10、Exercises 1.10.12–13。

[^5]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 1 章，第 9 页，locally finite 的邻域定义。
