---
title: "层蛋糕公式（Layer-cake formula）"
aliases:
  - "层蛋糕公式"
  - "Layer-cake formula"
  - "尾积分公式"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



层蛋糕公式（layer cake formula）把非负函数的积分写成各个超水平集的测度对水平参数的积分。[^4] 在概率空间上，取一次幂便得到非负随机变量期望的尾积分公式（tail integral formula）。[^6]

## 公式

设 $(X,\mathcal A,\mu)$ 为测度空间，$f:X\to[0,\infty]$ 可测。则[^3]
$$
\int_X f\,d\mu=\int_0^\infty\mu\{x:f(x)>t\}\,dt.
$$
更一般地，对每个 $0<p<\infty$，
$$
\int_Xf^p\,d\mu
=p\int_0^\infty t^{p-1}\mu\{f>t\}\,dt.
$$
这里 $\{f>t\}=\{x\in X:f(x)>t\}$ 称为[超水平集（super-level set）](Measurable-function.md)[^7]，$dt$ 表示正半轴上的[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)。两边都允许为无穷大。对实值或复值函数，以 $|f|$ 替代 $f$。Folland 将 $\lambda_f(t)=\mu(\{|f|>t\})$ 称为函数 $f$ 的分布函数（distribution function）。[^3] 它与概率论中的累积分布函数 $F_Z(t)=P(Z\le t)$ 采用不同的不等号。

当 $\mu$ 是 $\sigma$-有限测度时，可以直接使用[Tonelli 定理（Tonelli theorem）](Tonelli-theorem.md)。[^1][^4]

> [!proof]- σ-有限时利用 Tonelli 定理的证明
> 点态上有
> $$
> f(x)=\int_0^\infty1_{\{t<f(x)\}}\,dt.
> $$
> 这里 $1_{\{t<f(x)\}}$ 是上述条件的[指示函数（indicator function）](Measurable-function.md)。集合 $\{(x,t)\in X\times(0,\infty):t<f(x)\}$ 对乘积 σ-代数可测，例如可写为所有正有理数 $q$ 对应的 $\{f>q\}\times(0,q)$ 的可数并。对该非负指示函数用 Tonelli，交换两个积分即可。对 $p>0$，利用 $f(x)^p=\int_0^{f(x)}pt^{p-1}\,dt$，再对非负被积函数使用 Tonelli，逐步得到[^2]
> $$
> \begin{aligned}
> \int_X f(x)^p\,d\mu(x)
> &=\int_X\int_0^\infty pt^{p-1}1_{\{t<f(x)\}}\,dt\,d\mu(x)\\
> &=\int_0^\infty pt^{p-1}\left(\int_X1_{\{f(x)>t\}}\,d\mu(x)\right)dt\\
> &=p\int_0^\infty t^{p-1}\mu\{f>t\}\,dt.
> \end{aligned}
> $$
> 参数积分在 $(0,\infty)$ 上进行，故 $0<p<1$ 时原点处的幂函数奇性不影响写法；非负性允许两边为无穷，并不要求事先证明 $f^p$ 可积。

> [!proof]- 一般测度空间上的证明
> 先设 $s=\sum_{j=1}^m a_j\mathbf1_{E_j}$ 为非负简单函数，$E_j$ 两两不交。于是 $\mu\{s>t\}=\sum_{j=1}^m\mu(E_j)\mathbf1_{(0,a_j)}(t)$ 对 $t>0$ 成立。对 $pt^{p-1}dt$ 积分得 $\sum_j a_j^p\mu(E_j)=\int s^p\,d\mu$。这里约定 $0\cdot\infty=0$。
>
> 取非负简单函数列 $s_n\uparrow f$。对每个 $t>0$，有 $\{s_n>t\}\uparrow\{f>t\}$，故对应的测度也递增收敛。对等式两边分别应用[单调收敛定理（Monotone convergence theorem）](Monotone-convergence-theorem.md)即可。这是 Folland 命题 6.24 的简单函数逼近方法。[^3]

