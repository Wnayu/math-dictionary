---
title: "统计量（Statistic）"
aliases: ["统计量", "Statistic", "抽样分布", "Sampling distribution", "样本均值", "Sample mean", "样本方差", "Sample variance"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



把一组读数换算成均值、方差或最大值时，计算规则在观测前就已确定。计算结果的分布却可以依赖未知参数。

## 定义

设样本 $X$ 取值于 $(\mathcal X,\mathcal A)$。若 $T:(\mathcal X,\mathcal A)\to(\mathcal T,\mathcal B)$ 是已知的[可测映射（Measurable map）](Measurable-function.md)，$T(X)$ 称为统计量。给定[统计模型（Statistical model）](Statistical-model.md) $\{P_\theta\}$，它的抽样分布（sampling distribution）是[推前测度（Pushforward measure）](Pushforward-measure.md) $P_\theta\circ T^{-1}$。[^1]

## 样本均值与样本方差

对独立同分布实样本，设 $E X_i=\mu$，$\operatorname{Var} X_i=\sigma^2<\infty$。样本均值（sample mean）$\bar X=n^{-1}\sum_i X_i$ 满足 $E\bar X=\mu$ 和 $\operatorname{Var}(\bar X)=\sigma^2/n$。当 $n\ge2$ 时，样本方差（sample variance）
$$
S^2=\frac1{n-1}\sum_{i=1}^n(X_i-\bar X)^2
$$
满足 $ES^2=\sigma^2$。分母中少掉的 $1$ 来自估计均值所消耗的一个自由度。

> [!proof]- 证明
> 展开平方可得
> $$
> \sum_i(X_i-\bar X)^2=\sum_i(X_i-\mu)^2-n(\bar X-\mu)^2.
> $$
> 右端两项的期望分别为 $n\sigma^2$ 和 $\sigma^2$。两式相减再除以 $n-1$ 即得结论。

## 含有未知参数的量

$\bar X$ 是统计量。若 $\mu$ 未知，$\sqrt n(\bar X-\mu)/S$ 不能仅从样本算出，因而不属于这个定义下的统计量。在非退化正态样本下它仍可用作[枢轴量（Pivotal quantity）](Pivotal-quantity.md)。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。第 100–101 页，Example 2.8。
