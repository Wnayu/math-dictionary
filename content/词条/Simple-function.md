---
title: "简单函数（Simple function）"
aliases:
  - "简单函数"
  - "Simple function"
  - "阶梯函数"
  - "Step function"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 4
verified: false
---



简单函数（simple function）是有限个可测集的指示函数的线性组合。Folland 要求系数为有限的实数或复数。[^4] 非负可测函数的[Lebesgue 积分（Lebesgue integral）](Lebesgue-integral.md)可通过这类函数从下逼近来定义。

## 定义

可测空间 $(X,\mathcal A)$ 上的简单函数是有限值域的实值或复值[可测函数（Measurable function）](Measurable-function.md)。等价地，它可写为
$$
s=\sum_{j=1}^m a_j1_{E_j},\qquad E_j\in\mathcal A.
$$
这里 $1_{E_j}$ 是在 $E_j$ 上取 $1$、其余点取 $0$ 的[指示函数（indicator function）](Measurable-function.md)，也记作 $\mathbf1_{E_j}$；$m$ 是有限项数。Folland 称下列表示为标准表示（standard representation）。取 $a_j$ 为不同函数值、$E_j=\{s=a_j\}$；此时各 $E_j$ 两两不交且并为 $X$。若 $0$ 是函数值，标准表示中也包含系数为零的那一项。[^4][^1][^2]

**注**：非负可测函数可以取 $+\infty$，但逼近它的非负简单函数仍可取有限值。个人练习 Problem 12 还允许非负表示的系数为 $+\infty$。下文的表示无关性证明也适用于该约定。[^3]

## 例：两个指示函数的线性组合

令 $s=2\mathbf1_A+3\mathbf1_B$。在 $A\setminus B$、$B\setminus A$、$A\cap B$ 上，它分别取 $2,3,5$，在并集外为零。若 $\mu(A)=4,\mu(B)=3,\mu(A\cap B)=1$，按分割算得 $2\cdot3+3\cdot2+5=17$，按原表示算得 $2\cdot4+3\cdot3=17$。

## 简单函数与区间上的阶梯函数

对于 $[a,b]$ 上的实值函数，阶梯函数（step function）指存在分割 $a=x_0<\cdots<x_n=b$，使函数在每个 $(x_{i-1},x_i)$ 上为常数。分割点处可另行赋值。[^5] 对全实轴作同样的定义时，还要求在两端无界区间上各为常数。因此每个这样的阶梯函数都是简单函数。上下阶梯函数见[Riemann 与 Lebesgue 积分（Riemann and Lebesgue integrals）](Riemann-Lebesgue-comparison.md)。

例如 $\mathbf1_{\mathbb Q\cap[0,1]}$ 是简单函数，却在每个正长度的开子区间内都同时取到 $0$ 和 $1$，故不可能是上述意义下的阶梯函数。Tao 在讨论 $L^p$ 范数时还使用 generalised step function 指形如 $A\mathbf1_E$ 的函数，那里不要求 $E$ 是区间。[^6]

## 非负简单函数的积分

若 $s=\sum_{j=1}^m a_j\mathbf1_{E_j}$ 具有非负系数，先在标准表示下定义[^1][^2][^4]
$$
\int s\,d\mu=\sum_j a_j\mu(E_j),\qquad 0\cdot\infty:=0.
$$
例如在实直线的 Lebesgue 测度下，$s=2\,1_{[0,1]}+3\,1_{(1,2]}$ 的积分是 $5$。在[计数测度（Counting measure）](Counting-measure.md)下，积分就是函数值的求和。

> [!proof]- 表示无关性
> 设同一非负简单函数有两个有限表示
> $$
> s=\sum_{i=1}^m a_i1_{E_i}=\sum_{j=1}^n b_j1_{F_j},\qquad a_i,b_j\ge0.
> $$
> 对 $E_1,\ldots,E_m,F_1,\ldots,F_n$ 的每一个集合，取它本身或其补集，再把所取集合全部交起来。将各种选择所得的非空交记为 $A_1,\dots,A_\ell$，它们给出 $X$ 的有限可测分割。每个 $E_i,F_j$ 都是若干 $A_k$ 的不交并。令
> $$
> I_k=\{i:A_k\subseteq E_i\},\qquad J_k=\{j:A_k\subseteq F_j\}.
> $$
> 在非空单元 $A_k$ 上，两种表示的函数值相等，故 $\sum_{i\in I_k}a_i=\sum_{j\in J_k}b_j$。由有限可加性和有限和的重排，
> $$
> \begin{aligned}
> \sum_i a_i\mu(E_i)
> &=\sum_i a_i\sum_{k:A_k\subseteq E_i}\mu(A_k)
> =\sum_k\Bigl(\sum_{i\in I_k}a_i\Bigr)\mu(A_k)\\
> &=\sum_k\Bigl(\sum_{j\in J_k}b_j\Bigr)\mu(A_k)
> =\sum_j b_j\mu(F_j).
> \end{aligned}
> $$
> 所有系数非负，所以即使某些单元有无穷测度，也只涉及 $[0,\infty]$ 内的加法，并沿用 $0\cdot\infty=0$，不发生 $\infty-\infty$。[^3]

**注**：在标准表示下，$\int |s|\,d\mu=\sum_j |a_j|\mu(E_j)$。因而有限系数的简单函数可积，当且仅当每个非零函数值对应的集合都有有限测度。例如 $\mathbf1_{\mathbb R}$ 只取一个值，却对实轴上的 Lebesgue 测度不可积。

## 相关词条

[简单函数逼近（approximation by simple functions）](Simple-function-approximation.md) · [可积函数（Integrable function）](Integrable-function.md) · [单调收敛定理（Monotone convergence theorem）](Monotone-convergence-theorem.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 47、53–55 页，Definition 5.13、式 (6.1) 与 (6.5)、Exercise 6.2。

[^2]: 个人笔记，*Notes on Real Analysis*，第 15 页，Definition 1.29(1)。

[^3]: 个人练习笔记，*Exercises in Tao’s Notes on Probability Theory*，第 9–11 页，Problem 12。

[^4]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§2.1，第 46 页，simple function、standard representation；§2.2，第 49 页，Proposition 2.13。

[^5]: Lawrence W. Baggett，[Chapter V, Integration, Average Behavior](https://spot.colorado.edu/~baggett/chap5.pdf#page=2)，step function 的区间分割定义。

[^6]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.3，第 36 页，generalised step function。
