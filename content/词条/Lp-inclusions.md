---
title: "Lp 包含关系与插值（Lp inclusions and interpolation）"
aliases: ["Lp inclusion", "Lp interpolation", "Lp 包含关系", "Lp 插值"]
tags: [measure-theory]
type: theorem
draft: false
publish: true
status: needs-review
primaryReference: 4
verified: false
---



若 $0<p<q\le\infty$，在有限测度空间上 $L^q\subseteq L^p$。在 $\mathbb N$ 的计数测度下则有 $\ell^p\subseteq\ell^q$。两种包含关系及相应的估计见 Exercises 1.3.11–1.3.12。[^4][^5][^1]

## 有限测度上的包含

若 $0<\mu(X)<\infty$ 且 $0<p<q\le\infty$，则
$$
L^q\subseteq L^p,\qquad\|f\|_p\le\mu(X)^{1/p-1/q}\|f\|_q.
$$
所有 $L^p$ 与 $\|\cdot\|_p$ 均按同一测度 $\mu$ 解释，并约定 $1/\infty=0$。当 $q<\infty$ 时，取[共轭指数（Conjugate exponent）](Conjugate-exponent.md) $r=q/p>1$、$r'=q/(q-p)$，对 $|f|^p\cdot1$ 使用 [Hölder 不等式（Hölder inequality）](Holder-inequality.md)，得到[^2]
$$
\int|f|^p\,d\mu
\le\left(\int|f|^{pr}\,d\mu\right)^{1/r}
\left(\int1^{r'}\,d\mu\right)^{1/r'}
=\|f\|_q^p\mu(X)^{1-p/q}.
$$
取 $1/p$ 次幂便得到所述常数。$q=\infty$ 时，由 $|f|\le\|f\|_\infty$ 几乎处处，直接积分其 $p$ 次幂。若 $\mu(X)=0$，所有[等价类（Equivalence classes）](Equivalence-relation.md)都为零。概率空间上常数为 $1$。

若 $f$ 在某个可测集 $E$ 外几乎处处为零且 $0<\mu(E)<\infty$，可直接把测度限制到 $E$ 上，把 $\mu(X)$ 换成 $\mu(E)$。此时等号成立当且仅当 $|f|$ 在 $E$ 上几乎处处等于一个常数。有限 $q$ 时由 Hölder 不等式的等号条件可知，$q=\infty$ 时则考察非负差 $\|f\|_\infty^p-|f|^p$ 在 $E$ 上的积分。

## 例：常数函数

在长度为 $L>0$ 的区间上取 Lebesgue 测度和 $f=1$。则 $\|f\|_p=L^{1/p}$，$\|f\|_q=L^{1/q}$，所以 $\|f\|_p/\|f\|_q=L^{1/p-1/q}$。因此对 $1\le p<q\le\infty$，从 $L^q$ 到 $L^p$ 的包含映射的算子范数恰为 $L^{1/p-1/q}$。

## 计数测度上的包含

记 $\ell^p$ 为 $\mathbb N$ 上计数测度对应的序列空间，记号见[Lp 空间（Lp space）](Lp-space.md)。对 $0<p<q\le\infty$，$\ell^p\subseteq\ell^q$，且 $\|a\|_q\le\|a\|_p$。因为每项 $|a_n|\le\|a\|_p$，在 $q<\infty$ 时有 $\sum|a_n|^q\le\|a\|_p^{q-p}\sum|a_n|^p$；$q=\infty$ 时直接取上确界即可。

更一般地，若存在 $m>0$ 使每个正测度的可测集测度至少为 $m$，则对 $f\in L^p$ 有[^4]
$$
\|f\|_q\le m^{1/q-1/p}\|f\|_p,\qquad 0<p<q\le\infty.
$$

> [!proof]- 证明
> 若 $0<t<\|f\|_\infty$，则 $\mu(\{|f|>t\})\ge m$，所以 $mt^p\le\|f\|_p^p$，从而 $\|f\|_\infty\le m^{-1/p}\|f\|_p$。对于有限 $q$，用 $\int|f|^q\,d\mu\le\|f\|_\infty^{q-p}\|f\|_p^p$ 即得。

## 例：实直线上的幂函数

一般无限测度空间没有统一包含关系。以下实线例子采用[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)，$1_E$ 为[指示函数（indicator function）](Measurable-function.md)。以下幂函数均在所给区间外定义为 $0$。对 $0<p<q<\infty$，$x^{-1/q}1_{(0,1)}$ 属于 $L^p(\mathbb R)$ 而不属于 $L^q$；$x^{-1/p}1_{(1,\infty)}$ 属于 $L^q$ 而不属于 $L^p$。 当 $q=\infty$ 时，$x^{-1/(2p)}1_{(0,1)}\in L^p\setminus L^\infty$，常数函数 $1$ 属于 $L^\infty\setminus L^p$。[^5]

## 插值不等式

Exercise 1.3.13 把下面的结论称为插值（interpolation）的一个例子。对于非零的 $f$，这就是 $\log\|f\|_p$ 关于 $1/p$ 的凸性（log-convexity of $L^p$ norms）。[^4][^3]

若 $f\in L^{p_0}\cap L^{p_1}$，$0<p_0<p_1\le\infty$，$0\le\theta\le1$，且
$$
\frac1p=\frac{1-\theta}{p_0}+\frac\theta{p_1},
$$
则 $\|f\|_p\le\|f\|_{p_0}^{1-\theta}\|f\|_{p_1}^{\theta}$。端点 $\theta=0,1$ 分别将右边理解为对应的一个范数。若 $f=0$ 几乎处处，结论直接成立。对有限 $p_1$ 及 $0<\theta<1$，令
$$
r_0=\frac{p_0}{p(1-\theta)},\qquad r_1=\frac{p_1}{p\theta}.
$$
它们均大于 $1$，且 $1/r_0+1/r_1=1$。将 $|f|^p$ 分为两幂的乘积并使用 Hölder，得到[^3]
$$
\begin{aligned}
\int|f|^p\,d\mu
&=\int|f|^{p(1-\theta)}|f|^{p\theta}\,d\mu\\
&\le\left(\int|f|^{p_0}\,d\mu\right)^{p(1-\theta)/p_0}
\left(\int|f|^{p_1}\,d\mu\right)^{p\theta/p_1}.
\end{aligned}
$$
取 $1/p$ 次幂即得结论。若 $p_1=\infty$ 且 $0<\theta<1$，则 $p(1-\theta)=p_0$，用 $|f|^{p\theta}\le\|f\|_\infty^{p\theta}$ 即得。

**注**：原题取 $0<\theta<1$，这对应 $p_0<p<p_1$。要包含原题写的闭区间，须允许 $\theta=0,1$。[^1]

## 指数趋于零的极限

若 $f\in L^{p_0}$，$0<p_0\le\infty$，且 $E=\{f\ne0\}$ 的测度有限，则有下列极限（Exercise 1.3.14）。[^4]
$$
\lim_{p\downarrow0}\|f\|_p^p=\mu(E).
$$

> [!proof]- 证明
> 当 $0<p<p_0<\infty$ 时，$|f|^p\le\mathbf1_E+|f|^{p_0}$。若 $p_0=\infty$，对 $0<p<1$ 可改用可积上界 $(1+\|f\|_\infty)\mathbf1_E$。再用 $|f|^p\to\mathbf1_E$ 几乎处处和[控制收敛定理（Dominated convergence theorem）](Dominated-convergence-theorem.md)即得。

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，Exercises 2.26–2.28，第 42 页及第 46 页第 (5) 项。

[^2]: 个人练习笔记，*Exercises in Tao’s Notes on Probability Theory*，Problem 28，第 40–41 页，概率空间上的包含关系。

[^3]: 个人笔记，*Notes on Harmonic Analysis*，Theorem 1.14，第 9 页（log-convexity，权重次序与这里相反）。

[^4]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.3.1，Exercises 1.3.11–1.3.14，第 41 页。

[^5]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§6.1，第 185–186 页的幂函数例子和 Propositions 6.10–6.12。
