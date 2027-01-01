---
title: "Lp 中的稠密逼近（Density in Lp）"
aliases: ["Lp density", "简单函数稠密性", "Lp 稠密性"]
tags: [measure-theory]
type: theorem
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



在 $0<p<\infty$ 时，每个 $L^p$ 函数都能在 $L^p$ 中用非零点集测度有限的简单函数逼近。在 $L^\infty$ 中，若要求同样的限制，这一结论可能失效。[^2][^1]

称子集 $D$ 在 [Lebesgue 空间（Lp space）](Lp-space.md) 中稠密（dense），是指对每个 $f\in L^p$ 和 $\varepsilon>0$，存在 $g\in D$ 使 $\|f-g\|_p<\varepsilon$。等价地，能从 $D$ 中选一列 $g_n$ 使 $\|f-g_n\|_p\to0$。这是[稠密子集（dense subset）](Topological-space.md)在 $L^p$ 度量中的具体含义，$0<p<1$ 时使用[拟范数（Quasi-norm）](Normed-space.md)所对应的[度量（Metric）](Lp-space.md)。

## 定理

设 $(X,\mathcal A,\mu)$ 是任意测度空间。对 $0<p<\infty$，满足 $\mu(\{s\ne0\})<\infty$ 的[简单函数（Simple function）](Simple-function.md) $s$ 在 $L^p$ 中稠密。对 $p=\infty$，全体简单函数在 $L^\infty$ 中稠密。[^2]

> [!proof]- 证明
> 记 $1_E$ 为集合 $E$ 的[指示函数（indicator function）](Measurable-function.md)，$\|\cdot\|_p$ 采用[Lp 空间（Lp space）](Lp-space.md)的记号。设 $0<p<\infty$ 且 $f\in L^p$，令 $E_n=\{1/n\le|f|\le n\}$。由 $\mu(E_n)\le n^p\|f\|_p^p<\infty$，且 $f1_{E_n}\to f$ 几乎处处、$|f-f1_{E_n}|^p\le|f|^p$，由[控制收敛定理（Dominated convergence theorem）](Dominated-convergence-theorem.md)得 $\int_{X\setminus E_n}|f|^p\,d\mu\to0$。在 $E_n$ 上把实部、虚部按网格离散，得简单函数 $s$ 满足 $|s-f1_{E_n}|\le\delta1_{E_n}$，从而 $\|s-f1_{E_n}\|_p\le\delta\mu(E_n)^{1/p}$。两处误差分别发生在 $E_n$ 和 $X\setminus E_n$，故 $\int|s-f|^p\,d\mu\le\delta^p\mu(E_n)+\int_{X\setminus E_n}|f|^p\,d\mu$。先选 $n$ 再选 $\delta$，即可使右边小于 $\varepsilon^p$。
>
> 对 $f\in L^\infty$，可修改一个可测零集上的取值使 $|f|\le\|f\|_\infty$ 处处成立。把这个有界值域分成有限个直径小于 $\varepsilon$ 的可测集，并在每个非空部分选一个值代替其中所有值，即得 $\|f-s\|_\infty<\varepsilon$。

**注**：若 $\mu(X)=\infty$ 而 $\mu(\{s\ne0\})<\infty$，则 $\{s=0\}$ 的测度无穷，所以 $\|1-s\|_\infty\ge1$。

## 例：实直线上的指数函数

在 $\mathbb R$ 上截断 $f(x)=e^{-|x|}$ 得 $f_R=f\mathbf1_{[-R,R]}$。对 $0<p<\infty$，$\|f-f_R\|_p^p=2e^{-pR}/p$。固定 $R$ 后，把函数值向下舍入到 $2^{-m}$ 的倍数，所得简单函数与 $f_R$ 的误差的 $p$ 次积分至多为 $2R\,2^{-mp}$。先定 $R$ 再定 $m$，即得所需的简单函数列。

## 紧支撑连续函数

