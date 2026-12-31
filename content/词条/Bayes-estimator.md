---
title: "Bayes 估计量（Bayes estimator）"
aliases: ["Bayes 估计量", "Bayes estimator", "贝叶斯估计", "贝叶斯估计量", "先验分布", "Prior distribution", "后验分布", "Posterior distribution", "后验均值", "Posterior mean", "共轭先验", "Conjugate prior"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



给定同一个后验分布，报告均值还是中位数，取决于如何衡量一次估计的损失。

## 定义

给定参数的先验分布 $\Pi$（prior distribution）及[似然函数（Likelihood function）](Likelihood-function.md) $f_\theta(x)$。当 $0<\int f_t(x)\,\Pi(dt)<\infty$ 时，后验分布（posterior distribution）为
$$
\Pi(d\theta\mid x)=\frac{f_\theta(x)\Pi(d\theta)}{\int f_t(x)\,\Pi(dt)} .
$$
对行动空间 $\mathcal A$、非负损失 $L(\theta,a)$，取可测选择
$$
\delta_\Pi(x)\in\operatorname*{arg\,min}_{a\in\mathcal A}
\int L(\theta,a)\,\Pi(d\theta\mid x).
$$
用于点估计时，称它为 Bayes 估计量。在积分有限时，对上式按样本的边缘分布积分，也就最小化了按先验平均的[统计风险（Statistical risk）](Statistical-risk.md)。[^1][^2]

## 两种损失

设行动空间为 $\mathbb R$，后验二阶矩有限。记后验均值为 $m$。平方损失的后验期望为
$$
E[(\theta-a)^2\mid x]=\operatorname{Var}(\theta\mid x)+(a-m)^2,
$$
故取 $a=m$。改用绝对损失时，后验风险关于 $a$ 的左右导数分别为 $2\Pi(\theta<a\mid x)-1$ 与 $2\Pi(\theta\le a\mid x)-1$，最小点正好是任一后验中位数。

## Poisson 均值的收缩

设 $X_i$ 条件于 $\theta$ 独立服从 $\operatorname{Pois}(\theta)$，先验为形状 $a>0$、速率 $b>0$ 的 Gamma 分布。相乘后，后验密度正比于 $\theta^{a+\sum_i X_i-1}e^{-(b+n)\theta}$。后验仍属 Gamma 族，这种先验称为共轭先验。平方损失下的估计量为
$$
\frac{a+\sum_iX_i}{b+n}
=\frac{b}{b+n}\frac ab+\frac n{b+n}\bar X .
$$
先验均值与样本均值各占多少权重，由 $b$ 与 $n$ 的相对大小决定。[^1][^2]

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。Theorem 4.1，Definition 4.1，Example 4.1，第 232–235 页。

[^2]: 个人笔记，*数理统计补充·参数估计部分*。PDF 第 39–42 页，后验估计与共轭先验。
