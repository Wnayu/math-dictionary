---
title: "Lusin 定理（Lusin’s theorem）"
aliases:
  - "Lusin 定理"
  - "Lusin’s theorem"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



Lusin 定理（Lusin’s theorem）给出可测函数与连续函数之间的一种关系。在有限闭区间上，对任意 $\varepsilon>0$，可取一个紧子集，使补集测度小于 $\varepsilon$，并使给定可测函数在该紧集上的限制连续。[^2]

## 闭区间上的 Lusin 定理

若 $f:[0,1]\to\mathbb R$ 为 Lebesgue 可测函数，则对每个 $\varepsilon>0$，存在闭集 $K\subseteq[0,1]$，使
$$
m([0,1]\setminus K)<\varepsilon,
\qquad f|_K\text{ 连续}.
$$
这里 $m$ 是[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)，$f|_K:K\to\mathbb R$ 是[限制函数（restriction of a function）](Measurable-function.md)，其连续性采用 $K$ 的[子空间拓扑（subspace topology）](Topological-space.md)。等价地，对每个 $x\in K$、$\eta>0$，存在 $\delta>0$，使 $y\in K$ 且 $|y-x|<\delta$ 时 $|f(y)-f(x)|<\eta$；只比较留在 $K$ 内的点。相同结论适用于任意有限闭区间；这里函数取有限值。[^1] Folland 习题 44 还允许复值函数。对实部和虚部分别应用实值结论，各取误差 $\varepsilon/2$，再取两个紧集的交即可。[^2]

> [!proof]- 简单函数与一致逼近
> 设 $E\subseteq[0,1]$ 可测。给定 $\eta>0$，由[测度的正则性（Regularity of measures）](Regularity-of-measures.md)，取紧集 $A\subseteq E$、$B\subseteq[0,1]\setminus E$，使 $m([0,1]\setminus(A\cup B))<\eta$。这两个集合在它们的并中既开又闭，故[指示函数（indicator function）](Measurable-function.md) $\mathbf1_E$ 在 $A\cup B$ 上连续。若简单函数为 $r$ 个指示函数的线性组合，分别取误差 $\eta/r$，再取所得紧集的交即可。
>
> 因为 $f$ 处处有限，$\{|f|>M\}\downarrow\varnothing$ 且 $m([0,1])=1$，故可取 $M$ 使 $m(\{|f|>M\})<\varepsilon/4$。再取紧集 $K_0\subseteq\{|f|\le M\}$，使 $m([0,1]\setminus K_0)<\varepsilon/2$。用[简单函数一致逼近（uniform approximation by simple functions）](Simple-function-approximation.md)有界函数 $(-M)\vee(f\wedge M)$，所得序列记为 $s_j$。
>
> 对每个 $j\ge1$，取紧集 $K_j$ 使 $s_j|_{K_j}$ 连续且 $m([0,1]\setminus K_j)<\varepsilon 2^{-j-1}$。令 $K=\bigcap_{j\ge0}K_j$。此时 $m([0,1]\setminus K)<\varepsilon$，并且 $s_j|_K$ 一致收敛到 $f|_K$，故 $f|_K$ 连续。

## 例：闭区间的指示函数

取 $f=\mathbf1_{[1/2,1]}$。从 $[0,1]$ 中删掉长度 $2\delta$ 的开区间 $(1/2-\delta,1/2+\delta)$，其中 $0<\delta<1/2$。在剩下的两个闭区间上，函数分别恒为零和一。若需要整个区间上的连续函数，在空隙里作线性连接即可。

## 限制函数连续与原函数在某一点连续

$\mathbf1_{\mathbb Q}$ 在 $[0,1]$ 的每点都不连续。枚举其中的有理数 $q_j$，用长度 $\varepsilon 2^{-j-1}$ 的开区间覆盖 $q_j$，这些区间之并的测度至多为 $\varepsilon/2$。在余下的闭集上，限制函数恒为零。Bass 例 5.16 使用无理数集的指示函数，它在同一闭集上恒为一。[^1]

**注**：定理并未断言原函数的不连续点集为零集。对闭区间上的有界实函数，后一个条件等价于[Riemann 可积性（Riemann integrability）](Riemann-Lebesgue-comparison.md)。关于连续函数在积分范数下的逼近，见[Lp 中的稠密逼近（Density in Lp）](Lp-density.md)。

## Radon 测度下的 Lusin 定理

按 Terence Tao 定理 1.10.8，设 $X$ 是 $\sigma$-紧的局部紧 Hausdorff 空间，$\mu$ 为[Radon 测度（Radon measure）](Regularity-of-measures.md)。若实值可测函数 $f$ 在某个有限测度集合之外为零，则对每个 $\varepsilon>0$，存在紧支撑连续函数 $g\in C_c(X;\mathbb R)$ 使[^3]
$$
\mu(\{x\in X:f(x)\ne g(x)\})\le\varepsilon.
$$
这个结论给出定义在整个 $X$ 上的连续函数。要取得闭集上的连续限制，可先用 $\varepsilon/2$ 代替 $\varepsilon$，再用外正则性将例外集包含在测度小于 $\varepsilon$ 的开集内。在它的补集上，$f$ 与 $g$ 相等。

例如在实轴上取 $f\equiv1$。任何紧支撑的 $g$ 都在某个有界区间外为零，故两者不相等的集合有无限 Lebesgue 测度。可见当全空间测度无限时，不能直接删去对 $f$ 的有限测度条件。

## 相关词条

[可测函数（Measurable function）](Measurable-function.md) · [测度正则性（Regularity of measures）](Regularity-of-measures.md) · [Egorov 定理（Egorov’s theorem）](Egorov-theorem.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 48–50 页，Theorem 5.15 与 Example 5.16；第 73 页，Theorem 8.4（积分范数逼近）。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§2.4，第 64 页，Exercise 44（Lusin’s Theorem）；另见第 55 页，Theorem 2.26。

[^3]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.10，第 151、155 页，Definition 1.10.2 和 Theorem 1.10.8（Lusin’s theorem）。
