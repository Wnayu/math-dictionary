---
title: "Riemann 与 Lebesgue 积分（Riemann and Lebesgue integrals）"
aliases:
  - "Riemann 与 Lebesgue 积分"
  - "Riemann and Lebesgue integrals"
  - "Lebesgue 判别准则"
  - "Darboux上下和"
  - "Darboux sums"
  - "点振幅"
  - "Oscillation"
  - "反常积分"
  - "Improper integral"
  - "条件收敛"
  - "Conditional convergence"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



闭区间上的有界实函数 Riemann 可积，当且仅当它几乎处处连续。此时它也 Lebesgue 可积，并且两种积分相等。[^3] 反常 Riemann 积分还涉及区间端点处的极限，条件收敛时未必有有限的 Lebesgue 积分。

## 分割、Darboux 和与振幅

对有界实函数 $f:[a,b]\to\mathbb R$（$a<b$），分割（partition of an interval）是有限严格递增点列 $P=(a=x_0<x_1<\cdots<x_n=b)$。令
$$
m_j=\inf_{x\in[x_{j-1},x_j]}f(x),\qquad
M_j=\sup_{x\in[x_{j-1},x_j]}f(x).
$$
Darboux 下和与上和（lower and upper Darboux sums）分别定义为[^3][^4]
$$
L(f,P)=\sum_{j=1}^n m_j(x_j-x_{j-1}),\qquad
U(f,P)=\sum_{j=1}^n M_j(x_j-x_{j-1}).
$$
如果 $\sup_P L(f,P)=\inf_P U(f,P)$，称 $f$ Riemann 可积（Riemann integrable），共同值就是其 Riemann 积分。等价地，对每个 $\varepsilon>0$，存在分割 $P$ 使 $U(f,P)-L(f,P)<\varepsilon$。细分（refinement）指在原分割中增加点而保留原有点；下和不减，上和不增。对应的下、上阶梯函数在各小区间内部取 $m_j,M_j$，在分割点取 $f$ 的值；分割点不影响积分。见[阶梯函数（step function）](Simple-function.md)。

点 $x$ 处的振幅（oscillation of $f$ at $x$）定义为[^4]
$$
\omega_f(x)=\inf_{\delta>0}
\left(\sup_{y\in[a,b]\cap(x-\delta,x+\delta)}f(y)
-\inf_{y\in[a,b]\cap(x-\delta,x+\delta)}f(y)\right).
$$
$\omega_f(x)=0$ 当且仅当 $f$ 在 $x$ 连续。在端点处，邻域与 $[a,b]$ 取交。事实上，邻域内振幅小于 $\varepsilon$ 时，其中每个 $y$ 满足 $|f(y)-f(x)|<\varepsilon$。反过来，若邻域内 $|f(y)-f(x)|<\varepsilon/3$，则该邻域内的振幅至多为 $2\varepsilon/3$。

## Riemann 可积的 Lebesgue 判别准则

Lebesgue 判别准则（Lebesgue criterion）如下。设 $f:[a,b]\to\mathbb R$ 有界。则 $f$ Riemann 可积当且仅当不连续点集 $D$ 满足 $m(D)=0$，这里 $m$ 为[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)。此时 $f$ 为 Lebesgue 可测函数，两种积分相等。[^1][^3][^4]

> [!proof]- 用振幅证明可积性与几乎处处连续的等价性
> 记 $D_\eta=\{x:\omega_f(x)\ge\eta\}$，其中 $\eta>0$。若 $x\notin D_\eta$，它有一个相对开邻域，其中函数值的上确界与下确界之差小于 $\eta$，该邻域中的每个点都不在 $D_\eta$ 中。因此 $D_\eta$ 闭，且 $D=\bigcup_{n\ge1}D_{1/n}$。
>
> 若 $f$ Riemann 可积，则对任意分割 $P$，除去有限个分割点，$D_\eta$ 包含在 $M_j-m_j\ge\eta$ 的那些小区间之并内。因此 $\eta m(D_\eta)\le U(f,P)-L(f,P)$。右端可任意小，故每个 $D_\eta$ 都是零集，于是 $m(D)=0$。
>
> 反之，设 $m(D)=0$ 且 $|f|\le M$。给定 $\varepsilon>0$，取 $\eta>0$ 使 $\eta(b-a)<\varepsilon/2$，再取开集 $O\supseteq D_\eta$ 使 $m(O)<\varepsilon/[4(M+1)]$。对每个 $x\in[a,b]\setminus O$ 选相对开邻域，使其上的振幅小于 $\eta$。这些邻域连同 $O$ 覆盖 $[a,b]$。
>
> 取足够细的等分，使每个闭小区间都包含在上面某个开集中。若做不到，就可以取长度趋零且不包含于任何一个覆盖成员的小区间，由紧性选出一列左端点收敛到 $x$。所选右端点也趋于 $x$，于是整个小区间最终都位于含 $x$ 的某个开集中，矛盾。
>
> 对包含于 $O$ 的小区间，振幅至多为 $2M$，这些区间的长度之和至多为 $m(O)$。其他小区间上的振幅小于 $\eta$。故 $U(f,P)-L(f,P)\le 2Mm(O)+\eta(b-a)<\varepsilon$。

