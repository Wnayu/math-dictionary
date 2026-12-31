---
title: "EM 算法（Expectation–maximization algorithm）"
aliases: ["EM 算法", "Expectation–maximization algorithm", "期望最大化算法", "EM algorithm", "Expectation maximization", "缺失数据", "Missing data", "潜变量", "Latent variable"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若知道每个观测来自哪个分量，估计混合比例只要数一遍。分量标签看不见时，先用当前参数给每个标签分配概率，再对这些分数计数。

## 迭代

设 $Y=y$ 为观测，$Z$ 是未观测的有限状态变量。为简明起见，假设所有候选参数下的联合密度 $f_\theta(y,z)$ 都为正且有限。目标是最大化 $\ell(\theta)=\log\sum_z f_\theta(y,z)$，获得[极大似然估计量（Maximum likelihood estimator）](Maximum-likelihood-estimator.md)。[^1][^2]

给定当前参数 $\theta_t$，令 $q_t(z)=P_{\theta_t}(Z=z\mid Y=y)$。一次迭代分两步。[^1]

1. E 步计算 $Q(\theta\mid\theta_t)=\sum_z q_t(z)\log f_\theta(y,z)$。
2. M 步选取 $\theta_{t+1}\in\operatorname*{arg\,max}_{\theta}Q(\theta\mid\theta_t)$，假定最大点存在。

## 为什么观测似然不会下降

由[Jensen 不等式（Jensen inequality）](Jensen-inequality.md)，
$$
\ell(\theta)=\log\sum_z q_t(z)\frac{f_\theta(y,z)}{q_t(z)}
\ge Q(\theta\mid\theta_t)-\sum_z q_t(z)\log q_t(z).
$$
在 $\theta=\theta_t$ 处，被平均的分式与 $z$ 无关，故等号成立。只要 $Q$ 不下降，就有 $\ell(\theta_{t+1})\ge\ell(\theta_t)$。单调性本身既不能保证全局最优，也不能弥补对缺失机制的错误建模。[^1]

## 两个分量的混合比例

已知两个正密度 $f_1,f_2$，独立数据的共同密度为 $\pi f_1+(1-\pi)f_2$。令初值 $0<\pi_0<1$。条件于各观测，第一分量的权重为
$$
r_i=\frac{\pi_t f_1(y_i)}{\pi_t f_1(y_i)+(1-\pi_t)f_2(y_i)}.
$$
最大化 $\sum_i[r_i\log\pi+(1-r_i)\log(1-\pi)]$ 得 $\pi_{t+1}=n^{-1}\sum_i r_i$。若三个权重是 $0.9,0.6,0.3$，更新的比例就是 $0.6$。

[统计学](../统计学导航.md)

## 参考文献

[^1]: 个人笔记，*An Excursion through Maximum Likelihood Estimation*，2025 年 3 月。§3.4.2，第 81–83 页，E 步、M 步与 Jensen 下界。

[^2]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。Definition 4.3，极大似然估计的目标，第 274 页。
