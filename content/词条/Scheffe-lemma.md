---
title: "Scheffé 引理（Scheffé’s lemma）"
aliases: ["Scheffé 引理", "Scheffé 定理", "Scheffé’s theorem", "Scheffé’s lemma"]
tags: [measure-theory]
type: theorem
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



Scheffé 引理（Scheffé’s lemma）给出了从几乎处处收敛得到 $L^1$ 收敛的一个充分条件。Terence Tao 的 275A 讲义习题 27 讨论标量随机变量。Durrett 称概率密度的结论为 Scheffé 定理（Scheffé’s theorem）。[^3][^4]

## 非负函数的情形

在同一个测度空间 $(X,\mathcal A,\mu)$ 上，设 $f_n,f$ 均为非负[可积函数（Integrable function）](Integrable-function.md)，$f_n\to f$ [几乎处处（almost everywhere）](Almost-everywhere-convergence.md)，且 $\int f_n\,d\mu\to\int f\,d\mu$。则有 [L¹ 收敛（convergence in L¹）](Convergence-in-L1.md)，即[^1]
$$
\int|f_n-f|\,d\mu\longrightarrow0.
$$

**注**：不要求 $\mu(X)<\infty$。下文省略测度的积分均对 $\mu$ 计算。

> [!proof]- 证明
> 利用恒等式 $|f_n-f|=f_n+f-2\min(f_n,f)$。因为 $\min(f_n,f)\to f$ 几乎处处且被可积函数 $f$ 控制，由[控制收敛定理（Dominated convergence theorem）](Dominated-convergence-theorem.md)得其积分趋于 $\int f$。代入恒等式即得结论。

## 例：平移区间上的均匀密度

在实轴上取 Lebesgue 测度，令 $f=\mathbf1_{[0,1]}$，$f_h=\mathbf1_{[h,1+h]}$，其中 $0<h<1$。因 $\min(f_h,f)=\mathbf1_{[h,1]}$，有 $\int|f_h-f|=2-2(1-h)=2h$。故当 $h\downarrow0$ 时 $f_h\to f$ 于 $L^1$。

## 一般实值与复值函数

若 $f_n,f\in L^1(\mu)$，$f_n\to f$ 几乎处处，且 $\int|f_n|\to\int|f|$，则 $\int|f_n-f|\to0$。这就是 Bass 习题 7.10 中的结论，取 $\mu$ 为概率测度时得到 Tao 讲义中的版本。[^1][^4]

> [!proof]- 用控制收敛定理证明
> 令 $h_n=|f_n|+|f|-|f_n-f|$。由三角不等式，$0\le h_n\le2|f|$，且 $h_n\to2|f|$ 几乎处处。控制收敛定理给出 $\int h_n\to2\int|f|$。于是
> $$
> \int|f_n-f|=\int|f_n|+\int|f|-\int h_n\to0.
> $$

> [!proof]- 按函数的模分解
> 按 Tao 习题 27 的提示，把 $f_n$ 写成两个函数之和。[^2][^4] 当 $f_n\ne0$ 时令 $u_n=f_n/|f_n|$，当 $f_n=0$ 时令 $u_n=0$。定义
> $$
> a_n=u_n\min(|f_n|,|f|),\qquad b_n=u_n(|f_n|-|f|)_+.
> $$
> 这里 $t_+=\max(t,0)$，见[函数的正部（positive part）](Measurable-function.md)。两项使用同一个 $u_n$，所以逐点有
> $$
> f_n=a_n+b_n,\qquad |f_n|=|a_n|+|b_n|,\qquad |a_n|\le|f|.
> $$
> 在 $f\ne0$ 且 $f_n\to f$ 的点，$u_n\to f/|f|$，故 $a_n\to f$。在 $f=0$ 处 $a_n=0$。因此 $a_n\to f$ 几乎处处，且 $|a_n-f|\le2|f|$。控制收敛给出
> $$
> \int|a_n-f|\,d\mu\longrightarrow0,\qquad
> \int|a_n|\,d\mu\longrightarrow\int|f|\,d\mu.
> $$
> 由 $|b_n|=|f_n|-|a_n|$ 及假设，
> $$
> \int|b_n|\,d\mu=\int|f_n|\,d\mu-\int|a_n|\,d\mu\longrightarrow0.
> $$
> 最后 $\int|f_n-f|\le\int|a_n-f|+\int|b_n|\to0$。此计算同时适用于实值与复值函数。

**注**：第二个证明中 $a_n$ 的因子必须取自 $f_n$。若 $f=1$，$f_n=-2$，则 $a_n=b_n=-1$。若在第一项中误用 $f/|f|$，就得到 $a_n=1$，此时 $a_n+b_n=0\ne f_n$。

## 概率密度与全变差距离

若 $f_n$ 及 $f$ 均为同一参考测度下的[概率密度（probability density）](Probability-measure.md)，则它们的积分均为 $1$。设 $P_n(A)=\int_A f_n\,d\mu$、$P(A)=\int_A f\,d\mu$。只要 $f_n\to f$ 几乎处处，便有[^3]
$$
d_{\mathrm{TV}}(P_n,P):=\sup_{A\in\mathcal A}|P_n(A)-P(A)|=\tfrac12\int_X|f_n-f|\,d\mu\to0.
$$

这里的全变差距离（total variation distance）取事件上确界的约定。Durrett 在第 117 页称这个量为 total variation norm。对照[全变差测度（Total variation measure）](Total-variation-measure.md)，有 $|P_n-P|(X)=2d_{\mathrm{TV}}(P_n,P)$。

> [!proof]- 等式的证明
> 写 $h=f_n-f$，由 $\int h=0$ 得 $\int h^+=\int h^-=\tfrac12\int|h|$。任意 $A$ 上，$-\int h^-\le\int_A h\le\int h^+$。取 $A=\{h>0\}$ 即达到上界。

**注**：仍须验证极限的积分为 $1$。在实轴上 $f_n=n\mathbf1_{(0,1/n)}$ 的积分恒为 $1$，但 $f_n$ 处处趋于零，极限的积分为 $0$。这个例子也说明该族不满足[一致可积（Uniform integrability）](Uniform-integrability.md)的条件。

## 积分收敛与 L¹ 收敛

只知 $\int f_n\to\int f$ 并不充分。取 $f_n=(-1)^n\mathbf1_{(0,1)}+(-1)^{n+1}\mathbf1_{(1,2)}$，每项积分为零，$L^1$ 范数却恒为 $2$。即使另有逐点收敛也不够。令 $g_n=n\mathbf1_{(0,1/n)}-n\mathbf1_{(1/n,2/n)}$，则 $g_n\to0$ 逐点，$\int g_n=0$，但 $\int |g_n|=2$。

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 64 页，Exercises 7.9–7.10。习题 7.9 要求证明各可测集上的积分收敛，习题 7.10 给出一般结论。

[^2]: 个人练习笔记，*Exercises in Tao’s Notes on Probability Theory*，第 34 页，Problem 23。这里已修正分解第一项的符号因子。

[^3]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§3.2，第 117 页，Scheffé’s Theorem。原文对 Lebesgue 密度假定逐点收敛。全变差距离的用语与可数情形见第 168 页。

[^4]: Terence Tao，[275A, Notes 1: Integration and expectation](https://terrytao.wordpress.com/2015/10/03/275a-notes-1-integration-and-expectation/)，2015 年 10 月 3 日，Exercise 27（Scheffé’s lemma）。
