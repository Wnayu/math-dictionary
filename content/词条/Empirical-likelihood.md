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



每个观测值在经验分布中占多少质量？若还要求拟合分布的均值等于某个指定值，质量应该怎样重新分配？

## 定义

对观测 $x_1,\ldots,x_n$，分布 $G$ 的经验似然为
$$
L(G)=\prod_{i=1}^n G(\{x_i\}).
$$
它比较分布赋予这些点的概率质量。即使原总体连续，也可以把待优化的分布取为离散分布。[^1][^2]

## 重复观测只分配一次质量

设不同的值为 $z_j$，各出现 $m_j$ 次。令 $w_j=G(\{z_j\})$，则 $\sum_j w_j\le1$，$L(G)=\prod_jw_j^{m_j}$。无约束最大点满足 $w_j=m_j/n$，即[经验分布（Empirical distribution）](Empirical-distribution.md)。[^1]

> [!proof]- 证明
> 零权重给出零似然。对正权重，用[Jensen 不等式（Jensen inequality）](Jensen-inequality.md)得
> $$
> \frac1n\log\frac{L(G)}{L(F_n)}
> =\sum_j\frac{m_j}{n}\log\frac{w_j}{m_j/n}
> \le\log\left(\sum_j w_j\right)\le0.
> $$
> 同时取等要求各比值相同且权重和为一，故 $w_j=m_j/n$。

## 给均值加上约束

若希望分布支撑在观测值上且均值为 $\mu$，再加 $\sum_j w_j z_j=\mu$ 和 $\sum_jw_j=1$。例如样本 $0,0,1$ 的无约束权重为 $(2/3,1/3)$。约束均值为 $1/2$ 后权重只能为 $(1/2,1/2)$，似然比为
$$
\frac{(1/2)^3}{(2/3)^2(1/3)}=\frac{27}{32}.
$$
若要求均值大于一，用这两个点的任何非负权重都无法实现。这说明为什么需要先检查约束的可行性。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。§5.1.2，式 (5.8)–(5.9)，Theorems 5.3–5.4，第 323–326 页。

[^2]: 个人笔记，*An Excursion through Maximum Likelihood Estimation*，2025 年 3 月。第 6 章 §6.1，第 149–150 页，经验似然的极大化。
