---
title: "Vitali 收敛定理（Vitali convergence theorem）"
aliases:
  - "Vitali 收敛定理"
  - "Vitali convergence theorem"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



在有限测度空间上，若 $f_n$ [依测度收敛（convergence in measure）](Convergence-in-measure.md)于 $f$，Vitali 收敛定理（Vitali convergence theorem）给出 $f_n$ 在 $L^1$ 中收敛到 $f$ 的充要条件，即函数族 $\{f_n:n\ge1\}$ [一致可积（Uniform integrability）](Uniform-integrability.md)。[^1][^3] 在一般测度空间上，Folland 的版本还要求控制有限测度集之外的积分。[^4]

## 有限测度空间上的 Vitali 收敛定理

设 $(X,\mathcal A,\mu)$ 是有限测度空间，$f_n\in L^1(\mu)$，$f$ 为实值或复值可测函数。下文的积分均对 $\mu$ 计算，$\|\cdot\|_p$ 为 [Lebesgue 空间（Lp space）](Lp-space.md) 中的范数。则
$$
f\in L^1(\mu),\quad \|f_n-f\|_1\to0
\quad\Longleftrightarrow\quad
\begin{cases}
f_n\to f\text{ 依测度},\\
\{f_n:n\ge1\}\text{ 一致可积}.
\end{cases}
$$
这里一致可积指 $\lim_{M\to\infty}\sup_n\int_{\{|f_n|>M\}}|f_n|\,d\mu=0$。Bass 习题 7.22 在几乎处处收敛的前提下给出充分性，习题 7.23 讨论反向。依测度收敛的版本见 Durrett 定理 4.6.3。[^1][^3]

> [!proof]- 用截断函数证明
> 先证充分性。由一致可积及 $\mu(X)<\infty$ 得 $C:=\sup_n\|f_n\|_1<\infty$。先根据[子列判据（subsequence criterion）](Subsequence-principle.md)取一个几乎处处收敛到 $f$ 的子列，再用[Fatou 引理（Fatou’s lemma）](Fatou-lemma.md)，得 $\int |f|\le C$。
> 先处理实值函数。给定 $M>0$，定义连续的双侧截断
> $$
> T_M(t)=\begin{cases}-M,&t<-M,\\t,&|t|\le M,\\M,&t>M.\end{cases}
> $$
> 它满足 $|T_M(s)-T_M(t)|\le|s-t|$，且
> $$
> |t-T_M(t)|=(|t|-M)_+\le|t|1_{\{|t|>M\}}.
> $$
> 因此 $T_M(f_n)\to T_M(f)$ 依测度。记 $d_{n,M}=|T_M(f_n)-T_M(f)|\le2M$。对每个 $a>0$，
> $$
> \int d_{n,M}\,d\mu
> \le a\mu(X)+2M\mu\{d_{n,M}>a\}.
> $$
> 固定 $M,a$ 令 $n\to\infty$，再令 $a\downarrow0$，得 $\int d_{n,M}\to0$。
> 取笔记式 (2.32) 中的三项估计，[^2]
> $$
> \begin{aligned}
> \int|f_n-f|\,d\mu
> &\le\int|f_n-T_M(f_n)|\,d\mu+\int d_{n,M}\,d\mu
> +\int|T_M(f)-f|\,d\mu\\
> &\le\sup_j\int_{\{|f_j|>M\}}|f_j|\,d\mu
> +\int d_{n,M}\,d\mu
> +\int_{\{|f|>M\}}|f|\,d\mu.
> \end{aligned}
> $$
> 第一项随 $M\to\infty$ 一致趋零，第三项因 $f\in L^1$ 趋零；先取 $M$ 使两项之和小于 $\varepsilon/2$，再取 $n$ 使中间项小于 $\varepsilon/2$，即得 $L^1$ 收敛。复值情形分别对实部、虚部应用实值结论：各部分继承依测度收敛，且其尾部积分不超过对应的 $\int_{\{|f_n|>M\}}|f_n|$；最后用 $|f_n-f|\le|\operatorname{Re}(f_n-f)|+|\operatorname{Im}(f_n-f)|$。
>
> 再证必要性。$L^1$ 收敛蕴含依测度收敛和范数有界。给定 $\varepsilon>0$，取 $N$ 使 $n>N$ 时 $\|f_n-f\|_1<\varepsilon/2$。由积分的绝对连续性，对 $f,f_1,\ldots,f_N$ 取同一个 $\delta>0$，使 $\mu(E)<\delta$ 时它们在 $E$ 上的绝对值积分都小于 $\varepsilon/2$。当 $n>N$ 时，$\int_E|f_n|\le\|f_n-f\|_1+\int_E|f|<\varepsilon$。故这些积分一致绝对连续，结合范数有界，即得一致可积。

## 概率空间上的三个等价条件

设 $X_n$ 为可积随机变量，$X_n\to X$ 依概率。Durrett 定理 4.6.3 和笔记定理 2.59 给出如下等价条件。[^2][^3]

1. $\{X_n:n\ge1\}$ 一致可积。
2. $X\in L^1$ 且 $E|X_n-X|\to0$。
3. $E|X_n|\to E|X|<\infty$。

> [!proof]- 第三个条件与第二个条件的等价性
> 由  $\big|E|X_n|-E|X|\big|\le E|X_n-X|$ 得必要性。若条件 3 成立，任一子列都有进一步的子列几乎必然收敛到 $X$。由[几乎处处收敛与 L¹ 收敛（almost everywhere and L¹ convergence）](Convergence-in-L1.md)中的范数条件，后一个子列在 $L^1$ 中收敛到 $X$。若整列不满足条件 2，则能取出一个子列，其 $L^1$ 误差有严格正的下界，矛盾。

