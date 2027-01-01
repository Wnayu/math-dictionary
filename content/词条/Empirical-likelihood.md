---
title: "经验似然（Empirical likelihood）"
aliases: ["经验似然", "Empirical likelihood", "经验似然比", "Empirical likelihood ratio", "EL"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



经验似然（empirical likelihood，EL）可以在不预设参数分布族的条件下，把关于总体均值等特征的信息作为约束，估计各观测点的概率质量。[^1][^3]

## 定义

设 $x_1,\ldots,x_n$ 是独立同分布样本的观测值。对候选概率分布 $G$，Shao 将下式称为非参数似然函数（nonparametric likelihood function）。[^1]
$$
L(G)=\prod_{i=1}^n G(\{x_i\}).
$$
它使用 $G$ 在单点上的概率质量。即使原总体连续，求最大值时仍可考虑离散分布。Shao 将对上述似然作修改或附加约束所得的方法称为经验似然法。个人笔记也把 $L(G)$ 本身称为经验似然函数。令 $F_n=n^{-1}\sum_i\delta_{x_i}$ 为[经验分布（Empirical distribution）](Empirical-distribution.md)，定义经验似然比（empirical likelihood ratio）为[^1][^2]
$$
R(G)=\frac{L(G)}{L(F_n)}.
$$

## 重复观测与非参数似然的最大值

设不同的观测值为 $z_1,\ldots,z_r$，$z_j$ 出现 $m_j$ 次，$\sum_jm_j=n$。令 $w_j=G(\{z_j\})$，则 $w_j\ge0$、$\sum_jw_j\le1$，并且
$$
L(G)=\prod_{j=1}^r w_j^{m_j},\qquad L(F_n)=\prod_{j=1}^r(m_j/n)^{m_j}.
$$
不加约束时，唯一最大点是 $G=F_n$，即 $w_j=m_j/n$。[^1][^2]

> [!proof]- 证明
> 零权重给出零似然。对正权重，用[Jensen 不等式（Jensen inequality）](Jensen-inequality.md)得
> $$
> \frac1n\log\frac{L(G)}{L(F_n)}
> =\sum_j\frac{m_j}{n}\log\frac{w_j}{m_j/n}
> \le\log\left(\sum_j w_j\right)\le0.
> $$
> 同时取等要求各比值相同且权重和为一，故 $w_j=m_j/n$。

**注**：若各观测互异，则 $F_n(\{x_i\})=1/n$，于是 $R(G)=\prod_i nG(\{x_i\})$。有重复值时，$1/n$ 是每个下标的权重，同一个观测值对应的点质量要把这些权重相加。不能把 $\sum_i G(\{x_i\})$ 当成这些不同点的总质量。

## 均值约束下的经验似然比

设 $z_j$ 为实数，要求 $G$ 集中在这些点上且均值为 $\mu$。将 Shao 的约束取作 $u(x)=x-\mu$，若可行集合非空，则约束下的经验似然比为[^1][^3]
$$
R(\mu)=\max\left\{
\prod_{j=1}^r\left(\frac{w_j}{m_j/n}\right)^{m_j}:
w_j\ge0,\ \sum_jw_j=1,\ \sum_jw_jz_j=\mu
\right\}.
$$
最大值存在，因为可行集合紧而目标函数连续。这里允许权重为零，以包括边界情形。

例如样本 $0,0,1$ 的经验分布在 $0,1$ 处的质量分别为 $2/3,1/3$。约束均值为 $1/2$ 后，权重只能为 $(1/2,1/2)$。于是
$$
\frac{(1/2)^3}{(2/3)^2(1/3)}=\frac{27}{32}.
$$
若 $\mu=1$，只能取 $(0,1)$，此时最大似然比为零。若 $\mu>1$，可行集合为空。一般地，非负权重的加权平均只能落在 $[\min_j z_j,\max_j z_j]$ 内，由两个端点的凸组合又能得到这个区间中的每个数。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§5.1.2，Empirical likelihoods，第 323–325 页，式 (5.8)、Theorem 5.3、式 (5.9)–(5.10)。上文按不同观测值合并重数，用 Jensen 不等式证明一般情形。

[^2]: 个人笔记，*An Excursion through Maximum Likelihood Estimation*，2025 年 3 月，§6.1，第 150–151 页，Theorem 6.1.1 和 Remarks 6.1.2–6.1.3。重复观测时按单点质量重新写出分母。

[^3]: Yen-Chi Chen，[A short note on the generalized empirical likelihood and calibration](https://faculty.washington.edu/yenchic/short_note/note_EL.pdf)，2020，§1，Empirical likelihood，EL 缩写及已知均值的约束。
