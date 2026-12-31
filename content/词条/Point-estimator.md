---
title: "点估计量（Point estimator）"
aliases: ["点估计量", "Point estimator", "点估计", "Point estimation", "无偏估计量", "Unbiased estimator", "偏差", "Bias"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



估计硬币的正面概率时，掷十次后得到的 $0.6$ 是一个数。把任意十次结果都变成正面比例的规则，才是我们要比较的估计量。

## 定义

对参数 $\theta\in\Theta$，目标为实数 $g(\theta)$。取实值[统计量（Statistic）](Statistic.md) $T(X)$ 来估计这一目标，称它为点估计量。代入观测值后得到的 $T(x)$ 称为估计值。若 $E_\theta|T|<\infty$，偏差（bias）是
$$
b_T(\theta)=E_\theta T-g(\theta).
$$
若对每个 $\theta$ 均有 $b_T(\theta)=0$，就称 $T$ 无偏（unbiased）。[^1]

## 同一数据，不同目标

对独立伯努利样本，$\bar X$ 是 $p$ 的无偏估计量。但 $E_p\bar X^2=p^2+p(1-p)/n$，故一般不能用平方保持无偏性。记 $K=\sum_i X_i$，$n\ge2$。由
$$
K(K-1)=\sum_{i\ne j} X_iX_j
$$
及独立性，$K(K-1)/(n(n-1))$ 对 $p^2$ 无偏。这个构造是二阶 [U 统计量（U-statistic）](U-statistic.md)的一个例子。

## 怎样比较估计量

固定样本量可比较[均方误差（Mean squared error）](Mean-squared-error.md)，限制在无偏估计类内可比较方差。增加样本量时，估计值是否靠近真值则由[相合性（Consistency）](Consistency-of-estimators.md)描述。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。Definition 2.8，第 122–123 页。
