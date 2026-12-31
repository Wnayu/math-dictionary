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



层蛋糕公式把非负函数的积分写成各个超水平集测度的积分。它把函数的高度分布与积分矩 $\int|f|^p\,d\mu$ 联系起来（概率测度下称为[绝对矩（absolute moment）](Expectation.md)），在概率论中对应尾积分公式。[^3]

## 公式

设 $(X,\mathcal A,\mu)$ σ-有限，$f:X\to[0,\infty]$ 可测，则
$$
\int_X f\,d\mu=\int_0^\infty\mu\{x:f(x)>t\}\,dt.
$$
更一般地，对 $p>0$，
$$
\int_Xf^p\,d\mu
=p\int_0^\infty t^{p-1}\mu\{f>t\}\,dt.
$$
这里 $\{f>t\}=\{x\in X:f(x)>t\}$ 为[超水平集（superlevel set）](Measurable-function.md)，$dt$ 表示参数半轴上的[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)。两边允许为无穷。此处给出的是[Tonelli 定理（Tonelli theorem）](Tonelli-theorem.md)的直接推论。[^1]

> [!proof]- 对函数下方区域积分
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

## 水平切片

在单位区间取 $f(x)=x^2$。给定 $0<t<1$，超水平集为 $(\sqrt t,1]$，长度为 $1-\sqrt t$。高度从零升到一，切片越来越窄。累加这些长度得到 $\int_0^1(1-\sqrt t)\,dt=1/3$。将平方换为任意次幂 $x^a$，$a>0$，同一计算给出 $1/(a+1)$。

## 例

取 $(0,1)$ 上的 Lebesgue 测度 $m$，令 $f(x)=x^{-\alpha}$、$\alpha>0$。对 $0<t<1$，$m\{f>t\}=1$；对 $t\ge1$，该测度为 $t^{-1/\alpha}$。于是
$$
\int_0^1x^{-\alpha}dx=1+\int_1^\infty t^{-1/\alpha}dt,
$$
恰在 $\alpha<1$ 时有限。

## 概率形式

概率空间上对非负随机变量 $Z$，公式变成 $EZ=\int_0^\infty P(Z>t)dt$，其中 $EZ$（也写 $\mathbb EZ$）为[期望（expectation）](Expectation.md)。它给出精确等式；[Markov 不等式（Markov inequality）](Markov-inequality.md)则由积分矩反向控制单个[尾概率（tail probability）](Expectation.md) $P(Z>t)$。

## 相关词条

[Lebesgue积分（Lebesgue integral）](Lebesgue-integral.md) · [乘积测度（Product measure）](Product-measure.md) · [概率测度（Probability measure）](Probability-measure.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，Exercise 11.5；Theorem 11.3(a)。

[^2]: 个人练习笔记，*Exercises in Tao’s Notes on Probability Theory*，Problem 26。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Pure and Applied Mathematics，Wiley，1999。§6.4，Proposition 6.24，第 198 页。
