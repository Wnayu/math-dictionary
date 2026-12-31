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



一个式子可以含有未知参数，而它的分布完全已知。把这个分布的概率不等式反解为参数范围，就得到[置信集（Confidence set）](Confidence-set.md)。

## 定义

给定样本 $X$ 和参数 $\theta(P)$。若可测函数 $R(X,\theta(P))$ 的分布在模型的所有 $P$ 下相同，且该分布已知，则称其为枢轴量。它通常含有未知参数，因而一般不能只由数据算出，须与[统计量（Statistic）](Statistic.md)区分。[^1]

## 均匀分布的上端点

令 $X_i$ 独立服从 $U(0,\theta)$，$\theta>0$，$M=\max_i X_i$。对 $0\le t\le1$，
$$
P_\theta(M/\theta\le t)=P_\theta(X_1\le t\theta,\ldots,X_n\le t\theta)=t^n.
$$
于是 $(M/\theta)^n$ 服从 $U(0,1)$。取 $0<\alpha<1$，
$$
P_\theta\left(\alpha\le(M/\theta)^n\le1\right)
=P_\theta\left(M\le\theta\le M\alpha^{-1/n}\right)=1-\alpha .
$$
这里将全部未覆盖概率放在一个尾部。任何 $0<a<b\le1$ 且 $b-a=1-\alpha$ 的选择也给出区间 $[M b^{-1/n},M a^{-1/n}]$。同一枢轴量可以产生不同长度的区间。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。Definition 7.1，Example 7.1，第 471–472 页。
