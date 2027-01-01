---
title: "Kolmogorov 扩张定理（Kolmogorov extension theorem）"
aliases: ["Kolmogorov 扩张定理", "Kolmogorov extension theorem", "Kolmogorov一致性定理", "Kolmogorov consistency theorem"]
type: theorem
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Kolmogorov 扩张定理（Kolmogorov extension theorem，也称 Kolmogorov consistency theorem）由相容的有限维分布构造随机过程。Durrett 的 Theorem 2.1.21 是可数个实坐标的版本。下述任意指标集、标准 Borel 状态空间的版本取自 Kallenberg。[^1][^2][^3][^4][^5]

## Kolmogorov 扩张定理

设 $T$ 为任意参数集，$(E,\mathcal E)$ 为[标准 Borel 空间（Standard Borel space）](Standard-Borel-space.md)，即与某个完备可分度量空间的 Borel 子集在可测意义下同构。对每个有限集合 $F\subset T$ 给定 $E^F$ 上的概率测度 $\mu_F$。假设这一族分布相容（consistent），即对任意有限子集 $F\subseteq G\subseteq T$，坐标投影 $\pi_{G,F}:E^G\to E^F$ 满足
$$
(\pi_{G,F})_*\mu_G=\mu_F.
$$
左侧记号表示 $(\pi_{G,F})_*\mu_G(A)=\mu_G(\pi_{G,F}^{-1}A)$ 为[推前测度（Pushforward measure）](Pushforward-measure.md)在 $A$ 上的值。在此假设下，$E^T$ 的[乘积 σ-代数（Product sigma-algebra）](Product-sigma-algebra.md)上存在唯一概率测度 $P$，使各有限坐标投影的分布等于 $\mu_F$。坐标映射 $X_t(\omega)=\omega(t)$ 就是所需[随机过程（Stochastic process）](Stochastic-process.md)。

## 反例：无法同时实现的三个二维分布

设三个变量都只取 $0,1$。要求每一对的联合分布都给 $(0,1)$ 和 $(1,0)$ 各 $1/2$。虽然三个单变量边缘均为参数 $1/2$ 的 Bernoulli 分布，任意三个二元取值中却必有两个相等，无法让三对都几乎必然不同。扩张定理需要一整族相容的有限维分布。

## 相容性、存在性与唯一性

若分布按互异时刻的有序列表给出，重排时刻应使联合分布作相同的坐标置换。删去坐标应得到对应的边缘分布。若列表允许同一个时刻重复，相应坐标还须几乎必然相等。用有限子集表述时，每一坐标直接以它的时刻为标记。[^2]

> [!proof]- 唯一性的证明
> 有限坐标柱集 $\pi_F^{-1}(A)$ 对有限交封闭，并生成乘积 $\sigma$-代数。两个满足要求的概率测度在这些柱集上一致，因此由[π–λ 定理（Pi-lambda theorem）](Pi-lambda-theorem.md)在整个乘积 $\sigma$-代数上一致。

> [!proof]- 由可数指标集情形推出一般情形
> 对每个至多可数的 $J\subseteq T$，先在 $E^J$ 上构造相应的概率测度 $P_J$。若 $J$ 有限，取 $\mu_J$。若 $J$ 可数无穷，将它枚举后用 Kallenberg 的 Theorem 5.14。有限维分布的唯一性保证这一构造与枚举次序无关，并且当 $J\subseteq K$ 时 $P_K$ 在 $J$ 上的边缘等于 $P_J$。[^3]
>
> 记 $\pi_J:E^T\to E^J$ 为坐标投影。每个乘积可测集都可写成 $\pi_J^{-1}(A)$，其中 $J$ 至多可数且 $A$ 乘积可测。事实上，这类集合含所有有限维柱集，对补集封闭，取可数并时只需把各自的指标集取并，故也对可数并封闭。
>
> 令 $P(\pi_J^{-1}(A))=P_J(A)$。同一集合若有两种表示，将它们放在两个指标集的并上，利用投影满射及边缘相容性即可知两种赋值相同。任意可数个两两不交的集合也可放在同一至多可数的指标集上，再用该空间上概率测度的可列可加性即得结论。这是 Kallenberg 的 Theorem 5.16 的论证。[^3]

## 例：Brownian 运动的连续修改

在 $[0,\infty)$ 上指定均值为零、协方差为 $\min(s,t)$ 的高斯有限维分布。因为 $\min(s,t)=\int_0^\infty\mathbf1_{[0,s]}(u)\mathbf1_{[0,t]}(u)\,du$，任一有限协方差矩阵都半正定。这些高斯分布相容，扩张后得到[高斯过程（Gaussian process）](Gaussian-process.md) $X$。Le Gall 将具有这组有限维分布的过程称为 pre-Brownian motion，并特意说明这是该书的用语。[^2]

由 $X_t-X_s\sim N(0,|t-s|)$，$\mathbb E|X_t-X_s|^4=3|t-s|^2$。在每个紧区间应用[Kolmogorov 连续性定理（Kolmogorov continuity theorem）](Kolmogorov-continuity-theorem.md)可取连续修改。再由右连续修改的不可区分性在整数端点的区间上使各个版本一致，得到[Brownian 运动（Brownian motion）](Brownian-motion.md)。

**注**：乘积 $\sigma$-代数中的每个事件只依赖至多可数个坐标。连续实函数全体作为 $\mathbb R^{[0,\infty)}$ 的子集不属于这一 $\sigma$-代数，因为可以在所选坐标之外把零函数的一个函数值改为 $1$。因此，选择连续修改和在连续路径空间上取分布是构造中的独立步骤。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，第 53–54、464–466 页，Theorems 2.1.21、2.1.22 和 A.3.1。

[^2]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 10–11、19–20、154 页，Kolmogorov extension theorem、Definition 2.1、Proposition 2.3 和 Theorem 6.3。

[^3]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 91–92 页，Theorems 5.14、5.16 和式 (13)（projective family）。

[^4]: Zi Yin，Theorems in Probability，2015 年 9 月 24 日，§8，Kolmogorov consistency theorem 一名。

[^5]: Princeton University，[Measure Theory，MAT425 Lecture Notes](https://web.math.princeton.edu/~js129/PDFs/teaching/MAT425_spring_2025/MAT425_Lecture_Notes.pdf#page=116)，2025，§7.6，第 116 页，Kolmogorov extension theorem 与 Kolmogorov consistency theorem 两种名称。