**注**：Bass 习题 11.5 用 $\{f\ge t\}$。[^1] 对固定的 $t$，这个集合与 $\{f>t\}$ 的测度未必相同。例如 $f=1$、$t=1$ 时一个为全集，一个为空集。对任何 $0<c<1$，
$$
\mu\{f>t\}\le\mu\{f\ge t\}\le\mu\{f>ct\}.
$$
乘以 $pt^{p-1}$ 再积分，左右两边分别为 $\int f^p\,d\mu$ 和 $c^{-p}\int f^p\,d\mu$。令 $c\uparrow1$ 即知中间一项给出相同结果。

## 例：幂函数的超水平集

在 $[0,1]$ 上取 $f(x)=x^a$，其中 $a>0$。当 $0<t<1$ 时，$\{f>t\}=(t^{1/a},1]$，长度为 $1-t^{1/a}$。因此 $\int_0^1x^a\,dx=\int_0^1(1-t^{1/a})\,dt=1/(a+1)$。例如 $a=2$ 时结果为 $1/3$。

## 例：原点附近的负幂函数

取 $(0,1)$ 上的 Lebesgue 测度 $m$，令 $f(x)=x^{-\alpha}$、$\alpha>0$。对 $0<t<1$，$m\{f>t\}=1$；对 $t\ge1$，该测度为 $t^{-1/\alpha}$。于是
$$
\int_0^1x^{-\alpha}dx=1+\int_1^\infty t^{-1/\alpha}dt,
$$
恰在 $\alpha<1$ 时有限。

## 尾积分公式与非负随机变量的矩

对非负随机变量 $Z$，Durrett 引理 2.2.13 给出[^5]
$$
\mathbb E[Z^p]=p\int_0^\infty t^{p-1}P(Z>t)\,dt,\qquad p>0.
$$
取 $p=1$ 得 $\mathbb E Z=\int_0^\infty P(Z>t)\,dt$。取 $Z=|X|$ 则得到[绝对矩（absolute moment）](Expectation.md)公式。[Markov 不等式（Markov inequality）](Markov-inequality.md)给出每个固定 $t>0$ 处的尾概率上界 $P(Z>t)\le t^{-p}\mathbb E[Z^p]$。

练习 26 还给出了指数函数的形式。若 $X$ 为实随机变量，$s>0$，则[^2]
$$
\mathbb E[e^{sX}]=\int_{-\infty}^{\infty}s e^{st}(1-F_X(t))\,dt.
$$
事实上，$e^{sX}=\int_{\mathbb R}s e^{st}\mathbf1_{\{t<X\}}\,dt$，对非负被积函数使用 Tonelli 定理即得。两端可以同时为无穷大。

## 相关词条

[Lebesgue积分（Lebesgue integral）](Lebesgue-integral.md) · [乘积测度（Product measure）](Product-measure.md) · [概率测度（Probability measure）](Probability-measure.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 93–94 页，Theorem 11.3(a)；第 97–98 页，Exercise 11.5。

[^2]: 个人练习笔记，*Exercises in Tao’s Notes on Probability Theory*，第 38–39 页，Problem 26，指数函数和幂函数。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§6.4，第 197–198 页，distribution function、Propositions 6.22、6.24。

[^4]: Technische Universität Darmstadt，[ISem Lecture Notes，Lemma 9.6](https://www.mathematik.tu-darmstadt.de/media/analysis/lehrmaterial_anapde/hallerd/ISem_complete_lecture_notes.pdf#page=115)，Layer cake formula，σ-有限空间的证明。

[^5]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，第 63 页，Lemma 2.2.13。

[^6]: Columbia University，[IEOR 3106，The Tail Integral Formula for the Mean](https://www.columbia.edu/~ww2040/3106F13/lect1024.pdf#page=2)。

[^7]: [Preliminaries in real analysis](https://gomezrj.github.io/src/notes/HarmonicAnalysis.pdf#page=3)，第 3 页，Lemma 1.2（Layer-cake formula）及其前关于 super-level sets 的说明。
