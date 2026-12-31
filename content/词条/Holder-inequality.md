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



Hölder 不等式控制两个函数乘积的积分，是[乘积可积性（integrability of a product）](Integrable-function.md)、[Lp 空间（Lp space）](Lp-space.md)包含关系及对偶理论的基本估计。[^2][^1]

## 定理

在任意测度空间上，若 $1\le p\le\infty$，$p'$ 为[共轭指数（Conjugate exponent）](Conjugate-exponent.md)，则
$$
\int|fg|\,d\mu\le\|f\|_p\|g\|_{p'},\qquad f\in L^p,\ g\in L^{p'}.
$$
所有空间与范数均相对于同一测度 $\mu$，采用[Lp 空间（Lp space）](Lp-space.md)的约定。更一般地，若 $0<p,q\le\infty$，$1/r=1/p+1/q$，则
$$
\|fg\|_r\le\|f\|_p\|g\|_q.
$$

**注**：无需假设全空间有限或 $\sigma$-有限。

> [!proof]- 归一化与凸性
> 先设 $1<p<\infty$，两范数均非零，令 $F=|f|/\|f\|_p$、$G=|g|/\|g\|_{p'}$，则 $\int F^p=\int G^{p'}=1$。对正数 $a,b$，由指数函数的[凸性（convexity）](Convex-function.md)及 $1/p+1/p'=1$，
> $$
> ab=\exp\Bigl(\frac1p\log a^p+\frac1{p'}\log b^{p'}\Bigr)
> \le\frac{a^p}{p}+\frac{b^{p'}}{p'}.
> $$
> $a=0$ 或 $b=0$ 时不等式也直接成立。这就是此处使用的 Young 数值不等式。逐点取 $a=F,b=G$ 并积分，得到
> $$
> \int FG\,d\mu\le\frac1p\int F^p\,d\mu+\frac1{p'}\int G^{p'}\,d\mu=1.
> $$
> 乘回两范数便得共轭指数形式。范数为零时相应函数几乎处处为零；端点 $p=1$ 或 $\infty$ 直接使用本质上界。
>
> 对于一般乘积式，若 $p,q<\infty$，由 $1/r=1/p+1/q$ 得 $p/r>1,q/r>1$ 且 $r/p+r/q=1$。对 $|f|^r,|g|^r$ 应用已证结果：
> $$
> \int|fg|^r\,d\mu
> \le\left(\int|f|^p\,d\mu\right)^{r/p}
> \left(\int|g|^q\,d\mu\right)^{r/q}.
> $$
> 取 $1/r$ 次幂即得 $\|fg\|_r\le\|f\|_p\|g\|_q$；含无穷端点时直接使用本质上界。

当 $1<p<\infty$，且 $f,g$ 的范数均非零，第一式等号成立当且仅当 $|f|^p=c|g|^{p'}$ 几乎处处，某个 $c>0$。

**注**：这里是绝对值的幂；不能对一般复函数写成 $f^p=cg^{p'}$。

## 一对达到等号的函数

在 $(0,1)$ 上取 $p=3$、$q=3/2$、$f(x)=x$、$g(x)=x^2$。此时 $|f|^3=|g|^{3/2}=x^3$，所以 $\|f\|_3\|g\|_{3/2}=4^{-1/3}4^{-2/3}=1/4$，恰好等于 $\int_0^1 x^3\,dx$。

## 小集合上的积分估计

取 $g=1_E$ 为集合 $E$ 的[指示函数（indicator function）](Measurable-function.md)，$0<\mu(E)<\infty$，得到
$$
\int_E|f|\,d\mu\le\mu(E)^{1-1/p}\|f1_E\|_p.
$$
因此控制高阶积分可以控制小集合上的积分；这也是[一致可积（Uniform integrability）](Uniform-integrability.md)判据的来源之一。

这一估计也可从[凸性（convexity）](Convex-function.md)角度理解，参见 [Jensen 不等式（Jensen inequality）](Jensen-inequality.md)。

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，Proposition 2.20；式 (2.6)–(2.7)；Exercise 2.25；第46页。

[^2]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订草稿。§1.3，Proposition 1.3.11，第 39–40 页。
