---
title: "指数族（Exponential family）"
aliases: ["指数族", "Exponential family", "自然参数", "Natural parameter", "对数配分函数", "Log partition function", "Log-partition function", "自然参数空间", "Natural parameter space", "满秩指数族", "Exponential family of full rank"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在指数族（exponential family）中，密度里同时依赖样本和参数的部分可写成自然参数与一个统计量的内积的指数。例如对独立 Bernoulli 样本，只需要成功次数。对均值和方差都未知的正态样本，则用到观测值之和与平方和。[^1]

## 定义

设[参数族（parametric family）](Statistical-model.md) $\{P_\theta:\theta\in\Theta\}$ 由同一个 [σ-有限测度（Sigma-finite measure）](Sigma-finite-measure.md) $\nu$ 控制。若存在固定的正整数 $k$、可测函数 $T:\mathcal X\to\mathbb R^k$ 与 $h:\mathcal X\to[0,\infty)$，以及映射 $\eta:\Theta\to\mathbb R^k$，使每个成员都可取如下密度，则称其为指数族。[^1][^2]
$$
f_\theta(x)=\frac{dP_\theta}{d\nu}(x)=h(x)\exp\{\eta(\theta)^{\mathsf T} T(x)-A(\eta(\theta))\},
\qquad A(u)=\log\int h(x)e^{u^{\mathsf T} T(x)}\,d\nu(x),
$$
其中 $A(u)$ 在 $\int h(x)e^{u^{\mathsf T}T(x)}\,d\nu(x)\in(0,\infty)$ 时定义，所有 $\eta(\theta)$ 都满足此条件。取 $\eta$ 本身为参数时，称这种写法为典范形式（canonical form）。$\eta$ 称为自然参数（natural parameter），实际取值集合
$$
\Xi=\{\eta(\theta):\theta\in\Theta\}
$$
称为自然参数空间（natural parameter space）。它可以是上述积分有限的参数集的真子集。若 $\Xi$ 包含 $\mathbb R^k$ 中的非空开集，则称此族满秩（of full rank）。[^1]

这里的 $A$ 是 Shao 式 (2.6) 中的 $\zeta$，称为对数配分函数（log partition function）。此名称及记号 $A$ 采用 Wainwright 和 Jordan 的式 (14)，他们把 $h$ 并入了积分所用的测度。[^3] 因为指数因子严格为正，这组密度为零的集合由 $h$ 决定。

## 例：Bernoulli 分布

当 $x\in\{0,1\}$ 且 $0<p<1$ 时，
$$
p^x(1-p)^{1-x}=\exp\{x\eta-\log(1+e^\eta)\},
\qquad \eta=\log\frac p{1-p}.
$$
独立抽取 $n$ 次后，联合概率质量函数的对数为 $\eta\sum_{i=1}^n x_i-nA(\eta)$。由[因子分解定理（Factorization theorem）](Factorization-theorem.md)，成功总数 $\sum_{i=1}^n X_i$ 是[充分统计量（Sufficient statistic）](Sufficient-statistic.md)。这里 $A'(\eta)=p$，$A''(\eta)=p(1-p)$，恰为单次观测的均值和方差。

## 满秩指数族的充分性与完备性

在上述满秩条件下，$T(X)$ 既[充分（sufficient）](Sufficient-statistic.md)又[完备（complete）](Complete-statistic.md)。充分性可直接由密度分解得到。完备性的结论见 Shao 的 Proposition 2.1。[^1]

**注**：满秩的判定用的是自然参数空间 $\Xi$。原参数空间 $\Theta$ 是开集，并不能保证 $\Xi$ 包含 $\mathbb R^k$ 中的非空开集。

## 例：正态分布的子族

按 Shao 的 Example 2.6，$N(\mu,\sigma^2)$ 可以取
$$
T(x)=(x,-x^2)^{\mathsf T},\quad
\eta=\left(\frac{\mu}{\sigma^2},\frac{1}{2\sigma^2}\right)^{\mathsf T},
\quad h(x)=\frac1{\sqrt{2\pi}}.
$$
当 $\mu\in\mathbb R,\ \sigma^2>0$ 时，$\Xi=\mathbb R\times(0,\infty)$，此族满秩。若限制为 $\sigma^2=\mu^2,\ \mu\ne0$，则
$$
\eta_1=\frac1\mu,\qquad
\eta_2=\frac1{2\mu^2}=\frac{\eta_1^2}{2}.
$$
这时 $\Xi$ 位于一条抛物线上，在 $\mathbb R^2$ 中没有内点。

**注**：所据印本第 97 页先写出 $(1/\mu,1/(2\mu^2))$，下一行的曲线却印作 $y=2x^2$。直接代入得到上式 $y=x^2/2$。两者都没有内点，故不影响该例关于满秩的结论。[^1]

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§2.1.3，第 96–97 页，Definition 2.2、式 (2.4)–(2.7)、Examples 2.5–2.6，另见第 106 页 Theorem 2.2 的应用及第 110 页 Proposition 2.1。

[^2]: 个人笔记，*An Excursion through Maximum Likelihood Estimation*，2025 年 3 月，§2.1，第 25–26 页，Definition 2.1.1、Remark 2.1.2 和 Definition 2.1.4，指数族、归一化及典范形式。

[^3]: Martin J. Wainwright 与 Michael I. Jordan，[*Graphical Models, Exponential Families, and Variational Inference*](https://statistics.berkeley.edu/sites/default/files/tech-reports/649.pdf#page=18)，UC Berkeley Technical Report 649，2003，§3.1，式 (13)–(14)（log partition function）。
