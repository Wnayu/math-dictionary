---
title: "Portmanteau 定理（Portmanteau theorem）"
aliases: ["Portmanteau theorem", "Portmanteau 定理"]
tags: [measure-theory, probability]
type: theorem
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



Portmanteau 定理（Portmanteau theorem）给出[测度的弱收敛（Weak convergence of measures）](Weak-convergence-of-measures.md)的几种等价表述，分别用有界连续函数、闭集、开集或边界具有零测度的集合来描述收敛。[^1][^2][^3]

## 紧区间上的有限测度

设 $\mu_n,\mu$ 是 $[0,1]$ 上有限非负 Borel 测度，且 $\mu_n([0,1])\to\mu([0,1])$。以下条件等价：

1. 对每个 $f\in C([0,1])$，$\int f\,d\mu_n\to\int f\,d\mu$。
2. 对每个相对闭集 $F$，$\limsup_n\mu_n(F)\le\mu(F)$。
3. 对每个相对开集 $G$，$\liminf_n\mu_n(G)\ge\mu(G)$。
4. 对每个 Borel 集 $A$ 满足 $\mu(\partial A)=0$，有 $\mu_n(A)\to\mu(A)$。

$C([0,1])$ 表示区间上的连续实函数空间。边界 $\partial A=\overline A\setminus A^\circ$、闭包 $\overline A$ 和内部 $A^\circ$ 均按 $[0,1]$ 上的[相对拓扑（subspace topology）](Topological-space.md)计算。相对开集为 $[0,1]\cap U$，其中 $U$ 在 $\mathbb R$ 中开。相对闭集是相对开集在 $[0,1]$ 中的补集。满足 $\mu(\partial A)=0$ 的 Borel 集 $A$ 称为 $\mu$-连续集（$\mu$-continuity set）。[^3]

上述第二、三项中的不等号方向相反。由 $\mu_n(G)=\mu_n([0,1])-\mu_n([0,1]\setminus G)$ 可知，已知总质量收敛时，开集与闭集的两项等价。

## 例：开集与闭集上的严格不等式

取 $\mu_n=\delta_{1/n}$，$\mu=\delta_0$。对闭集 $F=\{0\}$，左侧上极限为 $0$，右侧为 $1$。对开集 $G=(0,2)$，左侧下极限为 $1$，右侧为 $0$。两处严格不等式都源于边界点 $0$ 承载了全部极限质量。

## 度量空间上的概率测度

设 $S$ 是[度量空间（Metric space）](Metric-space.md)，$\mu_n,\mu$ 为其 Borel 概率测度。以下四项等价：

1. $\mu_n\Rightarrow\mu$，即所有 $f\in C_b(S)$ 的积分收敛。
2. 对每个闭集 $F$，$\limsup_n\mu_n(F)\le\mu(F)$。
3. 对每个开集 $G$，$\liminf_n\mu_n(G)\ge\mu(G)$。
4. 对每个 $\mu$-连续 Borel 集 $A$，$\mu_n(A)\to\mu(A)$。

其中 $C_b(S)$ 是有界连续实函数集合，连续集仍指 $\mu(\partial A)=0$。Durrett 的 Theorems 3.2.11、3.10.1 分别处理实直线和度量空间上的概率测度。下文证明对两者都适用。对于紧区间上的连续函数，$\|f\|_\infty=\max_{x\in[0,1]}|f(x)|$ 可作为下文使用的有界常数。

> [!proof]- 两个版本的共同证明
> 以 $M_n=\mu_n(S)$、$M=\mu(S)$ 表示总质量。概率版本均等于 $1$；紧区间版本另有假设 $M_n\to M$。以下测试函数始终有界。
>
> 由 1 推出 2，空集情形直接成立；非空闭集取 $f_k(x)=(1-k\operatorname{dist}(x,F))_+$，其中 $\operatorname{dist}(x,F)=\inf_{y\in F}d(x,y)$，$a_+=\max(a,0)$，$1_F$ 是 $F$ 的[指示函数（Indicator function）](Measurable-function.md)。由于到非空集合的距离函数满足 $|\operatorname{dist}(x,F)-\operatorname{dist}(y,F)|\le d(x,y)$，这些函数连续、有界，满足 $1_F\le f_k\downarrow1_F$。先对 $n$ 取极限上界，再对 $k$ 取极限，得到 $\limsup_n\mu_n(F)\le\mu(F)$。
>
> 由 2 推出 3，对闭集 $S\setminus G$ 用补集恒等式 $\mu_n(G)=M_n-\mu_n(S\setminus G)$。由 2 和 3 推出 4，用 $A^\circ\subseteq A\subseteq\overline A$，并用 $\mu(\partial A)=0$ 夹逼。
>
> 由 3 推出 1，先设 $0\le f\le L$ 连续。由连续性， $\{f>u\}$ 为开集；由层蛋糕公式及 Fatou 引理，
> $$
> \liminf_n\int f\,d\mu_n
> =\liminf_n\int_0^L\mu_n(f>u)\,du
> \ge\int_0^L\mu(f>u)\,du=\int f\,d\mu.
> $$
> 对 $L-f$ 使用同一结论，并用 $M_n\to M$，得到积分的上界，故积分收敛。
>
> 为证明 4 推出 1，注意有限测度下至多可数个 $u$ 满足 $\mu\{f=u\}>0$，而连续性给出 $\partial\{f>u\}\subseteq\{f=u\}$。因此对几乎每个 $u$，$\mu_n(f>u)\to\mu(f>u)$。在有限区间 $[0,L]$ 上，$\mu_n(f>u)\le\sup_nM_n<\infty$，控制收敛及层蛋糕公式给出 1。
>
> 一般有界实值连续 $f$ 加上常数后化为非负情形；复值连续函数分别对实部和虚部使用同一论证。在 $[0,1]$ 上每个连续函数自动有界，故原有限测度版本也全部得到。

## 连续集与总质量的条件

对 [Dirac 测度（Dirac measures）](Dirac-measure.md)，$\delta_{1/n}\Rightarrow\delta_0$ 表示[弱收敛（Weak convergence of measures）](Weak-convergence-of-measures.md)。此时，集合 $\{0\}$ 的边界具有极限质量 $1$，故不在第4条保证收敛的范围内。

若不假定总质量收敛，单独的第二项或第三项可能成立，而第一项失败。例如，取 $\mu=\delta_0$。若 $\mu_n=0$，则第二项成立，若 $\mu_n=2\delta_0$，则第三项成立。两种情形中取 $f=1$ 都能看出第一项失败。

[测度的正则性（Regularity of measures）](Regularity-of-measures.md) · [层蛋糕公式（Layer-cake formula）](Layer-cake-formula.md) · [Fatou 引理（Fatou’s lemma）](Fatou-lemma.md)

[概率论](../概率论导航.md) · [分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 68 页，Exercise 7.29。

[^2]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，第 120 页，Theorem 3.2.11，第 196–197 页，Theorem 3.10.1，特别是 (i)、(iii)–(v)。

[^3]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，Theorem 3.25（Portmanteau theorem），第 53 页。原书用随机元素 $\xi$ 的分布定义 $\xi$-continuity set，此处以 $\mu$ 表示该分布。
