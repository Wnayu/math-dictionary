---
title: "自助法（Bootstrap）"
aliases: ["自助法", "Bootstrap", "Bootstrap 方法", "自助抽样", "非参数自助法", "Nonparametric bootstrap", "重抽样", "Resampling"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



从手头的样本再抽一遍，得到的是在经验分布下另一次抽样的结果。理解自助法的关键，在于分清用经验分布代替总体和用模拟近似计算这两个步骤。[^1][^2]

## 非参数自助法

设 $X_1,\dots,X_n$ 独立同分布于未知分布 $F$。给定原样本，从[经验分布（Empirical distribution）](Empirical-distribution.md) $F_n$ 独立抽取 $X_1^*,\ldots,X_n^*$，也就是等概率、有放回地抽取 $n$ 个原样本下标。记给定数据的概率、期望和方差为 $P_*,E_*,\operatorname{Var}_*$。[^1]

对于统计量 $T_n=t_n(X_1,\ldots,X_n)$，在新样本上计算 $T_n^*=t_n(X_1^*,\ldots,X_n^*)$。例如，可以用 $\operatorname{Var}_*(T_n^*)$ 估计 $\operatorname{Var}_F(T_n)$。若条件方差不易直接计算，可独立重复 $B$ 次，以这 $B$ 个结果的样本方差近似它。增加 $B$ 只减少模拟误差。[^2]

## 均值的方差可以直接算

对 $n\ge2$，每次抽样的条件均值为 $\bar X$，故
$$
\operatorname{Var}_*(\bar X^*)=\frac1n\operatorname{Var}_*(X_1^*)
=\frac1{n^2}\sum_{i=1}^n(X_i-\bar X)^2=\frac{n-1}{n^2}S^2.
$$
这个值与直接代入无偏样本方差得到的 $S^2/n$ 有一个 $(n-1)/n$ 的差别。[^1]

## 样本最大值会出什么问题

若总体为 $U(0,1)$，则 $M_n=\max X_i$ 几乎必然唯一，$n(1-M_n)$ 依分布收敛到速率为一的指数分布。自助样本每次抽到原最大值的概率是 $1/n$，所以
$$
P_*(n(M_n-M_n^*)=0)=1-(1-1/n)^n\longrightarrow1-e^{-1}.
$$
目标极限在零点没有原子，而自助分布在零点保留了正质量。即使能精确算出条件分布，这个通常的重抽样方案在此仍然失效。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。§5.5.3，第 380–382 页，样本均值的自助方差。

[^2]: 个人笔记，*数理统计补充·参数估计部分*。PDF 第 46–47 页，自助法的代入与模拟两个步骤。
