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



自助法（bootstrap）先用样本估计产生数据的分布，再考察从估计分布抽样时统计量的分布。用模拟计算这个分布的特征，是另一个步骤。[^1][^2]

## 非参数自助法

设 $X_1,\dots,X_n$ 独立同分布于未知分布 $F$。在非参数自助法（nonparametric bootstrap）中，用[经验分布（Empirical distribution）](Empirical-distribution.md) $F_n$ 估计 $F$。给定原样本，从 $F_n$ 独立抽取 $X_1^*,\ldots,X_n^*$，称为自助样本（bootstrap sample）。这等价于等概率、有放回地抽取 $n$ 个原样本下标。这样的重抽样（resampling）保留了重复观测的频数。记给定原样本的条件概率、期望和方差为 $P_*,E_*,\operatorname{Var}_*$。[^1][^3][^4]

对于实值统计量 $T_n=t_n(X_1,\ldots,X_n)$，令 $T_n^*=t_n(X_1^*,\ldots,X_n^*)$。估计有限的 $\operatorname{Var}_F(T_n)$ 时，可以取自助方差估计量 $\operatorname{Var}_*(T_n^*)$。若它不容易直接计算，给定原样本独立重复 $B$ 次，得到 $T_{n,1}^*,\ldots,T_{n,B}^*$，记 $\bar T_n^*=B^{-1}\sum_{b=1}^B T_{n,b}^*$。Shao 采用的 Monte Carlo 近似是[^1][^2]
$$
\widehat V_B=\frac1B\sum_{b=1}^B(T_{n,b}^*-\bar T_n^*)^2.
$$
固定原样本，若 $E_*[(T_n^*)^2]<\infty$，则由[强大数定律（Strong law of large numbers）](Strong-law-of-large-numbers.md)，当 $B\to\infty$ 时，$\widehat V_B$ 几乎必然收敛到 $\operatorname{Var}_*(T_n^*)$。增加 $B$ 不能消除用 $F_n$ 代替 $F$ 产生的误差。

## 样本均值的自助方差估计量

对 $n\ge2$ 的实值样本，令 $S^2=(n-1)^{-1}\sum_i(X_i-\bar X)^2$。由于 $E_*X_i^*=\bar X$ 且 $X_i^*$ 在给定原样本下独立，有
$$
\operatorname{Var}_*(\bar X^*)=\frac1n\operatorname{Var}_*(X_1^*)
=\frac1{n^2}\sum_{i=1}^n(X_i-\bar X)^2=\frac{n-1}{n^2}S^2.
$$
若原总体的方差为 $\sigma^2<\infty$，则 $\operatorname{Var}_F(\bar X)=\sigma^2/n$。上式给出的估计量为 $S^2/n$ 的 $(n-1)/n$ 倍。[^1]

## 反例：均匀分布的样本最大值

设总体为 $U(0,1)$，令 $M_n=\max_{i\le n}X_i$，$M_n^*=\max_{i\le n}X_i^*$。对固定 $t\ge0$ 和 $n>t$，由独立性可知
$$
P\{n(1-M_n)>t\}=(1-t/n)^n\longrightarrow e^{-t}.
$$
所以 $n(1-M_n)$ 依分布收敛到速率为一的指数分布。用 $M_n$ 代替未知上端点 $1$，对应的自助统计量是 $n(M_n-M_n^*)$。原最大值几乎必然只出现一次，每次重抽取到它的概率为 $1/n$，所以[^4]
$$
P_*(n(M_n-M_n^*)=0)=1-(1-1/n)^n\longrightarrow1-e^{-1}.
$$
自助统计量非负，故上式也是其条件分布函数在零点的值。目标极限分布函数在零点连续且取值零。两者在这个连续点的差没有趋于零，因此即使精确算出条件分布，上述重抽样方法在这个例子中仍不相合。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§5.5.3，The bootstrap，第 380–382 页，样本均值的自助方差、Monte Carlo 近似和条件分布估计。

[^2]: 个人笔记，*数理统计补充·参数估计部分*，§13，PDF 第 46–47 页，分布的代入和模拟计算。

[^3]: A. W. van der Vaart，*Asymptotic Statistics*，Cambridge Series in Statistical and Probabilistic Mathematics 3，Cambridge University Press，1998，§23.1，第 328–329 页，empirical bootstrap 与 resampling。

[^4]: MIT OpenCourseWare，14.385，2007 年秋，[Lecture 7](https://ocw.mit.edu/courses/14-385-nonlinear-econometric-analysis-fall-2007/1d284aa8e83019d1f11323d3074af2a1_lecture07.pdf#page=10)，Distribution of Maximum of a Sample。上文取上端点为一，两项差都按非负方向书写。