> [!proof]- Riemann 可积时的可测性与积分相等
> 下面沿用个人练习 Problem 19 的上下阶梯函数方法。[^2] 设 $f$ 为实值，$|f|\le M$。由 Riemann 可积性，取逐次细分的分割 $P_n$，使 $U(f,P_n)-L(f,P_n)<2^{-n}$。令 $s_n,t_n$ 为对应上下阶梯函数，在分割点都取 $f$ 的值；每个分割只有有限个端点，因此这些函数仍可测，且
> $$
> -M\le s_n\le s_{n+1}\le f\le t_{n+1}\le t_n\le M.
> $$
> 于是 $s=\lim_ns_n$、$t=\lim_nt_n$ 可测，且由[控制收敛定理（dominated convergence theorem）](Dominated-convergence-theorem.md)，
> $$
> \int_a^b(t-s)\,dm=\lim_n\int_a^b(t_n-s_n)\,dm
> =\lim_n[U(f,P_n)-L(f,P_n)]=0.
> $$
> 因 $t-s\ge0$，由[函数几乎处处为零的判定（criteria for a function to be zero a.e.）](Integral-zero-criterion.md)得 $s=t$ 几乎处处；而 $s\le f\le t$，故 $f=s$ 几乎处处。Lebesgue 测度的[完备性（completeness）](Complete-measure.md)保证 $f$ 可测，再由有界性得到 $\int|f|\,dm\le M(b-a)<\infty$。
>
> 最后，$\int f\,dm$ 和 Riemann 积分都夹在 $L(f,P_n)$ 与 $U(f,P_n)$ 之间，二者之差的绝对值至多为 $2^{-n}$，因此相等。复值函数分别对实部和虚部使用该论证；不能直接对复数取用于序比较的上下确界。

## 例：不连续点恰为有理数的函数

在 $[0,1]$ 上令 $f(p/q)=1/q$，其中分数已经约分且 $q>0$，在无理点令 $f=0$。给定 $\varepsilon>0$，函数值大于或等于 $\varepsilon$ 的点只有有限个，因此在每个无理点连续。它在有理点都不连续，仍由判别准则 Riemann 可积，积分为零。[^1]

## Riemann 可积与 Lebesgue 可积的关系

用 $1_E$ 表示[指示函数（indicator function）](Measurable-function.md)，则 $1_{\mathbb Q\cap[a,b]}$ 的 Lebesgue 积分为零，但处处不连续，所以不 Riemann 可积。单调有界函数的不连续点至多可数，故 Riemann 可积，两种积分一致。

## 反常积分与绝对可积性

若 $f$ 在每个有限区间 $[a,R]$ 上 Riemann 可积，则反常积分（improper integral）
$$
\int_a^\infty f(x)\,dx:=\lim_{R\to\infty}\int_a^R f(x)\,dx
$$
收敛，是指右侧存在有限实数极限；有限端点处的奇性则以相应单侧极限定义。若 $\int_a^\infty |f(x)|\,dx<\infty$，称为绝对收敛；若原积分收敛而绝对值积分发散，称为条件收敛（conditional convergence）。两端均无界时须分别考察两侧反常积分，不用对称截断极限替代。[^5]

在 $[1,\infty)$ 上，$\sin x/x$ 的反常 Riemann 积分条件收敛，故它在该半轴上不 Lebesgue 可积。[^3] 若 $f$ 绝对可积，则由[控制收敛定理（Dominated convergence theorem）](Dominated-convergence-theorem.md)可知截断积分的极限等于整个半轴上的 Lebesgue 积分。

> [!proof]- 正弦函数例子的计算
> 分部积分得
> $$
> \int_1^R\frac{\sin x}{x}\,dx=\cos 1-\frac{\cos R}{R}-\int_1^R\frac{\cos x}{x^2}\,dx.
> $$
> 因为 $x^{-2}$ 在 $[1,\infty)$ 上可积，右端存在有限极限。另一方面，对每个整数 $k\ge1$，
> $$
> \int_{k\pi}^{(k+1)\pi}\frac{|\sin x|}{x}\,dx\ge\frac{2}{(k+1)\pi}.
> $$
> 对 $k$ 求和即得绝对值积分发散。

## 相关词条

[Lebesgue积分（Lebesgue integral）](Lebesgue-integral.md) · [零集（Null set）](Null-set.md) · [Lusin定理（Lusin’s theorem）](Lusin-theorem.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§9.1，第 77–79 页，Theorem 9.1、Examples 9.2–9.3。

[^2]: 个人练习笔记，*Exercises in Tao’s Notes on Probability Theory*，第 29–31 页，Problem 19。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§2.3，第 56–57 页，Darboux 上下和与 Theorem 2.28(a)–(b)；第 59 页，Exercise 23；第 77 页，Exercise 59。

[^4]: University of Toronto，[MAT237Y1，Darboux’s construction of Riemann’s integral，第 20 页](https://www.math.toronto.edu/campesat/ens/1920/darboux.pdf#page=20)，oscillation、Lebesgue criterion。

[^5]: John K. Hunter，[The Riemann Integral，Definition 1.74](https://www.math.ucdavis.edu/~hunter/m125b/ch1.pdf#page=44)，absolutely convergent、conditionally convergent。
