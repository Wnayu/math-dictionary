---
title: "枢轴量（Pivotal quantity）"
aliases: ["枢轴量", "Pivotal quantity", "枢轴变量", "Pivot", "枢轴法", "Pivotal method"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



即使一个式子含有未知参数，它的分布也可能对模型中的所有分布都相同。枢轴量法（pivotal method）利用这一点构造[置信集（Confidence set）](Confidence-set.md)。[^1][^2]

## 定义

设样本为 $X$，参数为 $\theta=\theta(P)\in\Theta$。若已知的 Borel 函数 $R(x,t)$ 满足 $R(X,\theta(P))$ 的分布不依赖于 $P\in\mathcal P$，则称 $R(X,\theta(P))$ 为枢轴量（pivotal quantity 或 pivot），也称枢轴变量。它通常含有未知参数，因而一般不能只由数据算出，须与[统计量（Statistic）](Statistic.md)区分。[^1][^2]

## 枢轴量法

设 $R$ 为实值枢轴量。给定 $0<\alpha<1$，由其共同分布选取常数 $c_1\le c_2$，使 $P(c_1\le R(X,\theta(P))\le c_2)\ge1-\alpha$。对观测 $x$，将不等式看作关于 $t$ 的条件，令[^1][^2]
$$
C(x)=\{t\in\Theta:c_1\le R(x,t)\le c_2\}.
$$
由于 $\theta(P)\in C(X)$ 正好等价于 $c_1\le R(X,\theta(P))\le c_2$，覆盖概率至少为 $1-\alpha$。若共同分布函数连续，可选取 $c_1,c_2$ 使之恰为 $1-\alpha$。

## 例：均匀分布的上端点

作为尺度参数的例子，令 $X_1,\ldots,X_n$ 独立同分布于 $U(0,\theta)$，$\theta>0$，$M=\max_i X_i$。对 $0\le t\le1$，
$$
P_\theta(M/\theta\le t)=P_\theta(X_1\le t\theta,\ldots,X_n\le t\theta)=t^n.
$$
于是 $(M/\theta)^n$ 服从 $U(0,1)$。取 $0<\alpha<1$，
$$
P_\theta\left(\alpha\le(M/\theta)^n\le1\right)
=P_\theta\left(M\le\theta\le M\alpha^{-1/n}\right)=1-\alpha .
$$
这里将全部未覆盖概率放在一个尾部。任何 $0<a<b\le1$ 且 $b-a=1-\alpha$ 的选择也给出区间 $[M b^{-1/n},M a^{-1/n}]$。同一枢轴量可以产生不同长度的区间。

固定 $b-a=1-\alpha$，区间长度为 $M(a^{-1/n}-b^{-1/n})$。它关于 $a$ 的导数为 $M(b^{-1-1/n}-a^{-1-1/n})/n$，当 $M>0$ 时严格为负。因此在这组区间中，取 $a=\alpha,b=1$ 得到最短的区间。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§7.1.1，Pivotal quantities，第 471–473 页，Definition 7.1、式 (7.1)–(7.2) 和 Example 7.1 的位置尺度模型。均匀分布的区间及长度比较由此另行计算。

[^2]: Charles J. Geyer，[Stat 5102 Notes: More on Confidence Intervals](https://www.stat.umn.edu/geyer/s06/5102/notes/ci.pdf)，2003，§1，The Pivotal Method，式 (1.3)–(1.4)。
