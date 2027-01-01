---
title: "Lebesgue 积分（Lebesgue integral）"
aliases:
  - "Lebesgue 积分"
  - "Lebesgue integral"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



Lebesgue 积分（Lebesgue integral）先对非负简单函数定义，再对所有不超过给定非负可测函数的非负简单函数的积分取上确界。实值函数通过正部与负部处理，复值函数通过实部与虚部处理。[^3][^1]

## 定义

固定测度空间 $(X,\mathcal A,\mu)$。对非负[简单函数（Simple function）](Simple-function.md) $s=\sum_j a_j1_{E_j}$，其中求和项有限、$a_j\ge0$，$E_j\in\mathcal A$ 两两不交，$1_{E_j}$ 是[指示函数（indicator function）](Measurable-function.md)，定义
$$
\int s\,d\mu=\sum_j a_j\mu(E_j),\qquad 0\cdot\infty=0.
$$
对非负可测函数 $f$，定义
$$
\int f\,d\mu=\sup\left\{\int s\,d\mu:0\le s\le f,\ s\text{ 为简单函数}\right\}.
$$
该积分总在 $[0,\infty]$ 中有定义。[^1][^6]

对实值或扩展实值可测函数，使用[可测函数（Measurable function）](Measurable-function.md)中定义的正部 $f^+$、负部 $f^-$。按 Bass 定义 6.1 的式 (6.3)，若两项积分至少有一项有限，定义[^1]
$$
\int f\,d\mu=\int f^+\,d\mu-\int f^-\,d\mu.
$$
若 $\int|f|\,d\mu<\infty$，称 $f$ 可积。复值可积函数的积分定义为实部积分加上 $i$ 倍虚部积分。对 $E\in\mathcal A$，记 $\int_E f\,d\mu=\int_X f1_E\,d\mu$；未写积分区域时默认为全空间 $X$。$d\mu(x)$ 或 $\mu(dx)$ 都表示按测度 $\mu$ 对变量 $x$ 积分；在实线或欧氏空间按 $dx$ 积分的约定见[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)。

**注**：Tao 定义 1.1.19(iii) 要求正、负两部分的积分都有限，称为绝对可积（absolutely integrable）。[^3] 上面的扩展定义还允许实函数的积分为 $+\infty$ 或 $-\infty$。例如 $x\mapsto1/x$ 在 $(0,1)$ 上的积分为 $+\infty$。

## 例：平方函数的积分

在 $[0,1]$ 上取 $f(x)=x^2$。当 $0<t<1$ 时，$\{x:f(x)>t\}=(\sqrt t,1]$，长度为 $1-\sqrt t$。由[层蛋糕公式（Layer-cake formula）](Layer-cake-formula.md)得 $\int_0^1x^2\,dx=\int_0^1(1-\sqrt t)\,dt=1/3$。

## 基本性质

在非负函数上积分保持次序和非负线性组合；在可积实值或复值函数上保持线性，并满足
$$
\left|\int f\,d\mu\right|\le\int|f|\,d\mu.
$$
若两个可测函数几乎处处相等，且其中一个的积分有定义，则另一个的积分也有定义且二者相等。[^2][^3]

> [!proof]- 复值积分的三角不等式
> 记 $z=\int f\,d\mu$。若 $z=0$，结论成立。否则取 $\lambda=\overline z/|z|$，则
> $$
> \left|\int f\,d\mu\right|=\operatorname{Re}(\lambda z)
> =\int\operatorname{Re}(\lambda f)\,d\mu\le\int|f|\,d\mu.
> $$
> 这里使用了 $\operatorname{Re}(\lambda f)\le|\lambda f|=|f|$。[^1]

**注**：若修改后的函数未确认可测，须先使用[完备性（completeness）](Complete-measure.md)或补充可测性论证。[^2]

## 有理数集的指示函数、点质量与计数测度

在 $[0,1]$ 上，$1_{\mathbb Q}$ 的 Lebesgue 积分为零，因为有理数集是零集；它不 Riemann 可积。在[Dirac 测度（Dirac measure）](Dirac-measure.md) $\delta_a$ 下，$\int f\,d\delta_a=f(a)$；在自然数的计数测度下，非负积分就是 $\sum_{n\ge1}f(n)$。

## Cauchy 主值

若正部和负部的积分都为 $+\infty$，Lebesgue 积分没有定义。此时对称截断仍可能有有限极限。

例如，对在每个 $[-1,-\varepsilon]$ 与 $[\varepsilon,1]$ 上均可积的函数 $f$，围绕零点作对称截断的 Cauchy 主值（Cauchy principal value）定义为[^4][^5]

$$
\operatorname{p.v.}\!\int_{-1}^{1}f(x)\,dx
=\lim_{\varepsilon\downarrow0}\left(\int_{-1}^{-\varepsilon}f(x)\,dx+\int_{\varepsilon}^{1}f(x)\,dx\right),
$$

这里要求右端极限存在且有限。若 $f(x)=1/x$，两部分截断积分分别为 $\log\varepsilon$ 与 $-\log\varepsilon$，所以主值为 $0$。若正半轴改从 $c\varepsilon$ 开始，$c>0$，则两项之和变为 $-\log c$。极限依赖截断方式，而 $\int_{-1}^1f^+\,dx=\int_{-1}^1f^-\,dx=+\infty$。Tao 习题 1.13.12 讨论同一对称截断在分布意义下的应用，见[柯西主值（Cauchy principal value）](Principal-value.md)。[^3]

给定非负可测函数 $w$，积分 $\nu(E)=\int_E w\,d\mu$ 也定义了一个测度，见[具有密度的测度（measure with density）](Weighted-measure.md)。

## 相关词条

[可积函数（Integrable function）](Integrable-function.md) · [简单函数逼近（approximation by simple functions）](Simple-function-approximation.md) · [Riemann与Lebesgue积分（Riemann and Lebesgue integrals）](Riemann-Lebesgue-comparison.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 53–54 页，Definition 6.1，式 (6.1)–(6.4)；第 58、61 页，Theorem 7.4、Proposition 7.7。

[^2]: 个人笔记，*Notes on Real Analysis*，第 15–16 页，Definition 1.29、Theorem 1.30(1)–(5)。

[^3]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.1.3，第 9–11 页，Definition 1.1.19 与 Theorem 1.1.20；第 247 页，Exercise 1.13.12（Principal value of $1/x$）。

[^4]: Duke University，Math 551 Lecture Notes，第 9 页，Indented contours, principal values（Cauchy principal value）。

[^5]: NIST，*Digital Library of Mathematical Functions*，[§1.4(v)，Cauchy Principal Values，式 (1.4.24)](https://dlmf.nist.gov/1.4.E24)。

[^6]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§2.2，第 49–50 页，非负简单函数和一般非负可测函数的积分定义。
