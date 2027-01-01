---
title: "均方误差（Mean squared error）"
aliases: ["均方误差", "Mean squared error", "MSE", "偏差–方差分解", "均方相合性", "Consistency in mse", "Bias–variance decomposition"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



均方误差（mean squared error，MSE）是估计误差平方的期望。它等于估计量的方差与偏差平方之和，这个等式称为偏差–方差分解（bias–variance decomposition）。[^1][^2]

## 定义

设 $T$ 是实数 $g(\theta)$ 的平方可积[点估计量（Point estimator）](Point-estimator.md)。采用平方误差损失 $L(\theta,a)=(a-g(\theta))^2$ 时，[风险函数（risk function）](Statistical-risk.md)为[^1]
$$
\operatorname{MSE}_\theta(T)=E_\theta(T-g(\theta))^2
=\operatorname{Var}_\theta(T)+\{E_\theta T-g(\theta)\}^2.
$$

> [!proof]- 证明
> 记偏差 $b_T(\theta)=\mathbb E_\theta T-g(\theta)$。将 $T-g(\theta)=T-\mathbb E_\theta T+b_T(\theta)$ 代入平方项。因为 $\mathbb E_\theta(T-\mathbb E_\theta T)=0$，交叉项的期望为零，其余两项分别为 $\operatorname{Var}_\theta T$ 和 $b_T(\theta)^2$。

## 例：样本均值的常数倍

设 $X_1,\ldots,X_n$ 独立同分布，$X_i\sim N(\theta,1)$，用 $T_a=a\bar X$ 估计 $\theta$，$0\le a\le1$。因为 $\mathbb E_\theta T_a=a\theta$、$\operatorname{Var}_\theta(T_a)=a^2/n$，所以
$$
\operatorname{MSE}_\theta(T_a)=\frac{a^2}{n}+(1-a)^2\theta^2.
$$
例如 $a=1/2$ 时，它小于 $\bar X$ 的均方误差当且仅当 $|\theta|<\sqrt{3/n}$。固定 $\theta$，对 $a$ 求导得 $2a/n-2(1-a)\theta^2$。令其为零，得到使均方误差最小的 $a=n\theta^2/(1+n\theta^2)$，但它依赖未知的 $\theta$，不能直接当作一个可计算的规则。

## 均方相合性

若对每个 $\theta$ 都有 $\operatorname{MSE}_\theta(T_n)\to0$，则称 $T_n$ 对 $g(\theta)$ 均方相合（$L^2$-consistent，亦称 consistent in mse）。由 [Markov 不等式（Markov inequality）](Markov-inequality.md)，对每个 $\varepsilon>0$ 有[^1]
$$
P_\theta(|T_n-g(\theta)|>\varepsilon)
\le\frac{\operatorname{MSE}_\theta(T_n)}{\varepsilon^2}\longrightarrow0.
$$
因此均方相合蕴含[依概率相合（weak consistency）](Consistency-of-estimators.md)。反过来，若还知道平方误差族[一致可积（Uniform integrability）](Uniform-integrability.md)，则可由 [Vitali 收敛定理（Vitali convergence theorem）](Vitali-convergence-theorem.md) 推出均方相合。

例如设 $X_1,\ldots,X_n$ 独立同分布于 $U(0,1)$，令 $T_n=\sqrt n\,\mathbf1_{\{X_1\le1/n\}}$，目标值为 $0$。则 $P(T_n\ne0)=1/n\to0$，但 $\mathbb E T_n^2=1$，说明单凭依概率收敛不能推出均方收敛。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§2.4.1，式 (2.27)，第 123 页，另见第 118 页 Example 2.22 的式 (2.24)，第 132–133 页 Definition 2.10(iv) 及其后的 consistency in mse。

[^2]: Carnegie Mellon University，[36-700，Lecture 8，§8.4](https://stat.cmu.edu/~siva/teaching/700/lec8.pdf#page=3)，The Bias–Variance Decomposition，讲义第 8-3 页。
