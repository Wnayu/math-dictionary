---
title: "Lebesgue 空间（Lp space）"
aliases: ["Lp space", "Lebesgue space", "L^p 空间", "Lp 空间", "勒贝格空间"]
tags: [measure-theory]
type: concept
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



设 $0<p<\infty$。若 $f$ 可测且 $\int_X|f|^p\,d\mu<\infty$，就称 $f$ 的 $p$ 次幂可积（$p$-th power integrable）。把[几乎处处（Almost everywhere）](Almost-everywhere.md)相等的函数视为同一个元素，所得的空间就是 Lebesgue 空间（Lebesgue space）$L^p$。[^2][^1]

## 定义

在[测度（Measure）](Measure.md) $(X,\mathcal A,\mu)$ 上，定义
$$
L^p(\mu)=\{f:X\to\mathbb C\text{ 可测}:\int |f|^p\,d\mu<\infty\}/\!\sim,
\qquad f\sim g\iff f=g\quad\mu\text{-a.e.},
$$
这里 $/\!\sim$ 表示按“$\mu$-几乎处处相等”取[等价类（equivalence class）](Equivalence-relation.md)：一个元素 $[f]$ 包含所有与 $f$ 几乎处处相等的可测函数，通常仍简写为 $f$。可写作 $L^p(X,\mathcal A,\mu)$。也可用 $L^p(\mu;\mathbb C)$、$L^p(\mu;\mathbb R)$ 区分复值、实值情形。固定底层测度时可简记 $L^p$。

定义 $\|f\|_p=(\int|f|^p\,d\mu)^{1/p}$，也写 $\|f\|_{L^p(\mu)}$。$L^\infty(\mu)$ 由本质有界函数的等价类组成，范数为
$$
\|f\|_\infty=\inf\{M\ge0:|f|\le M\quad\mu\text{-几乎处处}\},
$$
见[本质上确界（Essential supremum）](Essential-supremum.md)。当 $\mu(X)>0$ 时，它等于 $\operatorname*{ess\,sup}|f|$；若 $\mu(X)=0$，上面的非负上界定义给出范数为 $0$。同一等价类的两个代表可以有不同的逐点上确界。

当 $1\le p\le\infty$ 时，$L^p$ 是[Banach 空间（Banach space）](Normed-space.md)，即范数所诱导度量完备的向量空间；[Minkowski 不等式（Minkowski inequality）](Minkowski-inequality.md)给出三角不等式，[完备性（completeness of Lp）](Lp-completeness.md)保证[Cauchy 列（Cauchy sequence）](Metric-space.md)有极限。当 $0<p<1$ 时 $\|\cdot\|_p$ 是[拟范数（quasi-norm）](Normed-space.md)，但
$$
d(f,g)=\int |f-g|^p\,d\mu
$$
仍是[完备度量（complete metric）](Metric-space.md)。在全部 $0<p\le\infty$ 情形，写 $f_n\to f$ 于 $L^p$ 都表示 $\|f_n-f\|_p\to0$；$0<p<1$ 时这等价于上述 $d(f_n,f)\to0$。

**注**：取计数测度下的两个点，令 $f=(1,0)$、$g=(0,1)$。当 $0<p<1$ 时，$\|f+g\|_p=2^{1/p}>2=\|f\|_p+\|g\|_p$。上面的 $d$ 满足三角不等式，因为 $(a+b)^p\le a^p+b^p$ 对所有 $a,b\ge0$ 成立。

## 例：一列指示函数的倍数

在 $(0,1)$ 上取 Lebesgue 测度，令 $f_n=n\mathbf 1_{(0,1/n)}$。则
$$
\|f_n\|_p=n^{1-1/p}\quad(0<p<\infty),\qquad \|f_n\|_\infty=n.
$$
当 $0<p<1$ 时，$f_n\to0$ 于 $L^p$。当 $p=1$ 时，$\|f_n\|_1=1$。当 $1<p\le\infty$ 时，$\|f_n\|_p\to\infty$。

## 指示函数与幂函数

记 $1_E$ 为 $E$ 的[指示函数（indicator function）](Measurable-function.md)。若 $0<p<\infty$，$a\in\mathbb C$ 且 $0<\mu(E)<\infty$，则 $\|a1_E\|_p=|a|\mu(E)^{1/p}$，而 $\|a1_E\|_\infty=|a|$。对 $(0,1)$ 上的 Lebesgue 测度，$x^{-\alpha}\in L^p$ 当且仅当 $\alpha p<1$（$\alpha>0$）。

## 非零点集的 σ-有限性

