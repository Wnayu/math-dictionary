---
title: "均方误差（Mean squared error）"
aliases: ["均方误差", "Mean squared error", "MSE", "偏差与方差", "Bias–variance decomposition"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



把估计量向固定值拉近，可能增加偏差，也可能大幅减小方差。均方误差让两种效应在相同尺度上比较。

## 定义

设 $T$ 是目标 $g(\theta)$ 的平方可积[点估计量（Point estimator）](Point-estimator.md)。平方损失下的[统计风险（Statistical risk）](Statistical-risk.md)为
$$
\operatorname{MSE}_\theta(T)=E_\theta(T-g(\theta))^2
=\operatorname{Var}_\theta(T)+\{E_\theta T-g(\theta)\}^2.
$$
等式来自将误差写成 $T-E_\theta T$ 与常数 $E_\theta T-g(\theta)$ 的和，交叉项期望为零。[^1]

## 收缩估计的代价

独立观测 $X_i\sim N(\theta,1)$，用 $T_a=a\bar X$ 估计 $\theta$，$0\le a\le1$。于是
$$
\operatorname{MSE}_\theta(T_a)=\frac{a^2}{n}+(1-a)^2\theta^2.
$$
例如 $a=1/2$ 时，它小于 $\bar X$ 的均方误差当且仅当 $|\theta|<\sqrt{3/n}$。最小化右端得到 $a=n\theta^2/(1+n\theta^2)$，但它依赖未知的 $\theta$，不能直接当作一个可计算的规则。

## 均方相合

若 $\operatorname{MSE}_\theta(T_n)\to0$，则由[Markov 不等式（Markov inequality）](Markov-inequality.md)，$P_\theta(|T_n-g(\theta)|>\varepsilon)\le\operatorname{MSE}_\theta(T_n)/\varepsilon^2\to0$。反向蕴含需要额外的尾部控制，例如误差平方族的[一致可积性（Uniform integrability）](Uniform-integrability.md)。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。式 (2.27)，第 123 页。
