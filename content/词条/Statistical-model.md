---
title: "统计模型（Statistical model）"
aliases: ["统计模型", "Statistical model", "参数空间", "Parameter space", "可识别性", "Identifiability", "参数模型", "Parametric model", "非参数模型", "Nonparametric model", "参数族", "Parametric family", "样本", "Sample", "总体", "Population"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



统计模型（statistical model）是对总体所作的一组假设。按 Shao 的记号，总体（population）用概率测度 $P$ 表示，从中取得的样本（sample）记为 $X$，观测值记为 $x$。样本量（sample size）是观测的个数。[^1]

## 定义

给定可测空间 $(\Omega,\mathcal F)$，可用一族[概率测度（Probability measure）](Probability-measure.md) $\mathcal P$ 表达模型的假设 $P\in\mathcal P$。对样本 $X$ 的分布建模时，可以直接在样本空间 $(\mathcal X,\mathcal A)$ 上指定分布族。

若 $\mathcal P=\{P_\theta:\theta\in\Theta\}$，$\Theta\subseteq\mathbb R^d$，$d$ 是固定的正整数，且给定 $\theta$ 时各事件的概率由 $P_\theta$ 完全确定，则称 $\mathcal P$ 为参数族（parametric family），$\Theta$ 为参数空间（parameter space）。假设总体属于给定参数族，称为参数模型（parametric model）。[^1]

按 Shao 的定义，未采用上述固定有限维参数族来规定总体分布，而令其属于非参数族（nonparametric family）时，称为非参数模型（nonparametric model）。例如，允许实值观测的分布取遍所有具有有限二阶矩的分布，无须指定正态、指数等分布形式。非参数模型仍可以对矩、连续性或对称性作出假设。[^1]

若有同一个 [σ-有限测度（Sigma-finite measure）](Sigma-finite-measure.md) $\nu$ 使所有 $P\in\mathcal P$ 满足 $P\ll\nu$，即 $\nu(A)=0$ 推出 $P(A)=0$，则称 $\mathcal P$ 由 $\nu$ 控制（dominated by $\nu$）。相应的密度是[Radon–Nikodym 导数（Radon–Nikodym derivative）](Radon-Nikodym-derivative.md) $dP/d\nu$。[^1]

## 可识别性

称参数族可识别（identifiable），若对任意 $\theta,\theta'\in\Theta$，
$$
P_\theta=P_{\theta'}\quad\Longrightarrow\quad\theta=\theta'.
$$
例如，若 $X\sim N(\theta^2,1)$ 且 $\theta\in\mathbb R$，则 $\theta$ 与 $-\theta$ 给出同一分布。均值 $\theta^2$ 可以由分布唯一确定。把参数限制为 $\theta\ge0$ 就能使这个参数族可识别。[^1]

这个定义还有如下推论。若 $P_\theta=P_{\theta'}$，而 $g(\theta)\ne g(\theta')$，则在独立同分布抽样下不存在对 $g$ 在两点都[相合的估计量（consistent estimator）](Consistency-of-estimators.md)。

> [!proof]- 证明
> 以 $g(\theta),g(\theta')$ 为中心取半径小于两者距离一半的两个开球。对每个 $n$，样本的两个乘积分布相同，故同一个估计量落入这两个不交开球的概率之和至多为 $1$。两点相合却要求这两个概率都趋于 $1$，矛盾。

## 总体分布与样本的联合分布

若 $X_1,\ldots,X_n$ 独立同分布且各有分布 $P_\theta$，则样本向量的分布为[乘积测度（Product measure）](Product-measure.md) $P_\theta^{\otimes n}$。有相关性时，需要给出联合分布，边缘分布通常不足以确定样本的[似然函数（Likelihood function）](Likelihood-function.md)。[^1]

例如五次独立 Bernoulli 试验的成功概率都为 $p\in(0,1)$ 时，任意恰有三次成功的观测序列的概率都为 $p^3(1-p)^2$，成功次数是 $p$ 的[充分统计量（Sufficient statistic）](Sufficient-statistic.md)。若五次试验的成功概率分别为 $p_1,\ldots,p_5$，互换 $p_1,p_2$ 不改变成功总数的分布，却会在 $p_1\ne p_2$ 时改变有序样本的分布。只观测总数就不能识别有序参数向量。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§§2.1.1–2.1.2，第 91–96 页，Examples 2.1–2.4、Definition 2.1 和紧随其后的 identifiable、dominated by、nonparametric model 等定义。
