---
title: "共轭指数（Conjugate exponent）"
aliases: ["conjugate exponent", "dual exponent", "对偶指数", "共轭指数"]
tags: [measure-theory]
type: concept
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



Folland 称满足 $1/p+1/q=1$ 的一对指数为共轭指数（conjugate exponents）。Terence Tao 将与 $p$ 共轭的 $q$ 记作 $p'$，称为对偶指数（dual exponent）。[^3][^2]

## 定义

对 $1\le p\le\infty$，$p'$ 由
$$
\frac1p+\frac1{p'}=1,\qquad \frac1\infty=0
$$
确定。因此 $p'=p/(p-1)$（$1<p<\infty$），$1'=\infty$，$\infty'=1$，$2'=2$。例如 $3'=3/2$。

在同一测度空间 $(X,\mathcal A,\mu)$ 上，$L^p$ 与 $\|\cdot\|_p$ 沿用 [Lp 空间（Lp space）](Lp-space.md)的记号，以下积分均关于 $\mu$。由[Hölder 不等式（Hölder inequality）](Holder-inequality.md)，若 $f\in L^p$，$g\in L^{p'}$，则 $fg\in L^1$ 且 $\int |fg|\le\|f\|_p\|g\|_{p'}$。$p=1$ 时，可积函数与[本质有界函数（Essentially bounded function）](Essential-supremum.md)的乘积可积。$p=2$ 的配对产生 [Cauchy–Schwarz 不等式（Cauchy–Schwarz inequality）](Cauchy-Schwarz-inequality.md)。

**注**：当 $0<p<1$ 时，方程给出的 $p/(p-1)$ 为负数，不是通常 $L^p$ 理论的共轭指数。更一般的 Hölder 不等式使用 $1/r=1/p+1/q$，其中仅在 $r=1$ 时 $p,q$ 才互为共轭指数。端点 $p=\infty$ 可以用于 Hölder 不等式，却不能据此断言 $(L^\infty)^*=L^1$；上标 $*$ 表示全部[有界线性泛函（Bounded linear functionals）](Bounded-linear-functional.md)组成的连续对偶空间。参见 [Lp 对偶定理（Duality of Lp）](Lp-duality.md)。[^1]

## 例：指示函数

在实线上取 Lebesgue 测度和 $E=(0,t)$，$t>0$。若 $1\le p,q\le\infty$，则
$$
\int \mathbf1_E\mathbf1_E\,dx=t,\qquad
\|\mathbf1_E\|_p\|\mathbf1_E\|_q=t^{1/p+1/q}.
$$
若希望对所有 $t>0$ 都有 $t\le t^{1/p+1/q}$，由 $t>1$ 得 $1/p+1/q\ge1$，由 $0<t<1$ 得相反的不等式。故这两个指数必须共轭。

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，Proposition 2.20、第 42 页对偶指数的定义及 Remark 2.32，第 40、42、44 页，另见第 46 页第 (3) 项。

[^2]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.3.2，第 41 页，式 (1.26) 前对 dual exponent 的定义。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§6.1，第 183 页 6.5 Minkowski’s Inequality 前及第 184 页 Theorem 6.8 后，conjugate exponent 的定义与端点约定。