设 $f\in L^p$，$0<p<\infty$。取一个可测代表，则 $\{x:f(x)\ne0\}$ 是 [σ-有限集（σ-finite set）](Sigma-finite-measure.md)，即它是可数个有限测度的可测集的并。这是 Exercise 1.3.4 的结论。[^2]

> [!proof]- 证明
> 令 $E_n=\{x:|f(x)|>1/n\}$，则 $\mu(E_n)\le n^p\int |f|^p\,d\mu<\infty$，且 $\{f\ne0\}=\bigcup_{n\ge1}E_n$。更换代表只会在零集上改变这个集合。

## 序列空间

对 $\mathbb N$ 上的[计数测度（Counting measure）](Counting-measure.md)，相应的 $L^p$ 空间记为 $\ell^p$：它由序列 $a=(a_n)_{n\ge1}$ 组成，且
$$
\|a\|_{\ell^p}=\left(\sum_{n=1}^\infty|a_n|^p\right)^{1/p}<\infty\quad(0<p<\infty),\qquad
\|a\|_{\ell^\infty}=\sup_{n\ge1}|a_n|<\infty\quad(p=\infty).
$$
在计数测度下没有非空零集，因此序列的几乎处处相等就是逐项相等。

## 局部可积函数空间

在 $\mathbb R^d$ 或区间 $[a,b]$ 上，如未指明测度，以下采用[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)或它的限制。称可测函数 $f$ 在 $\mathbb R^d$ 上局部可积（locally integrable），若对每个有界可测集 $E$ 都有 $\int_E|f|\,dx<\infty$。相应的等价类空间记为 $L^1_{\mathrm{loc}}(\mathbb R^d)$。[^3]

把这一定义用于开集 $U\subseteq\mathbb R^d$ 时，要求对每个包含于 $U$ 的[紧集（compact set）](Topological-space.md) $K$ 都有 $\int_K|f|\,dx<\infty$。当 $U=\mathbb R^d$ 时两种表述等价，因为每个有界集都包含在某个闭球中。一般开集上不要求一直到边界都可积。例如 $1/x$ 在 $(0,1)$ 上局部可积，但 $\int_0^1 dx/x=\infty$。

## 等价类与点值

在 $\mathbb R^d$ 的 Lebesgue 测度下，零函数与 $1_{\{0\}}$ 属于同一等价类。因而点值 $f(0)$ 不是 $L^p$ 元素本身确定的量。

## 完备化、内积与对偶

[Hölder 不等式（Hölder inequality）](Holder-inequality.md)给出乘积的积分估计，[稠密性（density in Lp）](Lp-density.md)允许用简单函数逼近，[对偶定理（Lp duality theorem）](Lp-duality.md)说明在相应假设下怎样用积分表示连续线性泛函。

更换为底层测度的[完备化（completion）](Complete-measure.md)不会改变这些空间的自然[等距同构（isometric isomorphism）](Normed-space.md)类型：把原可测函数的等价类送到同一函数在完备化空间中的等价类，得到保持 $\|\cdot\|_p$ 的线性双射；$p<1$ 时这里保持的是拟范数，也保持对应的度量。满射性来自完备化下每个可测函数都有原来可测且与它几乎处处相等的代表。[^2]

在 $L^2(\mu;\mathbb C)$ 上，[内积（inner product）](Inner-product-space.md)记为 $\langle f,g\rangle=\int_X f\overline g\,d\mu$，对第一个变量线性，对第二个变量[共轭线性（conjugate-linear）](Bounded-linear-functional.md)；$\overline g$ 的含义见[可测函数（Measurable function）](Measurable-function.md)。它满足 $\|f\|_2^2=\langle f,f\rangle$，且乘积可积性由[Cauchy–Schwarz 不等式（Cauchy–Schwarz inequality）](Cauchy-Schwarz-inequality.md)保证。由于该内积诱导的范数正是完备的 $L^2$ 范数，$L^2$ 是[Hilbert 空间（Hilbert space）](Inner-product-space.md)。

不同指数间的包含方向及范数比较见 [Lp 包含关系与插值（Lp inclusions and interpolation）](Lp-inclusions.md)。

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，式 (2.2)、Exercises 2.2、2.5(i)、2.7、Example 2.8 及 Proposition 2.14，第 35–39 页。

[^2]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.3.1，第 31–39 页，Lebesgue space、式 (1.17)、Exercises 1.3.1、1.3.2(i)、1.3.4、Example 1.3.4、Propositions 1.3.7–1.3.8。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.4，第 95–96 页（locally integrable），§6.1，第 181–184 页（$L^p$ spaces）。
