---
title: "Hölder 不等式（Hölder inequality）"
aliases: ["Holder inequality", "Hölder inequality", "赫尔德不等式"]
tags: [measure-theory]
type: theorem
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



Hölder 不等式（Hölder's inequality）给出乘积 $fg$ 的 $L^r$ 范数或拟范数的上界。若 $1/p+1/q=1$，则 $f\in L^p$、$g\in L^q$ 蕴含 $fg$ 可积。[^2][^1]

## 定理

在任意测度空间上，若 $1\le p\le\infty$，$p'$ 为[共轭指数（Conjugate exponent）](Conjugate-exponent.md)，则
$$
\int|fg|\,d\mu\le\|f\|_p\|g\|_{p'},\qquad f\in L^p,\ g\in L^{p'}.
$$
所有空间与范数均相对于同一测度 $\mu$，采用[Lp 空间（Lp space）](Lp-space.md)的约定。更一般地，若 $0<p,q\le\infty$，$f\in L^p$、$g\in L^q$，且 $1/r=1/p+1/q$（$1/\infty=0$），则 $fg\in L^r$ 并且
$$
\|fg\|_r\le\|f\|_p\|g\|_q.
$$

**注**：无需假设全空间有限或 $\sigma$-有限。

> [!proof]- 证明
> 先设 $1<p<\infty$，两范数均非零，令 $F=|f|/\|f\|_p$、$G=|g|/\|g\|_{p'}$，则 $\int F^p=\int G^{p'}=1$。对正数 $a,b$，由指数函数的[凸性（convexity）](Convex-function.md)及 $1/p+1/p'=1$，
> $$
> ab=\exp\Bigl(\frac1p\log a^p+\frac1{p'}\log b^{p'}\Bigr)
> \le\frac{a^p}{p}+\frac{b^{p'}}{p'}.
> $$
> $a=0$ 或 $b=0$ 时不等式也直接成立。正数情形由指数函数的严格凸性，零值情形由直接计算可知，等号成立当且仅当 $a^p=b^{p'}$。逐点取 $a=F,b=G$ 并积分，得到
> $$
> \int FG\,d\mu\le\frac1p\int F^p\,d\mu+\frac1{p'}\int G^{p'}\,d\mu=1.
> $$
> 乘回两范数便得共轭指数形式。范数为零时相应函数几乎处处为零；端点 $p=1$ 时用 $|g|\le\|g\|_\infty$ 几乎处处成立，$p=\infty$ 时交换两函数。
>
> 对于一般乘积式，若 $p,q<\infty$，由 $1/r=1/p+1/q$ 得 $p/r>1,q/r>1$ 且 $r/p+r/q=1$。对 $|f|^r,|g|^r$ 应用已证结果：
> $$
> \int|fg|^r\,d\mu
> \le\left(\int|f|^p\,d\mu\right)^{r/p}
> \left(\int|g|^q\,d\mu\right)^{r/q}.
> $$
> 取 $1/r$ 次幂即得 $\|fg\|_r\le\|f\|_p\|g\|_q$；含无穷端点时直接使用本质上界。

## 等号成立的条件

若有一个函数几乎处处为零，则等号成立。设 $1<p<\infty$ 且两范数都大于零。在 $r=1$ 的不等式中，等号成立当且仅当存在常数 $c>0$ 使
$$
|f|^p=c|g|^{p'}\quad\mu\text{-a.e.}
$$
这是因为证明中的非负差 $F^p/p+G^{p'}/p'-FG$ 积分为零，当且仅当它几乎处处为零。$p=1$ 时，条件改为在 $\{f\ne0\}$ 上 $|g|=\|g\|_\infty$ 几乎处处成立，只须对 $|f|(\|g\|_\infty-|g|)$ 作同样的论证。$p=\infty$ 时交换 $f,g$。[^3]

**注**：Exercise 1.3.10 中的幂对一般复值函数要用模的幂来表述。两点计数测度下，取 $p=p'=2$、$f=(1,i)$、$g=(1,1)$，则 $\|fg\|_1=2=\|f\|_2\|g\|_2$，但 $f^2=(1,-1)$ 与 $g^2=(1,1)$ 不成比例。[^2][^1]

## 例：幂函数

在 $(0,1)$ 上取 $p=3$、$q=3/2$、$f(x)=x$、$g(x)=x^2$。此时 $|f|^3=|g|^{3/2}=x^3$，所以 $\|f\|_3\|g\|_{3/2}=4^{-1/3}4^{-2/3}=1/4$，恰好等于 $\int_0^1 x^3\,dx$。

## 在可测集上的积分

设 $1\le p\le\infty$ 且 $f\in L^p$。将上式用于 $f1_E$ 和集合 $E$ 的[指示函数（indicator function）](Measurable-function.md) $1_E$，其中 $0<\mu(E)<\infty$，得到
$$
\int_E|f|\,d\mu\le\mu(E)^{1-1/p}\|f1_E\|_p.
$$
例如在概率空间上，若 $1<p<\infty$ 且 $\sup_n\|f_n\|_p\le M<\infty$，则
$$
\sup_n\int_{\{|f_n|>K\}} |f_n|\,dP\le K^{1-p}M^p\longrightarrow0
\quad(K\to\infty).
$$
这由 $|f_n|\le K^{1-p}|f_n|^p$ 在 $\{|f_n|>K\}$ 上成立得到，因而这族随机变量[一致可积（Uniform integrability）](Uniform-integrability.md)。

在 $1<p<\infty$ 的情形，把 [Jensen 不等式（Jensen inequality）](Jensen-inequality.md) 用于概率测度 $\mu(\cdot\cap E)/\mu(E)$ 和凸函数 $t\mapsto t^p$（$t\ge0$），也得到上述对 $\int_E|f|\,d\mu$ 的估计。

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，Proposition 2.20、Exercise 2.25，第 40–41 页及第 46 页第 (4) 项。

[^2]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.3.1，Proposition 1.3.11，式 (1.21)–(1.22)，Remark 1.3.14，Exercise 1.3.10，第 39–40 页。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§6.1，Lemma 6.1、Hölder’s Inequality 6.2 与 Theorem 6.8(a)，第 182–184 页。