当 $0<\mu(X)<\infty$ 时，取 $P(A)=\mu(A)/\mu(X)$。定义中的各集合测度、各尾积分与 $L^1$ 误差均乘以常数 $1/\mu(X)$，所以这些收敛条件不变。若 $\mu(X)=0$，结论自动成立。

## Lᵖ 有界性与 L¹ 收敛

在有限测度空间上，若 $f_n\to f$ 依测度且某个 $1<p<\infty$ 满足 $\sup_n\|f_n\|_p<\infty$，则由 $\int_{\{|f_n|>M\}}|f_n|\le M^{1-p}\|f_n\|_p^p$ 知该族一致可积，故 $f_n\to f$ 于 $L^1$。若只取 $p=1$，在 $(0,1)$ 上 $n\mathbf1_{(0,1/n)}$ 依测度趋于零，范数却恒为 $1$。以下实区间均取 Lebesgue 测度。

## 无限测度空间上的反例

在 $\mathbb R$ 上，$f_n=\mathbf1_{(n,n+1)}$ 逐点趋于零，且当 $M\ge1$ 时尾积分均为零，但 $\|f_n\|_1=1$。这里 $m\{f_n>1/2\}=1$，所以这列函数不依测度趋于零。

再令 $f_n=n^{-1}\mathbf1_{(0,n)}$。它一致趋于零，所以也依测度趋于零。各项绝对值不超过 $1$，尾积分条件成立，但 $\|f_n\|_1=1$。对任意有限测度集 $E$，
$$
\int_{E^c}|f_n|\,dm=1-\frac{m(E\cap(0,n))}{n}\longrightarrow 1.
$$

## 一般测度空间上的 Vitali 收敛定理

设 $1\le p<\infty$，$f_n\in L^p(\mu)$。Folland 第 6.1 节习题 15 断言，$(f_n)$ 在 $L^p$ 中是 Cauchy 列，当且仅当以下三项同时成立。[^4]

1. $(f_n)$ 依测度为 Cauchy 列，即对任意 $a>0$，$\mu\{|f_n-f_m|>a\}\to0$（$m,n\to\infty$）。
2. 对每个 $\varepsilon>0$，存在 $\delta>0$，使得 $\mu(A)<\delta$ 时对所有 $n$ 都有 $\int_A|f_n|^p\,d\mu<\varepsilon$。
3. 对每个 $\varepsilon>0$，存在 $\mu(E)<\infty$ 的可测集 $E$，使得对所有 $n$ 都有 $\int_{E^c}|f_n|^p\,d\mu<\varepsilon$。

条件 2 用的是 Folland 对 $\{|f_n|^p\}$ 一致可积的定义。上面第二个反例在 $p=1$ 时恰好违反条件 3。

> [!proof]- 证明
> 设 $C_p=2^{p-1}$。先证必要性。第一项由 $\mu\{|f_n-f_m|>a\}\le a^{-p}\|f_n-f_m\|_p^p$ 得出。给定 $\eta>0$，取 $N$ 使 $n\ge N$ 时 $\|f_n-f_N\|_p^p<\eta$，则对任意 $A$ 有
> $$
> \int_A|f_n|^p\le C_p\left(\eta+\int_A|f_N|^p\right).
> $$
> 对 $j=1,\ldots,N$，可取同一 $\delta$ 使 $\mu(A)<\delta$ 时 $\int_A|f_j|^p<\eta$。又由 $E_j(t)=\{|f_j|>t\}$ 的测度至多为 $t^{-p}\|f_j\|_p^p$，且 $\int_{E_j(t)^c}|f_j|^p\to0$（$t\downarrow0$），可选 $t>0$ 使这有限个积分都小于 $\eta$。取 $E=\bigcup_{j=1}^N E_j(t)$ 即可。令 $\eta<\varepsilon/(2C_p)$，得到条件 2、3。
>
> 反之，按条件 2、3 对 $\eta>0$ 取 $\delta$ 和 $E$。选 $a>0$ 使 $a^p\mu(E)<\eta$。按条件 1，$m,n$ 充分大时，$A=E\cap\{|f_n-f_m|>a\}$ 的测度小于 $\delta$。将积分分为 $E\setminus A$、$A$ 和 $E^c$ 三部分，用 $|s-t|^p\le C_p(|s|^p+|t|^p)$，得到 $\|f_n-f_m\|_p^p\le\eta+4C_p\eta$。令 $\eta\downarrow0$ 即得结论。

## 相关词条

[依测度收敛（Convergence in measure）](Convergence-in-measure.md) · [L1 收敛（Convergence in L1）](Convergence-in-L1.md) · [子列判据（Subsequence criterion）](Subsequence-principle.md) · [Lp 完备性（Completeness of Lp）](Lp-completeness.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§7.5，第 66–67 页，Exercises 7.21–7.24 及第 83–84 页，Proposition 10.2。

[^2]: 个人笔记，*Lecture Notes on Stochastic Processes*，§2.5，第 41 页，Theorem 2.59、式 (2.32)。

[^3]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§4.6，第 245–246 页，Theorem 4.6.3 及证明。

[^4]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§6.1，第 187 页，Exercise 15（The Vitali Convergence Theorem），所用一致可积定义见 §3.2，第 92 页，Exercise 11。