对 $\mathbb R^d$ 上的 Lebesgue 测度，紧支撑连续函数（continuous functions of compact support）构成的空间 $C_c(\mathbb R^d)$ 在 $L^p$ 中稠密，$0<p<\infty$。在 $d=1$、$p=1$ 的实值情形，这就是 Bass 的 Theorem 8.4。[^3] 复值情形分别逼近实部和虚部即可。事实上，连无穷次连续可微且具有紧支撑的函数所成的 $C_c^\infty(\mathbb R^d)$ 也在 $L^p$ 中稠密。[^2]

> [!proof]- 证明（连续函数情形）
> 由简单函数的稠密性，只需逼近有限测度集 $E$ 的指示函数。由[测度的正则性（Regularity of measures）](Regularity-of-measures.md)，给定 $\eta>0$，可取紧集 $K\subset E$ 及开集 $U\supset E$ 使 $m(U\setminus K)<\eta$。若 $K=\varnothing$，取零函数即可。否则取足够小的 $\delta>0$，使 $K$ 的闭 $\delta$ 邻域包含于 $U$。函数 $h(x)=\max(0,1-\operatorname{dist}(x,K)/\delta)$ 连续、有紧支撑，在 $K$ 上为 $1$，在 $U$ 外为 $0$，故 $\int |h-\mathbf1_E|^p\,dx<\eta$。对简单函数的有限个求和项分别逼近即可。关于用大测度集上的连续性作逼近，另见 [Lusin 定理（Lusin’s theorem）](Lusin-theorem.md)。

## 可分性

若测度 $\sigma$-有限且可测结构[可数生成（countably generated）](Generated-sigma-algebra.md)，$L^p$（$1\le p<\infty$）[可分（separable）](Metric-space.md)，即存在一个可数集合 $D\subset L^p$ 满足上述稠密性条件。 这是 Exercise 1.3.9 的第一问。[^2]

> [!proof]- 证明
> 由 $\sigma$-有限性取 $X_m\uparrow X$ 且 $\mu(X_m)<\infty$。将所有 $X_m$ 加入原来的可数生成族，记生成的集合代数为 $\mathcal A_0$。它可数，因为只用有限次集合运算。
>
> 固定 $m$。所有可用 $A\cap X_m$（$A\in\mathcal A_0$）在对称差测度下任意逼近的 $X_m$ 中的可测集，构成一个包含限制代数的单调类。事实上，若 $E_k\uparrow E$ 或 $E_k\downarrow E$，由 $\mu(X_m)<\infty$ 得 $\mu(E_k\triangle E)\to0$，先用 $E_k$ 逼近 $E$ 再用代数中的集合逼近 $E_k$ 即可。由[单调类定理（Monotone class theorem）](Monotone-class-theorem.md)，在 $X_m$ 上每个可测集都能这样逼近。
>
> 对有限测度集 $E$，先用 $E\cap X_m$ 逼近，再用 $\|\mathbf1_E-\mathbf1_B\|_p^p=\mu(E\triangle B)$。因此集合代数中有限测度集的指示函数的有限线性组合，系数的实部和虚部取有理数，构成所需的可数稠密集。

$L^\infty$ 的结论不同。对 $\mathbb N$ 上的计数测度，$\ell^\infty$ 中所有子集的指示函数构成一个不可数族，任意两不同元素之间的距离都为 $1$。以它们为中心、半径为 $1/3$ 的开球两两不交，故不可能有可数稠密集。

**注**：完备化后的 $\sigma$-代数即使不可数生成，也可利用几乎处处等价关系得到相同的可分性。因此这个条件只用于上述充分性结论。[^1]

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，Exercises 2.2、2.18–2.19 和 Proposition 2.15，第 35、40 页。

[^2]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.3.1，Proposition 1.3.8 和 Exercises 1.3.8–1.3.9，第 38–39 页。Proposition 1.10.4，第 151 页，及 Exercise 1.13.1(iv)，第 242 页。

[^3]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§8.2，第 73 页，Theorem 8.4（实轴上对可积实值函数的紧支撑连续逼近）。
