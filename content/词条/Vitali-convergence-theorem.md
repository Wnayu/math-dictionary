---
title: "Vitali 收敛定理（Vitali convergence theorem）"
aliases:
  - "Vitali 收敛定理"
  - "Vitali convergence theorem"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



Vitali 收敛定理用一致可积代替共同控制函数，把依测度收敛提升为 $L^1$ 收敛。有限测度空间上的这一版本同时控制了尖峰与积分的整体大小。[^3]

## 定理

设 $\mu(X)<\infty$，以 [Lp 空间（Lp space）](Lp-space.md)的约定记 $L^1(\mu)$、$\|u\|_p$，并省略同一参考测度 $\mu$ 的积分记号。设 $f_n\in L^1(\mu)$，$f$ 为有限实值或复值可测函数。则
$$
f_n\to f\text{ 于 }L^1
\quad\Longleftrightarrow\quad
\begin{cases}
f_n\to f\text{ 依测度},\\
\{f_n:n\ge1\}\text{ 一致可积}.
\end{cases}
$$
这里“于 $L^1$ 收敛”指 $\|f_n-f\|_1=\int|f_n-f|\,d\mu\to0$，参见 [L1 收敛（Convergence in L1）](Convergence-in-L1.md)。右边成立时，也自动得到 $f\in L^1$。这里的一致可积采用[尾部积分定义（tail-integral definition of uniform integrability）](Uniform-integrability.md)。Bass 习题先陈述几乎处处收敛版本；依测度版本可由子列原理得到，也可直接作下面的证明。[^1]

> [!proof]- 截断证明与必要性
> 充分性。 一致可积与 $\mu(X)<\infty$ 给出 $C:=\sup_n\|f_n\|_1<\infty$。先由[子列原理（subsequence principle）](Subsequence-principle.md)取几乎处处趋于 $f$ 的子列，再用 Fatou 引理，得到 $\int|f|\le C$，故 $f\in L^1$。
> 先处理实值函数。给定 $M>0$，定义连续的双侧截断
> $$
> T_M(t)=\begin{cases}-M,&t<-M,\\t,&|t|\le M,\\M,&t>M.\end{cases}
> $$
> 它满足 $|T_M(s)-T_M(t)|\le|s-t|$，且
> $$
> |t-T_M(t)|=(|t|-M)_+\le|t|1_{\{|t|>M\}}.
> $$
> 因此 $T_M(f_n)\to T_M(f)$ 依测度。记 $d_{n,M}=|T_M(f_n)-T_M(f)|\le2M$。对每个 $a>0$，
> $$
> \int d_{n,M}\,d\mu
> \le a\mu(X)+2M\mu\{d_{n,M}>a\}.
> $$
> 固定 $M,a$ 令 $n\to\infty$，再令 $a\downarrow0$，得 $\int d_{n,M}\to0$。这一步直接说明有界且依测度收敛如何推出积分收敛，无须将依测度收敛误作逐点收敛。
> 沿用笔记中的三项分解，[^2]
> $$
> \begin{aligned}
> \int|f_n-f|\,d\mu
> &\le\int|f_n-T_M(f_n)|\,d\mu+\int d_{n,M}\,d\mu
> +\int|T_M(f)-f|\,d\mu\\
> &\le\sup_j\int_{\{|f_j|>M\}}|f_j|\,d\mu
> +\int d_{n,M}\,d\mu
> +\int_{\{|f|>M\}}|f|\,d\mu.
> \end{aligned}
> $$
> 第一项随 $M\to\infty$ 一致趋零，第三项因 $f\in L^1$ 趋零；先取 $M$ 使两项之和小于 $\varepsilon/2$，再取 $n$ 使中间项小于 $\varepsilon/2$，即得 $L^1$ 收敛。复值情形分别对实部、虚部应用实值结论：各部分继承依测度收敛，且其尾部积分不超过对应的 $\int_{\{|f_n|>M\}}|f_n|$；最后用 $|f_n-f|\le|\operatorname{Re}(f_n-f)|+|\operatorname{Im}(f_n-f)|$。
>
> 必要性中，$L^1$ 收敛蕴含依测度收敛和范数一致有界。对充分靠后的项，$\int_E|f_n|\le\|f_n-f\|_1+\int_E|f|$；有限个前项也各有积分绝对连续性，合起来得到一致小集控制，因而一致可积。

## 怎样使用概率空间的版本

当 $0<\mu(X)<\infty$，取 $P(A)=\mu(A)/\mu(X)$。超标集的测度、截断后的尾积分和 $L^1$ 误差都只乘以同一个正常数。于是三种条件在归一化前后完全等价。若 $\mu(X)=0$，结论直接成立。

## Lp 有界性与 L1 收敛

若 $f_n\to f$ 依测度且某个 $p>1$ 满足 $\sup_n\|f_n\|_p<\infty$，则在有限测度空间上 $f_n\to f$ 于 $L^1$。下面的实直线例子均使用 [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)，$1_E$ 是[指示函数（indicator function）](Measurable-function.md)。仅有 $L^1$ 有界性不足够，尖峰序列 $n1_{(0,1/n)}$ 即为反例。

## 尾部积分控制与 L1 收敛

在无穷测度空间上，仅有尾部一致可积并不能保证 $L^1$ 收敛。例如 $f_n=1_{(n,n+1)}$ 满足尾部条件，且逐点趋于零，但 $\|f_n\|_1=1$。这个平移例子说明函数值尾部条件不保证[空间尾部的一致控制（uniform control of spatial tails）](Uniform-integrability.md)；它并不满足全局依测度收敛。[^1]

**注**：无穷测度空间不能原样套用本定理：在 $\mathbb R$ 上取 $f_n=n^{-1}1_{(0,n)}$。它甚至[一致趋于零（uniform convergence to zero）](Metric-space.md)，即 $\sup_x|f_n(x)|=1/n\to0$，因而全局依测度趋于零；各项绝对值不超过 $1$，所以满足尾部一致可积，且 $L^1$ 范数恒为 $1$。质量摊薄到越来越大的区域，未被尾部高度条件排除。

## 相关词条

[依测度收敛（Convergence in measure）](Convergence-in-measure.md) · [L1收敛（Convergence in L1）](Convergence-in-L1.md) · [子列原理（Subsequence principle）](Subsequence-principle.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，Exercises 7.21–7.24；Proposition 10.2。

[^2]: 个人笔记，*Lecture Notes on Stochastic Processes*，式 (2.32)（Theorem 2.59）。

[^3]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日。§4.6，Theorem 4.6.3，第 245 页，概率测度情形。
