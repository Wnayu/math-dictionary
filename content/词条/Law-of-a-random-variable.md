---
title: 随机变量的分布（Law of a random variable）
aliases:
- law of a random variable
- distribution
- 分布律
- 同分布
- Identically distributed
- 退化分布
- Degenerate distribution
- 对称分布
- Symmetric distribution
tags:
- measure-theory
- probability
type: concept
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



随机变量的分布（law）是在取值空间上的概率测度，记录随机变量落入各个可测集合的概率。它是[推前测度（Pushforward measure）](Pushforward-measure.md)的概率论实例。[^2][^1]

## 定义

设 $X$ 是[概率空间（probability space）](Probability-measure.md) $(\Omega,\mathcal F,P)$ 上取值于 $\mathbb R^d$ 的[随机向量（Random vector）](Random-vector.md)。$d=1$ 时即为实值[随机变量（Random variable）](Random-variable.md)。其分布（distribution，亦称 law）为
$$
P_X(B)=P(X\in B)=P(X^{-1}(B)),\qquad B\in\mathcal B(\mathbb R^d).
$$
这里 $X^{-1}(B)$ 是集合的[逆像（preimage）](Measurable-function.md)，$\mathcal B(\mathbb R^d)$ 为[Borel σ-代数（Borel sigma-algebra）](Borel-sigma-algebra.md)。若 $g$ 是非负 Borel 函数，或 $g$ 是实值 Borel 函数且 $g(X)$ 可积，有
$$
\mathbb E[g(X)]=\int_{\mathbb R^d}g(x)\,P_X(dx).
$$

左侧 $\mathbb E[g(X)]$ 为关于 $P$ 的[期望（expectation）](Expectation.md)；右侧 $P_X(dx)$ 是 $dP_X(x)$ 的另一种写法，采用[Lebesgue 积分（Lebesgue integral）](Lebesgue-integral.md)的测度积分记号，并不预设分布有 Lebesgue 密度。[^2]

如果 $g:\mathbb R^d\to\mathbb R^m$ 的每个坐标 $g_j(X)$ 都可积，则可以对每一坐标应用上式。这里的积分变量 $x$ 始终取值于 $\mathbb R^d$。

## 同分布

设 $X,Y$ 取值于同一个可测空间，分别定义在概率测度为 $P,Q$ 的空间上。若 $P_X=Q_Y$，则称 $X,Y$ 同分布（identically distributed），记作 $X\overset d=Y$。等价地，对每个可测集 $B$ 有 $P(X\in B)=Q(Y\in B)$。

例　在 $[0,1)$ 上取均匀概率测度，令 $X(u)=u$，$Y(u)=(u+1/2)\bmod 1$。映射 $Y$ 交换两个半开区间 $[0,1/2)$ 与 $[1/2,1)$，在每个区间上都是平移，因而保持 Lebesgue 测度。故 $X,Y$ 同分布，但对所有 $u$ 都有 $|X(u)-Y(u)|=1/2$。

## 分布函数与密度

实值随机变量的分布函数 $F(x)=P(X\le x)$ 非降、右连续，且在 $-\infty,+\infty$ 的极限分别为 $0,1$。反过来每个这样的函数通过 [Lebesgue–Stieltjes 测度（Lebesgue–Stieltjes measure）](Lebesgue-Stieltjes-measure.md)确定唯一概率分布。记 $F(x-)=\lim_{t\uparrow x}F(t)$ 为 $F$ 在 $x$ 处的左极限，则跳跃量 $F(x)-F(x-)=P(X=x)$。[^2]

若 $P_X\ll dx$，即分布对[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md) $dx$ [绝对连续（absolutely continuous）](Absolute-continuity-of-measures.md)，则概率密度为[Radon–Nikodym 导数（Radon–Nikodym derivative）](Radon-Nikodym-derivative.md) $f_X=dP_X/dx$，并满足 $f_X\ge0$、$\int f_X(x)\,dx=1$。即对每个 Borel 集 $B$ 都有 $P_X(B)=\int_B f_X(x)\,dx$。[^1]

例如，[Dirac 分布（Dirac distribution）](Dirac-measure.md)和[Cantor 分布（Cantor distribution）](Cantor-function.md)都不具有 Lebesgue 密度。

## 联合分布与边缘分布

设 $X:\Omega\to\mathbb R^d$、$Y:\Omega\to\mathbb R^k$ 定义在同一概率空间。$(X,Y)$ 的分布是联合分布（joint distribution），在 Borel 矩形上满足 $P_{(X,Y)}(A\times B)=P(X\in A,\ Y\in B)$。它的边缘分布（marginal distributions）是 $P_X(A)=P_{(X,Y)}(A\times\mathbb R^k)$ 与 $P_Y(B)=P_{(X,Y)}(\mathbb R^d\times B)$，也就是沿坐标投影得到的[推前测度（pushforward measures）](Pushforward-measure.md)。联合分布等于边缘分布的乘积，当且仅当 $X,Y$ [独立（independent）](Independence.md)。

密度的关系及边缘分布不能确定联合分布的例子见[随机向量（Random vector）](Random-vector.md)。

若 $X,Y$ 独立且都取值于 $\mathbb R^d$，则 $X+Y$ 的分布是[测度的卷积（Convolution of measures）](Convolution-of-measures.md) $P_X*P_Y$，即乘积测度 $P_X\otimes P_Y$ 在加法映射 $(x,y)\mapsto x+y$ 下的推前。

## 退化分布与对称分布

Bernoulli、Poisson、均匀及其他常用分布的参数、质量函数、密度与矩计算集中在[常用概率分布（Common probability distributions）](Common-probability-distributions.md)。其中 Poisson 均值的级数计算也保留在该条。

若存在常数 $a$ 使 $P(X=a)=1$，即 $P_X=\delta_a$，称分布退化（degenerate）；不存在这样的 $a$ 则称非退化（nondegenerate）。欧氏空间中的分布关于原点对称（symmetric about the origin），是指 $P_X(B)=P_X(-B)$ 对每个 Borel 集 $B$ 成立，其中 $-B=\{-x:x\in B\}$；等价地，$X\overset d=-X$。对称性不表示 $X=-X$ 几乎必然。[^3]

对独立同分布的实随机变量 $X_1,X_2,\ldots$，[经验分布（Empirical distribution）](Empirical-distribution.md)为 $\widehat P_n=n^{-1}\sum_{j=1}^n\delta_{X_j}$。设共同分布函数为 $F$，经验分布函数为 $F_n$。Glivenko–Cantelli 定理断言 $\sup_{x\in\mathbb R}|F_n(x)-F(x)|\to0$ 几乎必然成立。[^2]

[分析学](../测度论导航.md) · [概率论](../概率论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: 个人笔记，*Notes on Lévy Processes and Stochastic Calculus*，§A.2.3，第 187 页（probability law, identically distributed）；Theorem A.2.8，第 190 页（Radon–Nikodým）。

[^2]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§1.2 Distributions，第 10–11 页。§1.3 第 15–16 页，第 32 页 Theorem 1.6.9（change of variables formula），第 48 页 Theorem 2.1.11 及第 79 页 Theorem 2.4.9（Glivenko–Cantelli theorem）。

[^3]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 28 页，Lemma 2.9 之前的退化性定义；第 31 页，Corollary 2.17 之前对实随机变量对称性的定义。向量情形沿用同一个分布等式。
