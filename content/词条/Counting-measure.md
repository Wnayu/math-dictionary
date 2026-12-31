---
title: "计数测度（Counting measure）"
aliases:
  - "计数测度"
  - "Counting measure"
  - "归一化计数测度"
  - "Normalised counting measure"
  - "Uniform probability measure"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



计数测度（counting measure）用集合的元素个数计量集合；相对于它的积分就是求和。[^3]

## 定义

在可测空间 $(X,\mathcal A)$ 上定义
$$
\#(E)=\begin{cases}|E|,&E\text{ 有限},\\\infty,&E\text{ 无限},\end{cases}\qquad E\in\mathcal A.
$$
这里 $|E|$ 表示有限集的基数（元素个数），$\#$ 是这一测度的名称。不同于欧氏空间中有时用 $|E|$ 表示体积的约定，本条 $|E|$ 仅用于计数。不交并的元素个数等于各部分个数之和，因此这是测度。[^1]

## 归一化计数测度

若 $X$ 非空且有限，归一化计数测度（normalised counting measure）为
$$
P=\frac{1}{|X|}\,\#,\qquad P(E)=\frac{|E|}{|X|}\quad(E\in\mathcal A).
$$
在离散 $\sigma$-代数上，这就是 $X$ 上的均匀概率测度（uniform probability measure）。例如 $|X|=6$ 时，每个单点集的概率为 $1/6$。[^2][^3]

**注**：所据合订稿例 1.1.14 将归一化因子排成了 $1/|E|$。[^3] 由 $P(X)=1$ 知，若 $P=c\,\#$，则必须有 $c=1/|X|$。分母与待测集合 $E$ 无关。个人笔记例 1.18 采用的就是这个分母。[^2]

## 对计数测度积分

记 $2^X$ 为全部子集组成的[幂集（Power set）](Set-algebra.md)。在 $(\mathbb N,2^{\mathbb N})$ 上，若 $f\ge0$，则
$$
\int f\,d\#=\sum_{n=1}^{\infty}f(n).
$$
实值或复值函数可积当且仅当 $\sum_n|f(n)|<\infty$。因此 $L^p(\mathbb N,\#)$ 就是通常的序列空间 $\ell^p$；二者的元素、范数及 $p=\infty$ 的约定见 [Lp 空间（Lp space）](Lp-space.md)。

在任意离散可测空间 $(X,2^X)$ 上，对 $f\ge0$ 有[^4]
$$
\int_X f\,d\#=\sum_{x\in X}f(x)
=\sup_{\substack{F\subseteq X\\ F\ \text{有限}}}\sum_{x\in F}f(x).
$$

> [!proof]- 证明
> 对每个有限集 $F$，相应的部分和就是 $\int_Ff\,d\#$，故上确界不超过积分。反过来，若非负简单函数 $s\le f$ 只在有限多个点上为正，则 $\int_Xs\,d\#$ 不超过该上确界。若它在无限多个点上为正，其中某个正值出现无穷多次，上确界便为无穷。对所有这样的 $s$ 取积分的上确界，即得反向不等式。

## 非负可求和族的非零项

设 $f\ge0$，对计数测度有 $\int f\,d\#<\infty$。每个 $\{f\ge1/n\}$ 都只能含有限多个点，否则积分至少是无穷多个 $1/n$ 之和。所有这些集合之并就是 $\{f>0\}$，故即使底集不可数，正项也至多有可数多个。[^4]

## 有限性、σ-有限性与完备性

计数测度有限当且仅当 $X$ 有限。计数测度是[σ-有限的（σ-finite）](Sigma-finite-measure.md)当且仅当 $X$ 能被可数多个有限的可测集覆盖。若 $\mathcal A=2^X$，这等价于 $X$ 至多可数。[^1][^4]

**注**：例 1.1.14 中从“$X$ 至多可数”推得 $\sigma$-有限，需要对可测集族加以限定。[^3] 例如，取 $X=\mathbb N$ 与[平凡 σ-代数（Trivial sigma-algebra）](Sigma-algebra.md) $\{\varnothing,\mathbb N\}$，没有非空有限可测集，计数测度并不 $\sigma$-有限。

计数测度唯一的零集是空集，因此任何可测空间上的计数测度都完备，且“几乎处处”与“处处”相同。它可以既完备又不 $\sigma$-有限，如不可数离散空间上的计数测度。

## 相关词条

[Dirac 测度（Dirac measure）](Dirac-measure.md) · [σ-有限测度（Sigma-finite measure）](Sigma-finite-measure.md) · [Lp 空间（Lp space）](Lp-space.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 18、55 页，Example 3.2、Exercise 6.5（幂集上的计数测度与正整数上的求和）。

[^2]: 个人笔记，*Notes on Real Analysis*，第 7 页，Example 1.18，归一化计数测度。

[^3]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.1.2，第 6 页，Example 1.1.14（Counting measure），归一化因子与 σ-有限性的附加条件见正文两处注。

[^4]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§0.5，第 11 页，Proposition 0.20 及此前的非负项求和定义；§1.3，第 25 页，counting measure。
