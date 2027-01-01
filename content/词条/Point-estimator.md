---
title: "点估计量（Point estimator）"
aliases: ["点估计量", "Point estimator", "点估计", "Point estimation", "无偏估计量", "Unbiased estimator", "偏差", "Bias", "点估计值", "Point estimate", "无偏性", "Unbiasedness"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若掷一枚硬币十次得到六次正面，样本比例 $T(X)=\sum_{i=1}^{10}X_i/10$ 是正面概率的点估计量（point estimator），其中 $X_i$ 表示第 $i$ 次是否出现正面。观测到的数值 $T(x)=0.6$ 是点估计值（point estimate）。[^1][^2]

## 定义

对参数 $\theta\in\Theta$，目标为实数 $g(\theta)$。用一个实值[统计量（Statistic）](Statistic.md) $T(X)$ 来估计这一目标，就得到一个点估计量。若 $E_\theta|T|<\infty$，偏差（bias）是
$$
b_T(\theta)=E_\theta T-g(\theta).
$$
若对每个 $\theta$ 均有 $b_T(\theta)=0$，就称 $T$ 是 $g(\theta)$ 的无偏估计量（unbiased estimator）。无偏性（unbiasedness）要求对模型中的所有参数都满足这个等式。[^1]

## 例：Bernoulli 分布的参数及其平方

设 $X_1,\ldots,X_n$ 独立同分布于成功概率为 $p$ 的 Bernoulli 分布。则 $\bar X$ 是 $p$ 的无偏估计量。但
$$
\mathbb E_p\bar X^2=(\mathbb E_p\bar X)^2+\operatorname{Var}_p(\bar X)=p^2+\frac{p(1-p)}{n},
$$
故 $0<p<1$ 时 $\bar X^2$ 对 $p^2$ 有正偏差。记 $K=\sum_{i=1}^n X_i$，$n\ge2$。由
$$
K(K-1)=\sum_{\substack{1\le i,j\le n\\i\ne j}} X_iX_j
$$
及 $\mathbb E_p(X_iX_j)=p^2$（$i\ne j$），得 $\mathbb E_p[K(K-1)]=n(n-1)p^2$。因此 $K(K-1)/(n(n-1))$ 对 $p^2$ 无偏。这个构造是二阶 [U 统计量（U-statistic）](U-statistic.md)的一个例子。

## 方差、均方误差与相合性

固定样本量可比较[均方误差（Mean squared error）](Mean-squared-error.md)，限制在无偏估计类内可比较方差。增加样本量时，估计值是否靠近真值则由[相合性（Consistency）](Consistency-of-estimators.md)描述。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§2.3.2，Definition 2.8（Unbiasedness），第 119 页，§2.4.1（Point estimators），第 122–123 页，另见第 161 页 Definition 3.1 前的 unbiased estimator。

[^2]: Guangliang Chen，[*Point Estimation*](https://www.sjsu.edu/faculty/guangliang.chen/Math161a/point_estimation_annotated.pdf#page=10)，San José State University，Math 161A，第 10 张幻灯片（point estimator 与 point estimate）。
