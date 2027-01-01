---
title: "EM 算法（Expectation–maximization algorithm）"
aliases: ["EM 算法", "Expectation–maximization algorithm", "期望最大化算法", "EM algorithm", "Expectation maximization", "缺失数据", "Missing data", "潜变量", "Latent variable"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



在混合分布中，若知道每个观测来自哪个分量，可以用该分量的观测频率估计混合比例。若分量标记没有观测到，EM 算法（expectation–maximization algorithm）先在当前参数下求各分量观测次数的条件期望，再据此更新混合比例。[^3][^4]

## 期望步与最大化步

记 $Y$ 为观测数据（observed data），$Z$ 为未观测的部分，即缺失数据（missing data）。$(Y,Z)$ 称为完全数据（complete data）。$Z$ 可以是模型中的潜变量（latent variable），如上面的分量标记。[^3][^4]

以下考虑 $Z$ 仅取有限个值的情形。设联合密度 $f_\theta(y,z)$ 关于 $z$ 使用计数测度，且在给定的观测 $y$ 处，对各 $z$ 和各候选参数 $\theta$ 均为正且有限。为求[极大似然估计量（Maximum likelihood estimator）](Maximum-likelihood-estimator.md)，要最大化观测数据的对数似然 $\ell(\theta)=\log\sum_z f_\theta(y,z)$。[^1][^2]

给定当前参数 $\theta_t$，取条件概率 $q_t(z)=f_{\theta_t}(y,z)/\sum_u f_{\theta_t}(y,u)$。一次迭代分两步。[^1][^3]

1. 期望步（expectation step，E-step）计算完全数据对数似然的条件期望 $Q(\theta\mid\theta_t)=\sum_z q_t(z)\log f_\theta(y,z)$。
2. 最大化步（maximization step，M-step）选取 $\theta_{t+1}\in\operatorname*{arg\,max}_{\theta}Q(\theta\mid\theta_t)$，假定最大点存在。

## 观测数据对数似然的单调性

只要 $Q(\theta_{t+1}\mid\theta_t)\ge Q(\theta_t\mid\theta_t)$，就有 $\ell(\theta_{t+1})\ge\ell(\theta_t)$。只要求每一步使 $Q$ 满足上述不等式的算法称为广义 EM 算法（generalized EM algorithm，GEM）。[^3]

> [!proof]- 证明
> 由对数的凹性和[Jensen 不等式（Jensen inequality）](Jensen-inequality.md)，
> $$
> \ell(\theta)=\log\sum_z q_t(z)\frac{f_\theta(y,z)}{q_t(z)}
> \ge Q(\theta\mid\theta_t)-\sum_z q_t(z)\log q_t(z).
> $$
> 在 $\theta=\theta_t$ 处，分式等于 $\sum_z f_{\theta_t}(y,z)$，与 $z$ 无关，故等号成立。固定同一个 $q_t$，将上式在 $\theta_{t+1}$ 处的不等式减去在 $\theta_t$ 处的等式，得到
> $$
> \ell(\theta_{t+1})-\ell(\theta_t)\ge Q(\theta_{t+1}\mid\theta_t)-Q(\theta_t\mid\theta_t)\ge 0.
> $$

单调性不能保证参数序列收敛到全局最大点。若数据是否缺失本身依赖于未观测值，还需检查所用的似然是否正确描述了缺失机制。[^1][^3]

## 例：两个分量的混合分布

设 $n\ge 1$ 个独立观测的共同密度为 $\pi f_1+(1-\pi)f_2$，其中 $f_1,f_2$ 已知且在各观测处严格为正、有限。用 $Z_i$ 表示第 $i$ 个观测是否来自第一分量，$P_\pi(Z_i=1)=\pi$。取 $0<\pi_0<1$。按有限混合模型的 E 步，$Z_i=1$ 的条件概率为[^3]
$$
r_i=\frac{\pi_t f_1(y_i)}{\pi_t f_1(y_i)+(1-\pi_t)f_2(y_i)}.
$$
略去与 $\pi$ 无关的项后，$Q$ 为 $\sum_{i=1}^n[r_i\log\pi+(1-r_i)\log(1-\pi)]$。它在 $(0,1)$ 上严格凹，导数为 $(\sum_i r_i-n\pi)/[\pi(1-\pi)]$，于是 $\pi_{t+1}=n^{-1}\sum_i r_i$。例如三个条件概率是 $0.9,0.6,0.3$ 时，更新后的混合比例为 $0.6$。

[统计学](../统计学导航.md)

## 参考文献

[^1]: 个人笔记，*An Excursion through Maximum Likelihood Estimation*，2025 年 3 月，§3.4.2，第 81–84 页，E 步、M 步与 Remark 3.4.7。上文按第 82 页的 Jensen 不等式直接比较两次迭代。

[^2]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。Definition 4.3，极大似然估计的目标，第 274 页。

[^3]: A. P. Dempster、N. M. Laird、D. B. Rubin，[Maximum Likelihood from Incomplete Data via the EM Algorithm](https://cs.brown.edu/courses/csci1820/spring-2026/resources/ch4/Dempster_Laird_Rubin_1977.pdf)，*Journal of the Royal Statistical Society, Series B*，39(1)，1977，§2 式 (2.17) 及其后的两步，§3 式 (3.5) 和 Theorem 1，§4.3 第 15–16 页的有限混合模型。

[^4]: Carnegie Mellon University，10-708，[Lecture 6: Learning Partially Observed GM and the EM Algorithm](https://www.cs.cmu.edu/~epxing/Class/10708-19/notes/lecture-06/)，关于 expectation-maximization 与 latent variables 的说明。
